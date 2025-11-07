import { RefreshCw, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

interface ImagePreviewProps {
  imageUrl: string;
  onChangeImage: () => void;
  onAnalyze: () => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  imageUrl,
  onChangeImage,
  onAnalyze
}) => {
  const { t } = useApp();

  return (
    <Card className="bg-card-glass border-2 border-purple-200 rounded-2xl p-6 md:p-8 mb-8">
      <div className="mb-4 flex justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-lg">📸</span>
          <span className="text-sm font-medium text-foreground">Prévia da Imagem</span>
        </div>
      </div>
      <div className="relative mb-6">
        <img
          src={imageUrl}
          className="max-w-full md:max-w-md mx-auto rounded-lg shadow-lg border-2 border-purple-200"
          alt="Preview do perfil"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
        <Button
          variant="outline"
          onClick={onChangeImage}
          className="w-full sm:w-auto border-2 border-primary bg-background hover:bg-primary hover:text-primary-foreground text-foreground font-semibold shadow-sm hover:shadow-md transition-all"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          {t.button.changeImage}
        </Button>

        <Button
          onClick={onAnalyze}
          className="w-full sm:w-auto bg-gradient-button text-white px-8 py-6 text-lg font-bold shadow-elegant hover:shadow-glow transition-all hover:scale-105"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          {t.button.analyzeNow}
        </Button>
      </div>
    </Card>
  );
};
