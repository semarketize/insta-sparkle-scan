import React from 'react';
import { Upload, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
interface UploadZoneProps {
  onFileSelect: (file: File) => void;
}
export const UploadZone: React.FC<UploadZoneProps> = ({
  onFileSelect
}) => {
  const {
    t
  } = useApp();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  };
  const handleClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };
  return <Card className="bg-card-glass border-2 border-purple-200 rounded-2xl p-6 md:p-8 mb-8">
      <div className="border-4 border-dashed border-gray-300 rounded-xl p-8 md:p-12 text-center min-h-[300px] md:min-h-[400px] flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-purple-50/30 transition-all duration-300" onDragOver={handleDragOver} onDrop={handleDrop} onClick={handleClick}>
        <motion.div animate={{
        y: [0, -10, 0]
      }} transition={{
        duration: 2,
        repeat: Infinity
      }}>
          <Upload className="w-16 h-16 md:w-20 md:h-20 text-primary mb-4" />
        </motion.div>

        <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-2">
          {t.upload.title}
        </h3>

        <p className="text-sm md:text-base text-muted-foreground mb-4">
          {t.upload.subtitle}
        </p>

        <div className="flex gap-2 flex-wrap justify-center">
          <Badge variant="outline" className="bg-white border-2 border-purple-400 text-purple-700 font-semibold">PNG</Badge>
          <Badge variant="outline" className="bg-white border-2 border-pink-400 text-pink-700 font-semibold">JPG</Badge>
          <Badge variant="outline" className="bg-white border-2 border-blue-400 text-blue-700 font-semibold">JPEG</Badge>
          <Badge variant="outline" className="bg-white border-2 border-orange-400 text-orange-700 font-semibold">{t.upload.maxSize}</Badge>
        </div>

        <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/jpg" className="hidden" onChange={handleFileChange} />
      </div>

      
    </Card>;
};