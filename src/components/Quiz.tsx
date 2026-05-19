import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hero } from '../types';
import { CheckCircle2, XCircle, Award, ArrowRight } from 'lucide-react';

interface QuizProps {
  hero: Hero;
  language: 'en' | 'kn';
  onComplete: () => void;
}

export default function Quiz({ hero, language, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(index);
    if (index === hero.quiz[currentQuestion].correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < hero.quiz.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const isSuccess = score === hero.quiz.length;
    return (
      <div className="fixed inset-0 z-50 bg-cultural/95 backdrop-blur flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-[3rem] p-12 text-center shadow-2xl border-8 border-white"
        >
          <div className="relative mb-8 flex justify-center">
            {isSuccess ? (
              <motion.div
                initial={{ rotate: -20, scale: 0 }}
                animate={{ rotate: 0, scale: 1.2 }}
                className="bg-accent p-6 rounded-full shadow-lg"
              >
                <Award className="w-16 h-16 text-primary" />
              </motion.div>
            ) : (
              <div className="bg-gray-100 p-6 rounded-full">
                <ArrowRight className="w-16 h-16 text-gray-400" />
              </div>
            )}
          </div>
          
          <h2 className={`text-4xl font-bold mb-4 ${language === 'kn' ? 'kannada-text leading-relaxed' : 'display-text'}`}>
            {isSuccess 
              ? (language === 'en' ? 'Heritage Badge Earned!' : 'ಪದಕ ಗಳಿಸಿದೆ!')
              : (language === 'en' ? 'Good Effort!' : 'ಉತ್ತಮ ಪ್ರಯತ್ನ!')
            }
          </h2>
          
          <p className={`text-lg text-gray-600 mb-8 ${language === 'kn' ? 'kannada-text' : ''}`}>
            {isSuccess 
              ? (language === 'en' ? `You correctly answered all questions about ${hero.name.en}!` : `ನೀವು ${hero.name.kn} ಬಗ್ಗೆ ಸರಿಯಾಗಿ ಉತ್ತರಿಸಿದ್ದೀರಿ!`)
              : (language === 'en' ? `You got ${score}/${hero.quiz.length} correct. Read the story again!` : `ನೀವು ${score}/${hero.quiz.length} ಸರಿಯಾಗಿ ಉತ್ತರಿಸಿದ್ದೀರಿ. ಪುನಃ ಓದಿ!`)
            }
          </p>

          <button 
            onClick={onComplete}
            className="w-full bg-secondary text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:shadow-secondary/30 transition-all active:scale-95"
          >
            {language === 'en' ? 'Back to Map' : 'ನಕ್ಷೆಗೆ ಮರಳಿ'}
          </button>
        </motion.div>
      </div>
    );
  }

  const question = hero.quiz[currentQuestion];

  return (
    <div className="fixed inset-0 z-50 bg-cultural/95 backdrop-blur flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border-8 border-white relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-20 rounded-full blur-3xl -mr-16 -mt-16" />
        
        <header className="mb-8 flex justify-between items-end">
          <div>
            <span className="text-secondary font-bold tracking-widest text-sm uppercase">
              {language === 'en' ? 'Hero Quiz' : 'ವೀರರ ಕ್ವಿಜ್'}
            </span>
            <h3 className={`text-2xl font-bold text-gray-900 ${language === 'kn' ? 'kannada-text' : ''}`}>
              {hero.name[language]}
            </h3>
          </div>
          <div className="text-sm font-bold text-gray-400 tabular-nums">
            {currentQuestion + 1} / {hero.quiz.length}
          </div>
        </header>

        <div className="space-y-8">
          <h4 className={`text-2xl md:text-3xl font-bold text-gray-800 leading-snug ${language === 'kn' ? 'kannada-text leading-relaxed' : ''}`}>
            {question.question[language]}
          </h4>

          <div className="grid gap-4">
            {question.options[language].map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;
              
              let stateClasses = "bg-gray-50 border-gray-200 text-gray-700 hover:border-primary hover:bg-primary/5";
              if (selectedOption !== null) {
                if (isCorrect) stateClasses = "bg-green-50 border-green-500 text-green-700 shadow-md";
                else if (isSelected) stateClasses = "bg-red-50 border-red-500 text-red-700 shadow-md opacity-70";
                else stateClasses = "bg-gray-50 border-gray-100 text-gray-400 opacity-50";
              }

              return (
                <motion.button
                  key={idx}
                  whileHover={{ scale: selectedOption === null ? 1.02 : 1 }}
                  whileTap={{ scale: selectedOption === null ? 0.98 : 1 }}
                  onClick={() => handleOptionSelect(idx)}
                  className={`p-6 rounded-2xl border-4 text-left transition-all flex items-center justify-between group ${stateClasses}`}
                >
                  <span className={`text-xl font-bold ${language === 'kn' ? 'kannada-text' : ''}`}>
                    {option}
                  </span>
                  {selectedOption !== null && isCorrect && <CheckCircle2 className="w-8 h-8 text-green-500" />}
                  {selectedOption !== null && isSelected && !isCorrect && <XCircle className="w-8 h-8 text-red-500" />}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {selectedOption !== null && (
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onClick={handleNext}
                className="w-full mt-4 flex items-center justify-center gap-2 bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-primary/90 transition-all active:scale-95"
              >
                <span>{language === 'en' ? 'Continue' : 'ಮುಂದುವರಿಯು'}</span>
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
