import { motion } from 'framer-motion';
import { Trophy, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

interface CelebrationModalProps {
  open: boolean;
  onClose: () => void;
  type: 'category' | 'all';
  categoryName?: string;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  open,
  onClose,
  type,
  categoryName
}) => {
  const { t } = useApp();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="text-center"
        >
          <div className="mb-6">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 10, 0],
                scale: [1, 1.1, 1, 1.1, 1]
              }}
              transition={{ duration: 0.5, repeat: 2 }}
            >
              <Trophy className="w-20 h-20 mx-auto text-yellow-500" />
            </motion.div>
          </div>

          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center mb-2">
              {type === 'all' ? t.checklist.celebration.allComplete : t.checklist.celebration.categoryComplete}
            </DialogTitle>
            <DialogDescription className="text-center text-base">
              {type === 'all' 
                ? t.checklist.celebration.allCompleteDesc
                : `${categoryName} - ${t.checklist.celebration.categoryComplete}`
              }
            </DialogDescription>
          </DialogHeader>

          <Button
            onClick={onClose}
            className="w-full mt-6 bg-gradient-button text-white"
          >
            {t.checklist.celebration.continue}
          </Button>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
