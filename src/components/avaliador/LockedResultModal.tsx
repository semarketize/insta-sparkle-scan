import { Lock, Gift } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">🎉 Seu perfil foi analisado!</h2>
            <p className="text-muted-foreground">
              Sua pontuação geral está abaixo, mas você precisa criar uma conta para ver a análise completa
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <ScoreCircle score={overallScore} />
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 text-center">
              <p className="font-semibold text-lg mb-2">Para ver a análise completa:</p>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>✓ Feedback detalhado de cada categoria</li>
                <li>✓ Ações prioritárias personalizadas</li>
                <li>✓ Histórico de todas as análises</li>
                <li>✓ Comparações ao longo do tempo</li>
              </ul>
            </div>

            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full bg-gradient-button text-white"
                onClick={() => navigate('/auth')}
              >
                <Gift className="mr-2 h-5 w-5" />
                Criar Conta Grátis (Ganhe 3 Análises)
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
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
