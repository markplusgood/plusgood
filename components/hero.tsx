import { Button } from '@/components/ui/button';
import { Translations } from '@/lib/translations';

interface HeroProps {
  translations: Translations;
}

export function Hero({ translations }: HeroProps) {
  return (
    <section className="relative h-screen w-full flex items-end justify-end overflow-hidden">
      {/* Background for unicorn.studio interactive element */}
      <div 
        id="unicorn-studio-background"
        className="absolute inset-0 z-0 bg-gradient-to-br from-background via-background to-muted/20"
        aria-label="Interactive background element placeholder"
      >
        {/* This div will contain the unicorn.studio interactive background */}
        {/* It sits behind all other content */}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="flex justify-end">
          <div className="text-right max-w-2xl lg:max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight tracking-tight">
              {translations.hero.headline}
            </h1>
            <div className="mt-8">
              <Button size="lg" className="text-lg px-8 py-6 h-auto">
                {translations.hero.talkToMe}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-8 left-8 z-10">
        <div className="w-2 h-16 bg-primary/20 rounded-full"></div>
      </div>
      <div className="absolute top-1/2 left-1/4 z-10">
        <div className="w-3 h-3 bg-accent rounded-full opacity-60"></div>
      </div>
      <div className="absolute top-1/3 right-1/4 z-10">
        <div className="w-2 h-2 bg-primary/40 rounded-full"></div>
      </div>
    </section>
  );
}
