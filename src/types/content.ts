import type { CollectionEntry } from 'astro:content';

export type PageData = CollectionEntry<'pages'>['data'];
export type ChromeData = CollectionEntry<'chrome'>['data'];
export type HeaderData = ChromeData['header'];
export type FooterData = ChromeData['footer'];
