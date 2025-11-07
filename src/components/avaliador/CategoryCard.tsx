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
      <Card className="bg-card rounded-xl p-8 border-2 hover:shadow-xl transition-all hover:-translate-y-1">
        <div className="flex items-center gap-4 mb-5">
          <div className={`w-14 h-14 bg-gradient-to-br ${colorClasses[color]} rounded-full flex items-center justify-center text-white shadow-md text-2xl`}>
            {icon}
          </div>
          <div className="flex-1">
            <h4 className="text-xl font-bold text-foreground">{title}</h4>
          </div>
          <div className={`text-xl font-bold px-4 py-2 rounded-lg shadow-sm ${
            score >= 80 
              ? 'bg-success/20 text-success border border-success/30' 
              : score >= 60 
              ? 'bg-warning/20 text-warning border border-warning/30' 
              : 'bg-destructive/20 text-destructive border border-destructive/30'
          }`}>
            {score}
          </div>
        </div>

        <Progress value={score} className="mb-5 h-3" />

        <p className="text-base text-foreground/90 mb-5 leading-relaxed">{feedback}</p>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="w-full hover:bg-primary/10 text-foreground font-medium"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-5 h-5 mr-2" />
              Ocultar dicas
            </>
          ) : (
            <>
              <ChevronDown className="w-5 h-5 mr-2" />
              Ver {tips.length} dicas práticas
            </>
          )}
        </Button>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 space-y-3"
          >
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3 bg-muted/40 rounded-lg p-4 border border-border/50">
                <div className="flex-shrink-0 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">✓</span>
                </div>
                <span className="text-sm text-foreground/90 leading-relaxed">{tip}</span>
              </div>
            ))}
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
};
