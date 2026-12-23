/**
 * Los controles de esta galería son <button type="button"> y no <a href="#">:
 * representan estados seleccionables dentro de la página, no navegación a otra URL.
 * Usar anclas con href="#" provocaría un salto de scroll al inicio al hacer click
 * y comunicaría semánticamente un enlace donde solo hay una acción de selección.
 *
 * El "tab follow" de cada variación es su propio background seleccionado: un
 * elemento detrás de los botones (z-0, los botones van encima en z-10) que
 * cubre el 100% del ancho y alto del ítem y se desliza al hacer hover/click.
 * Se toma el color y radio de la variación desde su propio botón activo, así
 * cada menú conserva su estética sin indicadores inyectados ni estilos globales.
 */
export const initMenuLab = (): void => {
  if (typeof window === 'undefined') return;
  const root = document.querySelector<HTMLElement>('[data-menu-lab]');
  if (!root) return;

  const syncShape = (target: HTMLElement, el: HTMLElement) => {
    const style = getComputedStyle(target);
    const borderShape = style.getPropertyValue('border-shape');
    if (borderShape && borderShape !== 'none') {
      el.style.setProperty('border-shape', borderShape);
    } else {
      el.style.removeProperty('border-shape');
    }

    const cornerShape = style.getPropertyValue('corner-shape');
    if (cornerShape && cornerShape !== 'round') {
      el.style.setProperty('corner-shape', cornerShape);
    } else {
      el.style.removeProperty('corner-shape');
    }

    const rotate = style.getPropertyValue('rotate');
    if (rotate && rotate !== 'none') {
      el.style.setProperty('rotate', rotate);
    } else {
      el.style.removeProperty('rotate');
    }
  };

  const place = (nav: HTMLElement, target: HTMLElement, el: HTMLElement) => {
    const navRect = nav.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    el.style.width = `${rect.width}px`;
    el.style.height = `${rect.height}px`;
    el.style.transform = `translate(${rect.left - navRect.left - nav.clientLeft}px, ${rect.top - navRect.top - nav.clientTop}px)`;
    el.style.opacity = '1';
    syncShape(target, el);
  };

  root.querySelectorAll<HTMLElement>('nav[data-menu-nav]').forEach((nav) => {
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
        background.style.backgroundColor = activeStyle.backgroundColor;
        background.style.borderRadius = activeStyle.borderRadius;
        background.style.position = 'absolute';
        background.style.left = '0';
        background.style.top = '0';
        background.style.zIndex = '0';
        background.style.pointerEvents = 'none';
        background.style.transition =
          'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), width 0.3s cubic-bezier(0.22, 1, 0.36, 1), height 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, border-shape 0.3s cubic-bezier(0.22, 1, 0.36, 1), corner-shape 0.3s ease, rotate 0.3s ease';
        nav.insertBefore(background, nav.firstChild);
      }

      if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
      buttons.forEach((button) => {
        if (getComputedStyle(button).position === 'static') button.style.position = 'relative';
        button.style.zIndex = '1';
        if (!existingIndicator) button.style.backgroundColor = 'transparent';
        button.style.color = button === selected ? activeColor : inactiveColor;
      });
    }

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
        place(nav, button, background);
      }
    };

    const resetHover = () => {
      if (background) {
        if (existingIndicator) buttons.forEach((item) => delete item.dataset.current);
        paint(selected);
        place(nav, selected, background);
      }
    };

    const sync = () => {
      if (background) place(nav, selected, background);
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
    window.addEventListener('resize', sync);
    requestAnimationFrame(sync);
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
