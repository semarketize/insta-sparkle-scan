import { Lock, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ScoreCircle } from './ScoreCircle';
import { motion } from 'framer-motion';

interface LockedResultModalProps {
  overallScore: number;
}

export const LockedResultModal: React.FC<LockedResultModalProps> = ({ overallScore }) => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl">
          <CardHeader className="text-center pb-4 space-y-2">
            <div className="w-12 h-12 mx-auto bg-gradient-button rounded-full flex items-center justify-center">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold">🔒 Resultado Pronto!</h2>
            <p className="text-sm text-muted-foreground">
              Sua análise está completa, mas você precisa de coins para visualizar o resultado completo
            </p>
          </CardHeader>
          
          <CardContent className="space-y-4 pt-0">
            <div className="flex justify-center -mt-2">
              <div className="scale-90">
                <ScoreCircle score={overallScore} />
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-3 border border-primary/20">
              <p className="font-semibold text-sm mb-2 text-center">O que está incluso na análise:</p>
              <ul className="space-y-1.5 text-xs">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Análise completa de 8 categorias do seu perfil</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Feedback personalizado e acionável</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Ações prioritárias ranqueadas por impacto</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Histórico salvo permanentemente</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <Button 
                size="default"
                className="w-full bg-gradient-button text-white h-11"
                onClick={() => {
                  navigate('/#precos');
                  setTimeout(() => {
                    document.getElementById('precos')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Ver Planos de Coins
              </Button>

              <Button 
                variant="outline" 
                size="default"
                className="w-full h-11"
                onClick={() => navigate('/auth')}
              >
                Já tem conta? Fazer Login
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground pt-1">
              💎 Cada análise custa apenas 1 coin
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
