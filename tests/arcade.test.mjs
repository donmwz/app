import test from 'node:test';
import assert from 'node:assert/strict';
import '../arcade-rules.js';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { handleRequest } from '../server.mjs';

const rules = globalThis.ZenoArcadeRules;

test('kombo seviyeleri eşiklerde yükselir', () => {
  assert.equal(rules.comboLevel(2), null);
  for (const [streak, bonus] of [[3,5],[4,5],[5,8],[8,12],[12,15],[99,15]]) {
    assert.equal(rules.comboLevel(streak).bonus, bonus);
  }
  assert.equal(rules.comboLevel(0), null);
});

test('final üç soruda veya hızlı turun son on saniyesinde başlar', () => {
  assert.equal(rules.isFinal('story', 25, 29), false);
  assert.equal(rules.isFinal('story', 26, 29), true);
  assert.equal(rules.isFinal('story', 28, 29), true);
  assert.equal(rules.isFinal('review', 2, 3), false);
  assert.equal(rules.isFinal('fast', 0, 100, 10001), false);
  assert.equal(rules.isFinal('fast', 0, 100, 10000), true);
  assert.equal(rules.isFinal('fast', 0, 100, 0), false);
  assert.equal(rules.fastDuration, 60000);
  assert.equal(rules.correctPoints(false), 10);
  assert.equal(rules.correctPoints(true), 20);
  assert.equal(rules.correctPoints(true, true), 30);
});

test('günlük görevler aynı gün sabit ve benzersizdir', () => {
  const a = rules.dailyTasks('2026-12-21');
  assert.deepEqual(a, rules.dailyTasks('2026-12-21'));
  assert.equal(a.length, 3);
  assert.equal(new Set(a.map(task => task.id)).size, 3);
  assert.ok(a.every(task => task.target > 0 && task.reward > 0));
  const rotations = new Set(Array.from({length: 28}, (_, i) =>
    rules.dailyTasks('2026-12-' + String(i + 1).padStart(2,'0')).map(task => task.id).join(',')
  ));
  assert.ok(rotations.size > 1);
});

test('arcade dosyaları yerel sunucudan ve Vercel çıktısı için sunulabilir', async () => {
  const server = createServer(handleRequest);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    for (const path of ['/', '/arcade-rules.js', '/arcade.css', '/styles.css', '/client.js']) {
      const response = await fetch(base + path);
      assert.equal(response.status, 200, path);
      assert.ok((await response.text()).length > 0);
    }
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
    assert.ok(html.indexOf('/arcade.css') >= 0);
    assert.ok(html.includes('nav-notch-outline'));
    assert.ok(html.indexOf('arcade-rules.js') < html.indexOf('client.js'));
    const build = await readFile(new URL('../scripts/build-vercel.mjs', import.meta.url), 'utf8');
    assert.ok(build.includes("'arcade-rules.js'") && build.includes("'arcade.css'") && build.includes("'styles.css'"));
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
