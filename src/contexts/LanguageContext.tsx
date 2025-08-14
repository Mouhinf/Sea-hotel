import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.rooms': 'Chambres',
    'nav.restaurant': 'Restaurant',
    'nav.services': 'Services',
    'nav.events': 'Événements',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',
    'nav.booking': 'Réservation',
    'hero.title': 'Bienvenue au Sea Hotel NCK',
    'hero.subtitle': 'Découvrez le luxe et l\'hospitalité mauritanienne',
    'hero.cta': 'Réserver maintenant',
    'about.title': 'À propos de nous',
    'rooms.title': 'Nos Chambres & Suites',
    'contact.title': 'Contactez-nous',
    'footer.address': 'Nouakchott, Mauritanie',
    'footer.phone': '+222 XX XX XX XX',
    'footer.email': 'contact@seahotelnck.com',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.rooms': 'Rooms',
    'nav.restaurant': 'Restaurant',
    'nav.services': 'Services',
    'nav.events': 'Events',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.booking': 'Booking',
    'hero.title': 'Welcome to Sea Hotel NCK',
    'hero.subtitle': 'Discover luxury and Mauritanian hospitality',
    'hero.cta': 'Book now',
    'about.title': 'About us',
    'rooms.title': 'Our Rooms & Suites',
    'contact.title': 'Contact us',
    'footer.address': 'Nouakchott, Mauritania',
    'footer.phone': '+222 XX XX XX XX',
    'footer.email': 'contact@seahotelnck.com',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'حولنا',
    'nav.rooms': 'الغرف',
    'nav.restaurant': 'المطعم',
    'nav.services': 'الخدمات',
    'nav.events': 'المناسبات',
    'nav.gallery': 'المعرض',
    'nav.contact': 'اتصل بنا',
    'nav.booking': 'الحجز',
    'hero.title': 'مرحباً بكم في فندق البحر نواكشوط',
    'hero.subtitle': 'اكتشف الفخامة والضيافة الموريتانية',
    'hero.cta': 'احجز الآن',
    'about.title': 'حولنا',
    'rooms.title': 'غرفنا وأجنحتنا',
    'contact.title': 'اتصل بنا',
    'footer.address': 'نواكشوط، موريتانيا',
    'footer.phone': '+222 XX XX XX XX',
    'footer.email': 'contact@seahotelnck.com',
  },
};

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};