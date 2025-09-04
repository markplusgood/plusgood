'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { ServicesCarousel } from '@/components/services-carousel';
import { AboutSection } from '@/components/about-section';
import { Footer } from '@/components/footer';
import { translations } from '@/lib/translations';

export default function RussianPage() {
  const [locale, setLocale] = useState('ru');

  // Handle locale change
  const handleLocaleChange = (newLocale: string) => {
    setLocale(newLocale);
  };

  // Get current translations
  const currentTranslations = translations[locale as keyof typeof translations];

  return (
    <main className="min-h-screen">
      <Navbar 
        locale={locale as any} 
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
