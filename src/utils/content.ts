import { getEntry } from 'astro:content';
import type { ChromeData, PageData } from '@/types/content';

export const getChrome = async (): Promise<ChromeData> => {
  const entry = await getEntry('chrome', 'main');
  if (!entry) throw new Error('Contenuto chrome non trovato');
  return entry.data;
};

export const getHome = async (): Promise<PageData> => {
  const entry = await getEntry('pages', 'home');
  if (!entry) throw new Error('Contenuto home non trovato');
  return entry.data;
};
