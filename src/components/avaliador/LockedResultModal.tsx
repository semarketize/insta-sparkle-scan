import { Sparkles, X, Check } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { openCheckout } from '@/lib/checkout-config';

interface LockedResultModalProps {
  overallScore: number;
  onClose?: () => void;
}

const benefits = [
  '8 categorias analisadas por IA',
  'Ações priorizadas por impacto',
  'Checklist exclusivo de crescimento',
];

export const LockedResultModal: React.FC<LockedResultModalProps> = ({
  overallScore,
  onClose
}) => {
  const handleCheckout = () => {
    if (onClose) onClose();
    openCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <Card className="bg-zinc-900 border border-zinc-800 shadow-2xl">
          <CardHeader className="text-center pb-4 space-y-4 relative pt-8">
            {onClose && (
              <button 
                onClick={onClose}
                className="absolute right-4 top-4 text-zinc-500 hover:text-zinc-300 transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            
            <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">
                Sua Análise Está Pronta!
              </h2>
              
              <p className="text-sm text-zinc-400 max-w-xs mx-auto">
                Descobrimos os pontos críticos que estão travando seu alcance
              </p>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6 pt-2">
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/50"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-zinc-300">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="bg-zinc-800/30 rounded-lg p-4 border border-zinc-700/50">
              <p className="text-sm text-zinc-400 text-center">
                <span className="font-medium text-zinc-300">+1.200 criadores</span> já melhoraram seus perfis
              </p>
            </div>

            <Button 
              size="lg" 
              className="w-full bg-white text-zinc-900 hover:bg-zinc-100 h-12 text-base font-semibold transition-colors" 
              onClick={handleCheckout}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Desbloquear Análise Agora
            </Button>

            <div className="pt-2 border-t border-zinc-800">
              <a 
                href="/auth" 
                className="block text-center text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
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
