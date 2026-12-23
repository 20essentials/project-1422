/**
 * Los controles de esta galería son <button type="button"> y no <a href="#">:
 * representan estados seleccionables dentro de la página, no navegación a otra URL.
 * Usar anclas con href="#" provocaría un salto de scroll al inicio al hacer click
 * y comunicaría semánticamente un enlace donde solo hay una acción de selección.
 *
 * El "tab follow" de cada variación es su propio background seleccionado: un
 * elemento detrás de los botones (z-0, los botones van encima en z-10) que
 * cubre el 100% del ancho y alto del ítem y se desliza al hacer hover/click.
 * La caja se mide con offsetLeft/Top/Width/Height para no deformar el indicador
 * cuando el botón usa rotate o scale (getBoundingClientRect devuelve el AABB).
 */
const GEOMETRY_PROPS: Record<string, string> = {
    'border-shape': 'none',
    'corner-shape': 'round',
    'border-radius': '0px',
    'clip-path': 'none',
    rotate: 'none',
    scale: 'none',
    translate: 'none',
    'transform-origin': '50% 50%',
  };

  const PAINT_PROPS = [
    'background-color',
    'background-image',
    'border-width',
    'border-style',
    'border-color',
    'box-shadow',
    'backdrop-filter',
    'filter',
  ];

  const syncProps = (target: HTMLElement, el: HTMLElement, props: Record<string, string>) => {
    const style = getComputedStyle(target);
    for (const [prop, fallback] of Object.entries(props)) {
      const value = style.getPropertyValue(prop);
      if (value && value !== fallback) {
        el.style.setProperty(prop, value);
      } else {
        el.style.removeProperty(prop);
      }
    }
  };

  const syncPaint = (
    target: HTMLElement,
    el: HTMLElement,
    includeBackground: boolean,
    snapshot?: Record<string, string>,
  ) => {
    const style = snapshot ? null : getComputedStyle(target);
    for (const prop of PAINT_PROPS) {
      if (!includeBackground && prop.startsWith('background')) continue;
      const value = snapshot ? snapshot[prop] : style?.getPropertyValue(prop);
      if (value && value !== 'none' && value !== 'rgba(0, 0, 0, 0)' && value !== '0px') {
        el.style.setProperty(prop, value);
      }
    }
  };

  const measure = (nav: HTMLElement, target: HTMLElement) => {
    if (target.offsetParent === nav) {
      return {
        left: target.offsetLeft,
        top: target.offsetTop,
        width: target.offsetWidth,
        height: target.offsetHeight,
      };
    }
    const navRect = nav.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    return {
      left: rect.left - navRect.left - nav.clientLeft,
      top: rect.top - navRect.top - nav.clientTop,
      width: rect.width,
      height: rect.height,
    };
  };

  const syncResizers = new Map<HTMLElement, () => void>();
  const initializedNavs = new WeakSet<HTMLElement>();

  export const initMenuNavs = (root: ParentNode): void => {
    root.querySelectorAll<HTMLElement>('nav[data-menu-nav]').forEach((nav) => {
      if (!initializedNavs.has(nav)) initNav(nav);
    });
  };

  const initNav = (nav: HTMLElement) => {
    initializedNavs.add(nav);
    const buttons = Array.from(nav.querySelectorAll<HTMLButtonElement>(':scope > button')).filter(
      (button) => !button.querySelector('svg'),
    );
    if (!buttons.length) return;

    let selected = nav.querySelector<HTMLButtonElement>('button[data-active="true"]') ?? buttons[0];
    selected.dataset.active = 'true';
    const inactive = buttons.find((button) => button !== selected);
    const activeClass = selected.className;
    const inactiveClass = inactive?.className;
    const existingIndicator = nav.querySelector<HTMLElement>('[data-tab-indicator]');

    const activeStyle = getComputedStyle(selected);
    const inactiveBg = inactive ? getComputedStyle(inactive).backgroundColor : activeStyle.backgroundColor;
    const hasSelectedBackground =
      existingIndicator !== null ||
      (activeStyle.backgroundColor !== inactiveBg && activeStyle.backgroundColor !== 'rgba(0, 0, 0, 0)');

    const paintSnapshots = new Map<HTMLElement, Record<string, string>>();
    buttons.forEach((button) => {
      const style = getComputedStyle(button);
      paintSnapshots.set(button, Object.fromEntries(PAINT_PROPS.map((prop) => [prop, style.getPropertyValue(prop)])));
    });

    let background: HTMLElement | null = existingIndicator;
    let activeColor = '';
    let inactiveColor = '';

    if (hasSelectedBackground) {
      activeColor = activeStyle.color;
      inactiveColor = inactive ? getComputedStyle(inactive).color : activeColor;

      if (!background) {
        background = document.createElement('span');
        background.className = 'menu-lab-selected-bg';
        background.setAttribute('aria-hidden', 'true');
        background.style.boxSizing = 'border-box';
        background.style.position = 'absolute';
        background.style.left = '0';
        background.style.top = '0';
        background.style.zIndex = '0';
        background.style.pointerEvents = 'none';
        background.style.transition =
          'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), width 0.3s cubic-bezier(0.22, 1, 0.36, 1), height 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, border-shape 0.3s cubic-bezier(0.22, 1, 0.36, 1), corner-shape 0.3s ease, border-radius 0.3s ease, clip-path 0.3s ease, rotate 0.3s ease, scale 0.3s ease';
        nav.insertBefore(background, nav.firstChild);
      }

      if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
      buttons.forEach((button) => {
        if (getComputedStyle(button).position === 'static') button.style.position = 'relative';
        button.style.zIndex = '1';
        if (!existingIndicator) {
          button.style.backgroundColor = 'transparent';
          button.style.backgroundImage = 'none';
        }
        button.style.color = button === selected ? activeColor : inactiveColor;
      });
    }

    const place = (target: HTMLElement) => {
      if (!background) return;
      const box = measure(nav, target);
      const style = getComputedStyle(target);
      const shaped = style.getPropertyValue('border-shape') !== 'none' || style.getPropertyValue('clip-path') !== 'none';

      background.style.width = `${box.width}px`;
      background.style.height = `${box.height}px`;
      background.style.transform = `translate(${box.left}px, ${box.top}px)`;
      background.style.opacity = '1';
      syncProps(target, background, GEOMETRY_PROPS);
      if (!existingIndicator || shaped) {
        syncPaint(target, background, !existingIndicator, paintSnapshots.get(target));
      }
    };

    const paint = (button: HTMLButtonElement) => {
      if (!hasSelectedBackground) return;
      buttons.forEach((item) => {
        item.style.color = item === button ? activeColor : inactiveColor;
      });
    };

    const setHover = (button: HTMLButtonElement) => {
      if (background) {
        if (existingIndicator) {
          buttons.forEach((item) => delete item.dataset.current);
          button.dataset.current = 'true';
        }
        paint(button);
        place(button);
      }
    };

    const resetHover = () => {
      if (background) {
        if (existingIndicator) buttons.forEach((item) => delete item.dataset.current);
        paint(selected);
        place(selected);
      }
    };

    buttons.forEach((button) => {
      button.addEventListener('pointerenter', () => setHover(button));
      button.addEventListener('focus', () => setHover(button));
      button.addEventListener('click', () => {
        if (button !== selected) {
          if (!hasSelectedBackground && inactiveClass !== undefined && activeClass !== inactiveClass) {
            selected.className = inactiveClass;
            button.className = activeClass;
          }
          delete selected.dataset.active;
          selected = button;
          selected.dataset.active = 'true';
        }
        setHover(selected);
      });
    });

    nav.addEventListener('pointerleave', resetHover);
    nav.addEventListener('focusout', (event) => {
      if (!nav.contains(event.relatedTarget as Node | null)) resetHover();
    });

    syncResizers.set(nav, () => place(selected));
    requestAnimationFrame(() => place(selected));
  };

export const initMenuLab = (): void => {
  if (typeof window === 'undefined') return;
  const root = document.querySelector<HTMLElement>('[data-menu-lab]');
  if (!root) return;

  const initialized = new WeakSet<HTMLElement>();
  const cards = root.querySelectorAll<HTMLElement>('[data-menu-card]');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          delete card.dataset.outView;
          card.dispatchEvent(new Event('menu-card-visible', { bubbles: true }));
          if (!initialized.has(card)) {
            initialized.add(card);
            card.querySelectorAll<HTMLElement>('nav[data-menu-nav]').forEach(initNav);
          }
        } else {
          card.dataset.outView = 'true';
        }
      }
    },
    { rootMargin: '320px 0px' },
  );

  cards.forEach((card) => observer.observe(card));
  if (!cards.length) root.querySelectorAll<HTMLElement>('nav[data-menu-nav]').forEach(initNav);

  window.addEventListener('resize', () => {
    for (const [nav, sync] of syncResizers) {
      if (!nav.closest('[data-menu-card]')?.hasAttribute('data-out-view')) sync();
    }
  });

  const spotlight = root.querySelector<HTMLElement>('#v16-spotlight');
  if (spotlight) {
    const glow = spotlight.querySelector<HTMLElement>('[data-spotlight-glow]');
    spotlight.addEventListener('pointermove', (event) => {
      const rect = spotlight.getBoundingClientRect();
      spotlight.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      spotlight.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      if (glow) glow.style.opacity = '1';
    });
    spotlight.addEventListener('pointerleave', () => {
      if (glow) glow.style.opacity = '0';
    });
  }
};
