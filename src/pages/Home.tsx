import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import logoAvaliagram from '@/assets/logo_branca_avaliagram.webp';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { UploadZone } from '@/components/avaliador/UploadZone';
import { ImagePreview } from '@/components/avaliador/ImagePreview';
import { AnalysisLoading } from '@/components/avaliador/AnalysisLoading';
import { LockedResultModal } from '@/components/avaliador/LockedResultModal';
import { HeroSection } from '@/components/landing/HeroSection';
import { BenefitsSection } from '@/components/landing/BenefitsSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { SocialProofSection } from '@/components/landing/SocialProofSection';
import { CTASection } from '@/components/landing/CTASection';
import { GuaranteeSection } from '@/components/landing/GuaranteeSection';
import { FAQSection } from '@/components/landing/FAQSection';
import { Button } from '@/components/ui/button';

type ViewState = 'landing' | 'upload' | 'preview' | 'analyzing' | 'locked';

export default function Home() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [viewState, setViewState] = useState<ViewState>('landing');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [mockScore] = useState(Math.floor(Math.random() * 20) + 65);
  const evaluationRef = useRef<HTMLDivElement>(null);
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

  const handleStartEvaluation = () => {
    setViewState('upload');
    evaluationRef.current?.scrollIntoView({ behavior: 'smooth' });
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
  return (
    <div className="min-h-screen bg-gradient-app">
      <LanguageSelector />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <img src={logoAvaliagram} alt="Avaliagram Logo" className="h-12 md:h-16" />
        
        {user ? (
          <Button onClick={() => navigate('/dashboard')} variant="outline">
            Meu Painel
          </Button>
        ) : (
          <Button onClick={() => navigate('/auth')} className="bg-gradient-button text-primary-foreground">
            Entrar
          </Button>
        )}
      </header>

      {/* Landing Page Sections */}
      {viewState === 'landing' && (
        <>
          <HeroSection onStartEvaluation={handleStartEvaluation} />
          <BenefitsSection />
          <HowItWorksSection />
          <SocialProofSection />
          <CTASection onStartEvaluation={handleStartEvaluation} />
          <GuaranteeSection />
          <FAQSection />
        </>
      )}

      {/* Evaluation Flow */}
      <div ref={evaluationRef} className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {viewState === 'upload' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Comece sua <span className="text-gradient-primary">Análise Gratuita</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Faça o upload de uma screenshot do seu perfil do Instagram
              </p>
            </div>
            <UploadZone onFileSelect={handleFileSelect} />
            {!user && (
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  Para salvar suas análises e acompanhar seu progresso
                </p>
                <Button onClick={() => navigate('/auth')} className="bg-gradient-button text-primary-foreground">
                  Criar Conta Grátis (Ganhe 3 Análises)
                </Button>
              </div>
            )}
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

      <WhatsAppButton />
    </div>
  );
}