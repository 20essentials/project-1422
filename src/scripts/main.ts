import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initScene, type SceneController } from '@/scripts/scene';
import { prefersReducedMotion, $$ } from '@/utils/functions';

const revealReducedMotion = () => {
  ['#main-header', '#content', '#main-title', '#main-description'].forEach((selector) => {
    const element = document.querySelector<HTMLElement>(selector);
    if (!element) return;
    element.style.opacity = '1';
    element.style.visibility = 'visible';
  });

  $$('.words-splitted').forEach((element) => {
    element.style.opacity = '1';
    element.style.visibility = 'visible';
  });
};

const setupMobileMenu = () => {
  const header = document.querySelector<HTMLElement>('#main-header');
  const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle');
  const menu = document.querySelector<HTMLElement>('#mobile-menu');
  if (!header || !toggle || !menu) return;

  const setOpen = (open: boolean) => {
    header.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(header.dataset.open !== 'true'));
  menu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setOpen(false);
  });
};

const setupMenuAnchors = () => {
  const nav = document.querySelector<HTMLElement>('[data-menu-nav]');
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const sections = links
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((section): section is HTMLElement => section !== null);
  if (!sections.length) return;

  const setActive = (id: string) => {
    links.forEach((link) => {
      const active = link.hash === `#${id}`;
      if (active) {
        link.dataset.active = 'true';
      } else {
        delete link.dataset.active;
      }
      link.classList.toggle('text-white', active);
      link.classList.toggle('text-white/55', !active);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: '-35% 0px -35% 0px', threshold: [0, 0.25, 0.5] },
  );

  sections.forEach((section) => observer.observe(section));
  window.addEventListener('pagehide', () => observer.disconnect(), { once: true });
};

export const initSite = () => {
  if (typeof window === 'undefined') return;

  setupMobileMenu();
  setupMenuAnchors();

  if (prefersReducedMotion()) {
    revealReducedMotion();
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText);

  const cleanups: Array<() => void> = [];
  const isMobile = window.innerWidth <= 768;

  let lenis: Lenis | null = null;
  try {
    lenis = new Lenis({ smoothWheel: true, lerp: 0.1, touchMultiplier: 2 });
  } catch {
    lenis = null;
  }

  if (lenis) {
    const activeLenis = lenis;
    const onScroll = () => ScrollTrigger.update();
    activeLenis.on('scroll', onScroll);
    const tick = (time: number) => activeLenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    activeLenis.scrollTo(0, { immediate: true });
    cleanups.push(() => {
      gsap.ticker.remove(tick);
      activeLenis.off('scroll', onScroll);
      activeLenis.destroy();
    });
  }

  $$<HTMLAnchorElement>('a[href^="#"]:not(.has-dropdown a)').forEach((link) => {
    const handler = (event: Event) => {
      event.preventDefault();
      if (!link.hash) return;
      if (lenis) {
        lenis.scrollTo(link.hash, { duration: 1.5 });
      } else {
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    link.addEventListener('click', handler);
    cleanups.push(() => link.removeEventListener('click', handler));
  });

  $$<HTMLElement>('.strip').forEach((strip) => {
    const duration = Number(strip.dataset.duration ?? 30);
    const direction = strip.dataset.direction;
    const frames = [0, -25];
    if (direction) frames.reverse();
    const speed = { value: 1 };

    strip.innerHTML += strip.innerHTML + strip.innerHTML + strip.innerHTML;

    const marquee = gsap.to(strip, {
      keyframes: { xPercent: frames, ease: 'none', easeEach: 'none' },
      duration,
      repeat: -1,
      ease: 'none',
    });

    const speedTween = gsap.to(speed, {
      value: 0.15,
      paused: true,
      onUpdate: () => marquee.timeScale(speed.value),
      ease: 'power3.out',
      duration: 0.5,
    });

    const enter = () => speedTween.play();
    const leave = () => speedTween.reverse();
    strip.addEventListener('mouseenter', enter);
    strip.addEventListener('mouseleave', leave);
    cleanups.push(() => {
      marquee.kill();
      speedTween.kill();
      strip.removeEventListener('mouseenter', enter);
      strip.removeEventListener('mouseleave', leave);
    });
  });

  let scene: SceneController | null = null;
  let sceneReady = false;
  let loaderDone = false;
  let introStarted = false;
  const counterState = { value: 0 };
  let counterTween: gsap.core.Tween | null = null;

  const tryStartIntro = () => {
    if (introStarted || !loaderDone || !sceneReady) return;
    introStarted = true;
    startIntro();
  };

  const updateCounter = (percent: number) => {
    counterTween?.kill();
    counterTween = gsap.to(counterState, {
      value: percent,
      duration: 1,
      ease: 'none',
      onUpdate: () => {
        const counter = document.querySelector<HTMLElement>('#counter');
        if (counter) counter.textContent = Math.round(counterState.value).toString();
      },
      onComplete: () => {
        if (percent >= 100) {
          loaderDone = true;
          tryStartIntro();
        }
      },
    });
  };

  const startIntro = () => {
    scene?.startIntro();

    const loader = document.querySelector<HTMLElement>('#loader');
    const title = document.querySelector<HTMLElement>('#main-title');
    const description = document.querySelector<HTMLElement>('#main-description');
    const header = document.querySelector<HTMLElement>('#main-header');

    const timeline = gsap.timeline();

    if (loader) {
      const loaderSplit = new SplitText(loader, { type: 'chars' });
      timeline.to(
        loaderSplit.chars,
        {
          autoAlpha: 0,
          duration: 0.8,
          y: 200,
          ease: 'back.in',
          stagger: { amount: 0.5 },
          onComplete: () => gsap.set(loader, { autoAlpha: 0 }),
        },
        0,
      );
    } else {
      gsap.set('#loader', { autoAlpha: 0 });
    }

    timeline.to('#content', { autoAlpha: 1, duration: 0.5 }, 0.5);

    if (title) {
      const titleSplit = new SplitText(title, {
        type: 'words,lines',
        linesClass: 'overflow-hidden',
        wordsClass: 'inline-block',
      });
      timeline.fromTo(
        titleSplit.words,
        { y: 200, rotate: 15 },
        {
          y: 0,
          rotate: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'Power4.easeOut',
          onStart: () => gsap.set(title, { opacity: 1 }),
        },
        1.75,
      );
    }

    if (description) {
      const descriptionSplit = new SplitText(description, {
        type: 'chars,words',
        wordsClass: 'overflow-hidden',
        charsClass: 'inline-block',
      });
      timeline.fromTo(
        descriptionSplit.chars,
        { y: 50, rotate: 15, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          duration: 0.5,
          opacity: 1,
          stagger: { amount: 0.5 },
          ease: 'Power4.easeOut',
          onStart: () => gsap.set(description, { opacity: 1 }),
        },
        2,
      );
    }

    if (header) {
      timeline.fromTo(
        header,
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, ease: 'Power4.easeOut', duration: 1 },
        2,
      );
    }

    $$<HTMLElement>('.words-splitted').forEach((element) => {
      const amount = Number(element.dataset.amount ?? 0.5);
      const split = new SplitText(element, {
        type: 'chars,words',
        wordsClass: 'overflow-hidden',
      });
      gsap.set(split.chars, { autoAlpha: 0, y: 100 });
      gsap.to(split.chars, {
        y: 0,
        rotate: 0,
        autoAlpha: 1,
        stagger: { amount: amount / 2 },
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: `top ${isMobile ? '60%' : '90%'}`,
          end: () => `+=${(window.innerHeight * (isMobile ? 1 : 1.5)) / 2}px`,
        },
      });
    });
  };

  try {
    scene = initScene({
      onProgress: updateCounter,
      onReady: () => {
        sceneReady = true;
        tryStartIntro();
      },
    });
  } catch {
    scene = null;
  }

  if (!scene) {
    sceneReady = true;
    updateCounter(100);
  }

  const cleanup = () => {
    cleanups.forEach((fn) => fn());
    counterTween?.kill();
    scene?.cleanup();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    gsap.globalTimeline.getChildren(true, true, true).forEach((tween) => tween.kill());
  };

  window.addEventListener('pagehide', cleanup, { once: true });
};
