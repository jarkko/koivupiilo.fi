// Shots and checks for the built Ratametsuri beta tester page (/ratametsuri/beta/, /en/ratametsuri/beta/).
// Usage: BRIDGETOWN_ENV=production bundle exec rake deploy && node design/shoot-ratametsuri-beta.mjs [label]
//
// Serves output/ locally; nothing leaves the machine. Matrix: fi/en x 390/768/1440 x light/dark, plus
// large text (32 px default, as ds uses) at 390. Fails on horizontal overflow, console errors, requests to any other
// origin, tap targets under 24 px, a robots meta other than noindex, the page in sitemap.xml, the
// install link marker (data-beta-links-ready) disagreeing with the install links shown, and the install
// card below the first 1440x900 screen.
// The optional label names the run (e.g. "ready" for a build with a link filled in).
// Output: design/shots/ratametsuri-beta/ (gitignored).
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire('/Users/jarkko/code/postiz-app/node_modules/')('playwright');

const label = process.argv[2] || 'soon';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'output');
const shots = join(here, 'shots', 'ratametsuri-beta');
mkdirSync(shots, { recursive: true });

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml' };
const srv = createServer((q, r) => {
  let p = join(out, decodeURIComponent(q.url.split(/[?#]/)[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(p));
}).listen(0);
await new Promise((ok) => srv.once('listening', ok));
const origin = `http://localhost:${srv.address().port}`;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const failures = [];

const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
if (sitemap.includes('/beta/')) failures.push('sitemap.xml lists the beta page');

const path = (lang) => (lang === 'fi' ? '/ratametsuri/beta/' : '/en/ratametsuri/beta/');
const fontDir = (px) => {
  const d = mkdtempSync(join(tmpdir(), `rmb-font${px}-`));
  mkdirSync(join(d, 'Default'));
  writeFileSync(join(d, 'Default', 'Preferences'), JSON.stringify({ webkit: { webprefs: { default_font_size: px } } }));
  return d;
};

const check = async (p) => {
  const bad = [];
  p.on('console', (m) => { if (m.type() === 'error') bad.push('console: ' + m.text()); });
  p.on('pageerror', (e) => bad.push('pageerror: ' + e.message));
  p.on('response', (r) => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()));
  p.on('request', (r) => { const u = r.url(); if (!u.startsWith(origin) && !u.startsWith('data:')) bad.push('third-party: ' + u); });
  return bad;
};

const measure = (p) => p.evaluate(() => {
  const de = document.documentElement, small = [];
  for (const e of document.querySelectorAll('a, button')) {
    const r = e.getBoundingClientRect();
    if (!r.width || e.classList.contains('skip')) continue;
    if (r.height < 24 || r.width < 24) small.push(`${e.tagName}.${e.className || e.textContent.trim()}:${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  const card = document.querySelector('.bp-install').getBoundingClientRect();
  return {
    over: de.scrollWidth - de.clientWidth, small,
    robots: document.querySelector('meta[name=robots]')?.content,
    marker: de.hasAttribute('data-beta-links-ready'),
    links: document.querySelectorAll('.bp-install a.apply').length,
    soon: !!document.querySelector('.bp-soon'),
    cardBottom: Math.round(card.bottom + scrollY), fold: innerHeight,
  };
});

const run = async (browser, lang, w, h, scheme, tag) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const bad = await check(p);
  await p.goto(origin + path(lang), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const m = await measure(p);
  const name = `${label}-${lang}-${tag}-${scheme}`;
  await p.screenshot({ path: join(shots, name + '.png'), fullPage: true });
  if (m.over > 0) bad.push(`overflows by ${m.over}px`);
  if (m.small.length) bad.push('small targets: ' + m.small.join(', '));
  if (m.robots !== 'noindex') bad.push('robots meta: ' + m.robots);
  if (m.marker !== m.links > 0) bad.push(`marker ${m.marker} but ${m.links} install links`);
  if (m.soon === m.links > 0) bad.push('soon state and links disagree');
  if (w >= 1440 && m.cardBottom > m.fold) bad.push(`install card ends at ${m.cardBottom}, below the ${m.fold}px fold`);
  bad.forEach((b) => failures.push(`${name}: ${b}`));
  console.log(name, bad.length ? 'FAIL' : 'ok', `links=${m.links} marker=${m.marker}`);
  await ctx.close();
};

const browser = await chromium.launch({ executablePath: CHROME });
for (const lang of ['fi', 'en'])
  for (const [w, h, tag] of [[390, 844, 'phone'], [768, 1024, 'tablet'], [1440, 900, 'desktop']])
    for (const scheme of ['light', 'dark']) await run(browser, lang, w, h, scheme, tag);
await browser.close();

// Large default text at phone width.
const xl = await chromium.launchPersistentContext(fontDir(32), { executablePath: CHROME, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
for (const lang of ['fi', 'en']) {
  const p = await xl.newPage();
  const bad = await check(p);
  await p.goto(origin + path(lang), { waitUntil: 'networkidle' });
  const m = await measure(p);
  await p.screenshot({ path: join(shots, `${label}-${lang}-phone-xl.png`), fullPage: true });
  if (m.over > 0) bad.push(`overflows by ${m.over}px`);
  bad.forEach((b) => failures.push(`${lang}-phone-xl: ${b}`));
  console.log(`${label}-${lang}-phone-xl`, bad.length ? 'FAIL' : 'ok');
}
await xl.close();
srv.close();
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log('all checks passed');
