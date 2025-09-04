'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Translations } from '@/lib/translations';
import { ChevronUp, Mail, MessageCircle, Github, Linkedin, Twitter } from 'lucide-react';

interface FooterProps {
  translations: Translations;
}

export function Footer({ translations }: FooterProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Mail, href: 'mailto:contact@plusgood.ai', label: 'Email' },
    { icon: MessageCircle, href: 'https://t.me/plusgood', label: 'Telegram' },
    { icon: Github, href: 'https://github.com/plusgood', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/plusgood', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/plusgood', label: 'X (Twitter)' },
  ];

  return (
    <footer className="relative bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">+</span>
              </div>
              <span className="text-lg font-bold text-foreground">PlusGood</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Tailored AI solutions, for good.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent rounded-lg"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PlusGood. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="flex items-center space-x-2"
            >
              <ChevronUp className="w-4 h-4" />
              <span>{translations.footer.goUp}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Contact Button */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
          <DrawerTrigger asChild>
            <Button 
              size="lg" 
              className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {translations.footer.contact}
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Get in Touch</DrawerTitle>
              </DrawerHeader>
              <div className="p-4 space-y-4">
                <p className="text-muted-foreground text-center">
                  Ready to discuss your AI project? Let's talk!
                </p>
                <div className="space-y-3">
                  <a
                    href="mailto:contact@plusgood.ai"
                    className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span>contact@plusgood.ai</span>
                  </a>
                  <a
                    href="https://t.me/plusgood"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </footer>
  );
}
