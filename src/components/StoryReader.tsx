import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hero } from '../types';
import { ChevronLeft, ChevronRight, Volume2, X, MapPin } from 'lucide-react';

interface StoryReaderProps {
  hero: Hero;
  language: 'en' | 'kn';
  onClose: () => void;
  onComplete: () => void;
}

export default function StoryReader({ hero, language, onClose, onComplete }: StoryReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showMemorial, setShowMemorial] = useState(false);

  const speak = (text: string) => {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    // Note: Kannada support depends on browser/OS. Defaulting to generic if not found.
    utterance.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.9;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // Stop speaking when page changes
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [currentPage]);

  const handleNext = () => {
    if (currentPage < hero.story.length - 1) {
      setCurrentPage(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-cultural flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full h-[85vh] bg-white rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col border-8 border-white">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
          <motion.div 
            className="h-full bg-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentPage + 1) / hero.story.length) * 100}%` }}
          />
        </div>

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur rounded-full shadow-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-all border border-black/5"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="absolute inset-0 flex flex-col md:flex-row"
            >
              <div className="md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
                <img 
                  src={hero.story[currentPage].image} 
                  alt={hero.name[language]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:hidden" />
              </div>
              
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center gap-8 bg-white">
                <div className="space-y-4">
                  <header className="flex flex-col">
                    <span className={`text-xs font-bold uppercase tracking-widest text-primary ${language === 'kn' ? 'kannada-text' : ''}`}>
                      {hero.district[language]} • {hero.title[language]}
                    </span>
                    <h2 className={`text-4xl font-bold text-gray-900 ${language === 'kn' ? 'kannada-text leading-relaxed' : 'display-text'}`}>
                      {hero.name[language]}
                    </h2>
                  </header>
                  
                  <p className={`text-xl md:text-2xl text-gray-700 leading-relaxed font-medium ${language === 'kn' ? 'kannada-text leading-[1.8] text-2xl' : ''}`}>
                    {hero.story[currentPage].content[language]}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => speak(hero.story[currentPage].content[language])}
                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all transform active:scale-95 ${
                      isSpeaking ? 'bg-primary text-white scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Volume2 className={isSpeaking ? 'animate-pulse' : ''} />
                    <span>{language === 'en' ? 'Listen' : 'ಕೇಳಿ'}</span>
                  </button>

                  <button 
                    onClick={() => setShowMemorial(true)}
                    className="flex items-center gap-3 px-6 py-3 rounded-2xl font-bold bg-secondary/10 text-secondary hover:bg-secondary/20 transition-all"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>{language === 'en' ? 'Statue Finder' : 'ಪ್ರತಿಮೆ ಎಲ್ಲಿದೆ?'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence>
            {showMemorial && (
              <motion.div 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 100 }}
                className="absolute inset-0 z-20 bg-cultural flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="bg-white p-12 rounded-[3rem] shadow-xl max-w-md border-4 border-secondary/20">
                  <div className="bg-secondary/20 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
                    <MapPin className="w-12 h-12 text-secondary" />
                  </div>
                  <h3 className={`text-3xl font-black mb-4 ${language === 'kn' ? 'kannada-text leading-relaxed' : 'display-text'}`}>
                    {language === 'en' ? 'Visit Memorial' : 'ಸ್ಮಾರಕಕ್ಕೆ ಭೇಟಿ ನೀಡಿ'}
                  </h3>
                  <p className={`text-xl text-gray-600 mb-8 font-bold ${language === 'kn' ? 'kannada-text pb-4' : ''}`}>
                    {hero.statueLocation.name[language]}
                  </p>
                  <div className="flex flex-col gap-3">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${hero.statueLocation.coordinates[0]},${hero.statueLocation.coordinates[1]}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-white py-4 rounded-2xl font-bold text-xl shadow-lg"
                    >
                      {language === 'en' ? 'Open in Maps' : 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ'}
                    </a>
                    <button 
                      onClick={() => setShowMemorial(false)}
                      className="text-gray-500 font-bold py-2"
                    >
                      {language === 'en' ? 'Go Back' : 'ಹಿಂದಕ್ಕೆ ಹೋಗಿ'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>


        {/* Navigation Controls */}
        <div className="p-8 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <button 
            disabled={currentPage === 0}
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-500 hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
            <span className="font-bold hidden sm:inline">{language === 'en' ? 'Back' : 'ಅಹಿಂದೆ'}</span>
          </button>
          
          <div className="flex gap-2">
            {hero.story.map((_, i) => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-full transition-all ${i === currentPage ? 'bg-primary scale-125' : 'bg-gray-300'}`} 
              />
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:shadow-primary/30 transition-all"
          >
            <span className="font-bold">
              {currentPage === hero.story.length - 1 
                ? (language === 'en' ? 'Start Quiz' : 'ಕ್ವಿಜ್ ಶುರುಮಾಡಿ') 
                : (language === 'en' ? 'Next' : 'ಮುಂದೆ')}
            </span>
            <ChevronRight className="w-8 h-8" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
