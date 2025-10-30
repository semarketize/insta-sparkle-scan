import { Globe } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { Language } from '@/lib/translations';

const languages = [
  { value: 'pt-BR' as Language, label: '🇧🇷 PT', flag: '🇧🇷' },
  { value: 'en' as Language, label: '🇺🇸 EN', flag: '🇺🇸' },
  { value: 'es' as Language, label: '🇪🇸 ES', flag: '🇪🇸' },
];

export const LanguageSelector = () => {
  const { language, setLanguage } = useApp();

  return (
    <div className="fixed top-6 right-6 z-50">
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger className="w-32 bg-white border-2 border-purple-400 shadow-elegant hover:shadow-glow transition-smooth text-card-foreground font-semibold">
          <Globe className="w-4 h-4 mr-2 text-primary" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-white border-2 border-purple-200 shadow-xl z-[100]">
          {languages.map((lang) => (
            <SelectItem 
              key={lang.value} 
              value={lang.value}
              className="cursor-pointer hover:bg-purple-50 focus:bg-purple-100 font-medium"
            >
              {lang.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
