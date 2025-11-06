import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  score: number;
  feedback: string;
  tips: string[];
  color: 'purple' | 'pink' | 'blue' | 'orange' | 'emerald' | 'amber';
}

const colorClasses = {
  purple: 'from-purple-500 to-purple-600',
  pink: 'from-pink-500 to-pink-600',
  blue: 'from-blue-500 to-blue-600',
  orange: 'from-orange-500 to-orange-600',
  emerald: 'from-emerald-500 to-emerald-600',
  amber: 'from-amber-500 to-amber-600',
};

export const CategoryCard: React.FC<CategoryCardProps> = ({
  icon,
  title,
  score,
  feedback,
  tips,
  color
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-full flex items-center justify-center text-white shadow-sm`}>
            {icon}
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold text-foreground">{title}</h4>
          </div>
          <div className={`text-lg font-bold px-3 py-1 rounded-md ${
            score >= 80 
              ? 'bg-success/10 text-success' 
              : score >= 60 
              ? 'bg-warning/10 text-warning' 
              : 'bg-destructive/10 text-destructive'
          }`}>
            {score}/100
          </div>
        </div>

        <Progress value={score} className="mb-4 h-2" />

        <p className="text-sm text-foreground/70 mb-4 leading-relaxed">{feedback}</p>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="w-full hover:bg-primary/5 text-foreground"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4 mr-2" />
              Ocultar dicas
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 mr-2" />
              Ver dicas ({tips.length})
            </>
          )}
        </Button>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-3 bg-muted/30 rounded-lg p-4"
          >
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3 text-sm">
                <span className="text-primary font-bold text-base mt-0.5">✓</span>
                <span className="text-foreground/80 leading-relaxed">{tip}</span>
              </div>
            ))}
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
};
