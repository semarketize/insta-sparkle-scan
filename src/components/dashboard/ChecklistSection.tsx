import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

export const ChecklistSection = () => {
  const navigate = useNavigate();
  const { t } = useApp();
  
  // Mock data - em produção viria do banco de dados
  const progress = 60;
  const topItems = [
    { id: 1, text: 'Otimizar foto de perfil profissional', completed: true },
    { id: 2, text: 'Adicionar CTA clara na bio', completed: true },
    { id: 3, text: 'Criar destaques organizados', completed: true },
    { id: 4, text: 'Postar 3 stories por dia', completed: false },
    { id: 5, text: 'Responder comentários em até 1h', completed: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {t.dashboard.checklistSection.title}
        </CardTitle>
        <CardDescription>
          {t.dashboard.checklistSection.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{t.dashboard.checklistSection.overallProgress}</span>
            <span className="text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="space-y-2">
          {topItems.map((item) => (
            <div 
              key={item.id}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              {item.completed ? (
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              )}
              <span className={`text-sm ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <Button 
          variant="gradient"
          className="w-full group"
          onClick={() => navigate('/checklist')}
        >
          {t.dashboard.checklistSection.viewComplete}
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
    </motion.div>
  );
};