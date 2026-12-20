import { test } from 'node:test';
import assert from 'node:assert/strict';

// Google sign-in is switched on by environment variables, read when the modules load
process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';
process.env.NEXT_PUBLIC_GOOGLE_SIGNIN = '1';

test('the sign-in prompt waits for a first round, and "Not now" waits five more', async () => {
  const { save } = await import('../lib/storage');
  const { shouldAskSignIn, snoozeSignIn, googleSignIn } = await import('../lib/account');
  assert.ok(googleSignIn);
  save('ff-stats', { rounds: 0 });
  assert.ok(!shouldAskSignIn(), 'no rounds yet');
  save('ff-stats', { rounds: 1 });
  assert.ok(shouldAskSignIn(), 'after the first round');
  snoozeSignIn();
  for (const r of [1, 2, 5]) {
    save('ff-stats', { rounds: r });
    assert.ok(!shouldAskSignIn(), `snoozed at ${r}`);
  }
  save('ff-stats', { rounds: 6 });
  assert.ok(shouldAskSignIn(), 'asks again five rounds later');
  save('ff-linked', true);
  assert.ok(!shouldAskSignIn(), 'never once linked');
});

test('the per-device sign-in flag is never copied online', async () => {
  const { isProgressKey } = await import('../lib/cloudsave');
  assert.ok(!isProgressKey('ff-linked'));
  assert.ok(isProgressKey('ff-signin-next'));
});
