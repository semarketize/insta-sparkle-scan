import { useState, useEffect } from 'react';
import { Instagram } from 'lucide-react';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { ChecklistPromo } from '@/components/shared/ChecklistPromo';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { AnalysisResult } from '@/components/avaliador/AnalysisResult';
import { useApp } from '@/context/AppContext';

type ViewState = 'upload' | 'preview' | 'analyzing' | 'result';

export default function Home() {
  const { t } = useApp();
  const [viewState, setViewState] = useState<ViewState>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setViewState('preview');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    setViewState('analyzing');
    setProgress(0);
  };

  const handleNewAnalysis = () => {
    setViewState('upload');
    setUploadedImage(null);
    setProgress(0);
  };

  const handleChangeImage = () => {
    setViewState('upload');
    setUploadedImage(null);
  };

  // Simulate analysis progress
  useEffect(() => {
    if (viewState === 'analyzing') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setViewState('result'), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [viewState]);

  return (
    <div className="min-h-screen bg-gradient-app">
      <LanguageSelector />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <Instagram className="w-12 h-12 mx-auto mb-4 md:mb-6 text-white" />

          <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-3 md:mb-4">
            {t.title}
          </h1>

          <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </header>

        {/* Main Content */}
        {viewState === 'upload' && (
          <>
            <UploadZone onFileSelect={handleFileSelect} />
            <ChecklistPromo />
          </>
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

        {viewState === 'result' && <AnalysisResult onNewAnalysis={handleNewAnalysis} />}
      </div>

      <WhatsAppButton />
    </div>
  );
}
