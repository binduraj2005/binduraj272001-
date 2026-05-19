import { Languages } from 'lucide-react';

interface LanguageToggleProps {
  language: 'en' | 'kn';
  setLanguage: (lang: 'en' | 'kn') => void;
}

export default function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
      className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border-2 border-primary hover:bg-primary hover:text-white transition-all transform active:scale-95 group"
    >
      <Languages className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      <span className={`font-bold ${language === 'kn' ? 'kannada-text' : 'display-text tracking-wide'}`}>
        {language === 'en' ? 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ' : 'Switch to English'}
      </span>
    </button>
  );
}
