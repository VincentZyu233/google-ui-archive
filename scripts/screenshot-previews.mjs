#!/usr/bin/env node
/**
 * Capture light/dark preview screenshots for all 7 Google UI eras.
 *
 * Usage:
 *   node scripts/screenshot-previews.mjs
 *   node scripts/screenshot-previews.mjs --url https://somevincentzyumaths.github.io/google-ui-archive/
 *   node scripts/screenshot-previews.mjs --browser /path/to/chrome --out preview --width 1440 --height 900
 *
 * No third-party dependencies: uses a locally installed Chrome / Chromium / Edge
 * via the DevTools protocol and Node's built-in WebSocket (Node.js >= 22).
 */

import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const ERAS = [
  { id: 'classic', slug: '01-classic', name: 'Early Classic' },
  { id: 'holo', slug: '02-holo', name: 'Holo' },
  { id: 'md1', slug: '03-material-1', name: 'Material Design 1' },
  { id: 'md2', slug: '04-material-2', name: 'Material Design 2' },
  { id: 'md3', slug: '05-material-3', name: 'Material 3 / You' },
  { id: 'expressive', slug: '06-material-3-expressive', name: 'Material 3 Expressive' },
  { id: 'energy', slug: '07-ai-energy', name: 'AI Era "Energy"' },
];

const THEMES = ['light', 'dark'];

function parseArgs(argv) {
  const args = {
    url: null,
    out: path.join(ROOT, 'preview'),
    width: 1440,
    height: 900,
    browser: process.env.CHROME_PATH || process.env.BROWSER_PATH || null,
    build: false,
    settle: 900,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => argv[++i];
    switch (arg) {
      case '--url':
        args.url = next();
        break;
      case '--out':
        args.out = path.resolve(next());
        break;
      case '--width':
        args.width = Number(next());
        break;
      case '--height':
        args.height = Number(next());
        break;
      case '--browser':
        args.browser = next();
        break;
      case '--build':
        args.build = true;
        break;
      case '--settle':
        args.settle = Number(next());
        break;
      case '--help':
      case '-h':
        printHelp();
        process.exit(0);
        break;
      default:
        if (arg.startsWith('--')) {
          console.error(`Unknown option: ${arg}`);
          process.exit(1);
        }
    }
  }
  return args;
}

function printHelp() {
  console.log(`Usage: node scripts/screenshot-previews.mjs [options]

Options:
  --url <url>        Capture an existing site instead of the local dist/ build
  --out <dir>        Output directory (default: preview/)
  --width <px>       Viewport width (default: 1440)
  --height <px>      Viewport height (default: 900)
  --browser <path>   Explicit path to Chrome / Chromium / Edge
  --build            Run "npm run build" before capturing
  --settle <ms>      Extra wait after page ready (default: 900)

Environment:
  CHROME_PATH / BROWSER_PATH   Override auto-detected browser executable`);
}

function candidateBrowserPaths() {
  const env = process.env;
  const home = homedir();
  const list = [];

  const add = (...parts) => list.push(path.join(...parts));

  if (process.platform === 'win32') {
    for (const base of [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.PROGRAMW6432]) {
      if (!base) continue;
      add(base, 'Google', 'Chrome', 'Application', 'chrome.exe');
      add(base, 'Microsoft', 'Edge', 'Application', 'msedge.exe');
      add(base, 'Chromium', 'Application', 'chrome.exe');
      add(base, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe');
    }
    if (env.LOCALAPPDATA) {
      add(env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe');
      add(env.LOCALAPPDATA, 'Microsoft', 'Edge', 'Application', 'msedge.exe');
      add(env.LOCALAPPDATA, 'Chromium', 'Application', 'chrome.exe');
      add(env.LOCALAPPDATA, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe');
    }
    list.push('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');
    list.push('C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');
    list.push('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe');
    list.push('C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe');
  } else if (process.platform === 'darwin') {
    const appDirs = ['/Applications', path.join(home, 'Applications')];
    const apps = [
      ['Google Chrome.app', 'Contents/MacOS/Google Chrome'],
      ['Chromium.app', 'Contents/MacOS/Chromium'],
      ['Microsoft Edge.app', 'Contents/MacOS/Microsoft Edge'],
      ['Brave Browser.app', 'Contents/MacOS/Brave Browser'],
      ['Google Chrome Canary.app', 'Contents/MacOS/Google Chrome Canary'],
    ];
    for (const dir of appDirs) {
      for (const [app, bin] of apps) {
        add(dir, app, bin);
      }
    }
  } else {
    const names = [
      'google-chrome',
      'google-chrome-stable',
      'chromium',
      'chromium-browser',
      'microsoft-edge',
      'microsoft-edge-stable',
      'brave-browser',
      'chrome',
    ];
    for (const dir of ['/usr/bin', '/usr/local/bin', '/snap/bin', '/opt/google/chrome']) {
      for (const name of names) {
        list.push(path.join(dir, name));
      }
    }
    list.push('/opt/microsoft/msedge/msedge', '/opt/brave.com/brave/brave-browser');

    for (const name of names) {
      try {
        const found = execFileSync('which', [name], { stdio: ['ignore', 'pipe', 'ignore'] })
          .toString()
          .trim();
        if (found) list.push(found);
      } catch {
        // not installed
      }
    }
  }

  return [...new Set(list)];
}

function findBrowser(explicit) {
  const candidates = explicit ? [explicit, ...candidateBrowserPaths()] : candidateBrowserPaths();
  for (const candidate of candidates) {
    if (candidate && existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
};

function startStaticServer(distDir) {
  const server = createServer((req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1');
      let rel = decodeURIComponent(url.pathname);
      if (rel.endsWith('/')) rel += 'index.html';
      const filePath = path.normalize(path.join(distDir, rel));
      if (!filePath.startsWith(distDir)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      if (!existsSync(filePath)) {
        res.writeHead(404).end('Not found');
        return;
      }
      const data = readFileSync(filePath);
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(data);
    } catch (error) {
      res.writeHead(500).end(String(error));
    }
  });
  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', () => resolve());
      this.ws.addEventListener('error', (event) => reject(new Error(`CDP socket error: ${event.message ?? 'unknown'}`)));
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(typeof event.data === 'string' ? event.data : String(event.data));
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (!entry) return;
        this.pending.delete(msg.id);
        if (msg.error) entry.reject(new Error(`${entry.method}: ${msg.error.message}`));
        else entry.resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }

  async send(method, params = {}, sessionId) {
    await this.ready;
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, method });
      this.ws.send(JSON.stringify(payload));
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

async function waitForDevTools(port, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) {
        const info = await res.json();
        if (info.webSocketDebuggerUrl) return info.webSocketDebuggerUrl;
      }
    } catch {
      // not ready yet
    }
    await sleep(150);
  }
  throw new Error('Timed out waiting for the browser DevTools endpoint');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function runBuild() {
  console.log('Building production bundle...');
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const result = spawn(npmCmd, ['run', 'build'], {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  return new Promise((resolve, reject) => {
    result.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`npm run build exited with code ${code}`));
    });
    result.on('error', reject);
  });
}

async function waitForPage(cdp, sessionId, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  let loaded = false;
  while (Date.now() < deadline) {
    const state = await cdp
      .send(
        'Runtime.evaluate',
        {
          expression: `(() => {
            const root = document.getElementById('root');
            return document.readyState === 'complete' && !!root && root.children.length > 0;
          })()`,
          returnByValue: true,
        },
        sessionId,
      )
      .catch(() => null);
    if (state?.result?.value === true) {
      loaded = true;
      break;
    }
    await sleep(120);
  }
  if (!loaded) throw new Error('Timed out waiting for the page to render');
  await cdp
    .send(
      'Runtime.evaluate',
      {
        expression: `document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true`,
        awaitPromise: true,
        returnByValue: true,
      },
      sessionId,
    )
    .catch(() => null);
}

const STORAGE_KEYS = {
  view: 'gui_archive_view',
  era: 'gui_archive_era',
  left: 'gui_archive_left',
  right: 'gui_archive_right',
  seed: 'gui_archive_seed',
  theme: 'gui_archive_theme',
};

async function setAppState(cdp, sessionId, eraId, theme) {
  const expression = `(() => {
    const set = (key, value) => localStorage.setItem(key, JSON.stringify(value));
    set(${JSON.stringify(STORAGE_KEYS.view)}, 'lab');
    set(${JSON.stringify(STORAGE_KEYS.era)}, ${JSON.stringify(eraId)});
    set(${JSON.stringify(STORAGE_KEYS.left)}, 'md1');
    set(${JSON.stringify(STORAGE_KEYS.right)}, 'energy');
    set(${JSON.stringify(STORAGE_KEYS.seed)}, 'ocean');
    set(${JSON.stringify(STORAGE_KEYS.theme)}, ${JSON.stringify(theme)});
    window.scrollTo(0, 0);
    return true;
  })()`;
  await cdp.send('Runtime.evaluate', { expression, returnByValue: true }, sessionId);
}

async function capture({ cdp, sessionId, url, era, theme, width, height, outDir, settle, index }) {
  await setAppState(cdp, sessionId, era.id, theme);
  await cdp.send(
    'Emulation.setEmulatedMedia',
    { features: [{ name: 'prefers-color-scheme', value: theme }] },
    sessionId,
  );
  const shotUrl = `${url}${url.includes('?') ? '&' : '?'}preview=${index}`;
  await cdp.send('Page.navigate', { url: shotUrl }, sessionId);
  await waitForPage(cdp, sessionId);
  await sleep(settle);

  const clip = await cdp
    .send(
      'Runtime.evaluate',
      {
        expression: `(() => {
          const el = document.querySelector('[data-preview-target="showcase"]');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            x: Math.max(0, Math.round(r.left + window.scrollX)),
            y: Math.max(0, Math.round(r.top + window.scrollY)),
            width: Math.round(r.width),
            height: Math.round(r.height),
          };
        })()`,
        returnByValue: true,
      },
      sessionId,
    )
    .then((result) => result?.result?.value ?? null);

  const shot = await cdp.send(
    'Page.captureScreenshot',
    clip && clip.width > 0 && clip.height > 0
      ? { format: 'png', fromSurface: true, captureBeyondViewport: true, clip: { ...clip, scale: 1 } }
      : { format: 'png', fromSurface: true, captureBeyondViewport: false },
    sessionId,
  );
  const filename = `${era.slug}-${theme}.png`;
  const filePath = path.join(outDir, filename);
  writeFileSync(filePath, Buffer.from(shot.data, 'base64'));
  console.log(`  captured ${path.relative(ROOT, filePath)}`);
  return filePath;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  const browserPath = findBrowser(args.browser);
  if (!browserPath) {
    console.error(
      'No Chrome / Chromium / Edge browser found. Install one or pass --browser <path> / set CHROME_PATH.',
    );
    process.exit(1);
  }
  console.log(`Browser: ${browserPath}`);

  let server = null;
  let baseUrl = args.url;

  if (!baseUrl) {
    const distDir = path.join(ROOT, 'dist');
    if (args.build || !existsSync(path.join(distDir, 'index.html'))) {
      await runBuild();
    }
    const staticServer = await startStaticServer(distDir);
    server = staticServer.server;
    baseUrl = staticServer.url;
  }
  if (!baseUrl.endsWith('/')) baseUrl += '/';
  console.log(`Target:  ${baseUrl}`);

  mkdirSync(args.out, { recursive: true });

  const port = await getFreePort();
  const profileDir = path.join(tmpdir(), `ui-archive-preview-${process.pid}-${Date.now()}`);
  mkdirSync(profileDir, { recursive: true });

  const browser = spawn(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--mute-audio',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-background-networking',
      '--disable-sync',
      '--disable-features=Translate,BackForwardCache,AcceptCHFrame',
      `--window-size=${args.width},${args.height}`,
      `--user-data-dir=${profileDir}`,
      `--remote-debugging-port=${port}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'ignore'] },
  );

  let cdp = null;
  try {
    const wsUrl = await waitForDevTools(port);
    cdp = new CDP(wsUrl);
    await cdp.ready;

    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });

    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send(
      'Emulation.setDeviceMetricsOverride',
      {
        width: args.width,
        height: args.height,
        deviceScaleFactor: 1,
        mobile: false,
      },
      sessionId,
    );

    // First load establishes the origin so localStorage can be seeded.
    await cdp.send('Page.navigate', { url: baseUrl }, sessionId);
    await waitForPage(cdp, sessionId);

    let index = 1;
    for (const era of ERAS) {
      for (const theme of THEMES) {
        await capture({
          cdp,
          sessionId,
          url: baseUrl,
          era,
          theme,
          width: args.width,
          height: args.height,
          outDir: args.out,
          settle: args.settle,
          index: index++,
        });
      }
    }

    await cdp.send('Target.closeTarget', { targetId }).catch(() => null);
    console.log(`Done: ${ERAS.length * THEMES.length} screenshots saved to ${path.relative(ROOT, args.out) || '.'}`);
  } finally {
    cdp?.close();
    browser.kill();
    server?.close();
    await sleep(400);
    try {
      rmSync(profileDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
    } catch {
      // best effort cleanup
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
