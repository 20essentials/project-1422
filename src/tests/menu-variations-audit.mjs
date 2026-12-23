import { spawn, spawnSync } from 'node:child_process';
import { appendFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '../..');
const HISTORY = join(ROOT, 'src/tests/menu-variations-audit-history.md');
const SHOTS = join(ROOT, '.tmp/menu-variations-audit');
const PORT = Number(process.env.AUDIT_PORT ?? 4399);
const BASE = `http://localhost:${PORT}`;

const waitForServer = async (timeoutMs = 30000) => {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/menu-variations/`);
      if (res.ok) return;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error(`preview server did not start on ${PORT}`);
};

const audit = async (page) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  await page.goto(`${BASE}/menu-variations/`, { waitUntil: 'networkidle' });

  return page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const alpha = (color) => {
      const slash = color.match(/\/\s*([\d.]+)\s*\)/);
      if (slash) return parseFloat(slash[1]);
      const m = color.match(/rgba?\(([^)]+)\)/);
      if (!m) return 0;
      const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(parseFloat);
      return parts.length > 3 ? parts[3] : 1;
    };
    const cards = [...document.querySelectorAll('[data-menu-card]')];
    const issues = [];
    const stats = { cards: cards.length, navs: 0, buttons: 0, indicators: 0, hovers: 0, clicks: 0, headersWithLogoCta: 0 };

    for (const card of cards) {
      const number = card.firstElementChild?.querySelector('span')?.textContent?.trim() || '?';
      const header = card.querySelector('header');
      if (header) {
        const logo = header.querySelector('a[aria-label="Orbita Studio"]');
        const cta = [...header.querySelectorAll('a[href="/"]')].find((a) => a !== logo);
        stats.headersWithLogoCta++;
        if (!cta) issues.push({ check: 'header-cta', number, hasLogo: !!logo, hasCta: !!cta });
      }
      card.scrollIntoView({ block: 'center' });
      await wait(50);

      for (const nav of card.querySelectorAll('nav[data-menu-nav]')) {
        stats.navs++;
        const buttons = [...nav.querySelectorAll(':scope > button')].filter((b) => b.getClientRects().length);
        for (const btn of buttons) {
          btn.dispatchEvent(new PointerEvent('pointerenter', { bubbles: false }));
          await wait(25);
          stats.buttons++;
          stats.hovers++;
          const ind = nav.querySelector('[data-tab-indicator], .menu-lab-selected-bg');
          const bs = getComputedStyle(btn);
          if (!ind) {
            if (alpha(bs.backgroundColor) > 0.02 || bs.backgroundImage !== 'none') {
              issues.push({ check: 'missing-indicator', number, text: btn.textContent });
            }
            continue;
          }
          stats.indicators++;
          const is = getComputedStyle(ind);
          const painted = alpha(is.backgroundColor) > 0.02 || is.backgroundImage !== 'none' ||
            (parseFloat(is.borderTopWidth) > 0 && is.borderTopStyle !== 'none' && is.borderTopStyle !== 'hidden') ||
            is.boxShadow !== 'none';
          const wOk = Math.abs(parseFloat(ind.style.width) - btn.offsetWidth) <= 1;
          const hOk = Math.abs(parseFloat(ind.style.height) - btn.offsetHeight) <= 1;
          const opacityOk = parseFloat(is.opacity) > 0.9;
          const btnShape = bs.getPropertyValue('border-shape');
          const btnClip = bs.clipPath;
          const shapeOk = (btnShape !== 'none' ? is.getPropertyValue('border-shape') === btnShape : true) &&
            (btnClip !== 'none' ? is.clipPath === btnClip : true);
          const rotateOk = (ind.style.rotate || 'none') === bs.rotate;
          if (!(painted && wOk && hOk && opacityOk && shapeOk && rotateOk)) {
            issues.push({ check: 'hover-follow', number, text: btn.textContent, painted, wOk, hOk, opacityOk, shapeOk, rotateOk,
              indW: ind.style.width, btnW: btn.offsetWidth, indH: ind.style.height, btnH: btn.offsetHeight, bg: is.backgroundColor });
          }
        }
        if (buttons.length > 1) {
          const target = buttons[buttons.length - 1];
          target.click();
          await wait(25);
          stats.clicks++;
          if (target.dataset.active !== 'true') issues.push({ check: 'click-active', number, text: target.textContent });
          nav.dispatchEvent(new PointerEvent('pointerleave', { bubbles: false }));
          await wait(25);
          const ind = nav.querySelector('[data-tab-indicator], .menu-lab-selected-bg');
          if (ind && Math.abs(parseFloat(ind.style.width) - target.offsetWidth) > 1) {
            issues.push({ check: 'reset-active', number, text: target.textContent, indW: ind.style.width, btnW: target.offsetWidth });
          }
        }
      }
    }

    const all = [...document.querySelectorAll('[data-menu-card]')];
    const off = all.filter((c) => c.hasAttribute('data-out-view'));
    const first = document.querySelector('[data-menu-card]');
    const optimization = {
      contentVisibility: first ? getComputedStyle(first).contentVisibility : null,
      containIntrinsicSize: first ? getComputedStyle(first).containIntrinsicSize : null,
      outView: off.length,
      inView: all.length - off.length,
      pausedOutView: off.length ? getComputedStyle(off[0].querySelector('*')).animationPlayState : null,
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
    if (optimization.contentVisibility !== 'auto') issues.push({ check: 'content-visibility', value: optimization.contentVisibility });
    if (optimization.outView < all.length - 10) issues.push({ check: 'out-view-count', value: optimization.outView });
    if (optimization.horizontalOverflow) issues.push({ check: 'horizontal-overflow' });

    const triggers = [...document.querySelectorAll('[data-preview-trigger]')];
    const preview = document.querySelector('[data-menu-preview]');
    stats.previewTriggers = triggers.length;
    if (triggers.length !== all.length) issues.push({ check: 'preview-triggers', value: triggers.length });
    if (!preview) issues.push({ check: 'preview-section-missing' });
    else {
      const bg = getComputedStyle(preview).getPropertyValue('--menu-preview-bg');
      if (!bg.includes('fondo.avif')) issues.push({ check: 'preview-bg-preload', value: bg });
      for (const variation of ['V87', 'V107', 'V122']) {
        const trigger = triggers.find((t) => t.dataset.variation === variation);
        trigger?.click();
        await wait(80);
        const slot = preview.querySelector('[data-menu-preview-slot]');
        if (preview.dataset.open !== 'true' || preview.dataset.variation !== variation || !slot?.children.length) {
          issues.push({ check: 'preview-open', variation, open: preview.dataset.open, current: preview.dataset.variation });
        }
        const nav = slot?.querySelector('nav[data-menu-nav]');
        const btn = [...(nav?.querySelectorAll(':scope > button') ?? [])][1];
        if (btn) {
          btn.dispatchEvent(new PointerEvent('pointerenter', { bubbles: false }));
          await wait(25);
          const ind = nav?.querySelector('[data-tab-indicator], .menu-lab-selected-bg');
          if (!ind || Math.abs(parseFloat(ind.style.width) - btn.offsetWidth) > 1) {
            issues.push({ check: 'preview-follow', variation });
          }
        }
        preview.querySelector('[data-preview-close]')?.click();
        await wait(40);
      }
      const toggle = document.querySelector('[data-viewport-toggle="mobile"]');
      toggle?.click();
      await wait(80);
      if (document.querySelector('[data-menu-lab]')?.dataset.viewport !== 'mobile') {
        issues.push({ check: 'viewport-toggle-mobile' });
      }
      if (document.documentElement.scrollWidth > window.innerWidth + 1) issues.push({ check: 'mobile-overflow' });
      document.querySelector('[data-viewport-toggle="desktop"]')?.click();
      await wait(40);
    }
    return { stats, optimization, issues };
  }).then((result) => ({ ...result, errors }));
};

const server = spawn(process.execPath, [
  join(ROOT, 'node_modules/astro/bin/astro.mjs'),
  'preview',
  '--port',
  String(PORT),
  '--strictPort',
  '--force',
], { cwd: ROOT, stdio: 'ignore' });

let browser;
try {
  await waitForServer();
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const result = await audit(page);
  await mkdir(SHOTS, { recursive: true });
  if (result.issues.length) {
    for (const issue of result.issues.slice(0, 10)) {
      const card = page.locator('[data-menu-card]').filter({ has: page.locator(`text=${issue.number}`) }).first();
      await card.scrollIntoViewIfNeeded();
      await card.screenshot({ path: join(SHOTS, `${issue.check}-${issue.number}.png`) });
    }
  }
  const passed = result.issues.length === 0 && result.errors.length === 0;
  const entry = [
    `## ${new Date().toISOString()} — ${passed ? 'PASS' : 'FAIL'}`,
    `- Command: \`node src/tests/menu-variations-audit.mjs\` (Playwright Chromium, astro preview :${PORT})`,
    `- Checks: hover pointerenter on every visible tab, click selection + pointerleave reset, indicator paint/opacity/size/shape/rotate sync, header logo+CTA structure, content-visibility + IntersectionObserver off-screen gating + animation pause, console/page errors, horizontal overflow`,
    `- Stats: ${JSON.stringify(result.stats)}`,
    `- Optimization: ${JSON.stringify(result.optimization)}`,
    `- Issues: ${result.issues.length}${result.issues.length ? `\n${result.issues.map((i) => `  - ${JSON.stringify(i)}`).join('\n')}` : ''}`,
    `- Errors: ${result.errors.length}${result.errors.length ? `\n${result.errors.map((e) => `  - ${e}`).join('\n')}` : ''}`,
    '',
  ].join('\n');
  await appendFile(HISTORY, entry, 'utf8');
  console.log(entry);
  if (!passed) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  spawnSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
}
