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
        {viewState === 'initial' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {t.hero.headline.includes('"Invisíveis"') ? (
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
              )}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              {t.hero.description}
            </p>

            <div className="max-w-2xl mx-auto mb-8">
              <UploadZone onFileSelect={handleFileSelect} />
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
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
          </motion.div>
        )}

        {viewState === 'upload' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t.hero.uploadTitle.includes('Perfil') ? (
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
                )}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t.hero.uploadDescription}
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
