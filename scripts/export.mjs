// Exports two files with headless Chrome:
//   /cv/           -> public/cv.pdf  (the CV)
//   /social-card/  -> public/og.png  (link preview for LinkedIn etc.)
// Usage: npm run export   (set CHROME=/path/to/chrome if it is not found)
// Run it again whenever the content changes, then commit both files.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const candidates = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidates.find((c) => existsSync(c));
if (!chrome) throw new Error('No Chrome found. Set CHROME=/path/to/chrome.');

const port = 4399;
execFileSync('npx', ['astro', 'build'], { stdio: 'inherit' });
const server = spawn('npx', ['astro', 'preview', '--port', String(port)], { stdio: 'ignore' });

try {
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(`${base}/cv/`)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  const common = ['--headless', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=3000'];

  const pdf = resolve('public/cv.pdf');
  execFileSync(chrome, [...common, '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, `${base}/cv/`], {
    stdio: 'ignore',
  });
  console.log(`Wrote ${pdf}`);

  const png = resolve('public/og.png');
  execFileSync(
    chrome,
    [...common, '--window-size=1200,630', '--force-device-scale-factor=1', `--screenshot=${png}`, `${base}/social-card/`],
    { stdio: 'ignore' },
  );
  console.log(`Wrote ${png}`);
} finally {
  server.kill();
  // Astro may keep the preview server running in the background.
  try {
    execFileSync('npx', ['astro', 'preview', 'stop'], { stdio: 'ignore' });
  } catch {}
}
