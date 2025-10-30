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
          className="w-full sm:w-auto"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          {t.button.changeImage}
        </Button>

        <Button
          onClick={onAnalyze}
          className="w-full sm:w-auto bg-gradient-button text-white px-8 py-6 text-lg font-bold shadow-elegant hover:shadow-glow transition-smooth"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          {t.button.analyzeNow}
        </Button>
      </div>
    </Card>
  );
};
