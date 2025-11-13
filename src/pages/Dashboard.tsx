import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import { RecentAnalysesSection } from '@/components/dashboard/RecentAnalysesSection';
import { ChecklistSection } from '@/components/dashboard/ChecklistSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Image, Coins, TrendingUp, CheckSquare } from 'lucide-react';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { LockedResultModal } from '@/components/avaliador/LockedResultModal';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

type ViewState = 'upload' | 'preview' | 'analyzing' | 'locked';

export default function Dashboard() {
  const { coinsBalance, profile, refreshCoinsBalance } = useApp();
  const navigate = useNavigate();
  const [viewState, setViewState] = useState<ViewState>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [mockScore] = useState(Math.floor(Math.random() * 20) + 65);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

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

  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Simular carregamento inicial de stats
    const timer = setTimeout(() => setIsLoadingStats(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome + Quick Stats */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Olá, {profile?.full_name || profile?.username}! 👋
            </h1>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {isLoadingStats ? (
              <>
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="border-2 border-primary/20">
                    <CardContent className="p-4 flex items-center gap-3">
                      <Skeleton className="w-12 h-12 rounded-full" />
                      <div className="flex-1">
                        <Skeleton className="h-4 w-24 mb-2" />
                        <Skeleton className="h-8 w-16" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              <>
                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-button flex items-center justify-center shrink-0">
                      <Coins className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-xs sm:text-sm text-muted-foreground">Coins</p>
                      <p className="text-xl sm:text-2xl font-bold text-primary">{coinsBalance}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shrink-0">
                      <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-xs sm:text-sm text-muted-foreground">Avaliações</p>
                      <p className="text-xl sm:text-2xl font-bold">5</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
                      <CheckSquare className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-xs sm:text-sm text-muted-foreground">Checklist</p>
                      <p className="text-xl sm:text-2xl font-bold">60%</p>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </motion.div>

        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3 h-12">
            <TabsTrigger value="dashboard" className="text-sm font-semibold">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="checklist" className="text-sm font-semibold">
              Checklist
            </TabsTrigger>
            <TabsTrigger value="historico" className="text-sm font-semibold">
              Histórico
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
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
                      className="bg-gradient-button text-white hover:scale-105 transition-all"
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

            {/* Recent Analyses Preview */}
            <RecentAnalysesSection />
          </TabsContent>

          <TabsContent value="checklist">
            <ChecklistSection />
          </TabsContent>

          <TabsContent value="historico">
            <RecentAnalysesSection />
          </TabsContent>
        </Tabs>
        
        {viewState === 'locked' && (
          <LockedResultModal 
            overallScore={mockScore} 
            onClose={() => setViewState('upload')}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
