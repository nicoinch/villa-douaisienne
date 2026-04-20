export type Locale = 'fr' | 'en' | 'nl';

export interface NavLink { href: string; label: string; }
export interface KeyFact { icon: string; label: string; }
export interface AmenityGroup { title: string; items: string[]; }
export interface Persona { title: string; body: string; }
export interface POI { label: string; distance: string; }
export interface GoodToKnowItem { icon: string; title: string; body: string; }
export interface FaqItem { q: string; a: string; }
export interface LegalBlock { heading: string; paragraphs: string[]; }

export interface Copy {
  locale: Locale;
  htmlLang: string;
  meta: { title: string; description: string; ogAlt: string; };
  nav: { brand: string; links: NavLink[]; cta: string; };
  hero: {
    eyebrow: string; title: string; subtitle: string; lead: string;
    primaryCta: string; secondaryCta: string; secondaryHref: string;
  };
  keyFacts: { heading: string; items: KeyFact[]; };
  about: { eyebrow: string; title: string; paragraphs: string[]; bullets: string[]; };
  gallery: {
    eyebrow: string; title: string; intro: string;
    categories: { all: string; bedrooms: string; living: string; kitchen: string; outdoor: string; };
    lightbox: { close: string; next: string; prev: string; };
  };
  amenities: { eyebrow: string; title: string; groups: AmenityGroup[]; };
  personas: { eyebrow: string; title: string; items: Persona[]; };
  location: { eyebrow: string; title: string; intro: string; pois: POI[]; aboutDouai: string; };
  goodToKnow: { eyebrow: string; title: string; items: GoodToKnowItem[]; };
  faq: { eyebrow: string; title: string; intro: string; items: FaqItem[]; };
  reviews: {
    eyebrow: string; title: string; intro: string; seeAll: string;
    quotes: { quote: string; author: string; date: string }[];
  };
  finalCta: { title: string; body: string; cta: string; };
  footer: { tagline: string; legal: string; privacy: string; copyright: string; };
  legal: {
    close: string;
    mentions: { title: string; blocks: LegalBlock[] };
    privacy: { title: string; blocks: LegalBlock[] };
  };
}
