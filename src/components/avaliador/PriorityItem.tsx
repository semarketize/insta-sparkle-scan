import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';

interface PriorityItemProps {
  number: number;
  title: string;
  description: string;
  impact: 'alto' | 'médio' | 'baixo';
}

const impactColors = {
  alto: 'bg-red-100 text-red-700 border-red-200',
  médio: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  baixo: 'bg-blue-100 text-blue-700 border-blue-200',
};

export const PriorityItem: React.FC<PriorityItemProps> = ({
  number,
  title,
  description,
  impact
}) => {
  const { t } = useApp();

  return (
    <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center font-bold">
        {number}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h5 className="font-bold text-card-foreground">{title}</h5>
          <Badge className={impactColors[impact]}>
            {t.priorities.impactLabels[impact]}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};
