// Supabase Edge Function: sends this hour's daily reminders (see supabase/v18.sql).
// Called every hour by a pg_cron job with the x-cron-secret header; the keys come from Supabase Vault.
// The first call makes the sending keys and keeps them in the Vault, so the private key never leaves Supabase
// (the site reads the public half with push_public_key()).
// POST {"test": "<device id>"} with the same header sends one test notification to that device.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

interface Sub {
  endpoint: string;
  p256dh: string;
  auth: string;
  quiz: string;
  quiz_name: string;
  streak: number;
  alive: boolean;
}

/** The notification: names their quiz, and their streak while it's still alive. */
function message(s: Sub) {
  const title = `Your ${s.quiz_name || 'Fan Frenzy'} daily is ready 🔥`;
  const body =
    s.alive && s.streak > 0
      ? `Day ${s.streak + 1} of your streak is waiting. 10 new questions, one try.`
      : '10 new questions, one try. Start a new streak today.';
  return { title, body, url: `/${s.quiz || ''}?daily=1&src=reminder`, tag: 'ff-daily' };
}

Deno.serve(async (req) => {
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: cfg } = await sb.rpc('push_config');
  if (!cfg?.cron || req.headers.get('x-cron-secret') !== cfg.cron) return new Response('Not allowed', { status: 401 });
  if (!cfg.public || !cfg.private) {
    const keys = webpush.generateVAPIDKeys();
    const { error } = await sb.rpc('push_save_keys', { p_public: keys.publicKey, p_private: keys.privateKey });
    if (error) return Response.json({ error: error.message }, { status: 500 });
    const { data: again } = await sb.rpc('push_config');
    Object.assign(cfg, again);
  }
  webpush.setVapidDetails(cfg.subject, cfg.public, cfg.private);

  const now = new Date();
  const hour = now.getUTCHours();
  const day = now.toISOString().slice(0, 10);
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  const { data, error } = body?.test
    ? await sb.rpc('push_one', { p_device: body.test })
    : await sb.rpc('push_due', { p_hour: hour, p_day: day });
  if (error) return Response.json({ error: error.message }, { status: 500 });

  let sent = 0;
  let gone = 0;
  let failed = 0;
  for (const s of (data ?? []) as Sub[]) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(message(s)), {
        TTL: 6 * 3600,
        urgency: 'normal',
      });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) {
        await sb.rpc('push_gone', { p_endpoint: s.endpoint });
        gone++;
      } else failed++;
    }
  }
  return Response.json({ hour, day, due: data?.length ?? 0, sent, gone, failed });
});
