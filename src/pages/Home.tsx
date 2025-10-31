import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import logoAvaliagram from '@/assets/logo_branca_avaliagram.webp';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { ChecklistPromo } from '@/components/shared/ChecklistPromo';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { LockedResultModal } from '@/components/avaliador/LockedResultModal';

type ViewState = 'upload' | 'preview' | 'analyzing' | 'locked';

export default function Home() {
  const { user, t } = useApp();
  const navigate = useNavigate();
  const [viewState, setViewState] = useState<ViewState>('upload');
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
              if (!user) {
                setViewState('locked');
              } else {
                navigate('/dashboard');
              }
            }, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [viewState, user, navigate]);
  return <div className="min-h-screen bg-gradient-app">
      <LanguageSelector />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <img src={logoAvaliagram} alt="Avaliagram Logo" className="w-60 h-auto mx-auto mb-4 md:mb-6" />

          <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-3 md:mb-4">
            {t.title}
          </h1>

          <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto mb-6">
            {t.subtitle}
          </p>
          
          {!user && (
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate('/auth')}
                className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
              >
                Começar Agora
              </button>
            </div>
          )}
        </header>

        {/* Main Content */}
        {viewState === 'upload' && <>
            <UploadZone onFileSelect={handleFileSelect} />
            <ChecklistPromo />
          </>}

        {viewState === 'preview' && uploadedImage && <ImagePreview imageUrl={uploadedImage} onChangeImage={handleChangeImage} onAnalyze={handleAnalyze} />}

        {viewState === 'analyzing' && uploadedImage && <AnalysisLoading progress={progress} imageUrl={uploadedImage} onChangeImage={handleChangeImage} />}

        {viewState === 'locked' && <LockedResultModal overallScore={mockScore} />}
      </div>

      <WhatsAppButton />
    </div>;
}