import { Sparkles, X } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { openCheckout } from '@/lib/checkout-config';

interface LockedResultModalProps {
  overallScore: number;
  onClose?: () => void;
}

export const LockedResultModal: React.FC<LockedResultModalProps> = ({
  overallScore,
  onClose
}) => {
  const handleCheckout = () => {
    if (onClose) onClose();
    openCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl border-2 border-primary/20 bg-gradient-to-b from-background to-background/95">
          <CardHeader className="text-center pb-4 space-y-3 relative">
            {onClose && (
              <button 
                onClick={onClose}
                className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            
            <div className="w-16 h-16 mx-auto bg-gradient-button rounded-full flex items-center justify-center shadow-glow">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">
              🎯 Sua Análise Está Pronta!
            </h2>
            
            <p className="text-base text-foreground/80 max-w-sm mx-auto">
              Descobrimos os pontos críticos que estão travando seu alcance
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6 pt-2">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-primary">
                <span className="text-primary font-bold text-lg mt-0.5 flex-shrink-0">✓</span>
                <span className="text-sm font-medium">8 categorias analisadas por IA</span>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-primary">
                <span className="text-primary font-bold text-lg mt-0.5 flex-shrink-0">✓</span>
                <span className="text-sm font-medium">Ações priorizadas por impacto</span>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-primary">
                <span className="text-primary font-bold text-lg mt-0.5 flex-shrink-0">✓</span>
                <span className="text-sm font-medium">Checklist exclusivo de crescimento</span>
              </div>
            </div>

            <div className="text-center py-2">
              <p className="text-sm text-muted-foreground">
                👥 <span className="font-semibold text-foreground">+1.200 criadores</span> já melhoraram seus perfis
              </p>
            </div>

            <Button 
              size="lg" 
              className="w-full bg-gradient-button text-white h-12 text-base font-bold shadow-elegant hover:shadow-glow transition-all hover:scale-105" 
              onClick={handleCheckout}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              🚀 Desbloquear Análise Agora
            </Button>

            <div className="text-center">
              <a 
                href="/auth" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
              >
                Já tem conta? Entrar
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};