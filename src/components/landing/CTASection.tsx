import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTASectionProps {
  onStartEvaluation: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onStartEvaluation }) => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-button border-none shadow-elegant">
            <CardContent className="pt-12 pb-12 text-center">
              <div className="mb-6">
                <span className="inline-block bg-accent text-accent-foreground px-6 py-2 rounded-full text-sm font-bold mb-6">
                  🎉 Oferta Exclusiva
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                Quantos novos clientes você está perdendo?
              </h2>

              <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                A cada dia que passa sem otimizar seu perfil, você perde oportunidades valiosas de conquistar novos clientes
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Button
                  size="lg"
                  className="bg-foreground text-background px-12 py-6 text-lg font-bold hover:scale-105 transition-transform"
                  onClick={onStartEvaluation}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Começar Análise Grátis Agora
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span>100% Gratuito</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  <span>Resultados em 30s</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎁</span>
                  <span>3 Análises Grátis</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
