export interface Hero {
  id: string;
  name: {
    en: string;
    kn: string;
  };
  district: {
    en: string;
    kn: string;
  };
  title: {
    en: string;
    kn: string;
  };
  summary: {
    en: string;
    kn: string;
  };
  story: StoryPage[];
  quiz: QuizQuestion[];
  statueLocation: {
    name: {
      en: string;
      kn: string;
    };
    coordinates: [number, number]; // [lat, lng]
  };
  color: string; // Theme color for this hero's UI
}

export interface StoryPage {
  image: string;
  content: {
    en: string;
    kn: string;
  };
}

export interface QuizQuestion {
  question: {
    en: string;
    kn: string;
  };
  options: {
    en: string[];
    kn: string[];
  };
  correctIndex: number;
}

export interface UserProfile {
  badges: string[]; // Hero IDs for which badge is earned
  language: 'en' | 'kn';
}
