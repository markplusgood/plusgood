export const locales = ['en', 'ru', 'nonverbal'] as const;
export type Locale = typeof locales[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  nonverbal: '🎭'
};

export const localeUrls: Record<Locale, string> = {
  en: '/',
  ru: '/ru',
  nonverbal: '/nonverbal-version'
};

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
