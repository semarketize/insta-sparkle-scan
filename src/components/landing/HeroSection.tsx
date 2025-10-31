import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  onStartEvaluation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartEvaluation }) => {
  const navigate = useNavigate();
  const { user } = useApp();

  return (
    <section className="relative py-16 md:py-24 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-6">
            <span className="bg-gradient-button text-primary-foreground px-6 py-2 rounded-full text-sm font-bold">
              🎁 Ganhe 3 Análises Grátis ao Criar sua Conta
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Descubra os Ajustes{' '}
            <span className="text-gradient-primary">"Invisíveis"</span>
            {' '}que vão fazer o seu Instagram atrair 10x mais clientes
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Receba uma análise profissional do seu perfil em segundos e descubra exatamente o que está impedindo você de conquistar mais clientes pelo Instagram
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              className="bg-gradient-button text-primary-foreground px-8 py-6 text-lg font-bold shadow-elegant hover:shadow-glow transition-smooth"
              onClick={onStartEvaluation}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Analisar Meu Perfil Grátis
            </Button>

            {!user && (
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-lg"
                onClick={() => navigate('/auth')}
              >
                Criar Conta
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span>Análise em 30 segundos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <span>100% Personalizada</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔒</span>
              <span>Dados Seguros</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
