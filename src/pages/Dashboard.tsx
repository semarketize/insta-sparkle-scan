import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Coins, Image, History, TrendingUp } from 'lucide-react';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

type ViewState = 'upload' | 'preview' | 'analyzing';

export default function Dashboard() {
  const { coinsBalance, profile, refreshCoinsBalance } = useApp();
  const navigate = useNavigate();
  const [viewState, setViewState] = useState<ViewState>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImage(reader.result as string);
      setViewState('preview');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (coinsBalance < 1) {
      toast.error('Você não tem coins suficientes!');
      navigate('/coins');
      return;
    }
    
    setViewState('analyzing');
    setProgress(0);
  };

  useEffect(() => {
    if (viewState === 'analyzing' && uploadedImage) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 3;
        });
      }, 100);

      if (progress >= 90) {
        callAnalyzeFunction();
      }

      return () => clearInterval(interval);
    }
  }, [viewState, progress, uploadedImage]);

  const callAnalyzeFunction = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('analyze-profile', {
        body: { imageBase64: uploadedImage },
      });

      if (error) {
        if (error.message.includes('402')) {
          toast.error('Você não tem coins suficientes!');
          navigate('/coins');
          return;
        }
        throw error;
      }

      setProgress(100);
      await refreshCoinsBalance();
      
      toast.success(`Análise concluída! Você agora tem ${data.coins_remaining} coins`);
      
      setTimeout(() => {
        navigate('/history');
      }, 1500);

    } catch (error) {
      console.error('Erro na análise:', error);
      toast.error('Erro ao processar análise. Tente novamente.');
      setViewState('upload');
      setUploadedImage(null);
      setProgress(0);
    }
  };

  const handleChangeImage = () => {
    setUploadedImage(null);
    setViewState('upload');
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Olá, {profile?.full_name || profile?.username}! 👋
          </h1>
          <p className="text-muted-foreground">
            Você tem <span className="font-bold text-primary">{coinsBalance} coins</span> disponíveis
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Coins Disponíveis</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{coinsBalance}</div>
              <p className="text-xs text-muted-foreground">
                {coinsBalance === 0 ? 'Compre mais coins para continuar' : `${coinsBalance} avaliações disponíveis`}
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/history')}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Histórico</CardTitle>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Ver todas</div>
              <p className="text-xs text-muted-foreground">
                Acesse suas avaliações anteriores
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/coins')}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Comprar Coins</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Adquirir</div>
              <p className="text-xs text-muted-foreground">
                Pacotes a partir de R$ 9,90
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5" />
              Nova Avaliação
            </CardTitle>
            <CardDescription>
              {coinsBalance === 0 
                ? 'Você precisa de coins para fazer uma avaliação'
                : 'Faça upload de uma imagem para analisar seu perfil'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {coinsBalance === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Ops! Você não tem coins suficientes para fazer uma avaliação.
                </p>
                <Button onClick={() => navigate('/coins')}>
                  <Coins className="mr-2 h-4 w-4" />
                  Comprar Coins
                </Button>
              </div>
            ) : (
              <>
                {viewState === 'upload' && <UploadZone onFileSelect={handleFileSelect} />}
                {viewState === 'preview' && uploadedImage && (
                  <ImagePreview 
                    imageUrl={uploadedImage} 
                    onAnalyze={handleAnalyze}
                    onChangeImage={handleChangeImage}
                  />
                )}
                {viewState === 'analyzing' && uploadedImage && (
                  <AnalysisLoading 
                    progress={progress} 
                    imageUrl={uploadedImage}
                    onChangeImage={handleChangeImage}
                  />
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
