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

  // Calculate top strengths and weaknesses
  const categoriesWithScores = categories
    .map(cat => {
      const categoryData = data[cat.key as keyof typeof data] as { score: number } | undefined;
      return categoryData ? { ...cat, score: categoryData.score } : null;
    })
    .filter((cat): cat is NonNullable<typeof cat> => cat !== null)
    .sort((a, b) => b.score - a.score);

  const topStrengths = categoriesWithScores.slice(0, 3);
  const topWeaknesses = categoriesWithScores.slice(-3).reverse();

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
        <Card className="mb-8 bg-gradient-to-br from-primary/5 via-card to-card shadow-xl border-2 border-primary/20">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {language === 'pt-BR' ? '🎯 Resultado da Análise' : language === 'en' ? '🎯 Analysis Result' : '🎯 Resultado del Análisis'}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center pt-2">
            <div className="mb-6">
              <ScoreCircle score={analysis.overall_score} />
            </div>
            <div className="text-center max-w-2xl">
              <div className="mb-4">
                <span className={`inline-block px-6 py-2.5 rounded-full text-base font-bold shadow-md ${
                  analysis.overall_score >= 80 
                    ? 'bg-success/20 text-success border-2 border-success/30' 
                    : analysis.overall_score >= 60 
                    ? 'bg-warning/20 text-warning border-2 border-warning/30' 
                    : 'bg-destructive/20 text-destructive border-2 border-destructive/30'
                }`}>
                  {analysis.overall_score >= 80 
                    ? (language === 'pt-BR' ? '✨ Excelente' : language === 'en' ? '✨ Excellent' : '✨ Excelente')
                    : analysis.overall_score >= 60 
                    ? (language === 'pt-BR' ? '👍 Bom' : language === 'en' ? '👍 Good' : '👍 Bueno')
                    : (language === 'pt-BR' ? '⚠️ Precisa Melhorar' : language === 'en' ? '⚠️ Needs Improvement' : '⚠️ Necesita Mejorar')}
                </span>
              </div>
              <p className="text-foreground/90 text-base md:text-lg leading-relaxed">
                {language === 'pt-BR' 
                  ? 'Confira abaixo a análise detalhada de cada aspecto do seu perfil e as ações prioritárias para melhorar!' 
                  : language === 'en'
                  ? 'Check below the detailed analysis of each aspect of your profile and priority actions to improve!'
                  : '¡Consulta a continuación el análisis detallado de cada aspecto de tu perfil y las acciones prioritarias para mejorar!'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Executive Summary */}
        <Card className="mb-8 bg-card border-2 border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
              📊 {language === 'pt-BR' ? 'Resumo Executivo' : language === 'en' ? 'Executive Summary' : 'Resumen Ejecutivo'}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Strengths */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-foreground flex items-center gap-2">
                💪 {language === 'pt-BR' ? 'Principais Pontos Fortes' : language === 'en' ? 'Top Strengths' : 'Principales Fortalezas'}
              </h4>
              {topStrengths.map((cat, idx) => (
                <div key={cat.key} className="flex items-center gap-3 p-3 bg-success/10 rounded-lg border border-success/20">
                  <span className="text-2xl">{cat.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{getTitle(cat)}</p>
                  </div>
                  <span className="text-lg font-bold text-success">{cat.score}</span>
                </div>
              ))}
            </div>

            {/* Top Weaknesses */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-foreground flex items-center gap-2">
                ⚠️ {language === 'pt-BR' ? 'Áreas que Precisam de Atenção' : language === 'en' ? 'Areas Needing Attention' : 'Áreas que Necesitan Atención'}
              </h4>
              {topWeaknesses.map((cat, idx) => (
                <div key={cat.key} className="flex items-center gap-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
                  <span className="text-2xl">{cat.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{getTitle(cat)}</p>
                  </div>
                  <span className="text-lg font-bold text-warning">{cat.score}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Categories Section Title */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            {language === 'pt-BR' ? '🔍 Análise Detalhada por Categoria' : language === 'en' ? '🔍 Detailed Analysis by Category' : '🔍 Análisis Detallado por Categoría'}
          </h3>
          <p className="text-foreground/70">
            {language === 'pt-BR' ? 'Veja o desempenho de cada aspecto do seu perfil' : language === 'en' ? 'See the performance of each aspect of your profile' : 'Ve el rendimiento de cada aspecto de tu perfil'}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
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
          <Card className="mb-8 bg-card border-2 border-primary/20 shadow-xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-3xl">🚀</span>
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl md:text-3xl text-foreground">
                    {language === 'pt-BR' ? 'Ações Prioritárias' : language === 'en' ? 'Priority Actions' : 'Acciones Prioritarias'}
                  </CardTitle>
                  <p className="text-sm text-foreground/70 mt-1">
                    {language === 'pt-BR' 
                      ? 'Implemente estas ações para maximizar o impacto no seu perfil' 
                      : language === 'en'
                      ? 'Implement these actions to maximize the impact on your profile'
                      : 'Implementa estas acciones para maximizar el impacto en tu perfil'}
                  </p>
                </div>
              </div>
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
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button 
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="bg-gradient-button text-white hover:opacity-90 shadow-elegant hover:shadow-glow transition-all hover:scale-105 text-base px-8"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            {language === 'pt-BR' ? 'Fazer Nova Análise' : language === 'en' ? 'New Analysis' : 'Nuevo Análisis'}
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => navigate('/checklist')}
            className="border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105 text-base px-8"
          >
            {language === 'pt-BR' ? '✅ Ver Checklist Completo' : language === 'en' ? '✅ View Full Checklist' : '✅ Ver Lista Completa'}
          </Button>
        </div>
      </div>
    </div>
  );
}
