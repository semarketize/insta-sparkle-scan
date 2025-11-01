import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Sparkles, Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useApp } from '@/context/AppContext';
import logoAvaliagram from '@/assets/logo_branca_avaliagram.webp';

interface HeaderProps {
  onStartEvaluation?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onStartEvaluation }) => {
  const { user, coinsBalance } = useApp();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartClick = () => {
    setMobileMenuOpen(false);
    if (onStartEvaluation) {
      onStartEvaluation();
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <img 
            src={logoAvaliagram} 
            alt="Avaliagram Logo" 
            className="h-10 md:h-12 cursor-pointer"
            onClick={() => navigate('/')}
          />
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#beneficios" 
              onClick={(e) => { e.preventDefault(); scrollToSection('beneficios'); }}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Benefícios
            </a>
            <a 
              href="#como-funciona" 
              onClick={(e) => { e.preventDefault(); scrollToSection('como-funciona'); }}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Como Funciona
            </a>
            <a 
              href="#precos" 
              onClick={(e) => { e.preventDefault(); scrollToSection('precos'); }}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Preços
            </a>
          </nav>
          
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/auth')}
                >
                  Login
                </Button>
                <Button 
                  className="bg-gradient-button text-white"
                  onClick={handleStartClick}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Começar Análise
                </Button>
              </>
            ) : (
              <>
                <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1.5">
                  <Coins className="h-4 w-4 text-primary" />
                  <span className="font-semibold">{coinsBalance}</span>
                </Badge>
                <Button 
                  className="bg-gradient-button text-white"
                  onClick={() => navigate('/dashboard')}
                >
                  Meu Painel
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="flex md:hidden items-center gap-2">
            {user && (
              <Badge variant="secondary" className="text-xs flex items-center gap-1">
                <Coins className="h-3 w-3" />
                {coinsBalance}
              </Badge>
            )}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-6 mt-8">
                  <a 
                    href="#beneficios" 
                    onClick={(e) => { e.preventDefault(); scrollToSection('beneficios'); }}
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    Benefícios
                  </a>
                  <a 
                    href="#como-funciona" 
                    onClick={(e) => { e.preventDefault(); scrollToSection('como-funciona'); }}
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    Como Funciona
                  </a>
                  <a 
                    href="#precos" 
                    onClick={(e) => { e.preventDefault(); scrollToSection('precos'); }}
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    Preços
                  </a>
                  
                  <div className="border-t pt-6 flex flex-col gap-3">
                    {!user ? (
                      <>
                        <Button 
                          variant="outline" 
                          onClick={() => { setMobileMenuOpen(false); navigate('/auth'); }}
                        >
                          Login
                        </Button>
                        <Button 
                          className="bg-gradient-button text-white"
                          onClick={handleStartClick}
                        >
                          <Sparkles className="mr-2 h-4 w-4" />
                          Começar Análise
                        </Button>
                      </>
                    ) : (
                      <Button 
                        className="bg-gradient-button text-white"
                        onClick={() => { setMobileMenuOpen(false); navigate('/dashboard'); }}
                      >
                        Meu Painel
                      </Button>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
