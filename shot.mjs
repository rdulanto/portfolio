import { chromium } from 'playwright';
const D = '/tmp/claude-0/-home-user/21ebbb56-d49d-5cbe-8b63-8a9b73325666/scratchpad/qa/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' });
for (const [p, n] of [['/', 'home'], ['/consultoria/', 'cons'], ['/blog/', 'blog']]) for (const [w, th] of [[1440, 'light'], [390, 'dark']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: th });
  const pg = await ctx.newPage(); await pg.goto('http://localhost:4321' + p, { waitUntil: 'networkidle' });
  await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed').forEach(e => e.style.display = 'none'));
  await pg.waitForTimeout(700);
  await pg.screenshot({ path: `${D}font-${n}-${w}-${th}.png` });
  await ctx.close();
}
await b.close();
