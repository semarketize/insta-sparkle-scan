import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ImageIcon, ChevronRight, TrendingUp } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/shared/EmptyState';
import { motion } from 'framer-motion';
interface Analysis {
  id: string;
  overall_score: number;
  created_at: string;
  coins_spent: number;
}
export const RecentAnalysesSection = () => {
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    fetchAnalyses();
  }, []);
  const fetchAnalyses = async () => {
    try {
      const {
        data,
        error
      } = await supabase.from('analysis_history').select('id, overall_score, created_at, coins_spent').order('created_at', {
        ascending: false
      }).limit(showAll ? 100 : 3);
      if (error) throw error;
      setAnalyses(data || []);
    } catch (error: any) {
      toast({
        title: 'Erro ao carregar histórico',
        description: error.message,
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (showAll) {
      fetchAnalyses();
    }
  }, [showAll]);
  if (loading) {
    return <Card className="border-2 border-primary/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            📊 Histórico de Avaliações
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => <Card key={i} className="border-2 border-primary/20">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </div>
                  <Skeleton className="h-3 w-24 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-3 w-32" />
                </CardContent>
              </Card>)}
          </div>
        </CardContent>
      </Card>;
  }
  if (analyses.length === 0) {
    return (
      <EmptyState
        icon={TrendingUp}
        title="Nenhuma avaliação ainda"
        description="Comece sua jornada de crescimento fazendo sua primeira avaliação de perfil do Instagram."
        iconColor="text-primary"
      />
    );
  }
  const getScoreBadgeVariant = (score: number): "success" | "warning" | "danger" => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excelente';
    if (score >= 60) return 'Bom';
    return 'Precisa Melhorar';
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2 border-primary/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            📊 Histórico de Avaliações
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyses.map((analysis, index) => (
              <motion.div
                key={analysis.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card 
                  className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border border-border hover:border-primary/50 bg-card overflow-hidden" 
                  onClick={() => navigate(`/analysis/${analysis.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/analysis/${analysis.id}`);
                    }
                  }}
                  aria-label={`Ver análise com pontuação ${analysis.overall_score} de ${formatDistanceToNow(new Date(analysis.created_at), { addSuffix: true, locale: ptBR })}`}
                >
              <CardContent className="p-6 space-y-4">
                {/* Score Principal com Badge de Status */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                      <div className="relative">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-all">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-900 dark:text-purple-400">{analysis.overall_score}</div>
                          <div className="text-[10px] text-muted-foreground font-medium">SCORE</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <Badge variant={getScoreBadgeVariant(analysis.overall_score)} className="w-fit">
                        {getScoreLabel(analysis.overall_score)}
                      </Badge>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(analysis.created_at), {
                          addSuffix: true,
                          locale: ptBR
                        })}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>

                {/* Informações Secundárias */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                    <span>8 categorias analisadas</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                    <span className="text-base">💎</span>
                    <span>{analysis.coins_spent} coin</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
          </div>
          
          {analyses.length >= 3 && !showAll && (
            <Button 
              variant="gradient" 
              className="w-full" 
              onClick={() => setShowAll(true)}
            >
              Ver todas as avaliações
            </Button>
          )}
          
          {showAll && analyses.length > 3 && (
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => setShowAll(false)}
            >
              Mostrar menos
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};