import { CheckSquare, Star, TrendingUp, Target, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';

const features = [
  {
    icon: CheckSquare,
    color: 'from-purple-500 to-purple-600',
    titleKey: 'profile',
    countKey: '5+'
  },
  {
    icon: Star,
    color: 'from-pink-500 to-pink-600',
    titleKey: 'content',
    countKey: '4+'
  },
  {
    icon: TrendingUp,
    color: 'from-blue-500 to-blue-600',
    titleKey: 'reels',
    countKey: '3+'
  },
  {
    icon: Target,
    color: 'from-orange-500 to-orange-600',
    titleKey: 'engagement',
    countKey: '3+'
  },
  {
    icon: Sparkles,
    color: 'from-emerald-500 to-emerald-600',
    titleKey: 'advanced',
    countKey: '3+'
  }
];

export const ChecklistPromo = () => {
  const { t, language, checklistProgress } = useApp();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mb-12"
    >
      <Card className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl p-6 md:p-10 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl"></div>
        
        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold">
                {checklistProgress.completed > 0 
                  ? `${checklistProgress.percentage}% ${t.checklist.completed}`
                  : (language === 'pt-BR' ? 'Novo' : language === 'en' ? 'New' : 'Nuevo')
                }
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              {t.checklist.title}
            </h2>
            
            <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto mb-6">
              {language === 'pt-BR' 
                ? 'Transforme seu Instagram com nosso checklist completo de otimização. Mais de 18 itens práticos organizados por categoria.'
                : language === 'en'
                ? 'Transform your Instagram with our complete optimization checklist. Over 18 practical items organized by category.'
                : 'Transforma tu Instagram con nuestro checklist completo de optimización. Más de 18 elementos prácticos organizados por categoría.'
              }
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.titleKey}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all">
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-sm mb-1">
                    {t.checklist.categories[feature.titleKey as keyof typeof t.checklist.categories]}
                  </h3>
                  <Badge className="bg-white/20 text-white border-white/30 text-xs">
                    {feature.countKey} {language === 'pt-BR' ? 'itens' : language === 'en' ? 'items' : 'elementos'}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold mb-1">18+</div>
              <div className="text-sm text-white/80">
                {language === 'pt-BR' ? 'Itens' : language === 'en' ? 'Items' : 'Elementos'}
              </div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold mb-1">5</div>
              <div className="text-sm text-white/80">
                {language === 'pt-BR' ? 'Categorias' : language === 'en' ? 'Categories' : 'Categorías'}
              </div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold mb-1">100%</div>
              <div className="text-sm text-white/80">
                {language === 'pt-BR' ? 'Grátis' : language === 'en' ? 'Free' : 'Gratis'}
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Button
              size="lg"
              onClick={() => navigate('/checklist')}
              className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 py-6 text-lg shadow-2xl hover:shadow-3xl transition-all"
            >
              <CheckSquare className="w-6 h-6 mr-2" />
              {language === 'pt-BR' 
                ? 'Acessar Checklist Completo'
                : language === 'en'
                ? 'Access Complete Checklist'
                : 'Acceder a Checklist Completo'
              }
              <ArrowRight className="w-6 h-6 ml-2" />
            </Button>
            
            <p className="text-white/70 text-sm mt-4">
              {language === 'pt-BR' 
                ? 'Não precisa fazer a avaliação para usar o checklist'
                : language === 'en'
                ? 'No need to do the evaluation to use the checklist'
                : 'No necesitas hacer la evaluación para usar el checklist'
              }
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
