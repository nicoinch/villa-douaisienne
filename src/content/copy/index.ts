import { en } from './en';
import { fr } from './fr';
import { nl } from './nl';
import type { Copy, Locale } from './types';

export const copy: Record<Locale, Copy> = { fr, en, nl };

export const AIRBNB_URL = 'https://www.airbnb.fr/rooms/1541381013615493270';

export const ALL_LOCALES: Locale[] = ['fr', 'en', 'nl'];

export function localeHref(locale: Locale, path = '/'): string {
  if (locale === 'fr') return path;
  return `/${locale}${path === '/' ? '' : path}`;
}

export type { Copy, Locale };
