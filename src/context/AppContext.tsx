import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { Language, translations } from '@/lib/translations';
import { mockChecklistItems } from '@/lib/mockData';
import { supabase } from '@/integrations/supabase/client';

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

interface Profile {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  coins_balance: number;
  created_at: string;
  updated_at: string;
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
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  coinsBalance: number;
  isLoading: boolean;
  refreshProfile: () => Promise<void>;
  refreshCoinsBalance: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt-BR');
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [coinsBalance, setCoinsBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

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

  // Set up auth state listener
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          setTimeout(() => {
            refreshProfile();
          }, 0);
        } else {
          setProfile(null);
          setCoinsBalance(0);
          setIsLoading(false);
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        refreshProfile();
      } else {
        setIsLoading(false);
      }
    });

    return () => subscription.unsubscribe();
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

  const refreshProfile = async () => {
    const currentUser = user || (await supabase.auth.getUser()).data.user;
    if (!currentUser) {
      setIsLoading(false);
      return;
    }
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .single();

      if (error) throw error;
      
      setProfile(data);
      setCoinsBalance(data.coins_balance);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshCoinsBalance = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('coins_balance')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      setCoinsBalance(data.coins_balance);
    } catch (error) {
      console.error('Error fetching coins balance:', error);
    }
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
        checklistProgress,
        user,
        session,
        profile,
        coinsBalance,
        isLoading,
        refreshProfile,
        refreshCoinsBalance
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
