import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '@/lib/translations';
import { mockChecklistItems } from '@/lib/mockData';

interface ChecklistItem {
  id: number;
  category: string;
  title: { [key in Language]: string };
  description: { [key in Language]: string };
  steps: { [key in Language]: string[] };
  importance: string;
  order: number;
  isCompleted?: boolean;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['pt-BR'];
  checklistItems: ChecklistItem[];
  toggleChecklistItem: (id: number) => void;
  checklistProgress: {
    completed: number;
    total: number;
    percentage: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt-BR');
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);

  // Load checklist from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('checklistItems');
    if (stored) {
      setChecklistItems(JSON.parse(stored));
    } else {
      const items = mockChecklistItems.map(item => ({ ...item, isCompleted: false }));
      setChecklistItems(items);
      localStorage.setItem('checklistItems', JSON.stringify(items));
    }
  }, []);

  // Load language from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('language');
    if (stored && (stored === 'pt-BR' || stored === 'en' || stored === 'es')) {
      setLanguage(stored as Language);
    }
  }, []);

  // Save language to localStorage
  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const toggleChecklistItem = (id: number) => {
    const updated = checklistItems.map(item =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setChecklistItems(updated);
    localStorage.setItem('checklistItems', JSON.stringify(updated));
  };

  const checklistProgress = {
    completed: checklistItems.filter(item => item.isCompleted).length,
    total: checklistItems.length,
    percentage: Math.round((checklistItems.filter(item => item.isCompleted).length / checklistItems.length) * 100)
  };

  const t = translations[language];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t,
        checklistItems,
        toggleChecklistItem,
        checklistProgress
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
