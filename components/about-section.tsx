import { Translations } from '@/lib/translations';

interface AboutSectionProps {
  translations: Translations;
}

export function AboutSection({ translations }: AboutSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8">
          {translations.about.title}
        </h2>
        <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
          {translations.about.content}
        </p>
      </div>
    </section>
  );
}
