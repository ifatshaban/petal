// Petal checks: static checks plus a smoke test in an emulated iPhone.
// Usage: serve the repo root on PETAL_URL (default http://localhost:8765/), then
//   node tests/checks.js [repo root]
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { chromium, devices } = require('playwright');
const root = process.argv[2] || path.join(__dirname, '..');
const URL = process.env.PETAL_URL || 'http://localhost:8765/';
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); };

// 1. JS parses
for (const f of ['app.js', 'games.js', 'sw.js']) {
  try { new vm.Script(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f }); check(`${f} parses`, true); }
  catch (e) { check(`${f} parses`, false, e.message); }
}
// 2. manifest is valid JSON and its icons exist
try {
  const m = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  const missing = (m.icons || []).map((i) => i.src).filter((s) => !fs.existsSync(path.join(root, s)));
  check('manifest valid, icons exist', missing.length === 0, missing.join(', '));
} catch (e) { check('manifest valid, icons exist', false, e.message); }
// 3. every service-worker asset exists
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const assets = [...sw.match(/const ASSETS = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const missingAssets = assets.filter((a) => a !== './' && !fs.existsSync(path.join(root, a.replace(/^\.\//, ''))));
check(`all ${assets.length} cached assets exist`, missingAssets.length === 0, missingAssets.join(', '));
// 4. games catalogue: bundled icons exist and are cached, no duplicate links
const sandbox = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'games.js'), 'utf8'), sandbox);
const W = sandbox.window;
const icons = Object.values(W.BUILTIN_ICONS);
const missingIcons = icons.filter((i) => !fs.existsSync(path.join(root, i)));
check(`all ${new Set(icons).size} bundled icons exist`, missingIcons.length === 0, missingIcons.join(', '));
const uncached = [...new Set(icons)].filter((i) => !assets.includes(i));
check('bundled icons are cached offline', uncached.length === 0, uncached.join(', '));
const urls = [...W.DEFAULT_GAMES, ...W.SUGGESTED_GAMES].map((g) => g.url.toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, ''));
const dups = urls.filter((u, i) => urls.indexOf(u) !== i);
check(`${urls.length} catalogue links are unique`, dups.length === 0, dups.join(', '));

(async () => {
  // 5. smoke test in an emulated iPhone
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  try {
    await p.goto(URL); await p.waitForTimeout(800);
    const rows = await p.locator('#list .row').count();
    check(`fresh install shows all ${W.DEFAULT_GAMES.length} default games`, rows === W.DEFAULT_GAMES.length, `saw ${rows}`);
    const broken = await p.$$eval('#list .ico img', (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    check('no broken bundled icons', broken.length === 0, broken.join(', '));
    // tick, reload, still ticked
    await p.click('button[aria-label="Mark Wordle as solved"]');
    await p.reload(); await p.waitForTimeout(400);
    check('ticks survive a reload', await p.locator('button[aria-label="Mark Wordle as not solved"]').count() === 1);
    // add a game
    await p.click('#addBtn');
    await p.fill('#gameForm [name="name"]', 'CI Test'); await p.fill('#gameForm [name="url"]', 'https://example.com/');
    const sheetH = await p.$eval('#gameSheet', (d) => d.getBoundingClientRect().height);
    await p.click('#gameForm button[type="submit"], #gameForm .primary');
    await p.waitForTimeout(300);
    check('add sheet is visible (Safari height fix)', sheetH > 150, `height ${sheetH}`);
    check('adding a game works', await p.locator('.row-title', { hasText: 'CI Test' }).count() === 1);
    // suggestions + new group
    await p.click('#menuBtn'); await p.click('#suggestBtn'); await p.waitForTimeout(300);
    await p.locator('#suggestList .row', { hasText: 'Worldle' }).locator('button').click();
    await p.click('#suggestSheet [data-close]');
    check('adding a suggestion creates its group', await p.locator('section.group', { hasText: 'Geography' }).count() === 1);
    // calendar
    await p.click('#streakBtn'); await p.waitForTimeout(300);
    check('streak calendar opens', await p.locator('#calGrid > *').count() > 27);
    // offline: service worker installs and serves the app
    await p.click('#calSheet [data-close]');
    await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(800);
    await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(800);
    check('works offline', await p.locator('#list .row').count() > 0);
  } catch (e) { check('smoke test ran', false, e.message.split('\n')[0]); }
  check('no page errors', errs.length === 0, errs.join(' | '));
  await b.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail && !r.ok ? '  → ' + r.detail : ''}`);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})();
