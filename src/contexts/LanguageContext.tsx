import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'sw';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    'app.name': 'HustleAI',
    'app.tagline': 'Your business assistant',
    'nav.dashboard': 'Home',
    'nav.bookkeeping': 'Accounts',
    'nav.pricing': 'Pricing',
    'nav.marketing': 'Marketing',
    'nav.credit': 'Credit',
    
    // Dashboard
    'dashboard.welcome': 'Welcome, Mama Grace! 👋',
    'dashboard.subtitle': 'Your business is doing well today. Here\'s your daily summary.',
    'dashboard.sales.up': 'Sales are up 12% from yesterday',
    'dashboard.today.sales': 'Today\'s Sales',
    'dashboard.customers': 'Customers',
    'dashboard.products': 'Products Sold',
    'dashboard.week': 'This Week',
    'dashboard.ai.insights': 'AI Recommendations',
    'dashboard.recent.sales': 'Recent Sales',
    'dashboard.view.all': 'View all',
    
    // Bookkeeping
    'bookkeeping.title': 'Business Accounts',
    'bookkeeping.subtitle': 'Track your sales and expenses easily',
    'bookkeeping.total.sales': 'Total Sales',
    'bookkeeping.expenses': 'Expenses',
    'bookkeeping.profit': 'Profit',
    'bookkeeping.quick.entry': 'Quick Sales Entry',
    'bookkeeping.voice.sales': 'Voice Sales',
    'bookkeeping.listening': 'Listening...',
    'bookkeeping.today.activities': 'Today\'s Activities',
    
    // Pricing
    'pricing.title': 'Price Advisor',
    'pricing.subtitle': 'AI helps you find the right prices for your products',
    'pricing.search': 'Search products...',
    'pricing.your.products': 'Your Products',
    'pricing.ai.recommendation': 'AI Recommendation',
    'pricing.suggested.price': 'Suggested price for',
    'pricing.confidence': 'Confidence',
    'pricing.high': 'High',
    'pricing.medium': 'Medium',
    'pricing.market.data': 'Market Data',
    'pricing.wholesale': 'Wholesale Price',
    'pricing.retail': 'Retail Price',
    'pricing.season': 'Season',
    
    // Marketing
    'marketing.title': 'Marketing Assistant',
    'marketing.subtitle': 'AI creates great ads for your business',
    'marketing.choose.type': 'Choose Ad Type',
    'marketing.poster': 'Ad Poster',
    'marketing.whatsapp': 'WhatsApp Message',
    'marketing.social': 'Social Media Post',
    'marketing.product.info': 'Product Information',
    'marketing.product.name': 'Product Name',
    'marketing.price': 'Price',
    'marketing.description': 'Additional Description',
    'marketing.generate': 'Generate Ad',
    'marketing.generating': 'Generating...',
    'marketing.your.ad': 'Your Ad',
    'marketing.examples': 'Ad Examples',
    
    // Credit
    'credit.title': 'Loans & Credit',
    'credit.subtitle': 'Check your loan eligibility and get business loans',
    'credit.score': 'Your Credit Score',
    'credit.excellent': 'Excellent',
    'credit.good': 'Good',
    'credit.needs.improvement': 'Needs Improvement',
    'credit.eligible.loans': 'Eligible Loans',
    'credit.view.loans': 'View Loans',
    'credit.hide': 'Hide',
    'credit.recommended': 'Recommended',
    'credit.apply.now': 'Apply Now',
    'credit.interest': 'Interest',
    'credit.period': 'Period',
    'credit.approval': 'Approval',
    'credit.requirements': 'Requirements:',
    
    // AI Assistant
    'ai.assistant': 'AI Assistant',
    'ai.online': 'Online • Speaks English',
    'ai.placeholder': 'Type your question here... (English or Kiswahili)',
    'ai.stop.recording': 'Stop Recording',
    'ai.start.speaking': 'Start Speaking',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.export': 'Export',
    'common.copy': 'Copy',
    'common.share': 'Share',
    'common.download': 'Download'
  },
  sw: {
    // Header
    'app.name': 'HustleAI',
    'app.tagline': 'Msaidizi wako wa biashara',
    'nav.dashboard': 'Nyumbani',
    'nav.bookkeeping': 'Hesabu',
    'nav.pricing': 'Bei',
    'nav.marketing': 'Uuzaji',
    'nav.credit': 'Mkopo',
    
    // Dashboard
    'dashboard.welcome': 'Karibu, Mama Grace! 👋',
    'dashboard.subtitle': 'Biashara yako inaendelea vizuri leo. Hapa kuna muhtasari wa siku yako.',
    'dashboard.sales.up': 'Mauzo yamepanda 12% kuliko jana',
    'dashboard.today.sales': 'Mauzo ya Leo',
    'dashboard.customers': 'Wateja',
    'dashboard.products': 'Bidhaa Zinazouzwa',
    'dashboard.week': 'Wiki Hii',
    'dashboard.ai.insights': 'Mapendekezo ya AI',
    'dashboard.recent.sales': 'Mauzo ya Hivi Karibuni',
    'dashboard.view.all': 'Ona yote',
    
    // Bookkeeping
    'bookkeeping.title': 'Hesabu za Biashara',
    'bookkeeping.subtitle': 'Fuatilia mauzo na matumizi yako kwa urahisi',
    'bookkeeping.total.sales': 'Jumla ya Mauzo',
    'bookkeeping.expenses': 'Matumizi',
    'bookkeeping.profit': 'Faida',
    'bookkeeping.quick.entry': 'Ongeza Mauzo Haraka',
    'bookkeeping.voice.sales': 'Sema Mauzo',
    'bookkeeping.listening': 'Inasikiliza...',
    'bookkeeping.today.activities': 'Shughuli za Leo',
    
    // Pricing
    'pricing.title': 'Mshauri wa Bei',
    'pricing.subtitle': 'AI inakusaidia kupata bei nzuri za bidhaa zako',
    'pricing.search': 'Tafuta bidhaa...',
    'pricing.your.products': 'Bidhaa Zako',
    'pricing.ai.recommendation': 'Mapendekezo ya AI',
    'pricing.suggested.price': 'Bei inayopendekezwa kwa',
    'pricing.confidence': 'Uhakika',
    'pricing.high': 'Juu',
    'pricing.medium': 'Wastani',
    'pricing.market.data': 'Taarifa za Soko',
    'pricing.wholesale': 'Bei ya Jumla',
    'pricing.retail': 'Bei ya Rejareja',
    'pricing.season': 'Msimu',
    
    // Marketing
    'marketing.title': 'Msaidizi wa Uuzaji',
    'marketing.subtitle': 'AI inatengeneza matangazo mazuri kwa biashara yako',
    'marketing.choose.type': 'Chagua Aina ya Tangazo',
    'marketing.poster': 'Poster ya Tangazo',
    'marketing.whatsapp': 'Ujumbe wa WhatsApp',
    'marketing.social': 'Social Media Post',
    'marketing.product.info': 'Taarifa za Bidhaa',
    'marketing.product.name': 'Jina la Bidhaa',
    'marketing.price': 'Bei',
    'marketing.description': 'Maelezo ya Ziada',
    'marketing.generate': 'Tengeneza Tangazo',
    'marketing.generating': 'Inatengeneza...',
    'marketing.your.ad': 'Tangazo Lako',
    'marketing.examples': 'Mifano ya Matangazo',
    
    // Credit
    'credit.title': 'Mkopo na Mikopo',
    'credit.subtitle': 'Angalia unaostahili mkopo na pata mikopo ya biashara',
    'credit.score': 'Credit Score Yako',
    'credit.excellent': 'Nzuri Sana',
    'credit.good': 'Nzuri',
    'credit.needs.improvement': 'Inahitaji Kuboresha',
    'credit.eligible.loans': 'Mikopo Unayostahili',
    'credit.view.loans': 'Ona Mikopo',
    'credit.hide': 'Ficha',
    'credit.recommended': 'Inapendekezwa',
    'credit.apply.now': 'Omba Sasa',
    'credit.interest': 'Riba',
    'credit.period': 'Muda',
    'credit.approval': 'Idhini',
    'credit.requirements': 'Mahitaji:',
    
    // AI Assistant
    'ai.assistant': 'Msaidizi wa AI',
    'ai.online': 'Uko online • Anaongea Kiswahili',
    'ai.placeholder': 'Andika swali lako hapa... (Kiswahili au Kingereza)',
    'ai.stop.recording': 'Acha Kurekodi',
    'ai.start.speaking': 'Anza Kuongea',
    
    // Common
    'common.loading': 'Inapakia...',
    'common.save': 'Hifadhi',
    'common.cancel': 'Ghairi',
    'common.close': 'Funga',
    'common.export': 'Export',
    'common.copy': 'Nakili',
    'common.share': 'Shiriki',
    'common.download': 'Pakua'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('sw');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}