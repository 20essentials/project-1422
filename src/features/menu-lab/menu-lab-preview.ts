import { baseUrl } from '@/utils/functions';
import { initMenuNavs } from '@/features/menu-lab/menu-lab-interactions';

export type PreviewPlacement =
  | 'top-center'
  | 'center'
  | 'bottom-center'
  | 'top-right'
  | 'bottom-right';

const PREVIEW_BG = baseUrl('/assets/fondo.avif');

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
};

const indexOf = (number: string): number => Number(number.replace(/\D/g, '')) || 0;

export const previewPlacement = (number: string, mobile = false): PreviewPlacement => {
  const n = indexOf(number);
  let placement: PreviewPlacement = 'center';
  if (n <= 16) placement = 'center';
  else if (n <= 31) placement = 'top-center';
  else if (n <= 66) placement = 'center';
  else if (n <= 86) placement = 'bottom-center';
  else if (n <= 96) placement = 'top-center';
  else if (n <= 106) placement = 'center';
  else if (n <= 110) placement = 'bottom-right';
  else if (n <= 118) placement = 'top-center';
  else placement = 'bottom-center';
  if (mobile && placement === 'bottom-right') return 'bottom-center';
  return placement;
};

export const initMenuPreview = (): void => {
  const root = document.querySelector<HTMLElement>('[data-menu-lab]');
  const preview = document.querySelector<HTMLElement>('[data-menu-preview]');
  if (!root || !preview) return;

  const slot = preview.querySelector<HTMLElement>('[data-menu-preview-slot]');
  const frame = preview.querySelector<HTMLElement>('[data-menu-preview-frame]');
  const label = preview.querySelector<HTMLElement>('[data-menu-preview-label]');
  const close = preview.querySelector<HTMLElement>('[data-preview-close]');
  if (!slot || !frame || !label || !close) return;

  let bgReady = false;
  const ensureBg = () => {
    if (bgReady) return;
    bgReady = true;
    preview.style.setProperty('--menu-preview-bg', `url("${PREVIEW_BG}")`);
    const image = new Image();
    image.decoding = 'async';
    image.src = PREVIEW_BG;
  };

  const schedulePreload = () => {
    const idleWindow = window as IdleWindow;
    if (typeof idleWindow.requestIdleCallback === 'function') {
      idleWindow.requestIdleCallback(ensureBg, { timeout: 1500 });
    } else {
      window.setTimeout(ensureBg, 200);
    }
  };

  const isMobile = () => root.dataset.viewport === 'mobile' || window.innerWidth < 640;

  const fitStage = (stage: HTMLElement) => {
    const child = stage.firstElementChild as HTMLElement | null;
    if (!child) return;
    child.style.setProperty('--fit-scale', '1');
    const padding = getComputedStyle(stage);
    const avail =
      stage.clientWidth - parseFloat(padding.paddingLeft || '0') - parseFloat(padding.paddingRight || '0');
    const natural = Math.max(child.offsetWidth, child.scrollWidth);
    const scale = natural > avail ? Math.max(0.28, avail / natural) : 1;
    child.style.setProperty('--fit-scale', String(scale));
  };

  const fitCards = () => {
    if (root.dataset.viewport !== 'mobile') {
      document.querySelectorAll<HTMLElement>('[data-menu-stage] > *').forEach((child) => {
        child.style.removeProperty('--fit-scale');
      });
      return;
    }
    document.querySelectorAll<HTMLElement>('[data-menu-card]:not([data-out-view]) [data-menu-stage]').forEach(fitStage);
  };

  const fitPreview = () => {
    slot.style.setProperty('--preview-scale', '1');
    const avail = frame.clientWidth - 32;
    const child = slot.firstElementChild as HTMLElement | null;
    const natural = Math.max(slot.offsetWidth, slot.scrollWidth, child?.offsetWidth ?? 0, child?.scrollWidth ?? 0);
    const scale = natural > avail ? Math.max(0.24, avail / natural) : 1;
    slot.style.setProperty('--preview-scale', String(scale));
  };

  const setViewport = (mode: 'desktop' | 'mobile') => {
    root.dataset.viewport = mode;
  root.addEventListener('menu-card-visible', (event) => {
    if (root.dataset.viewport !== 'mobile') return;
    const stage = (event.target as HTMLElement).querySelector<HTMLElement>('[data-menu-stage]');
    if (stage) fitStage(stage);
  });

  root.querySelectorAll<HTMLButtonElement>('[data-viewport-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.viewportToggle === mode));
    });
    if (preview.dataset.open === 'true') {
      preview.dataset.placement = previewPlacement(preview.dataset.variation ?? '', isMobile());
      fitPreview();
    }
    fitCards();
  };

  const open = (trigger: HTMLElement) => {
    const variation = trigger.dataset.variation;
    const card = root.querySelector<HTMLElement>(`[data-menu-card][data-variation="${variation}"]`);
    const stage = card?.querySelector<HTMLElement>('[data-menu-stage]');
    if (!stage) return;

    ensureBg();
    slot.replaceChildren();
    [...stage.children].forEach((child) => slot.appendChild(child.cloneNode(true)));
    initMenuNavs(slot);

    const heading = card?.querySelector('h2')?.textContent ?? '';
    label.textContent = `${variation} · ${heading}`;
    preview.dataset.variation = variation ?? '';
    preview.dataset.placement = previewPlacement(variation ?? '', isMobile());
    preview.dataset.open = 'true';
    preview.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(fitPreview);
  };

  const dismiss = () => {
    preview.dataset.open = 'false';
    preview.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    slot.replaceChildren();
  };

  root.querySelectorAll<HTMLButtonElement>('[data-viewport-toggle]').forEach((button) => {
    button.addEventListener('click', () => setViewport(button.dataset.viewportToggle === 'mobile' ? 'mobile' : 'desktop'));
  });

  root.querySelectorAll<HTMLButtonElement>('[data-preview-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => open(trigger));
  });

  close.addEventListener('click', dismiss);
  preview.addEventListener('click', (event) => {
    if (event.target === preview || (event.target as HTMLElement).closest('[data-menu-preview-bg]')) dismiss();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && preview.dataset.open === 'true') dismiss();
  });
  window.addEventListener('resize', () => {
    if (preview.dataset.open === 'true') {
      preview.dataset.placement = previewPlacement(preview.dataset.variation ?? '', isMobile());
      fitPreview();
    }
    fitCards();
  });

  setViewport(window.innerWidth < 640 ? 'mobile' : 'desktop');
  schedulePreload();
};
