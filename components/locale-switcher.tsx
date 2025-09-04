'use client';

import { useState, useEffect } from 'react';
import ReactCountryFlag from 'react-country-flag';
import { Locale, localeNames, localeUrls } from '@/lib/i18n';
import { Translations } from '@/lib/translations';

interface LocaleSwitcherProps {
    locale: Locale;
    translations: Translations;
    onLocaleChange: (locale: Locale) => void;
}

export function LocaleSwitcher({ locale, translations, onLocaleChange }: LocaleSwitcherProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
    const [supportsEmojis, setSupportsEmojis] = useState(false);

    useEffect(() => {
        // Check emoji support on client side
        // Check emoji support using a simple test
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.font = '16px Arial';
            const text = '🇺🇸';
            const metrics = ctx.measureText(text);
            // If the width is very small, emojis are not supported
            setSupportsEmojis(metrics.width > 10);
        } else {
            setSupportsEmojis(false);
        }
    }, []);

    const handleMouseEnter = () => {
        if (timeoutId) {
            clearTimeout(timeoutId);
            setTimeoutId(null);
        }
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        const id = setTimeout(() => setIsHovered(false), 100);
        setTimeoutId(id);
    };

    const handleLocaleChange = (newLocale: Locale) => {
        if (newLocale !== locale) {
            onLocaleChange(newLocale);
        }
    };

    const getLocaleDisplay = (code: Locale) => {
        switch (code) {
            case 'en':
                return {
                    name: 'English',
                    icon: supportsEmojis ? '🇺🇸' : null,
                    countryCode: 'US'
                };
            case 'ru':
                return {
                    name: 'Русский',
                    icon: supportsEmojis ? '🇷🇺' : null,
                    countryCode: 'RU'
                };
            case 'nonverbal':
                return {
                    name: 'Nonverbal',
                    icon: supportsEmojis ? '✨' : null,
                    countryCode: null
                };
            default:
                return {
                    name: localeNames[code],
                    icon: supportsEmojis ? '🌐' : null,
                    countryCode: null
                };
        }
    };

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Language Icon */}
            <button className="p-2 hover:bg-accent rounded-md transition-colors">
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 512 512"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-foreground"
                    fill="currentColor"
                >
                    <title>Language</title>
                    <path d="M478.33,433.6l-90-218a22,22,0,0,0-40.67,0l-90,218a22,22,0,1,0,40.67,16.79L316.66,406H419.33l18.33,44.39A22,22,0,0,0,458,464a22,22,0,0,0,20.32-30.4ZM334.83,362,368,281.65,401.17,362Z" />
                    <path d="M267.84,342.92a22,22,0,0,0-4.89-30.7c-.2-.15-15-11.13-36.49-34.73,39.65-53.68,62.11-114.75,71.27-143.49H330a22,22,0,0,0,0-44H214V70a22,22,0,0,0-44,0V90H54a22,22,0,0,0,0,44H251.25c-9.52,26.95-27.05,69.5-53.79,108.36-31.41-41.68-43.08-68.65-43.17-68.87a22,22,0,0,0-40.58,17c.58,1.38,14.55,34.23,52.86,83.93.92,1.19,1.83,2.35,2.74,3.51-39.24,44.35-77.74,71.86-93.85,80.74a22,22,0,1,0,21.07,38.63c2.16-1.18,48.6-26.89,101.63-85.59,22.52,24.08,38,35.44,38.93,36.1a22,22,0,0,0,30.75-4.9Z" />
                </svg>
            </button>

            {/* Hover Dropdown */}
            {isHovered && (
                <div
                    className="absolute right-0 top-full mt-1 w-48 bg-background/80 backdrop-blur-md border border-border rounded-md shadow-lg z-50"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="py-2">
                        {Object.entries(localeNames).map(([code, name]) => {
                            const display = getLocaleDisplay(code as Locale);
                            const isActive = code === locale;

                            return (
                                <button
                                    key={code}
                                    onClick={() => handleLocaleChange(code as Locale)}
                                    className="w-full px-4 py-2 text-left hover:text-accent transition-colors flex items-center space-x-3 text-foreground"
                                >
                                    <span className="text-lg">
                                        {display.icon ? (
                                            display.icon
                                        ) : display.countryCode ? (
                                            <ReactCountryFlag
                                                countryCode={display.countryCode}
                                                svg
                                                style={{
                                                    width: '1.2em',
                                                    height: '1.2em'
                                                }}
                                            />
                                        ) : null}
                                    </span>
                                    <span className="text-sm font-medium">{display.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
