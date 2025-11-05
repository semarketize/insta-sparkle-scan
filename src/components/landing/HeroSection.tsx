import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { LockedResultModal } from '@/components/avaliador/LockedResultModal';

type ViewState = 'initial' | 'upload' | 'preview' | 'analyzing' | 'locked';

export const HeroSection = () => {
  const { t } = useApp();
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
        {/* Hero sempre visível - tamanho dinâmico */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className={`font-bold mb-4 leading-tight transition-all duration-500 ${
            viewState === 'initial' 
              ? 'text-4xl md:text-6xl lg:text-7xl' 
              : viewState === 'upload' 
              ? 'text-3xl md:text-4xl' 
              : 'text-2xl md:text-3xl'
          }`}>
            {viewState === 'initial' ? (
              t.hero.headline.includes('"Invisíveis"') ? (
                <>
                  {t.hero.headline.split('"Invisíveis"')[0]}
                  <span className="text-gradient-primary">"Invisíveis"</span>
                  {t.hero.headline.split('"Invisíveis"')[1]}
                </>
              ) : t.hero.headline.includes('"Invisible"') ? (
                <>
                  {t.hero.headline.split('"Invisible"')[0]}
                  <span className="text-gradient-primary">"Invisible"</span>
                  {t.hero.headline.split('"Invisible"')[1]}
                </>
              ) : (
                t.hero.headline
              )
            ) : viewState === 'upload' ? (
              t.hero.uploadTitle.includes('Perfil') ? (
                <>
                  Faça Upload do Seu <span className="text-gradient-primary">Perfil</span>
                </>
              ) : t.hero.uploadTitle.includes('Profile') ? (
                <>
                  Upload Your <span className="text-gradient-primary">Profile</span>
                </>
              ) : (
                <>
                  Sube Tu <span className="text-gradient-primary">Perfil</span>
                </>
              )
            ) : (
              <>
                Analisando Seu <span className="text-gradient-primary">Perfil</span>
              </>
            )}
          </h1>

          {(viewState === 'initial' || viewState === 'upload') && (
            <p className={`text-muted-foreground max-w-3xl mx-auto mb-8 transition-all duration-500 ${
              viewState === 'initial' ? 'text-lg md:text-xl' : 'text-base md:text-lg'
            }`}>
              {viewState === 'initial' ? t.hero.description : t.hero.uploadDescription}
            </p>
          )}

          {viewState === 'initial' && (
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <span>{t.hero.benefits.fast}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <span>{t.hero.benefits.personalized}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔒</span>
                <span>{t.hero.benefits.secure}</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Conteúdo dinâmico por estado */}
        <div className="max-w-2xl mx-auto">
          {(viewState === 'initial' || viewState === 'upload') && (
            <UploadZone onFileSelect={handleFileSelect} />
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
        </div>

        {viewState === 'locked' && (
          <LockedResultModal 
            overallScore={mockScore} 
            onClose={() => setViewState('upload')}
          />
        )}
      </div>
    </section>
  );
};
