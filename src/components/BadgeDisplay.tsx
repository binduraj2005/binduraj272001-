import { Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BadgeDisplayProps {
  badges: string[];
  allHeroes: { id: string; name: { en: string; kn: string }; color: string }[];
  language: 'en' | 'kn';
}

export default function BadgeDisplay({ badges, allHeroes, language }: BadgeDisplayProps) {
  return (
    <div className="flex flex-wrap gap-2 p-4 bg-white/50 rounded-2xl shadow-inner border-2 border-dashed border-primary/20">
      <AnimatePresence>
        {allHeroes.map((hero) => {
          const isEarned = badges.includes(hero.id);
          return (
            <motion.div
              key={hero.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`relative flex items-center justify-center p-3 rounded-full border-2 transition-all duration-500 ${
                isEarned 
                  ? 'bg-accent border-accent shadow-lg shadow-accent/40' 
                  : 'bg-gray-200/50 border-gray-300 grayscale opacity-40'
              }`}
              title={hero.name[language]}
            >
              <Award className={`w-8 h-8 ${isEarned ? 'text-primary' : 'text-gray-500'}`} />
              {isEarned && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-white"
                >
                  ✓
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
      {badges.length === 0 && (
        <p className="text-xs text-gray-500 font-medium self-center px-2 italic">
          {language === 'en' ? 'Earn badges by finishing quizzes!' : 'ಕ್ವಿಜ್ ಮುಗಿಸಿ ಪದಕಗಳನ್ನು ಗಳಿಸಿ!'}
        </p>
      )}
    </div>
  );
}
