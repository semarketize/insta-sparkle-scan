import { Card, CardContent } from '@/components/ui/card';
import { Target, TrendingUp, Zap, Users, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    icon: Target,
    title: 'Análise Profunda',
    description: 'Avaliação detalhada de 6 categorias essenciais do seu perfil'
  },
  {
    icon: TrendingUp,
    title: 'Ações Prioritárias',
    description: 'Descubra exatamente o que fazer primeiro para resultados rápidos'
  },
  {
    icon: Zap,
    title: 'Resultados Imediatos',
    description: 'Análise completa em menos de 30 segundos'
  },
  {
    icon: Users,
    title: 'Foco em Conversão',
    description: 'Recomendações focadas em atrair e converter clientes'
  },
  {
    icon: Award,
    title: 'Baseado em Dados',
    description: 'Análise fundamentada nas melhores práticas do mercado'
  },
  {
    icon: Clock,
    title: 'Histórico Completo',
    description: 'Acompanhe sua evolução ao longo do tempo'
  }
];

export const BenefitsSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Por que usar o Avaliagram?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A ferramenta mais completa para transformar seu Instagram em uma máquina de atrair clientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-card-glass border-primary/20 hover:border-primary/50 transition-all hover:shadow-elegant">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-gradient-button rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
