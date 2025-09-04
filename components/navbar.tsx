'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Locale, localeNames, localeUrls } from '@/lib/i18n';
import { Translations } from '@/lib/translations';
import { ThemeToggle } from '@/components/theme-toggle';

interface NavbarProps {
  locale: Locale;
  translations: Translations;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ locale, translations, onLocaleChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLocaleChange = (newLocale: string) => {
    if (newLocale !== locale) {
      onLocaleChange(newLocale as Locale);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">+</span>
            </div>
            <span className="text-xl font-bold text-foreground">PlusGood</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/about"
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              {translations.nav.about}
            </Link>
            <Link
              href="/services"
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              {translations.nav.services}
            </Link>
            <Button asChild>
              <Link href="/contact">
                {translations.nav.talkToMe}
              </Link>
            </Button>
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Locale Switcher */}
            <Select value={locale} onValueChange={handleLocaleChange}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(localeNames).map(([code, name]) => (
                  <SelectItem key={code} value={code}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/about"
                className="block px-3 py-2 text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {translations.nav.about}
              </Link>
              <Link
                href="/services"
                className="block px-3 py-2 text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {translations.nav.services}
              </Link>
              <Button asChild className="w-full mt-2">
                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  {translations.nav.talkToMe}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
