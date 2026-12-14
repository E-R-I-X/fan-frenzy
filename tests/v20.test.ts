// v20: the quiz page's top is host first, then the title, then Play with a Settings drop-down.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const menu = readFileSync(join(__dirname, '..', 'components/ShowMenu.tsx'), 'utf8');
const body = menu.slice(menu.indexOf('<article className="show card">'));

test('host first (in the picture, so the greeting arriving never moves Play), then the title, then Play', () => {
  const host = body.indexOf('<HostBubble');
  assert.ok(host > body.indexOf('className="scene"') && host < body.indexOf('className="show-body"'));
  const title = body.indexOf('<h1>');
  const lede = body.indexOf('<p className="lede">');
  const play = body.indexOf('className="btn btn-sun playmain"');
  // the quiz's own line ("Questions from the Four Nations…") sits right under the title
  assert.ok(host > 0 && host < title && title < lede && lede < play);
  assert.match(body, /Questions from \$\{show\.place\}/);
});

test('the Play button just says Play; the round length and best sit under it', () => {
  assert.match(body, /<span>Play<\/span>/);
  assert.ok(!/Play \{len\} questions/.test(menu));
  assert.ok(body.includes('aria-describedby="playmeta"'));
  // no empty "Best —" when there's no best yet
  assert.ok(!menu.includes("'—'"));
});

test('Settings drop down under Play and close with a ✕, Esc or the button', () => {
  assert.ok(body.includes('aria-expanded={setOpen}') && body.includes('aria-controls="settings"'));
  assert.ok(body.includes('aria-label="Close settings"'));
  assert.ok(menu.includes("e.key === 'Escape'"));
  assert.ok(body.indexOf('id="settings"') > body.indexOf('className="setbtn"'));
  assert.ok(!/Change settings|settings-card/.test(menu));
});
