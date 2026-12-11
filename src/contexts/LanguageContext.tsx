import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'ru' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.about': 'О нас',
    'nav.account': 'Аккаунт',
    'nav.signin': 'Войти',
    'nav.signup': 'Регистрация',
    'nav.start': 'Начать',
    
    // Homepage
    'home.hero.title': 'Создавай за выходные, масштабируйся до миллионов',
    'home.hero.subtitle': 'Полнофункциональная платформа для создания современных приложений. От идеи до production за считанные часы, а не недели.',
    'home.hero.cta.primary': 'Начать проект',
    'home.hero.cta.secondary': 'Запросить демо',
    'home.features.title': 'Всё, что нужно для успеха',
    'home.features.subtitle': 'Комплексное решение для разработки, развертывания и масштабирования приложений',
    'home.features.speed.title': 'Молниеносная скорость',
    'home.features.speed.desc': 'Развертывание за секунды, а не минуты. Глобальная CDN для максимальной производительности.',
    'home.features.security.title': 'Безопасность по умолчанию',
    'home.features.security.desc': 'Встроенная аутентификация, RLS и шифрование данных для защиты ваших пользователей.',
    'home.features.database.title': 'Мощная база данных',
    'home.features.database.desc': 'PostgreSQL с real-time подписками и автоматическим масштабированием.',
    'home.features.development.title': 'Простая разработка',
    'home.features.development.desc': 'SDK для популярных языков и фреймворков. TypeScript из коробки.',
    'home.features.team.title': 'Командная работа',
    'home.features.team.desc': 'Инструменты для совместной разработки и управления проектами.',
    'home.features.production.title': 'Готов к production',
    'home.features.production.desc': 'Мониторинг, аналитика и поддержка 24/7 для критически важных приложений.',
    'home.stats.users': 'Активных пользователей',
    'home.stats.uptime': 'Время работы',
    'home.stats.projects': 'Проектов запущено',
    'home.cta.title': 'Готовы начать?',
    'home.cta.subtitle': 'Присоединяйтесь к тысячам разработчиков, которые уже создают с нашей платформой',
    'home.cta.button': 'Создать аккаунт бесплатно',
    
    // About page
    'about.title': 'О нас',
    'about.subtitle': 'Мы создаём инструменты, которые помогают разработчикам воплощать идеи в жизнь быстрее и эффективнее. Наша миссия — сделать разработку доступной каждому.',
    'about.mission.title': 'Наша миссия',
    'about.mission.text1': 'Мы верим, что каждый должен иметь возможность создавать цифровые продукты без ограничений. Наша платформа устраняет технические барьеры и позволяет сосредоточиться на том, что действительно важно — на вашей идее.',
    'about.mission.text2': 'За последние 5 лет мы помогли более чем 100,000 разработчиков и компаний запустить свои проекты. От стартапов до корпораций — все используют нашу платформу для быстрого создания и масштабирования приложений.',
    'about.values.title': 'Наши ценности',
    'about.values.team.title': 'Команда',
    'about.values.team.desc': 'Мы верим в силу коллективного разума и открытого сотрудничества.',
    'about.values.innovation.title': 'Инновации',
    'about.values.innovation.desc': 'Постоянно развиваем технологии для решения сложных задач разработчиков.',
    'about.values.quality.title': 'Качество',
    'about.values.quality.desc': 'Каждая функция тщательно продумана и протестирована перед релизом.',
    'about.values.community.title': 'Сообщество',
    'about.values.community.desc': 'Строим открытую экосистему, где каждый может внести свой вклад.',
    'about.team.title': 'Команда',
    'about.stats.title': 'Цифры, которые говорят сами за себя',
    'about.stats.developers': 'Разработчиков',
    'about.stats.projects': 'Проектов',
    'about.stats.countries': 'Стран',
    'about.stats.support': 'Поддержка',
    
    // Sign in page
    'signin.title': 'Войти',
    'signin.subtitle': 'Добро пожаловать обратно! Войдите в ваш аккаунт',
    'signin.email': 'Электронная почта',
    'signin.password': 'Пароль',
    'signin.remember': 'Запомнить меня',
    'signin.forgot': 'Забыли пароль?',
    'signin.button': 'Войти',
    'signin.signup': 'Нет аккаунта?',
    'signin.signup.link': 'Зарегистрироваться',
    'signin.terms': 'Нажимая "Войти", вы соглашаетесь с нашими',
    'signin.terms.link': 'Условиями использования',
    'signin.privacy.link': 'Политикой конфиденциальности',
    
    // Sign up page
    'signup.title': 'Регистрация',
    'signup.subtitle': 'Создайте аккаунт и начните строить будущее',
    'signup.name': 'Имя',
    'signup.email': 'Электронная почта',
    'signup.password': 'Пароль',
    'signup.button': 'Создать аккаунт',
    'signup.signin': 'Уже есть аккаунт?',
    'signup.signin.link': 'Войти',
    'signup.terms': 'Я соглашаюсь с',
    'signup.terms.link': 'Условиями использования',
    'signup.privacy.link': 'Политикой конфиденциальности',
    'signup.free.title': 'Бесплатно навсегда',
    'signup.free.desc': 'Начните с нашего бесплатного плана. Обновите когда будете готовы.',
    'signup.password.min': 'Минимум 8 символов',
    'signup.password.upper': 'Заглавная буква',
    'signup.password.number': 'Цифра',
    
    // Footer
    'footer.product': 'Продукт',
    'footer.company': 'Компания',
    'footer.support': 'Поддержка',
    'footer.blog': 'Блог',
    'footer.careers': 'Карьера',
    'footer.contact': 'Контакты',
    'footer.help': 'Помощь',
    'footer.status': 'Статус',
    'footer.community': 'Сообщество',
    'footer.docs': 'Документация',
    'footer.description': 'Современная платформа для создания и масштабирования ваших проектов. Быстрая разработка, надёжная инфраструктура.',
    'footer.copyright': 'Все права защищены.',
    'footer.privacy': 'Политика конфиденциальности',
    'footer.terms': 'Условия использования',
    
    // Common
    'common.and': 'и',
    'common.or': 'или',
    // Russian learning page
    'learn.badge': 'Уроки русского языка',
    'learn.title': 'Пространство изучения русского языка',
    'learn.progress': 'Изучено карточек',
    'learn.of': 'из',
    'learn.reset': 'Сбросить прогресс',
    'learn.card': 'Карточка',
    'learn.saved': 'Выучено',
    'learn.markDone': 'Отметить как выученное',
    'learn.unmarkDone': 'Снять отметку',
    'learn.prev': 'Назад',
    'learn.next': 'Далее',
    // Russian learning path (Duolingo style)
    'learn.badge': 'Интерактивный курс',
    'learn.title': 'Путь изучения русского языка',
    'learn.subtitle': 'Проходите уровни по порядку, чтобы открыть новые темы',
    'learn.xp': 'Опыт (XP)',
    'learn.streak': 'Дней подряд',
    'learn.completedStages': 'Пройдено этапов',
    'learn.reset': 'Сбросить прогресс',
    'learn.stage': 'Этап',
    'learn.locked': 'Закрыто — пройдите предыдущий этап',
    'learn.startStage': 'Начать этап',
    'learn.reviewStage': 'Повторить',
    'learn.completedBadge': 'Пройдено',
    'learn.backToPath': 'К карте этапов',
    'learn.stepLearn': 'Изучение',
    'learn.stepQuiz': 'Проверка',
    'learn.listen': 'Прослушать',
    'learn.nextWord': 'Следующее слово',
    'learn.startQuiz': 'Перейти к тесту',
    'learn.quizPrompt': 'Выберите правильный перевод:',
    'learn.checkAnswer': 'Проверить',
    'learn.continue': 'Продолжить',
    'learn.correct': 'Отлично! Правильный ответ.',
    'learn.wrong': 'Неверно. Правильный ответ:',
    'learn.stageCompleteTitle': 'Этап завершён!',
    'learn.stageCompleteDesc': 'Вы заработали +50 XP и открыли следующий этап.',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.account': 'Account',
    'nav.signin': 'Sign In',
    'nav.signup': 'Sign Up',
    'nav.start': 'Get Started',
    
    // Homepage
    'home.hero.title': 'Build in a weekend, scale to millions',
    'home.hero.subtitle': 'A complete platform for building modern applications. From idea to production in hours, not weeks.',
    'home.hero.cta.primary': 'Start Project',
    'home.hero.cta.secondary': 'Request Demo',
    'home.features.title': 'Everything you need to succeed',
    'home.features.subtitle': 'Complete solution for developing, deploying and scaling applications',
    'home.features.speed.title': 'Lightning Fast',
    'home.features.speed.desc': 'Deploy in seconds, not minutes. Global CDN for maximum performance.',
    'home.features.security.title': 'Secure by Default',
    'home.features.security.desc': 'Built-in authentication, RLS and data encryption to protect your users.',
    'home.features.database.title': 'Powerful Database',
    'home.features.database.desc': 'PostgreSQL with real-time subscriptions and automatic scaling.',
    'home.features.development.title': 'Simple Development',
    'home.features.development.desc': 'SDKs for popular languages and frameworks. TypeScript out of the box.',
    'home.features.team.title': 'Team Collaboration',
    'home.features.team.desc': 'Tools for collaborative development and project management.',
    'home.features.production.title': 'Production Ready',
    'home.features.production.desc': 'Monitoring, analytics and 24/7 support for mission-critical applications.',
    'home.stats.users': 'Active Users',
    'home.stats.uptime': 'Uptime',
    'home.stats.projects': 'Projects Launched',
    'home.cta.title': 'Ready to get started?',
    'home.cta.subtitle': 'Join thousands of developers who are already building with our platform',
    'home.cta.button': 'Create Free Account',
    
    // About page
    'about.title': 'About Us',
    'about.subtitle': 'We create tools that help developers bring ideas to life faster and more efficiently. Our mission is to make development accessible to everyone.',
    'about.mission.title': 'Our Mission',
    'about.mission.text1': 'We believe everyone should have the ability to create digital products without limitations. Our platform removes technical barriers and lets you focus on what really matters — your idea.',
    'about.mission.text2': 'Over the past 5 years, we have helped more than 100,000 developers and companies launch their projects. From startups to corporations — everyone uses our platform for rapid application development and scaling.',
    'about.values.title': 'Our Values',
    'about.values.team.title': 'Team',
    'about.values.team.desc': 'We believe in the power of collective intelligence and open collaboration.',
    'about.values.innovation.title': 'Innovation',
    'about.values.innovation.desc': 'Constantly developing technologies to solve complex developer challenges.',
    'about.values.quality.title': 'Quality',
    'about.values.quality.desc': 'Every feature is carefully designed and tested before release.',
    'about.values.community.title': 'Community',
    'about.values.community.desc': 'Building an open ecosystem where everyone can contribute.',
    'about.team.title': 'Team',
    'about.stats.title': 'Numbers that speak for themselves',
    'about.stats.developers': 'Developers',
    'about.stats.projects': 'Projects',
    'about.stats.countries': 'Countries',
    'about.stats.support': 'Support',
    
    // Sign in page
    'signin.title': 'Sign In',
    'signin.subtitle': 'Welcome back! Sign in to your account',
    'signin.email': 'Email',
    'signin.password': 'Password',
    'signin.remember': 'Remember me',
    'signin.forgot': 'Forgot password?',
    'signin.button': 'Sign In',
    'signin.signup': 'Don\'t have an account?',
    'signin.signup.link': 'Sign Up',
    'signin.terms': 'By clicking "Sign In", you agree to our',
    'signin.terms.link': 'Terms of Service',
    'signin.privacy.link': 'Privacy Policy',
    
    // Sign up page
    'signup.title': 'Sign Up',
    'signup.subtitle': 'Create an account and start building the future',
    'signup.name': 'Name',
    'signup.email': 'Email',
    'signup.password': 'Password',
    'signup.button': 'Create Account',
    'signup.signin': 'Already have an account?',
    'signup.signin.link': 'Sign In',
    'signup.terms': 'I agree to the',
    'signup.terms.link': 'Terms of Service',
    'signup.privacy.link': 'Privacy Policy',
    'signup.free.title': 'Free Forever',
    'signup.free.desc': 'Start with our free plan. Upgrade when you\'re ready.',
    'signup.password.min': 'Minimum 8 characters',
    'signup.password.upper': 'Uppercase letter',
    'signup.password.number': 'Number',
    
    // Footer
    'footer.product': 'Product',
    'footer.company': 'Company',
    'footer.support': 'Support',
    'footer.blog': 'Blog',
    'footer.careers': 'Careers',
    'footer.contact': 'Contact',
    'footer.help': 'Help',
    'footer.status': 'Status',
    'footer.community': 'Community',
    'footer.docs': 'Documentation',
    'footer.description': 'Modern platform for creating and scaling your projects. Fast development, reliable infrastructure.',
    'footer.copyright': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    
    // Common
    'common.and': 'and',
    'common.or': 'or',
    // Russian learning page
    'learn.badge': 'Russian Language Lessons',
    'learn.title': 'Russian Language Learning Space',
    'learn.progress': 'Cards completed',
    'learn.of': 'of',
    'learn.reset': 'Reset progress',
    'learn.card': 'Card',
    'learn.saved': 'Completed',
    'learn.markDone': 'Mark as completed',
    'learn.unmarkDone': 'Unmark completed',
    'learn.prev': 'Previous',
    'learn.next': 'Next',
    // Russian learning path (Duolingo style)
    'learn.badge': 'Interactive Course',
    'learn.title': 'Russian Learning Path',
    'learn.subtitle': 'Complete stages in order to unlock new topics',
    'learn.xp': 'Total XP',
    'learn.streak': 'Day Streak',
    'learn.completedStages': 'Stages Done',
    'learn.reset': 'Reset Progress',
    'learn.stage': 'Stage',
    'learn.locked': 'Locked — complete the previous stage',
    'learn.startStage': 'Start Stage',
    'learn.reviewStage': 'Practice Again',
    'learn.completedBadge': 'Completed',
    'learn.backToPath': 'Back to Path',
    'learn.stepLearn': 'Study',
    'learn.stepQuiz': 'Quiz',
    'learn.listen': 'Listen',
    'learn.nextWord': 'Next Word',
    'learn.startQuiz': 'Start Quiz',
    'learn.quizPrompt': 'Choose the correct translation:',
    'learn.checkAnswer': 'Check Answer',
    'learn.continue': 'Continue',
    'learn.correct': 'Great job! Correct answer.',
    'learn.wrong': 'Incorrect. Correct answer:',
    'learn.stageCompleteTitle': 'Stage Completed!',
    'learn.stageCompleteDesc': 'You earned +50 XP and unlocked the next stage.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ru'); // Default to Russian

  const t = (key: string): string => {
    const dictionary = translations[language] as Record<string, string>;
    return dictionary[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
