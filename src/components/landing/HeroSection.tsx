import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { LockedResultModal } from '@/components/avaliador/LockedResultModal';

type ViewState = 'initial' | 'upload' | 'preview' | 'analyzing' | 'locked';

export const HeroSection = () => {
  const [viewState, setViewState] = useState<ViewState>('initial');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [mockScore] = useState(Math.floor(Math.random() * 20) + 65);

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = e => {
      setUploadedImage(e.target?.result as string);
      setViewState('preview');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    setViewState('analyzing');
    setProgress(0);
  };

  const handleChangeImage = () => {
    setViewState('upload');
    setUploadedImage(null);
    setProgress(0);
  };

  // Simulate analysis progress
  useEffect(() => {
    if (viewState === 'analyzing') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setViewState('locked');
            }, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [viewState]);

  return (
    <section className="relative py-16 md:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {viewState === 'initial' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Descubra os Ajustes{' '}
              <span className="text-gradient-primary">"Invisíveis"</span>
              {' '}que vão fazer o seu Instagram atrair 10x mais clientes
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              Receba uma análise profissional do seu perfil em segundos e descubra exatamente o que está impedindo você de conquistar mais clientes pelo Instagram
            </p>

            <div className="max-w-2xl mx-auto mb-8">
              <UploadZone onFileSelect={handleFileSelect} />
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <span>Análise em 30 segundos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <span>100% Personalizada</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔒</span>
                <span>Dados Seguros</span>
              </div>
            </div>
          </motion.div>
        )}

        {viewState === 'upload' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Faça Upload do Seu <span className="text-gradient-primary">Perfil</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Faça o upload de uma screenshot do seu perfil do Instagram
              </p>
            </div>
            <UploadZone onFileSelect={handleFileSelect} />
          </div>
        )}

        {viewState === 'preview' && uploadedImage && (
          <ImagePreview 
            imageUrl={uploadedImage} 
            onChangeImage={handleChangeImage} 
            onAnalyze={handleAnalyze} 
          />
        )}

        {viewState === 'analyzing' && uploadedImage && (
          <AnalysisLoading 
            progress={progress} 
            imageUrl={uploadedImage} 
            onChangeImage={handleChangeImage} 
          />
        )}

        {viewState === 'locked' && <LockedResultModal overallScore={mockScore} />}
      </div>
    </section>
  );
};
