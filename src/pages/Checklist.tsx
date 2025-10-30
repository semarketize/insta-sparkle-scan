import { useState, useEffect } from 'react';
import { Instagram, ArrowLeft, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { LanguageSelector } from '@/components/shared/LanguageSelector';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { ChecklistCard } from '@/components/checklist/ChecklistCard';
import { CelebrationModal } from '@/components/checklist/CelebrationModal';
import { useApp } from '@/context/AppContext';

const categoryColors = {
  profile: 'from-purple-500 to-purple-600',
  content: 'from-blue-500 to-blue-600',
  reels: 'from-pink-500 to-pink-600',
  engagement: 'from-orange-500 to-orange-600',
  advanced: 'from-emerald-500 to-emerald-600',
};

export default function Checklist() {
  const { t, language, checklistItems, toggleChecklistItem, checklistProgress } = useApp();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [celebrationModal, setCelebrationModal] = useState<{
    open: boolean;
    type: 'category' | 'all';
    categoryName?: string;
  }>({
    open: false,
    type: 'category'
  });

  const categories = ['all', 'profile', 'content', 'reels', 'engagement', 'advanced'];

  const filteredItems = activeCategory === 'all'
    ? checklistItems
    : checklistItems.filter(item => item.category === activeCategory);

  // Check for category completion
  useEffect(() => {
    if (activeCategory !== 'all') {
      const categoryItems = checklistItems.filter(item => item.category === activeCategory);
      const allCompleted = categoryItems.length > 0 && categoryItems.every(item => item.isCompleted);
      
      if (allCompleted) {
        setCelebrationModal({
          open: true,
          type: 'category',
          categoryName: t.checklist.categories[activeCategory as keyof typeof t.checklist.categories]
        });
      }
    }
  }, [checklistItems, activeCategory]);

  // Check for full completion
  useEffect(() => {
    if (checklistProgress.completed === checklistProgress.total && checklistProgress.total > 0) {
      setCelebrationModal({
        open: true,
        type: 'all'
      });
    }
  }, [checklistProgress]);

  return (
    <div className="min-h-screen bg-gradient-app">
      <LanguageSelector />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-white hover:text-white/80 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'pt-BR' ? 'Voltar' : language === 'en' ? 'Back' : 'Volver'}
          </Button>

          <div className="text-center">
            <Instagram className="w-12 h-12 mx-auto mb-4 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary mb-3">
              {t.checklist.title}
            </h1>
            <p className="text-gray-300 text-base md:text-lg mb-6">
              {t.checklist.subtitle}
            </p>

            {/* Progress */}
            <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-semibold">
                  {t.checklist.progress}
                </span>
                <span className="text-white font-bold text-xl">
                  {checklistProgress.percentage}% {t.checklist.completed}
                </span>
              </div>
              <Progress value={checklistProgress.percentage} className="h-3" />
              <p className="text-white/70 text-sm mt-2">
                {checklistProgress.completed} / {checklistProgress.total} {language === 'pt-BR' ? 'itens completados' : language === 'en' ? 'items completed' : 'elementos completados'}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-8 bg-white/10 backdrop-blur-md p-2">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat} className="text-white data-[state=active]:bg-white data-[state=active]:text-primary">
                {t.checklist.categories[cat as keyof typeof t.checklist.categories]}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="space-y-4">
            {filteredItems
              .sort((a, b) => a.order - b.order)
              .map((item) => (
                <ChecklistCard
                  key={item.id}
                  id={item.id}
                  title={item.title[language]}
                  description={item.description[language]}
                  steps={item.steps[language]}
                  importance={item.importance}
                  isCompleted={item.isCompleted || false}
                  onToggle={toggleChecklistItem}
                />
              ))}
          </div>
        </Tabs>

        {/* Back to Evaluator Button */}
        <div className="mt-12 text-center">
          <Button
            onClick={() => navigate('/')}
            size="lg"
            className="bg-white text-primary hover:bg-gray-100"
          >
            <Home className="w-5 h-5 mr-2" />
            {language === 'pt-BR' ? 'Voltar ao Avaliador' : language === 'en' ? 'Back to Evaluator' : 'Volver al Evaluador'}
          </Button>
        </div>
      </div>

      <CelebrationModal
        open={celebrationModal.open}
        onClose={() => setCelebrationModal({ ...celebrationModal, open: false })}
        type={celebrationModal.type}
        categoryName={celebrationModal.categoryName}
      />

      <WhatsAppButton />
    </div>
  );
}
