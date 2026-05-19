import { Hero } from '../types';

export const HEROES: Hero[] = [
  {
    id: 'sangolli-rayanna',
    name: {
      en: 'Sangolli Rayanna',
      kn: 'ಸಂಗೊಳ್ಳಿ ರಾಯಣ್ಣ'
    },
    district: {
      en: 'Belagavi',
      kn: 'ಬೆಳಗಾವಿ'
    },
    title: {
      en: 'The Great Warrior',
      kn: 'ಮಹಾ ಶೂರ'
    },
    summary: {
      en: 'A brave warrior who fought for the independence of Kittur kingdom.',
      kn: 'ಕಿತ್ತೂರು ಸಂಸ್ಥಾನದ ಸ್ವಾತಂತ್ರ್ಯಕ್ಕಾಗಿ ಹೋರಾಡಿದ ಮಹಾ ಶೂರ.'
    },
    color: '#3b82f6',
    story: [
      {
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'Sangolli Rayanna was the army chief of Kittur kingdom. He was a loyal follower of Kittur Chennamma.',
          kn: 'ಸಂಗೊಳ್ಳಿ ರಾಯಣ್ಣ ಕಿತ್ತೂರು ಸಂಸ್ಥಾನದ ಸೇನಾ ಮುಖ್ಯಸ್ಥರಾಗಿದ್ದರು. ಇವರು ಕಿತ್ತೂರು ಚೆನ್ನಮ್ಮನ ಪರಮ ಅನುಯಾಯಿಯಾಗಿದ್ದರು.'
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1621609764095-b32bbe35cf3a?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'He fought bravely against the British East India Company using guerrilla warfare.',
          kn: 'ಅವರು ಬ್ರಿಟಿಷ್ ಈಸ್ಟ್ ಇಂಡಿಯಾ ಕಂಪನಿಯ ವಿರುದ್ಧ ಗೆರಿಲ್ಲಾ ಯುದ್ಧ ತಂತ್ರವನ್ನು ಬಳಸಿ ಧೈರ್ಯದಿಂದ ಹೋರಾಡಿದರು.'
        }
      }
    ],
    quiz: [
      {
        question: {
          en: 'Whose loyal follower was Sangolli Rayanna?',
          kn: 'ಸಂಗೊಳ್ಳಿ ರಾಯಣ್ಣ ಯಾರು ಪರಮ ಅನುಯಾಯಿಯಾಗಿದ್ದರು?'
        },
        options: {
          en: ['Kittur Chennamma', 'Kempe Gowda', 'Tipu Sultan'],
          kn: ['ಕಿತ್ತೂರು ಚೆನ್ನಮ್ಮ', 'ಕೆಂಪೇಗೌಡ', 'ಟಿಪ್ಪು ಸುಲ್ತಾನ್']
        },
        correctIndex: 0
      }
    ],
    statueLocation: {
      name: {
        en: 'Sangolli Rayanna Memorial, Nandagad',
        kn: 'ಸಂಗೊಳ್ಳಿ ರಾಯಣ್ಣ ಸ್ಮಾರಕ, ನಂದಗಡ'
      },
      coordinates: [15.5456, 74.5269]
    }
  },
  {
    id: 'kempe-gowda',
    name: {
      en: 'Kempe Gowda',
      kn: 'ಕೆಂಪೇಗೌಡ'
    },
    district: {
      en: 'Bengaluru',
      kn: 'ಬೆಂಗಳೂರು'
    },
    title: {
      en: 'Founder of Bengaluru',
      kn: 'ಬೆಂಗಳೂರು ನಿರ್ಮಾತೃ'
    },
    summary: {
      en: 'The chieftain who founded the modern city of Bengaluru.',
      kn: 'ಆಧುನಿಕ ಬೆಂಗಳೂರು ನಗರವನ್ನು ಸ್ಥಾಪಿಸಿದ ಪಾಳೆಯಗಾರರು.'
    },
    color: '#ef4444',
    story: [
      {
        image: 'https://images.unsplash.com/photo-1596422846543-75c6fc18a593?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'Kempe Gowda I was a chieftain under the Vijayanagara Empire.',
          kn: 'ಮೊದಲನೇ ಕೆಂಪೇಗೌಡರು ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ಅಡಿಯಲ್ಲಿದ್ದ ಪಾಳೆಯಗಾರರಾಗಿದ್ದರು.'
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1594911776949-a3d84f8db859?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'In 1537, he built a mud fort and founded the city of Bengaluru, planning its streets and layout.',
          kn: '೧೫೩೭ ರಲ್ಲಿ ಅವರು ಮಣ್ಣಿನ ಕೋಟೆಯನ್ನು ಕಟ್ಟಿ ಬೆಂಗಳೂರು ನಗರವನ್ನು ಸ್ಥಾಪಿಸಿದರು.'
        }
      }
    ],
    quiz: [
      {
        question: {
          en: 'In which year did Kempe Gowda found Bengaluru?',
          kn: 'ಕೆಂಪೇಗೌಡರು ಬೆಂಗಳೂರನ್ನು ಯಾವ ವರ್ಷದಲ್ಲಿ ಸ್ಥಾಪಿಸಿದರು?'
        },
        options: {
          en: ['1537', '1947', '1857'],
          kn: ['೧೫೩೭', '೧೯೪೭', '೧೮೫೭']
        },
        correctIndex: 0
      }
    ],
    statueLocation: {
      name: {
        en: 'Statue of Prosperity, Bengaluru Airport',
        kn: 'ಪ್ರಗತಿಯ ಪ್ರತಿಮೆ, ಬೆಂಗಳೂರು ವಿಮಾನ ನಿಲ್ದಾಣ'
      },
      coordinates: [13.2007, 77.7101]
    }
  },
  {
    id: 'kittur-chennamma',
    name: {
      en: 'Kittur Chennamma',
      kn: 'ಕಿತ್ತೂರು ಚೆನ್ನಮ್ಮ'
    },
    district: {
      en: 'Belagavi',
      kn: 'ಬೆಳಗಾವಿ'
    },
    title: {
      en: 'Queen of Kittur',
      kn: 'ಕಿತ್ತೂರು ರಾಣಿ'
    },
    summary: {
      en: 'One of the first female rulers to lead an armed rebellion against the British.',
      kn: 'ಬ್ರಿಟಿಷರ ವಿರುದ್ಧ ಸಶಸ್ತ್ರ ಬಂಡಾಯ ನಡೆಸಿದ ಮೊದಲ ಮಹಿಳಾ ಆಡಳಿತಗಾರರಲ್ಲಿ ಒಬ್ಬರು.'
    },
    color: '#f59e0b',
    story: [
      {
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'Rani Chennamma lead the Kittur rebellion of 1824.',
          kn: 'ರಾಣಿ ಚೆನ್ನಮ್ಮ ೧೮೨೪ ರ ಕಿತ್ತೂರು ಬಂಡಾಯವನ್ನು ಮುನ್ನಡೆಸಿದರು.'
        }
      }
    ],
    quiz: [
      {
        question: {
          en: 'Which kingdom did Chennamma rule?',
          kn: 'ಚೆನ್ನಮ್ಮ ಯಾವ ಸಂಸ್ಥಾನವನ್ನು ಆಳಿದರು?'
        },
        options: {
          en: ['Kittur', 'Mysuru', 'Hampi'],
          kn: ['ಕಿತ್ತೂರು', 'ಮೈಸೂರು', 'ಹಂಪಿ']
        },
        correctIndex: 0
      }
    ],
    statueLocation: {
      name: {
        en: 'Kittur Fort, Belagavi',
        kn: 'ಕಿತ್ತೂರು ಕೋಟೆ, ಬೆಳಗಾವಿ'
      },
      coordinates: [15.6025, 74.8219]
    }
  },
  {
    id: 'sir-mv',
    name: {
      en: 'Sir M. Visvesvaraya',
      kn: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ'
    },
    district: {
      en: 'Chikkaballapura',
      kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ'
    },
    title: {
      en: 'The Master Builder',
      kn: 'ಭಾರತ ರತ್ನ'
    },
    summary: {
      en: 'A world-renowned engineer and the 19th Diwan of Mysore.',
      kn: 'ವಿಶ್ವವಿಖ್ಯಾತ ಇಂಜಿನಿಯರ್ ಮತ್ತು ಮೈಸೂರಿನ ೧೯ನೇ ದಿವಾನರು.'
    },
    color: '#059669',
    story: [
      {
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'Sir MV is known for building the Krishna Raja Sagara dam in Mandya.',
          kn: 'ಸರ್ ಎಂ ವಿ ಅವರು ಮಂಡ್ಯದಲ್ಲಿ ಕೃಷ್ಣ ರಾಜ ಸಾಗರ ಅಣೆಕಟ್ಟನ್ನು ನಿರ್ಮಿಸಿದ್ದಕ್ಕೆ ಹೆಸರುವಾಸಿಯಾಗಿದ್ದಾರೆ.'
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'His birthday, September 15, is celebrated as Engineers Day in India.',
          kn: 'ಸೆಪ್ಟೆಂಬರ್ ೧೫ ರಂದು ಅವರ ಜನ್ಮದಿನವನ್ನು ಭಾರತದಲ್ಲಿ ಇಂಜಿನಿಯರ್‌ಗಳ ದಿನವಾಗಿ ಆಚರಿಸಲಾಗುತ್ತದೆ.'
        }
      }
    ],
    quiz: [
      {
        question: {
          en: 'Which dam did Sir MV build?',
          kn: 'ಸರ್ ಎಂ ವಿ ಅವರು ಯಾವ ಅಣೆಕಟ್ಟನ್ನು ನಿರ್ಮಿಸಿದರು?'
        },
        options: {
          en: ['KRS Dam', 'Tungabhadra', 'Almatti'],
          kn: ['ಕೆ.ಆರ್.ಎಸ್ ಅಣೆಕಟ್ಟು', 'ತುಂಗಭದ್ರಾ', 'ಆಲಮಟ್ಟಿ']
        },
        correctIndex: 0
      }
    ],
    statueLocation: {
      name: {
        en: 'Visvesvaraya Memorial, Muddenahalli',
        kn: 'ವಿಶ್ವೇಶ್ವರಯ್ಯ ಸ್ಮಾರಕ, ಮುದ್ದೇನಹಳ್ಳಿ'
      },
      coordinates: [13.3934, 77.7126]
    }
  },
  {
    id: 'onake-obavva',
    name: {
      en: 'Onake Obavva',
      kn: 'ಓಬವ್ವ'
    },
    district: {
      en: 'Chitradurga',
      kn: 'ಚಿತ್ರದುರ್ಗ'
    },
    title: {
      en: 'The Brave Woman',
      kn: 'ವೀರವನಿತೆ'
    },
    summary: {
      en: 'A woman who fought Hyder Ali\'s soldiers single-handedly with a pestle (Onake).',
      kn: 'ಕೇವಲ ಒನಕೆಯನ್ನು ಹಿಡಿದು ಹೈದರ್ ಅಲಿಯ ಸೈನಿಕರ ವಿರುದ್ಧ ಒಬ್ಬಂಟಿಯಾಗಿ ಹೋರಾಡಿದ ವೀರವನಿತೆ.'
    },
    color: '#9333ea',
    story: [
      {
        image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'Obavva was the wife of a guard at the Chitradurga Fort.',
          kn: 'ಓಬವ್ವ ಚಿತ್ರದುರ್ಗದ ಕೋಟೆಯ ಕಾವಲುಗಾರನ ಹೆಂಡತಿಯಾಗಿದ್ದರು.'
        }
      },
      {
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1000',
        content: {
          en: 'When Hyder Ali\'s soldiers tried to enter the fort through a secret hole, she stopped them all with an "Onake".',
          kn: 'ಹೈದರ್ ಅಲಿಯ ಸೈನಿಕರು ಕೋಟೆಯ ರಹಸ್ಯ ಕಿಂಡಿಯಿಂದ ಒಳಗೆ ಬರಲು ಪ್ರಯತ್ನಿಸಿದಾಗ, ಅವರು ಪ್ರತಿಯೊಬ್ಬರನ್ನು "ಒನಕೆ" ಯಿಂದ ಹೊಡೆದು ಕೊಂದರು.'
        }
      }
    ],
    quiz: [
      {
        question: {
          en: 'What weapon did Obavva use?',
          kn: 'ಓಬವ್ವ ಯಾವ ಆಯುಧವನ್ನು ಬಳಸಿದರು?'
        },
        options: {
          en: ['Onake (Pestle)', 'Sword', 'Bow and Arrow'],
          kn: ['ಒನಕೆ', 'ಕತ್ತಿ', 'ಬಿಲ್ಲು ಬಾಣ']
        },
        correctIndex: 0
      }
    ],
    statueLocation: {
      name: {
        en: 'Obavva Statue, Chitradurga Fort',
        kn: 'ಓಬವ್ವ ಪ್ರತಿಮೆ, ಚಿತ್ರದುರ್ಗ ಕೋಟೆ'
      },
      coordinates: [14.2317, 76.4022]
    }
  }
];

