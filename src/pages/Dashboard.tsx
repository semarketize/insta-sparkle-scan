import { useState, useEffect } from 'react';
import { UnifiedHeader } from '@/components/shared/UnifiedHeader';
import { RecentAnalysesSection } from '@/components/dashboard/RecentAnalysesSection';
import { ChecklistSection } from '@/components/dashboard/ChecklistSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Image } from 'lucide-react';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { LockedResultModal } from '@/components/avaliador/LockedResultModal';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

type ViewState = 'upload' | 'preview' | 'analyzing' | 'locked';

export default function Dashboard() {
  const { coinsBalance, profile, refreshCoinsBalance } = useApp();
  const navigate = useNavigate();
  const [viewState, setViewState] = useState<ViewState>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [mockScore] = useState(Math.floor(Math.random() * 20) + 65);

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
      toast.error('Você precisa de coins para fazer análises!');
      setViewState('locked');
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
        const errorMessage = typeof error === 'object' && error !== null && 'message' in error 
          ? String(error.message) 
          : String(error);
          
        if (errorMessage.includes('402') || errorMessage.includes('Coins insuficientes')) {
          toast.error('Você não tem coins suficientes!');
          setViewState('locked');
          return;
        }
        throw error;
      }

      setProgress(100);
      await refreshCoinsBalance();
      
      toast.success(`Análise concluída! Você agora tem ${data.coins_remaining} coins`);
      
      setTimeout(() => {
        navigate(`/analysis/${data.analysis_id}`);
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
      <UnifiedHeader />
      
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Olá, {profile?.full_name || profile?.username}! 👋
          </h1>
          <p className="text-muted-foreground text-lg">
            Você tem <span className="font-bold text-primary">{coinsBalance} coins</span> disponíveis
          </p>
        </div>

        {/* Main Evaluation Card */}
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Image className="h-6 w-6" />
              📸 Fazer Nova Avaliação
            </CardTitle>
            <CardDescription className="text-base">
              {coinsBalance === 0 
                ? 'Você precisa de coins para fazer uma avaliação'
                : 'Faça upload de uma captura de tela do seu perfil do Instagram'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {coinsBalance === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                  <Image className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Ops! Você não tem coins suficientes para fazer uma avaliação. Adquira um pacote para continuar!
                </p>
                <Button 
                  size="lg"
                  onClick={() => {
                    navigate('/#precos');
                    setTimeout(() => {
                      document.getElementById('precos')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  Ver Planos de Coins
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

        {/* Recent Analyses Section */}
        <RecentAnalysesSection />

        {/* Checklist Section */}
        <ChecklistSection />
        
        {viewState === 'locked' && <LockedResultModal overallScore={mockScore} />}
      </div>
    </div>
  );
}
