import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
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
import logoAvaliagram from '@/assets/logo_branca_avaliagram.webp';

const languages = [
  { value: 'pt-BR' as Language, label: '🇧🇷 PT', flag: '🇧🇷' },
  { value: 'en' as Language, label: '🇺🇸 EN', flag: '🇺🇸' },
  { value: 'es' as Language, label: '🇪🇸 ES', flag: '🇪🇸' },
];

export const Header = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <img 
            src={logoAvaliagram} 
            alt="Avaliagram Logo" 
            className="h-10 md:h-12 cursor-pointer"
            onClick={() => navigate('/')}
          />
          
          <div className="flex items-center gap-3">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-32 bg-background border-2 border-primary/40 shadow-elegant hover:shadow-glow transition-smooth font-semibold">
                <Globe className="w-4 h-4 mr-2 text-primary" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-background border-2 border-primary/20 shadow-xl z-[100]">
                {languages.map((lang) => (
                  <SelectItem 
                    key={lang.value} 
                    value={lang.value}
                    className="cursor-pointer hover:bg-primary/10 focus:bg-primary/20 font-medium"
                  >
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="ghost" 
              onClick={() => navigate('/auth')}
              className="font-semibold"
            >
              {language === 'pt-BR' ? 'Entrar' : language === 'en' ? 'Login' : 'Entrar'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
