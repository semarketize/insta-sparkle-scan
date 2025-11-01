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
      >
        <Card className="max-w-md w-full shadow-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-button rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">🔒 Resultado Pronto!</h2>
            <p className="text-muted-foreground">
              Sua análise está completa, mas você precisa de coins para visualizar o resultado completo
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <ScoreCircle score={overallScore} />
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20">
              <p className="font-semibold text-lg mb-3 text-center">O que está incluso na análise:</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Análise completa de 8 categorias do seu perfil</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Feedback personalizado e acionável</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Ações prioritárias ranqueadas por impacto</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span>Histórico salvo permanentemente</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full bg-gradient-button text-white"
                onClick={() => navigate('/coins')}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ver Planos de Coins
              </Button>

              <Button 
                variant="outline" 
                size="lg"
                className="w-full"
                onClick={() => navigate('/auth')}
              >
                Já tem conta? Fazer Login
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              💎 Cada análise custa apenas 1 coin
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
