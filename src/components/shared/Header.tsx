import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import logoAvaliagram from '@/assets/logo_branca_avaliagram.webp';

export const Header = () => {
  const navigate = useNavigate();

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
          
          <Button 
            variant="ghost" 
            onClick={() => navigate('/auth')}
            className="font-semibold"
          >
            Fazer Login
          </Button>
        </div>
      </div>
    </header>
  );
};
