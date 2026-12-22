export const $$ = <T extends Element = HTMLElement>(
  el: string,
  root: ParentNode = document,
): T[] => [...root.querySelectorAll<T>(el)];

export const baseUrl = (path: string) => {
  const base = import.meta.env.BASE_URL ?? '/';
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
