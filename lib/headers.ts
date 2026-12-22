// Security headers for every page (next.config.ts). They tell browsers what a Fan Frenzy page may load and do,
// so injected code has nowhere to send anything and nobody can wrap the site inside their own page.
export function securityHeaders(env: { supabaseUrl?: string; voiceBase?: string; dev?: boolean }): { key: string; value: string }[] {
  const origin = (u?: string) => {
    try {
      return u ? new URL(u).origin : '';
    } catch {
      return '';
    }
  };
  const db = origin(env.supabaseUrl);
  const voice = origin(env.voiceBase);
  const list = (...x: string[]) => x.filter(Boolean).join(' ');
  const csp = [
    "default-src 'self'",
    // the small first-paint scripts and Next's own are inline
    `script-src ${list("'self'", "'unsafe-inline'", env.dev ? "'unsafe-eval'" : '')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `media-src ${list("'self'", 'data:', 'blob:', voice)}`,
    // the database, and live battles over a socket
    `connect-src ${list("'self'", db, db.replace(/^http/, 'ws'), voice, env.dev ? 'ws:' : '')}`,
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join('; ');
  return [
    { key: 'Content-Security-Policy', value: csp },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    // the microphone is for saying answers out loud
    { key: 'Permissions-Policy', value: 'microphone=(self), camera=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  ];
}
