import { Locale } from './i18n';

export interface Translations {
  nav: {
    about: string;
    services: string;
    talkToMe: string;
    language: string;
  };
  hero: {
    headline: string;
    talkToMe: string;
  };
  services: {
    title: string;
    items: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
  };
  about: {
    title: string;
    content: string;
  };
  footer: {
    goUp: string;
    contact: string;
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      talkToMe: 'Talk to me',
      language: 'Language',
    },
    hero: {
      headline: 'Tailored AI solutions, for good.',
      talkToMe: 'Talk to me',
    },
    services: {
      title: 'Services',
      items: [
        {
          title: 'AI Strategy Consulting',
          description: 'Strategic planning and implementation of AI solutions for your business needs.',
          icon: '🤖',
        },
        {
          title: 'Custom AI Development',
          description: 'Tailored AI applications and systems built specifically for your requirements.',
          icon: '⚙️',
        },
        {
          title: 'AI Integration',
          description: 'Seamless integration of AI technologies into your existing infrastructure.',
          icon: '🔗',
        },
        {
          title: 'AI Training & Support',
          description: 'Comprehensive training and ongoing support for your AI initiatives.',
          icon: '📚',
        },
      ],
    },
    about: {
      title: 'About',
      content: 'I specialize in creating innovative AI solutions that drive positive change. With years of experience in artificial intelligence and machine learning, I help businesses and organizations leverage cutting-edge technology to solve complex problems and achieve their goals.',
    },
    footer: {
      goUp: 'Go up',
      contact: 'Contact',
    },
  },
  ru: {
    nav: {
      about: 'О нас',
      services: 'Услуги',
      talkToMe: 'Поговорить со мной',
      language: 'Язык',
    },
    hero: {
      headline: 'Индивидуальные ИИ решения, для добра.',
      talkToMe: 'Поговорить со мной',
    },
    services: {
      title: 'Услуги',
      items: [
        {
          title: 'Консультации по ИИ стратегии',
          description: 'Стратегическое планирование и внедрение ИИ решений для ваших бизнес-потребностей.',
          icon: '🤖',
        },
        {
          title: 'Разработка ИИ на заказ',
          description: 'Индивидуальные ИИ приложения и системы, созданные специально под ваши требования.',
          icon: '⚙️',
        },
        {
          title: 'Интеграция ИИ',
          description: 'Безупречная интеграция ИИ технологий в вашу существующую инфраструктуру.',
          icon: '🔗',
        },
        {
          title: 'Обучение и поддержка ИИ',
          description: 'Комплексное обучение и постоянная поддержка ваших ИИ инициатив.',
          icon: '📚',
        },
      ],
    },
    about: {
      title: 'О нас',
      content: 'Я специализируюсь на создании инновационных ИИ решений, которые способствуют позитивным изменениям. Имея многолетний опыт в области искусственного интеллекта и машинного обучения, я помогаю бизнесу и организациям использовать передовые технологии для решения сложных задач и достижения их целей.',
    },
    footer: {
      goUp: 'Наверх',
      contact: 'Контакты',
    },
  },
  nonverbal: {
    nav: {
      about: '🎭',
      services: '🎭',
      talkToMe: '🎭',
      language: '🎭',
    },
    hero: {
      headline: '🎭',
      talkToMe: '🎭',
    },
    services: {
      title: '🎭',
      items: [
        {
          title: '🎭',
          description: '🎭',
          icon: '🎭',
        },
        {
          title: '🎭',
          description: '🎭',
          icon: '🎭',
        },
        {
          title: '🎭',
          description: '🎭',
          icon: '🎭',
        },
        {
          title: '🎭',
          description: '🎭',
          icon: '🎭',
        },
      ],
    },
    about: {
      title: '🎭',
      content: '🎭',
    },
    footer: {
      goUp: '🎭',
      contact: '🎭',
    },
  },
};
