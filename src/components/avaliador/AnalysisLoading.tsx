import { Loader2, User, FileText, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/context/AppContext';
import { Check } from 'lucide-react';

interface AnalysisStepProps {
  icon: React.ReactNode;
  text: string;
  completed: boolean;
}

const AnalysisStep: React.FC<AnalysisStepProps> = ({ icon, text, completed }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-3 text-left"
    >
      <div className={`flex-shrink-0 ${completed ? 'text-success' : 'text-muted-foreground'}`}>
        {completed ? <Check className="w-4 h-4" /> : icon}
      </div>
      <span className={`text-sm ${completed ? 'text-success font-medium' : 'text-muted-foreground'}`}>
        {text}
      </span>
    </motion.div>
  );
};

interface AnalysisLoadingProps {
  progress: number;
  imageUrl: string;
  onChangeImage: () => void;
}

export const AnalysisLoading: React.FC<AnalysisLoadingProps> = ({
  progress,
  imageUrl,
  onChangeImage
}) => {
  const { t } = useApp();

  return (
    <Card className="bg-card-glass border-2 border-primary rounded-2xl p-6 md:p-8 mb-8">
      <div className="mb-4 flex justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 animate-pulse">
          <span className="text-lg">⚡</span>
          <span className="text-sm font-medium text-foreground">Analisando seu perfil...</span>
        </div>
      </div>
      <div className="relative mb-6">
        <img
          src={imageUrl}
          className="max-w-full md:max-w-md mx-auto rounded-lg shadow-lg opacity-90"
          alt="Preview"
        />
      </div>

      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="inline-block mb-4"
        >
          <Loader2 className="w-12 h-12 text-primary" />
        </motion.div>

        <h3 className="text-xl font-bold text-card-foreground mb-2">
          {t.analyzing.title}
        </h3>

        <p className="text-muted-foreground text-sm mb-4">
          {t.analyzing.subtitle}
        </p>

        <Progress value={progress} className="w-full max-w-md mx-auto mb-6" />

        <div className="mt-6 space-y-3 text-left max-w-md mx-auto">
          <AnalysisStep
            icon={<User className="w-4 h-4" />}
            text={t.analyzing.step1}
            completed={progress > 20}
          />
          <AnalysisStep
            icon={<FileText className="w-4 h-4" />}
            text={t.analyzing.step2}
            completed={progress > 40}
          />
          <AnalysisStep
            icon={<Target className="w-4 h-4" />}
            text={t.analyzing.step3}
            completed={progress > 60}
          />
          <AnalysisStep
            icon={<Sparkles className="w-4 h-4" />}
            text={t.analyzing.step4}
            completed={progress > 80}
          />
        </div>
      </div>
    </Card>
  );
};
