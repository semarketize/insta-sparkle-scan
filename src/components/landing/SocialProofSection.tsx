import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Maria Silva',
    role: 'Coach de Emagrecimento',
    content: 'Depois de implementar as recomendações, aumentei meu engajamento em 300% e comecei a fechar vendas direto pelo Instagram!',
    rating: 5
  },
  {
    name: 'João Santos',
    role: 'Consultor de Marketing',
    content: 'A análise me mostrou erros que eu nem sabia que estava cometendo. Em 2 semanas já tinha dobrado meus seguidores qualificados.',
    rating: 5
  },
  {
    name: 'Ana Costa',
    role: 'Designer de Interiores',
    content: 'Ferramenta incrível! Me ajudou a entender como otimizar meu perfil para atrair exatamente o tipo de cliente que eu quero.',
    rating: 5
  }
];

const stats = [
  { value: '10.000+', label: 'Perfis Analisados' },
  { value: '4.9/5', label: 'Avaliação Média' },
  { value: '98%', label: 'Satisfação' }
];

export const SocialProofSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Resultados como esses abaixo podem ser os seus
          </h2>
          <p className="text-lg text-muted-foreground">
            Veja o que nossos usuários estão dizendo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-card-glass border-primary/20">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
