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
  const {
    t
  } = useApp();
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
  return <section className="relative py-1 md:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero sempre visível - tamanho dinâmico */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="text-center mb-8">
          <h1 className={`font-bold mb-4 leading-tight transition-all duration-700 ease-out ${viewState === 'initial' ? 'text-4xl md:text-6xl lg:text-7xl' : 'text-3xl md:text-5xl'}`}>
            {t.hero.headline.includes('"Invisíveis"') ? <>
                {t.hero.headline.split('"Invisíveis"')[0]}
                <span className="text-gradient-primary">"Invisíveis"</span>
                {t.hero.headline.split('"Invisíveis"')[1]}
              </> : t.hero.headline.includes('"Invisible"') ? <>
                {t.hero.headline.split('"Invisible"')[0]}
                <span className="text-gradient-primary">"Invisible"</span>
                {t.hero.headline.split('"Invisible"')[1]}
              </> : t.hero.headline}
          </h1>

          {viewState === 'initial' && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="md:text-xl max-w-3xl mx-auto mb-8 text-slate-50 text-lg"
            >
              {t.hero.description}
            </motion.p>
          )}

          {viewState === 'initial'}
        </motion.div>

        {/* Conteúdo dinâmico por estado */}
        <div className="max-w-2xl mx-auto">
          {(viewState === 'initial' || viewState === 'upload') && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <UploadZone onFileSelect={handleFileSelect} />
            </motion.div>
          )}

          {viewState === 'preview' && uploadedImage && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <ImagePreview imageUrl={uploadedImage} onChangeImage={handleChangeImage} onAnalyze={handleAnalyze} />
            </motion.div>
          )}

          {viewState === 'analyzing' && uploadedImage && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <AnalysisLoading progress={progress} imageUrl={uploadedImage} onChangeImage={handleChangeImage} />
            </motion.div>
          )}
        </div>

        {viewState === 'locked' && <LockedResultModal overallScore={mockScore} onClose={() => setViewState('upload')} />}
      </div>
    </section>;
};