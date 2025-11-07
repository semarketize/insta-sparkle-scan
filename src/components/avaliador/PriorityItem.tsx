import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface PriorityItemProps {
  number: number;
  title: string;
  description: string;
  impact: 'alto' | 'médio' | 'baixo';
}

const impactConfig = {
  alto: {
    colors: 'bg-destructive/10 text-destructive border-destructive/30',
    icon: AlertCircle,
    badgeClass: 'bg-destructive/20 text-destructive border border-destructive/50',
  },
  médio: {
    colors: 'bg-warning/10 text-warning border-warning/30',
    icon: AlertTriangle,
    badgeClass: 'bg-warning/20 text-warning border border-warning/50',
  },
  baixo: {
    colors: 'bg-primary/10 text-primary border-primary/30',
    icon: Info,
    badgeClass: 'bg-primary/20 text-primary border border-primary/50',
  },
};

export const PriorityItem: React.FC<PriorityItemProps> = ({
  number,
  title,
  description,
  impact
}) => {
  const { t } = useApp();
  const config = impactConfig[impact];
  const Icon = config.icon;

  return (
    <Card className="p-5 border-2 hover:shadow-lg transition-all hover:-translate-y-0.5">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg shadow-md">
          {number}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h5 className="font-bold text-lg text-foreground">{title}</h5>
            <Badge className={config.badgeClass}>
              <Icon className="w-3 h-3 mr-1" />
              {t.priorities.impactLabels[impact]}
            </Badge>
          </div>
          <p className="text-base text-foreground/90 leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
};
