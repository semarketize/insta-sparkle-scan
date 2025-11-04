import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ImageIcon, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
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
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            📊 Suas Avaliações Recentes
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          📊 Suas Avaliações Recentes
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analyses.map((analysis) => (
            <Card 
              key={analysis.id} 
              className="hover:shadow-md transition-shadow cursor-pointer border-2"
              onClick={() => navigate(`/analysis/${analysis.id}`)}
            >
              <CardContent className="pt-4 pb-3">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{analysis.overall_score}</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Score</p>
                      <p className="font-semibold text-sm">{analysis.overall_score}/100</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(analysis.created_at), 'dd/MM/yyyy', { locale: ptBR })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(analysis.created_at), 'HH:mm')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>💎 {analysis.coins_spent} coin</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {analyses.length >= 3 && !showAll && (
          <Button 
            variant="outline" 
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
  );
};