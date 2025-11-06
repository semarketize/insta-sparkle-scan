import { motion } from 'framer-motion';
interface ScoreCircleProps {
  score: number;
}
export const ScoreCircle: React.FC<ScoreCircleProps> = ({
  score
}) => {
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - score / 100);
  const getScoreColor = () => {
    if (score >= 80) return 'hsl(160 84% 39%)'; // success
    if (score >= 60) return 'hsl(38 92% 50%)'; // warning
    return 'hsl(0 84.2% 60.2%)'; // destructive
  };

  return <div className="relative">
      <svg className="w-40 h-40 md:w-48 md:h-48 transform -rotate-90">
        <circle cx="96" cy="96" r={radius} stroke="hsl(var(--muted))" strokeWidth="12" fill="none" />
        <motion.circle cx="96" cy="96" r={radius} stroke={getScoreColor()} strokeWidth="12" fill="none" strokeDasharray={circumference} initial={{
        strokeDashoffset: circumference
      }} animate={{
        strokeDashoffset
      }} transition={{
        duration: 1.5,
        ease: 'easeOut'
      }} strokeLinecap="round" />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span initial={{
        scale: 0
      }} animate={{
        scale: 1
      }} transition={{
        delay: 0.5,
        type: 'spring'
      }} className="text-5xl md:text-6xl font-bold text-foreground">
          {score}
        </motion.span>
        <span className="text-lg md:text-xl text-muted-foreground">/100</span>
      </div>
    </div>;
};