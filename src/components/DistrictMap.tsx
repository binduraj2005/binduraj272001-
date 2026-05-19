import { motion } from 'motion/react';
import { Hero } from '../types';
import { MapPin } from 'lucide-react';

interface DistrictMapProps {
  heroes: Hero[];
  language: 'en' | 'kn';
  onSelectHero: (hero: Hero) => void;
}

export default function DistrictMap({ heroes, language, onSelectHero }: DistrictMapProps) {
  const districts = Array.from(new Set(heroes.map(h => h.district[language])));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {heroes.map((hero, index) => (
        <motion.div
          key={hero.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 1 : -1 }}
          onClick={() => onSelectHero(hero)}
          className="cursor-pointer group relative bg-white rounded-3xl overflow-hidden border-4 border-white shadow-xl hover:shadow-2xl transition-all"
        >
          <div 
            className="h-40 w-full overflow-hidden relative"
            style={{ backgroundColor: hero.color + '20' }}
          >
            <img 
              src={hero.story[0].image} 
              alt={hero.name[language]} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm border border-black/5">
              <MapPin className="w-3 h-3 text-red-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-700">
                {hero.district[language]}
              </span>
            </div>
          </div>
          
          <div className="p-5 flex flex-col gap-2">
            <h3 className={`text-2xl font-bold flex flex-col leading-tight ${language === 'kn' ? 'kannada-text' : 'display-text'}`}>
              <span className="text-sm opacity-60 font-semibold">{hero.title[language]}</span>
              <span className="text-gray-900 group-hover:text-primary transition-colors">{hero.name[language]}</span>
            </h3>
            <p className={`text-sm text-gray-600 line-clamp-2 leading-relaxed ${language === 'kn' ? 'kannada-text' : ''}`}>
              {hero.summary[language]}
            </p>
            
            <div className="mt-2 flex items-center justify-between">
              <div className="flex -space-x-1">
                <div 
                  className="w-8 h-8 rounded-full border-2 border-white" 
                  style={{ backgroundColor: hero.color }}
                />
              </div>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                className="bg-secondary text-white px-5 py-2 rounded-2xl font-bold text-sm shadow-md hover:bg-secondary/90 transition-colors"
              >
                {language === 'en' ? 'Read Story' : 'ಕತೆ ಓದಿ'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
