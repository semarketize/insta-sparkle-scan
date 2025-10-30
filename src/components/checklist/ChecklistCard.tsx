import { useState } from 'react';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

interface ChecklistCardProps {
  id: number;
  title: string;
  description: string;
  steps: string[];
  importance: string;
  isCompleted: boolean;
  onToggle: (id: number) => void;
}

const importanceColors = {
  essencial: 'bg-red-100 text-red-700 border-red-200',
  importante: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  opcional: 'bg-blue-100 text-blue-700 border-blue-200',
};

export const ChecklistCard: React.FC<ChecklistCardProps> = ({
  id,
  title,
  description,
  steps,
  importance,
  isCompleted,
  onToggle
}) => {
  const [expanded, setExpanded] = useState(false);
  const { t, language } = useApp();

  const handleToggle = () => {
    onToggle(id);
    if (!isCompleted) {
      // Trigger confetti animation
      const duration = 2000;
      const end = Date.now() + duration;

      (function frame() {
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`p-6 transition-all ${isCompleted ? 'bg-green-50 border-green-200' : 'bg-white'}`}>
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 mt-1">
            <div
              onClick={handleToggle}
              className={`w-6 h-6 rounded-md border-2 cursor-pointer transition-all flex items-center justify-center ${
                isCompleted
                  ? 'bg-green-500 border-green-500'
                  : 'border-gray-300 hover:border-primary'
              }`}
            >
              {isCompleted && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h3 className={`text-lg font-bold ${isCompleted ? 'line-through text-gray-500' : 'text-card-foreground'}`}>
                {title}
              </h3>
              <Badge className={importanceColors[importance as keyof typeof importanceColors]}>
                {t.checklist.importance[importance as keyof typeof t.checklist.importance]}
              </Badge>
            </div>

            <p className={`text-sm mb-3 ${isCompleted ? 'text-gray-500' : 'text-muted-foreground'}`}>
              {description}
            </p>

            {steps.length > 0 && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(!expanded)}
                  className="mb-2"
                >
                  {expanded ? (
                    <>
                      <ChevronUp className="w-4 h-4 mr-2" />
                      {language === 'pt-BR' ? 'Ocultar passos' : language === 'en' ? 'Hide steps' : 'Ocultar pasos'}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 mr-2" />
                      {language === 'pt-BR' ? `Ver passos (${steps.length})` : language === 'en' ? `View steps (${steps.length})` : `Ver pasos (${steps.length})`}
                    </>
                  )}
                </Button>

                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 pl-4 border-l-2 border-gray-200"
                  >
                    {steps.map((step, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-primary font-bold">{index + 1}.</span>
                        <span className="text-muted-foreground">{step}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
