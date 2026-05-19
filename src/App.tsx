/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { HEROES } from './data/heroes';
import { Hero } from './types';
import DistrictMap from './components/DistrictMap';
import StoryReader from './components/StoryReader';
import Quiz from './components/Quiz';
import BadgeDisplay from './components/BadgeDisplay';
import LanguageToggle from './components/LanguageToggle';
import { BookOpen, Map as MapIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [language, setLanguage] = useState<'en' | 'kn'>('kn');
  const [badges, setBadges] = useState<string[]>([]);
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null);
  const [view, setView] = useState<'map' | 'story' | 'quiz'>('map');

  // Load badges from local storage
  useEffect(() => {
    const savedBadges = localStorage.getItem('namma-kathey-badges');
    if (savedBadges) {
      setBadges(JSON.parse(savedBadges));
    }
  }, []);

  const handleHeroSelect = (hero: Hero) => {
    setSelectedHero(hero);
    setView('story');
  };

  const handleStoryComplete = () => {
    setView('quiz');
  };

  const handleQuizComplete = (earned: boolean) => {
    if (earned && selectedHero && !badges.includes(selectedHero.id)) {
      const newBadges = [...badges, selectedHero.id];
      setBadges(newBadges);
      localStorage.setItem('namma-kathey-badges', JSON.stringify(newBadges));
    }
    setView('map');
    setSelectedHero(null);
  };

  return (
    <div className="min-h-screen bg-cultural pb-20 relative overflow-x-hidden">
      {/* Playful Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-[40%] right-[5%] w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-bounce-slow" />
      </div>

      <header className="sticky top-0 z-40 bg-cultural/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-primary/10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2.5 rounded-2xl shadow-lg shadow-primary/30 rotate-3">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black display-text tracking-tight text-gray-900 group">
            <span className="text-primary group-hover:text-secondary mb-3 transition-colors">Namma</span>
            <span className="text-gray-800">Kathey</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <LanguageToggle language={language} setLanguage={setLanguage} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto pt-8">
        <div className="px-6 mb-12 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="space-y-2 max-w-xl">
            <div className={`px-4 py-1 bg-accent/30 text-primary-dark rounded-full text-sm font-bold w-fit flex items-center gap-2 ${language === 'kn' ? 'kannada-text' : 'display-text uppercase tracking-widest'}`}>
              <Sparkles className="w-4 h-4" />
              {language === 'en' ? "Let's learn about our heroes!" : "ನಮ್ಮ ವೀರರನ್ನು ತಿಳಿಯೋಣ ಬನ್ನಿ!"}
            </div>
            <h2 className={`text-4xl md:text-5xl font-black text-gray-900 leading-tight ${language === 'kn' ? 'kannada-text leading-snug pt-2' : 'display-text'}`}>
              {language === 'en' 
                ? "Discover Brave Legends of Karnataka" 
                : "ಕರ್ನಾಟಕದ ಶೂರರ ಕತೆಗಳನ್ನು ಕೇಳಿ ಪಲವಂತರಾಗಿ"}
            </h2>
          </div>

          <div className="w-full md:w-auto">
            <h4 className={`text-sm font-bold text-gray-500 uppercase tracking-widest mb-3 ${language === 'kn' ? 'kannada-text' : 'display-text'}`}>
              {language === 'en' ? 'Your Heritage Badges' : 'ನಿಮ್ಮ ಪಾರಂಪರಿಕ ಪದಕಗಳು'}
            </h4>
            <BadgeDisplay badges={badges} allHeroes={HEROES} language={language} />
          </div>
        </div>

        <section className="relative">
          <div className="px-6 mb-6 flex items-center gap-2">
            <MapIcon className="w-5 h-5 text-secondary" />
            <span className={`font-bold text-gray-700 ${language === 'kn' ? 'kannada-text' : 'display-text'}`}>
              {language === 'en' ? 'Explore by District' : 'ಜಿಲ್ಲಾವಾರು ಹುಡುಕಿ'}
            </span>
          </div>
          
          <DistrictMap 
            heroes={HEROES} 
            language={language} 
            onSelectHero={handleHeroSelect} 
          />
        </section>
      </main>

      <AnimatePresence>
        {view === 'story' && selectedHero && (
          <StoryReader
            hero={selectedHero}
            language={language}
            onClose={() => setView('map')}
            onComplete={handleStoryComplete}
          />
        )}

        {view === 'quiz' && selectedHero && (
          <Quiz
            hero={selectedHero}
            language={language}
            onComplete={() => handleQuizComplete(true)} // Currently hardcoded true for simple flow
          />
        )}
      </AnimatePresence>

      {/* Footer Decoration */}
      <footer className="mt-20 border-t border-primary/5 py-12 text-center opacity-50 select-none pointer-events-none">
        <p className="display-text text-sm font-bold tracking-widest text-gray-400">
          KARNATAKA HERITAGE • EDUCATIONAL STORYBOOK
        </p>
      </footer>
    </div>
  );
}

