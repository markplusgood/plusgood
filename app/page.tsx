'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { ServicesCarousel } from '@/components/services-carousel';
import { AboutSection } from '@/components/about-section';
import { Footer } from '@/components/footer';
import { defaultLocale, isValidLocale } from '@/lib/i18n';
import { translations } from '@/lib/translations';

export default function HomePage() {
  const [locale, setLocale] = useState(defaultLocale);

  // Handle locale change
  const handleLocaleChange = (newLocale: string) => {
    if (isValidLocale(newLocale)) {
      setLocale(newLocale);
      // Here you could also update the URL or store in localStorage
    }
  };

  // Get current translations
  const currentTranslations = translations[locale];

  return (
    <main className="min-h-screen">
      <Navbar 
        locale={locale} 
        translations={currentTranslations}
        onLocaleChange={handleLocaleChange}
      />
      <Hero translations={currentTranslations} />
      <ServicesCarousel translations={currentTranslations} />
      <AboutSection translations={currentTranslations} />
      <Footer translations={currentTranslations} />
    </main>
  );
}
