import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Coins, LogOut, User, Globe, LayoutDashboard, CheckSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import logo from '@/assets/logo_branca_avaliagram.webp';
import { Language } from '@/lib/translations';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from '@/components/ui/dropdown-menu';

const languages = [
  { value: 'pt-BR' as Language, label: '🇧🇷 PT', flag: '🇧🇷' },
  { value: 'en' as Language, label: '🇺🇸 EN', flag: '🇺🇸' },
  { value: 'es' as Language, label: '🇪🇸 ES', flag: '🇪🇸' },
];

export const UnifiedHeader = () => {
  const { profile, coinsBalance, language, setLanguage, user } = useApp();
  const { signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: 'Erro ao sair',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white shadow-elegant">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src={logo} 
              alt="Avaliagram" 
              className="h-10 cursor-pointer hover:opacity-90 transition-opacity" 
              onClick={() => navigate(user ? '/dashboard' : '/')}
            />
            
            {user && (
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Coins className="h-5 w-5 text-yellow-300" />
                <span className="font-bold">{coinsBalance}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-32 bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 transition-smooth font-semibold">
                <Globe className="w-4 h-4 mr-2" />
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

            {!user ? (
              <Button 
                variant="ghost" 
                onClick={() => navigate('/auth')}
                className="font-semibold text-white hover:bg-white/20"
              >
                {language === 'pt-BR' ? 'Entrar' : language === 'en' ? 'Login' : 'Entrar'}
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:bg-white/20">
                    <Avatar>
                      <AvatarImage src={profile?.avatar_url || undefined} />
                      <AvatarFallback className="bg-white text-primary">
                        {profile?.username?.charAt(0).toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{profile?.full_name || profile?.username}</p>
                      <p className="text-xs text-muted-foreground">@{profile?.username}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/checklist')}>
                    <CheckSquare className="mr-2 h-4 w-4" />
                    Checklist
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    navigate('/#precos');
                    setTimeout(() => {
                      document.getElementById('precos')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}>
                    <Coins className="mr-2 h-4 w-4" />
                    Comprar Coins
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <Globe className="mr-2 h-4 w-4" />
                      Idioma
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      {languages.map((lang) => (
                        <DropdownMenuItem 
                          key={lang.value} 
                          onClick={() => setLanguage(lang.value)}
                          className={language === lang.value ? 'bg-primary/10' : ''}
                        >
                          {lang.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
