import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ImageIcon, ChevronRight } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Button } from '@/components/ui/button';

interface Analysis {
  id: string;
  overall_score: number;
  created_at: string;
  coins_spent: number;
}

export const RecentAnalysesSection = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchAnalyses();
  }, []);

  const fetchAnalyses = async () => {
    try {
      const { data, error } = await supabase
        .from('analysis_history')
        .select('id, overall_score, created_at, coins_spent')
        .order('created_at', { ascending: false })
        .limit(showAll ? 100 : 3);

      if (error) throw error;
      setAnalyses(data || []);
    } catch (error: any) {
      toast({
        title: 'Erro ao carregar histórico',
        description: error.message,
        variant: 'destructive',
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
    return (
      <Card className="border-2 border-primary/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            📊 Histórico de Avaliações
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-2 border-primary/20">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </div>
                  <Skeleton className="h-3 w-24 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-3 w-32" />
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (analyses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            📊 Suas Avaliações Recentes
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-8">
          <ImageIcon className="h-12 w-12 text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-center text-sm">
            Você ainda não fez nenhuma avaliação.
          </p>
        </CardContent>
      </Card>
    );
  }

  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return 'bg-green-500 hover:bg-green-600';
    if (score >= 60) return 'bg-yellow-500 hover:bg-yellow-600';
    return 'bg-red-500 hover:bg-red-600';
  };

  return (
    <Card className="border-2 border-primary/10 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          📊 Histórico de Avaliações
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analyses.map((analysis) => (
            <Card 
              key={analysis.id} 
              className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border-2 border-primary/20 hover:border-primary/40"
              onClick={() => navigate(`/analysis/${analysis.id}`)}
            >
              <CardContent className="pt-4 pb-4 relative">
                {/* Badge de score no canto */}
                <Badge className={`absolute top-3 right-3 ${getScoreBadgeColor(analysis.overall_score)} text-white font-bold px-2 py-1 shadow-md`}>
                  {analysis.overall_score}
                </Badge>

                <div className="mb-4 pt-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-primary to-primary/70 flex items-center justify-center mb-2 shadow-lg group-hover:shadow-glow transition-all">
                    <span className="text-white font-bold text-2xl">{analysis.overall_score}</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">
                    {formatDistanceToNow(new Date(analysis.created_at), { 
                      addSuffix: true, 
                      locale: ptBR 
                    })}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">8 categorias analisadas</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      💎 <span className="font-medium">{analysis.coins_spent} coin</span>
                    </span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {analyses.length >= 3 && !showAll && (
          <Button 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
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
  );
};