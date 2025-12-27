import { Instagram, Mail, MessageCircle } from 'lucide-react';
import logo from '@/assets/logo_branca_avaliagram.webp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card/50 border-t border-border/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <img 
              src={logo} 
              alt="Avaliagram" 
              className="h-8 mb-4"
            />
            <p className="text-muted-foreground text-sm max-w-md">
              Transforme seu perfil do Instagram com análises profissionais baseadas em IA. 
              Receba insights detalhados e recomendações personalizadas para crescer.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('beneficios')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Benefícios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('como-funciona')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Como Funciona
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('precos')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Preços
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('faq')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Perguntas Frequentes
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://instagram.com/avaliagram" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <Instagram className="h-4 w-4" />
                  @avaliagram
                </a>
              </li>
              <li>
                <a 
                  href="mailto:contato@avaliagram.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <Mail className="h-4 w-4" />
                  contato@avaliagram.com
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-border/50 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} Avaliagram. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a 
                href="/termos" 
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Termos de Uso
              </a>
              <a 
                href="/privacidade" 
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Política de Privacidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
