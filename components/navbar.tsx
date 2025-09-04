'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Locale, localeNames, localeUrls } from '@/lib/i18n';
import { Translations } from '@/lib/translations';
import { ThemeToggle } from '@/components/theme-toggle';
import { LocaleSwitcher } from '@/components/locale-switcher';

interface NavbarProps {
  locale: Locale;
  translations: Translations;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ locale, translations, onLocaleChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold text-foreground">Mark PlusGood</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/about"
              className="text-foreground/80 hover:text-accent transition-colors"
            >
              {translations.nav.about}
            </Link>
            <Link
              href="/services"
              className="text-foreground/80 hover:text-accent transition-colors"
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
            <LocaleSwitcher
              locale={locale}
              translations={translations}
              onLocaleChange={onLocaleChange}
            />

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
                className="block px-3 py-2 text-foreground/80 hover:text-accent hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {translations.nav.about}
              </Link>
              <Link
                href="/services"
                className="block px-3 py-2 text-foreground/80 hover:text-accent hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {translations.nav.services}
              </Link>
              <Button asChild className="w-full mt-2">
                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  {translations.nav.talkToMe}
                </Link>
              </Button>

              {/* Mobile Locale Switcher */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="px-3 py-2 text-sm text-foreground/60">
                  {translations.nav.language || 'Language'}
                </div>
                <div className="space-y-1">
                  {Object.entries(localeNames).map(([code, name]) => {
                    const isActive = code === locale;
                    const display = code === 'en' ? '🇺🇸 English' :
                      code === 'ru' ? '🇷🇺 Русский' :
                        '✨ Nonverbal';

                    return (
                      <button
                        key={code}
                        onClick={() => {
                          onLocaleChange(code as Locale);
                          setIsMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left rounded-md transition-colors ${isActive
                          ? 'bg-accent text-accent-foreground'
                          : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                          }`}
                      >
                        {display}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
