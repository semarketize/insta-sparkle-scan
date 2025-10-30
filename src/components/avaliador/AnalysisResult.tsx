import { Trophy, Download, RefreshCw, User, FileText, AtSign, Target, Link, Star, Zap, ArrowRight, CheckSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { mockAnalysisResult } from '@/lib/mockData';
import { ScoreCircle } from './ScoreCircle';
import { CategoryCard } from './CategoryCard';
import { PriorityItem } from './PriorityItem';
import { useNavigate } from 'react-router-dom';

interface AnalysisResultProps {
  onNewAnalysis: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ onNewAnalysis }) => {
  const { t, language } = useApp();
  const navigate = useNavigate();
  const result = mockAnalysisResult;

  const getScoreLabel = (score: number) => {
    if (score >= 80) return t.result.scoreLabels.excellent;
    if (score >= 60) return t.result.scoreLabels.good;
    return t.result.scoreLabels.needsWork;
  };

  const getScoreDescription = (score: number) => {
    if (score >= 80) {
      return language === 'pt-BR'
        ? 'Seu perfil está muito bem otimizado! Continue assim.'
        : language === 'en'
        ? 'Your profile is very well optimized! Keep it up.'
        : '¡Tu perfil está muy bien optimizado! Sigue así.';
    }
    if (score >= 60) {
      return language === 'pt-BR'
        ? 'Seu perfil está no caminho certo, mas há espaço para melhorias.'
        : language === 'en'
        ? 'Your profile is on the right track, but there\'s room for improvement.'
        : 'Tu perfil va por buen camino, pero hay espacio para mejoras.';
    }
    return language === 'pt-BR'
      ? 'Seu perfil precisa de atenção urgente para melhorar conversões.'
      : language === 'en'
      ? 'Your profile needs urgent attention to improve conversions.'
      : 'Tu perfil necesita atención urgente para mejorar conversiones.';
  };

  const getMotivationalMessage = (score: number) => {
    if (score >= 80) {
      return language === 'pt-BR'
        ? '🎉 Parabéns! Seu perfil está no topo! Continue monitorando.'
        : language === 'en'
        ? '🎉 Congratulations! Your profile is at the top! Keep monitoring.'
        : '🎉 ¡Felicitaciones! ¡Tu perfil está en la cima! Sigue monitoreando.';
    }
    if (score >= 60) {
      return language === 'pt-BR'
        ? '💪 Você está quase lá! Implemente as ações prioritárias.'
        : language === 'en'
        ? '💪 You\'re almost there! Implement the priority actions.'
        : '💪 ¡Casi lo logras! Implementa las acciones prioritarias.';
    }
    return language === 'pt-BR'
      ? '🚀 Hora de agir! Siga as recomendações para transformar seu perfil.'
      : language === 'en'
      ? '🚀 Time to act! Follow recommendations to transform your profile.'
      : '🚀 ¡Hora de actuar! Sigue las recomendaciones para transformar tu perfil.';
  };

  const handleDownloadReport = () => {
    alert(language === 'pt-BR' ? 'Funcionalidade em desenvolvimento!' : language === 'en' ? 'Feature under development!' : '¡Funcionalidad en desarrollo!');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Score Card */}
      <Card className="bg-gradient-primary text-white rounded-2xl p-6 md:p-8 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>

        <div className="relative z-10">
          <div className="text-center mb-6">
            <Trophy className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              {t.result.title}
            </h2>
            <p className="text-white/90 text-sm md:text-base">
              {t.result.subtitle}
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-6">
            <ScoreCircle score={result.overallScore} />

            <div className="text-center md:text-left">
              <div className="mb-4">
                <Badge className="bg-white text-primary text-lg px-4 py-2">
                  {getScoreLabel(result.overallScore)}
                </Badge>
              </div>
              <p className="text-white/90 text-sm md:text-base max-w-xs">
                {getScoreDescription(result.overallScore)}
              </p>
            </div>
          </div>

          <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-white font-medium">
              {getMotivationalMessage(result.overallScore)}
            </p>
          </div>
        </div>
      </Card>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
        <CategoryCard
          icon={<User className="w-6 h-6" />}
          title={t.categories.profilePhoto.title}
          score={result.profilePhoto.score}
          feedback={result.profilePhoto.feedback[language]}
          tips={result.profilePhoto.tips[language]}
          color="purple"
        />

        <CategoryCard
          icon={<FileText className="w-6 h-6" />}
          title={t.categories.bio.title}
          score={result.bio.score}
          feedback={result.bio.feedback[language]}
          tips={result.bio.tips[language]}
          color="pink"
        />

        <CategoryCard
          icon={<AtSign className="w-6 h-6" />}
          title={t.categories.username.title}
          score={result.username.score}
          feedback={result.username.feedback[language]}
          tips={result.username.tips[language]}
          color="blue"
        />

        <CategoryCard
          icon={<Target className="w-6 h-6" />}
          title={t.categories.cta.title}
          score={result.cta.score}
          feedback={result.cta.feedback[language]}
          tips={result.cta.tips[language]}
          color="orange"
        />

        <CategoryCard
          icon={<Link className="w-6 h-6" />}
          title={t.categories.bioLink.title}
          score={result.bioLink.score}
          feedback={result.bioLink.feedback[language]}
          tips={result.bioLink.tips[language]}
          color="emerald"
        />

        <CategoryCard
          icon={<Star className="w-6 h-6" />}
          title={t.categories.highlights.title}
          score={result.highlights.score}
          feedback={result.highlights.feedback[language]}
          tips={result.highlights.tips[language]}
          color="amber"
        />
      </div>

      {/* Priority Actions */}
      <Card className="bg-white rounded-2xl p-6 md:p-8 mb-8 border-2 border-orange-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-card-foreground">
              {t.priorities.title}
            </h3>
            <p className="text-muted-foreground text-sm">
              {t.priorities.subtitle}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {result.priorities[language].map((priority: any, index: number) => (
            <PriorityItem
              key={index}
              number={index + 1}
              title={priority.title}
              description={priority.description}
              impact={priority.impact}
            />
          ))}
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        <Button
          variant="outline"
          size="lg"
          onClick={handleDownloadReport}
          className="w-full"
        >
          <Download className="w-5 h-5 mr-2" />
          {t.button.downloadReport}
        </Button>

        <Button
          size="lg"
          onClick={onNewAnalysis}
          className="w-full bg-gradient-button text-white"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          {t.button.newAnalysis}
        </Button>
      </div>

      {/* Checklist CTA */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6 md:p-8 text-center">
        <CheckSquare className="w-12 h-12 mx-auto mb-4" />

        <h3 className="text-2xl md:text-3xl font-bold mb-3">
          {t.checklist.cta.title}
        </h3>

        <p className="text-white/90 mb-6 max-w-2xl mx-auto">
          {t.checklist.cta.description}
        </p>

        <Button
          size="lg"
          onClick={() => navigate('/checklist')}
          className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8"
        >
          <ArrowRight className="w-5 h-5 mr-2" />
          {t.checklist.cta.button}
        </Button>
      </Card>
    </motion.div>
  );
};
