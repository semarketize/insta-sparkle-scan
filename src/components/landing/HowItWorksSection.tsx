import { Card, CardContent } from '@/components/ui/card';
import { Upload, Search, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: Upload,
    title: 'Envie sua foto',
    description: 'Tire uma screenshot do seu perfil do Instagram e faça o upload'
  },
  {
    icon: Search,
    title: 'Análise Instantânea',
    description: 'Nossa IA avalia 6 categorias essenciais do seu perfil em segundos'
  },
  {
    icon: Target,
    title: 'Receba Recomendações',
    description: 'Obtenha ações prioritárias personalizadas para melhorar seu perfil'
  }
];

export const HowItWorksSection = () => {
  return (
    <section className="py-16 px-4 bg-glass">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Como funciona?
          </h2>
          <p className="text-lg text-muted-foreground">
            Simples, rápido e eficiente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <Card className="h-full bg-card-glass border-primary/20">
                <CardContent className="pt-6 text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 bg-gradient-button rounded-full flex items-center justify-center">
                      <step.icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="text-4xl text-primary">→</div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
