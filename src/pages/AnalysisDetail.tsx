import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UnifiedHeader } from '@/components/shared/UnifiedHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import { ScoreCircle } from '@/components/avaliador/ScoreCircle';
import { CategoryCard } from '@/components/avaliador/CategoryCard';
import { PriorityItem } from '@/components/avaliador/PriorityItem';

interface AnalysisData {
  overallScore: number;
  profilePhoto?: { score: number; feedback: Record<string, string>; tips: Record<string, string[]> };
  bio?: { score: number; feedback: Record<string, string>; tips: Record<string, string[]> };
  username?: { score: number; feedback: Record<string, string>; tips: Record<string, string[]> };
  cta?: { score: number; feedback: Record<string, string>; tips: Record<string, string[]> };
  bioLink?: { score: number; feedback: Record<string, string>; tips: Record<string, string[]> };
  highlights?: { score: number; feedback: Record<string, string>; tips: Record<string, string[]> };
  priorities?: Record<string, Array<{ title: string; description: string; impact: string }>>;
}

interface Analysis {
  id: string;
  overall_score: number;
  analysis_data: AnalysisData;
  created_at: string;
  screenshot_url: string;
}

export default function AnalysisDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useApp();
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalysis();
  }, [id]);

  const fetchAnalysis = async () => {
    try {
      const { data, error } = await supabase
        .from('analysis_history')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setAnalysis(data as unknown as Analysis);
    } catch (error: any) {
      console.error('Erro ao carregar análise:', error);
      toast.error('Erro ao carregar resultado da análise');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <UnifiedHeader />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-background">
        <UnifiedHeader />
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-md mx-auto">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">Análise não encontrada</p>
              <Button onClick={() => navigate('/dashboard')}>
                Voltar ao Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const data = analysis.analysis_data;
  const lang = language as keyof typeof data.priorities;

  const categories = [
    { key: 'profilePhoto', icon: '📸', color: 'blue' as const, titlePt: 'Foto de Perfil', titleEn: 'Profile Photo', titleEs: 'Foto de Perfil' },
    { key: 'bio', icon: '📝', color: 'purple' as const, titlePt: 'Bio', titleEn: 'Bio', titleEs: 'Bio' },
    { key: 'username', icon: '👤', color: 'emerald' as const, titlePt: 'Nome de Usuário', titleEn: 'Username', titleEs: 'Nombre de Usuario' },
    { key: 'cta', icon: '📢', color: 'orange' as const, titlePt: 'Chamada para Ação', titleEn: 'Call to Action', titleEs: 'Llamada a la Acción' },
    { key: 'bioLink', icon: '🔗', color: 'amber' as const, titlePt: 'Link da Bio', titleEn: 'Bio Link', titleEs: 'Enlace Bio' },
    { key: 'highlights', icon: '⭐', color: 'pink' as const, titlePt: 'Destaques', titleEn: 'Highlights', titleEs: 'Destacados' },
  ];

  const getTitle = (cat: typeof categories[0]) => {
    if (language === 'en') return cat.titleEn;
    if (language === 'es') return cat.titleEs;
    return cat.titlePt;
  };

  return (
    <div className="min-h-screen bg-background">
      <UnifiedHeader />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/dashboard')}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          {language === 'pt-BR' ? 'Voltar ao Dashboard' : language === 'en' ? 'Back to Dashboard' : 'Volver al Panel'}
        </Button>

        {/* Overall Score */}
        <Card className="mb-8 bg-card shadow-elegant border-2 border-primary/10">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">
              {language === 'pt-BR' ? '🎯 Resultado da Análise' : language === 'en' ? '🎯 Analysis Result' : '🎯 Resultado del Análisis'}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center pt-4">
            <div className="mb-6">
              <ScoreCircle score={analysis.overall_score} />
            </div>
            <div className="text-center max-w-2xl">
              <div className="mb-3">
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                  analysis.overall_score >= 80 
                    ? 'bg-success/10 text-success' 
                    : analysis.overall_score >= 60 
                    ? 'bg-warning/10 text-warning' 
                    : 'bg-destructive/10 text-destructive'
                }`}>
                  {analysis.overall_score >= 80 
                    ? (language === 'pt-BR' ? 'Excelente' : language === 'en' ? 'Excellent' : 'Excelente')
                    : analysis.overall_score >= 60 
                    ? (language === 'pt-BR' ? 'Bom' : language === 'en' ? 'Good' : 'Bueno')
                    : (language === 'pt-BR' ? 'Precisa Melhorar' : language === 'en' ? 'Needs Improvement' : 'Necesita Mejorar')}
                </span>
              </div>
              <p className="text-foreground/80 text-sm md:text-base">
                {language === 'pt-BR' 
                  ? 'Confira abaixo a análise detalhada de cada aspecto do seu perfil e as ações prioritárias para melhorar!' 
                  : language === 'en'
                  ? 'Check below the detailed analysis of each aspect of your profile and priority actions to improve!'
                  : '¡Consulta a continuación el análisis detallado de cada aspecto de tu perfil y las acciones prioritarias para mejorar!'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {categories.map((cat) => {
            const categoryData = data[cat.key as keyof typeof data] as { score: number; feedback: Record<string, string>; tips: Record<string, string[]> } | undefined;
            
            if (!categoryData) return null;

            return (
              <CategoryCard
                key={cat.key}
                icon={cat.icon}
                title={getTitle(cat)}
                color={cat.color}
                score={categoryData.score}
                feedback={categoryData.feedback[lang] || categoryData.feedback['pt-BR'] || ''}
                tips={categoryData.tips[lang] || categoryData.tips['pt-BR'] || []}
              />
            );
          })}
        </div>

        {/* Priority Actions */}
        {data.priorities && data.priorities[lang] && (
          <Card className="mb-8 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-2 border-orange-200/50 dark:border-orange-800/50">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🚀</span>
                </div>
                <CardTitle className="text-xl md:text-2xl text-foreground">
                  {language === 'pt-BR' ? 'Ações Prioritárias' : language === 'en' ? 'Priority Actions' : 'Acciones Prioritarias'}
                </CardTitle>
              </div>
              <p className="text-sm text-foreground/70 mt-2">
                {language === 'pt-BR' 
                  ? 'Implemente estas ações para maximizar o impacto no seu perfil' 
                  : language === 'en'
                  ? 'Implement these actions to maximize the impact on your profile'
                  : 'Implementa estas acciones para maximizar el impacto en tu perfil'}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.priorities[lang].map((priority, index) => (
                <PriorityItem
                  key={index}
                  number={index + 1}
                  title={priority.title}
                  description={priority.description}
                  impact={priority.impact as 'alto' | 'médio' | 'baixo'}
                />
              ))}
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="bg-gradient-button text-white hover:opacity-90 shadow-elegant hover:shadow-glow transition-all hover:scale-105"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            {language === 'pt-BR' ? 'Fazer Nova Análise' : language === 'en' ? 'New Analysis' : 'Nuevo Análisis'}
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => navigate('/checklist')}
            className="border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all"
          >
            {language === 'pt-BR' ? '✅ Ver Checklist Completo' : language === 'en' ? '✅ View Full Checklist' : '✅ Ver Lista Completa'}
          </Button>
        </div>
      </div>
    </div>
  );
}
