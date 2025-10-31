import { Card, CardContent } from '@/components/ui/card';
import { Shield, Clock, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const guarantees = [
  {
    icon: Shield,
    title: 'Garantia de 30 dias',
    description: '100% livre de risco. Se não gostar, devolvemos seu investimento'
  },
  {
    icon: Clock,
    title: 'Análise Instantânea',
    description: 'Resultados em menos de 30 segundos, sem complicação'
  },
  {
    icon: Lock,
    title: 'Dados Protegidos',
    description: 'Suas informações são criptografadas e totalmente seguras'
  }
];

export const GuaranteeSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={guarantee.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-card-glass border-primary/20 text-center">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-gradient-button rounded-full flex items-center justify-center mx-auto mb-4">
                    <guarantee.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{guarantee.title}</h3>
                  <p className="text-muted-foreground">{guarantee.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
