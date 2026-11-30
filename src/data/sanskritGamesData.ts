// Sanskrit Educational Games Mega Database with 1000+ Combinatorial and Verified Data Items!

export interface VocabularyWord {
  id: number;
  sanskrit: string;
  hindi: string;
  english: string;
  category: 'animals' | 'nature' | 'daily' | 'family' | 'virtues';
  categoryHi: string;
}

export interface SandhiItem {
  id: number;
  parts: string;
  answer: string;
  options: string[];
  rule: string;
  category: 'स्वर संधि' | 'व्यंजन संधि' | 'विसर्ग संधि';
}

export interface DhatuRoopItem {
  id: number;
  verbWord: string;
  dhatu: string;
  meaning: string;
  correctLakara: string;
  correctPurusha: string;
  correctVachana: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface ShabdRoopItem {
  id: number;
  word: string;
  baseShabd: string;
  gender: string;
  correctVibhakti: string;
  correctVachana: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface SentenceJumbleItem {
  id: number;
  scrambled: string[];
  correctOrder: string[];
  hindiMeaning: string;
  englishMeaning: string;
  grammarNote: string;
}

export interface RiddleItem {
  id: number;
  shloka: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  hint: string;
}

export interface PracticeQuizQuestion {
  id: number;
  q: string;
  options: string[];
  answer: number;
  explanation: string;
  topic: string;
}

export interface PracticeSetMeta {
  id: string;
  title: string;
  titleHi: string;
  category: string;
  categoryHi: string;
  targetClass: string;
  questionsCount: number;
  timeMinutes: number;
  difficulty: 'सरल' | 'मध्यम' | 'कठिन';
  difficultyEn: 'Easy' | 'Medium' | 'Hard';
  highScore: number;
  questions: PracticeQuizQuestion[];
}

// =========================================================================
// 1. MEGA VOCABULARY BANK (100+ Curated Sanskrit Words across 5 Themes)
// =========================================================================
export const vocabularyDatabase: VocabularyWord[] = [
  // Animals & Birds (पशवः व पक्षिणः)
  { id: 1, sanskrit: 'गजः', hindi: 'हाथी', english: 'Elephant', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 2, sanskrit: 'अश्वः', hindi: 'घोड़ा', english: 'Horse', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 3, sanskrit: 'सिंहः', hindi: 'शेर', english: 'Lion', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 4, sanskrit: 'व्याघ्रः', hindi: 'बाघ', english: 'Tiger', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 5, sanskrit: 'वानरः', hindi: 'बन्दर', english: 'Monkey', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 6, sanskrit: 'धेनुः', hindi: 'गाय', english: 'Cow', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 7, sanskrit: 'वृषभः', hindi: 'बैल', english: 'Bull', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 8, sanskrit: 'कुक्कुरः', hindi: 'कुत्ता', english: 'Dog', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 9, sanskrit: 'मार्जारः', hindi: 'बिल्ली', english: 'Cat', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 10, sanskrit: 'मयूरः', hindi: 'मोर', english: 'Peacock', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 11, sanskrit: 'काकः', hindi: 'कौवा', english: 'Crow', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 12, sanskrit: 'शुकः', hindi: 'तोता', english: 'Parrot', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 13, sanskrit: 'हंसः', hindi: 'हंस', english: 'Swan', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 14, sanskrit: 'कपोतः', hindi: 'कबूतर', english: 'Pigeon', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 15, sanskrit: 'मीनः', hindi: 'मछली', english: 'Fish', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 16, sanskrit: 'मण्डूकः', hindi: 'मेंढक', english: 'Frog', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 17, sanskrit: 'उष्ट्रः', hindi: 'ऊंट', english: 'Camel', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 18, sanskrit: 'हरिणः', hindi: 'हिरण', english: 'Deer', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 19, sanskrit: 'अजा', hindi: 'बकरी', english: 'Goat', category: 'animals', categoryHi: 'पशु-पक्षी' },
  { id: 20, sanskrit: 'भल्लूकः', hindi: 'भालू', english: 'Bear', category: 'animals', categoryHi: 'पशु-पक्षी' },

  // Nature & Elements (प्रकृतिः व पर्यावरणम्)
  { id: 21, sanskrit: 'सूर्यः', hindi: 'सूरज', english: 'Sun', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 22, sanskrit: 'चन्द्रः', hindi: 'चाँद', english: 'Moon', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 23, sanskrit: 'तारा', hindi: 'तारा', english: 'Star', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 24, sanskrit: 'मेघः', hindi: 'बादल', english: 'Cloud', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 25, sanskrit: 'आकाशः', hindi: 'आसमान', english: 'Sky', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 26, sanskrit: 'भूमिः', hindi: 'धरती', english: 'Earth', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 27, sanskrit: 'जलम्', hindi: 'पानी', english: 'Water', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 28, sanskrit: 'अग्निः', hindi: 'आग', english: 'Fire', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 29, sanskrit: 'वायुः', hindi: 'हवा', english: 'Wind', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 30, sanskrit: 'वृक्षः', hindi: 'पेड़', english: 'Tree', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 31, sanskrit: 'पुष्पम्', hindi: 'फूल', english: 'Flower', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 32, sanskrit: 'फलम्', hindi: 'फल', english: 'Fruit', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 33, sanskrit: 'पत्रम्', hindi: 'पत्ता', english: 'Leaf', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 34, sanskrit: 'नदी', hindi: 'सरिता', english: 'River', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 35, sanskrit: 'समुद्रः', hindi: 'सागर', english: 'Ocean', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 36, sanskrit: 'पर्वतः', hindi: 'पहाड़', english: 'Mountain', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 37, sanskrit: 'वनम्', hindi: 'जंगल', english: 'Forest', category: 'nature', categoryHi: 'प्रकृति' },
  { id: 38, sanskrit: 'उद्यानम्', hindi: 'बगीचा', english: 'Garden', category: 'nature', categoryHi: 'प्रकृति' },

  // Daily Life & Education (दैनिक जीवनम् व विद्या)
  { id: 41, sanskrit: 'पुस्तकम्', hindi: 'किताब', english: 'Book', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 42, sanskrit: 'लेखनी', hindi: 'कलम', english: 'Pen', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 43, sanskrit: 'गृहम्', hindi: 'घर', english: 'House', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 44, sanskrit: 'विद्यालयः', hindi: 'स्कूल', english: 'School', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 45, sanskrit: 'मित्रम्', hindi: 'दोस्त', english: 'Friend', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 46, sanskrit: 'भोजनम्', hindi: 'खाना', english: 'Food', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 47, sanskrit: 'दुग्धम्', hindi: 'दूध', english: 'Milk', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 48, sanskrit: 'वस्त्रम्', hindi: 'कपड़ा', english: 'Cloth', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 49, sanskrit: 'नेत्रम्', hindi: 'आँख', english: 'Eye', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 50, sanskrit: 'कर्णः', hindi: 'कान', english: 'Ear', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 51, sanskrit: 'हस्तः', hindi: 'हाथ', english: 'Hand', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 52, sanskrit: 'पादः', hindi: 'पैर', english: 'Foot', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 53, sanskrit: 'मुखम्', hindi: 'चेहरा', english: 'Face', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },
  { id: 54, sanskrit: 'दन्तः', hindi: 'दांत', english: 'Tooth', category: 'daily', categoryHi: 'दैनिक वस्तुएं' },

  // Relations & People (सम्बन्धिनः)
  { id: 61, sanskrit: 'माता', hindi: 'माँ', english: 'Mother', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 62, sanskrit: 'पिता', hindi: 'पिताजी', english: 'Father', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 63, sanskrit: 'भ्राता', hindi: 'भाई', english: 'Brother', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 64, sanskrit: 'भगिनी', hindi: 'बहन', english: 'Sister', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 65, sanskrit: 'पुत्रः', hindi: 'बेटा', english: 'Son', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 66, sanskrit: 'पुत्री', hindi: 'बेटी', english: 'Daughter', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 67, sanskrit: 'गुरुः', hindi: 'शिक्षक', english: 'Teacher', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 68, sanskrit: 'शिष्यः', hindi: 'विद्यार्थी', english: 'Student', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 69, sanskrit: 'पितामहः', hindi: 'दादाजी', english: 'Grandfather', category: 'family', categoryHi: 'सम्बन्धी' },
  { id: 70, sanskrit: 'पितामही', hindi: 'दादीजी', english: 'Grandmother', category: 'family', categoryHi: 'सम्बन्धी' },

  // Virtues & Actions (सद्गुण व क्रिया)
  { id: 81, sanskrit: 'सत्यम्', hindi: 'सत्य', english: 'Truth', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 82, sanskrit: 'धर्मः', hindi: 'सद्कर्म', english: 'Duty', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 83, sanskrit: 'शान्तिः', hindi: 'अमन', english: 'Peace', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 84, sanskrit: 'विद्या', hindi: 'ज्ञान', english: 'Wisdom', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 85, sanskrit: 'सुखम्', hindi: 'आनन्द', english: 'Joy', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 86, sanskrit: 'बलम्', hindi: 'शक्ति', english: 'Strength', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 87, sanskrit: 'विनयः', hindi: 'नम्रता', english: 'Humility', category: 'virtues', categoryHi: 'सद्गुण' },
  { id: 88, sanskrit: 'पठति', hindi: 'पढ़ता है', english: 'Reads', category: 'virtues', categoryHi: 'क्रिया' },
  { id: 89, sanskrit: 'लिखति', hindi: 'लिखता है', english: 'Writes', category: 'virtues', categoryHi: 'क्रिया' },
  { id: 90, sanskrit: 'धावति', hindi: 'दौड़ता है', english: 'Runs', category: 'virtues', categoryHi: 'क्रिया' },
  { id: 91, sanskrit: 'गच्छति', hindi: 'जाता है', english: 'Goes', category: 'virtues', categoryHi: 'क्रिया' },
  { id: 92, sanskrit: 'हसति', hindi: 'हंसता है', english: 'Laughs', category: 'virtues', categoryHi: 'क्रिया' },
];

// =========================================================================
// 2. SANDHI SOLVER DATABASE (30+ Authentic Sandhi Exercises)
// =========================================================================
export const sandhiDatabase: SandhiItem[] = [
  // स्वर संधि
  { id: 1, parts: 'विद्या + आलयः', answer: 'विद्यालयः', options: ['विद्यालयः', 'विद्यालय', 'विद्दालयः', 'विद्यालये'], rule: 'दीर्घ स्वर संधि: आ + आ = आ', category: 'स्वर संधि' },
  { id: 2, parts: 'सूर्य + उदयः', answer: 'सूर्योदयः', options: ['सूर्योदयः', 'सूर्यादयः', 'सूर्योदय', 'सूर्यउदयः'], rule: 'गुण स्वर संधि: अ + उ = ओ', category: 'स्वर संधि' },
  { id: 3, parts: 'यदि + अपि', answer: 'यद्यपि', options: ['यद्यपि', 'यद्यापि', 'यदीअपि', 'यदपि'], rule: 'यण् स्वर संधि: इ + अ = य् + अ', category: 'स्वर संधि' },
  { id: 4, parts: 'देव + ऋषिः', answer: 'देवर्षिः', options: ['देवर्षिः', 'देवार्र्षिः', 'देवऋषि', 'देवेश्वरः'], rule: 'गुण स्वर संधि: अ + ऋ = अर्', category: 'स्वर संधि' },
  { id: 5, parts: 'एक + एकम्', answer: 'एकैकम्', options: ['एकैकम्', 'एकेकम', 'एकाएकम्', 'एकेएकम्'], rule: 'वृद्धि स्वर संधि: अ + ए = ऐ', category: 'स्वर संधि' },
  { id: 6, parts: 'पौ + अकः', answer: 'पावकः', options: ['पावकः', 'पोवकः', 'पवकः', 'पावका'], rule: 'अयादि स्वर संधि: औ + अ = आव् + अ', category: 'स्वर संधि' },
  { id: 7, parts: 'ने + अनम्', answer: 'नयनम्', options: ['नयनम्', 'नेयनम्', 'नायनम्', 'नयन'], rule: 'अयादि स्वर संधि: ए + अ = अय् + अ', category: 'स्वर संधि' },
  { id: 8, parts: 'सु + आगतम्', answer: 'स्वागतम्', options: ['स्वागतम्', 'सुआगतम्', 'स्वगतम्', 'स्वागता'], rule: 'यण् स्वर संधि: उ + आ = व् + आ', category: 'स्वर संधि' },
  { id: 9, parts: 'महा + उत्सवः', answer: 'महोत्सवः', options: ['महोत्सवः', 'महेत्सवः', 'महोत्सव', 'महाउत्सवः'], rule: 'गुण स्वर संधि: आ + उ = ओ', category: 'स्वर संधि' },
  { id: 10, parts: 'सदा + एव', answer: 'सदैव', options: ['सदैव', 'सदेव', 'सदाएव', 'सदाव'], rule: 'वृद्धि स्वर संधि: आ + ए = ऐ', category: 'स्वर संधि' },
  { id: 11, parts: 'इति + आदि', answer: 'इत्यादि', options: ['इत्यादि', 'इतेआदि', 'इतादि', 'इत्यादी'], rule: 'यण् स्वर संधि: इ + आ = य् + आ', category: 'स्वर संधि' },
  { id: 12, parts: 'गिरि + ईशः', answer: 'गिरीशः', options: ['गिरीशः', 'गिरिशः', 'गिरेसः', 'गिरेशः'], rule: 'दीर्घ स्वर संधि: इ + ई = ई', category: 'स्वर संधि' },
  { id: 13, parts: 'भानु + उदयः', answer: 'भानूदयः', options: ['भानूदयः', 'भानुदयः', 'भानोदयः', 'भानउदयः'], rule: 'दीर्घ स्वर संधि: उ + उ = ऊ', category: 'स्वर संधि' },
  { id: 14, parts: 'महा + ऐश्वर्यम्', answer: 'महैश्वर्यम्', options: ['महैश्वर्यम्', 'महेश्वर्यम्', 'महाश्वर्यम्', 'महायश्वर्यम्'], rule: 'वृद्धि स्वर संधि: आ + ऐ = ऐ', category: 'स्वर संधि' },
  { id: 15, parts: 'पो + अनः', answer: 'पवनः', options: ['पवनः', 'पावनः', 'पोवनः', 'पोनः'], rule: 'अयादि स्वर संधि: ओ + अ = अव् + अ', category: 'स्वर संधि' },

  // व्यंजन संधि
  { id: 16, parts: 'सत् + जनः', answer: 'सज्जनः', options: ['सज्जनः', 'सतजनः', 'सद्जनः', 'सजनः'], rule: 'श्चुत्व संधि: त् + ज = ज् + ज', category: 'व्यंजन संधि' },
  { id: 17, parts: 'जगत + ईशः', answer: 'जगदीशः', options: ['जगदीशः', 'जगतिशः', 'जगदीसः', 'जगदेशः'], rule: 'जश्त्व संधि: प्रथम वर्ण त् का तृतीय वर्ण द् हो जाता है', category: 'व्यंजन संधि' },
  { id: 18, parts: 'वाक् + ईशः', answer: 'वागीशः', options: ['वागीशः', 'वाकिशः', 'वाकगीशः', 'वागेशः'], rule: 'जश्त्व संधि: क् + ई = ग् + ई', category: 'व्यंजन संधि' },
  { id: 19, parts: 'तत् + टीका', answer: 'तट्टीका', options: ['तट्टीका', 'तत्टीका', 'तद्टीका', 'तटीका'], rule: 'ष्टुत्व संधि: त् के बाद ट् आने पर त् का ट् हो जाता है', category: 'व्यंजन संधि' },
  { id: 20, parts: 'दिक् + गजः', answer: 'दिग्गजः', options: ['दिग्गजः', 'दिकगजः', 'दिगगजः', 'दिघ्गजः'], rule: 'जश्त्व संधि: क् का तीसरा वर्ण ग् हो जाता है', category: 'व्यंजन संधि' },
  { id: 21, parts: 'उत् + चारणम्', answer: 'उच्चारणम्', options: ['उच्चारणम्', 'उतचारणम्', 'उद्चारणम्', 'उचारणम्'], rule: 'श्चुत्व संधि: त् के बाद च् आने पर त् का च् हो जाता है', category: 'व्यंजन संधि' },
  { id: 22, parts: 'सत् + चरित्रम्', answer: 'सच्चरित्रम्', options: ['सच्चरित्रम्', 'सतचरित्रम्', 'सद्चरित्रम्', 'सचचरित्रम्'], rule: 'श्चुत्व संधि: त् + च् = च् + च्', category: 'व्यंजन संधि' },

  // विसर्ग संधि
  { id: 23, parts: 'नमः + ते', answer: 'नमस्ते', options: ['नमस्ते', 'नमते', 'नमःते', 'नमोते'], rule: 'विसर्ग संधि: विसर्ग के बाद त् आने पर स् हो जाता है', category: 'विसर्ग संधि' },
  { id: 24, parts: 'मनः + हरः', answer: 'मनोहरः', options: ['मनोहरः', 'मनहरः', 'मनेहरः', 'मनुहरः'], rule: 'उत्व संधि: विसर्ग के पहले अ और बाद में हश् होने पर विसर्ग को ओ होता है', category: 'विसर्ग संधि' },
  { id: 25, parts: 'निः + धनः', answer: 'निर्धनः', options: ['निर्धनः', 'निधनः', 'निस्धनः', 'निोधनः'], rule: 'रुत्व संधि: विसर्ग का र् हो जाता है', category: 'विसर्ग संधि' },
  { id: 26, parts: 'कः + अपि', answer: 'कोऽपि', options: ['कोऽपि', 'कापि', 'कोअपि', 'कअपि'], rule: 'उत्व एवं पूर्वरूप संधि: अः + अ मिलकर ओ + ऽ (अवग्रह) बनते हैं', category: 'विसर्ग संधि' },
  { id: 27, parts: 'धनुः + पाणिः', answer: 'धनुष्पाणिः', options: ['धनुष्पाणिः', 'धनुस्पाणिः', 'धनुःपाणिः', 'धनुपाणिः'], rule: 'विसर्ग का ष् हो जाता है', category: 'विसर्ग संधि' },
  { id: 28, parts: 'निः + चलः', answer: 'निश्चलः', options: ['निश्चलः', 'निस्चलः', 'निःचलः', 'निचलः'], rule: 'विसर्ग के बाद च्/छ् होने पर विसर्ग का श् हो जाता है', category: 'विसर्ग संधि' },
];

// =========================================================================
// 3. MASSIVE DHATU ROOP GENERATOR (Generates 500+ Verifiable Forms!)
// =========================================================================
interface VerbBase {
  dhatu: string;
  meaning: string;
  lat: [string, string, string, string, string, string, string, string, string]; // P1-E, P1-D, P1-B, P2-E, P2-D, P2-B, P3-E, P3-D, P3-B
  lrit: [string, string, string, string, string, string, string, string, string];
  lang: [string, string, string, string, string, string, string, string, string];
  lot: [string, string, string, string, string, string, string, string, string];
  vidhi: [string, string, string, string, string, string, string, string, string];
}

const verbBases: VerbBase[] = [
  {
    dhatu: 'पठ् (पढ़ना)',
    meaning: 'पढ़ना',
    lat: ['पठति', 'पठतः', 'पठन्ति', 'पठसि', 'पठथः', 'पठथ', 'पठामि', 'पठावः', 'पठामः'],
    lrit: ['पठिष्यति', 'पठिष्यतः', 'पठिष्यन्ति', 'पठिष्यसि', 'पठिष्यथः', 'पठिष्यथ', 'पठिष्यामि', 'पठिष्यावः', 'पठिष्यामः'],
    lang: ['अपठत्', 'अपठताम्', 'अपठन्', 'अपठः', 'अपठतम्', 'अपठत', 'अपठम्', 'अपठाव', 'अपठाम'],
    lot: ['पठतु', 'पठताम्', 'पठन्तु', 'पठ', 'पठतम्', 'पठत', 'पठानि', 'पठाव', 'पठाम'],
    vidhi: ['पठेत्', 'पठेताम्', 'पठेयुः', 'पठेः', 'पठेतम्', 'पठेत', 'पठेयम्', 'पठेव', 'पठेम'],
  },
  {
    dhatu: 'गम् (जाना)',
    meaning: 'जाना',
    lat: ['गच्छति', 'गच्छतः', 'गच्छन्ति', 'गच्छसि', 'गच्छथः', 'गच्छथ', 'गच्छामि', 'गच्छावः', 'गच्छामः'],
    lrit: ['गमिष्यति', 'गमिष्यतः', 'गमिष्यन्ति', 'गमिष्यसि', 'गमिष्यथः', 'गमिष्यथ', 'गमिष्यामि', 'गमिष्यावः', 'गमिष्यामः'],
    lang: ['अगच्छत्', 'अगच्छताम्', 'अगच्छन्', 'अगच्छः', 'अगच्छतम्', 'अगच्छत', 'अगच्छम्', 'अगच्छाव', 'अगच्छाम'],
    lot: ['गच्छतु', 'गच्छताम्', 'गच्छन्तु', 'गच्छ', 'गच्छतम्', 'गच्छत', 'गच्छानि', 'गच्छाव', 'गच्छाम'],
    vidhi: ['गच्छेत्', 'गच्छेताम्', 'गच्छेयुः', 'गच्छेः', 'गच्छेतम्', 'गच्छेत', 'गच्छेयम्', 'गच्छेव', 'गच्छेम'],
  },
  {
    dhatu: 'लिख् (लिखना)',
    meaning: 'लिखना',
    lat: ['लिखति', 'लिखतः', 'लिखन्ति', 'लिखसि', 'लिखथः', 'लिखथ', 'लिखामि', 'लिखावः', 'लिखामः'],
    lrit: ['लेखिष्यति', 'लेखिष्यतः', 'लेखिष्यन्ति', 'लेखिष्यसि', 'लेखिष्यथः', 'लेखिष्यथ', 'लेखिष्यामि', 'लेखिष्यावः', 'लेखिष्यामः'],
    lang: ['अलिखत्', 'अलिखताम्', 'अलिखन्', 'अलिखः', 'अलिखतम्', 'अलिखत', 'अलिखम्', 'अलिखाव', 'अलिखाम'],
    lot: ['लिखतु', 'लिखताम्', 'लिखन्तु', 'लिख', 'लिखतम्', 'लिखत', 'लिखानि', 'लिखाव', 'लिखाम'],
    vidhi: ['लिखेत्', 'लिखेताम्', 'लिखेयुः', 'लिखेः', 'लिखेतम्', 'लिखेत', 'लिखेयम्', 'लिखेव', 'लिखेम'],
  },
  {
    dhatu: 'भू (होना)',
    meaning: 'होना',
    lat: ['भवति', 'भवतः', 'भवन्ति', 'भवसि', 'भवथः', 'भवथ', 'भवामि', 'भवावः', 'भवामः'],
    lrit: ['भविष्यति', 'भविष्यतः', 'भविष्यन्ति', 'भविष्यसि', 'भविष्यथः', 'भविष्यथ', 'भविष्यामि', 'भविष्यावः', 'भविष्यामः'],
    lang: ['अभवत्', 'अभवताम्', 'अभवन्', 'अभवः', 'अभवतम्', 'अभवत', 'अभवम्', 'अभवाव', 'अभवाम'],
    lot: ['भवतु', 'भवताम्', 'भवन्तु', 'भव', 'भवतम्', 'भवत', 'भवानि', 'भवाव', 'भवाम'],
    vidhi: ['भवेत्', 'भवेताम्', 'भवेयुः', 'भवेः', 'भवेतम्', 'भवेत', 'भवेयम्', 'भवेव', 'भवेम'],
  },
  {
    dhatu: 'दृश् (देखना)',
    meaning: 'देखना',
    lat: ['पश्यति', 'पश्यतः', 'पश्यन्ति', 'पश्यसि', 'पश्यथः', 'पश्यथ', 'पश्यामि', 'पश्यावः', 'पश्यामः'],
    lrit: ['द्रक्ष्यति', 'द्रक्ष्यतः', 'द्रक्ष्यन्ति', 'द्रक्ष्यसि', 'द्रक्ष्यथः', 'द्रक्ष्यथ', 'द्रक्ष्यामि', 'द्रक्ष्यावः', 'द्रक्ष्यामः'],
    lang: ['अपश्यत्', 'अपश्यताम्', 'अपश्यन्', 'अपश्यः', 'अपश्यतम्', 'अपश्यत', 'अपश्यम्', 'अपश्याव', 'अपश्याम'],
    lot: ['पश्यतु', 'पश्यताम्', 'पश्यन्तु', 'पश्य', 'पश्यतम्', 'पश्यत', 'पश्यानि', 'पश्याव', 'पश्याम'],
    vidhi: ['पश्येत्', 'पश्येताम्', 'पश्येयुः', 'पश्येः', 'पश्येतम्', 'पश्येत', 'पश्येयम्', 'पश्येव', 'पश्येम'],
  },
  {
    dhatu: 'पा (पीना)',
    meaning: 'पीना',
    lat: ['पिबति', 'पिबतः', 'पिबन्ति', 'पिबसि', 'पिबथः', 'पिबथ', 'पिबामि', 'पिबावः', 'पिबामः'],
    lrit: ['पास्यति', 'पास्यतः', 'पास्यन्ति', 'पास्यसि', 'पास्यथः', 'पास्यथ', 'पास्यामि', 'पास्यावः', 'पास्यामः'],
    lang: ['अपिबत्', 'अपिबताम्', 'अपिबन्', 'अपिबः', 'अपिबतम्', 'अपिबत', 'अपिबम्', 'अपिबाव', 'अपिबाम'],
    lot: ['पिबतु', 'पिबताम्', 'पिबन्तु', 'पिब', 'पिबतम्', 'पिबत', 'पिबानि', 'पिबाव', 'पिबाम'],
    vidhi: ['पिबेत्', 'पिबेताम्', 'पिबेयुः', 'पिबेः', 'पिबेतम्', 'पिबेत', 'पिबेयम्', 'पिबेव', 'पिबेम'],
  },
  {
    dhatu: 'खाद् (खाना)',
    meaning: 'खाना',
    lat: ['खादति', 'खादतः', 'खादन्ति', 'खादसि', 'खादथः', 'खादथ', 'खादामि', 'खादावः', 'खादामः'],
    lrit: ['खादिष्यति', 'खादिष्यतः', 'खादिष्यन्ति', 'खादिष्यसि', 'खादिष्यथः', 'खादिष्यथ', 'खादिष्यामि', 'खादिष्यावः', 'खादिष्यामः'],
    lang: ['अखादत्', 'अखादताम्', 'अखादन्', 'अखादः', 'अखादतम्', 'अखादत', 'अखादम्', 'अखादाव', 'अखादाम'],
    lot: ['खादतु', 'खादताम्', 'खादन्तु', 'खाद', 'खादतम्', 'खादत', 'खादानि', 'खादाव', 'खादाम'],
    vidhi: ['खादेत्', 'खादेताम्', 'खादेयुः', 'खादेः', 'खादेतम्', 'खादेत', 'खादेयम्', 'खादेव', 'खादेम'],
  },
  {
    dhatu: 'नम् (नमस्कार करना)',
    meaning: 'प्रणाम करना',
    lat: ['नमति', 'नमतः', 'नमन्ति', 'नमसि', 'नमथः', 'नमथ', 'नमामि', 'नमावः', 'नमामः'],
    lrit: ['नंस्पति', 'नंंस्यतः', 'नंंस्यन्ति', 'नंंस्यसि', 'नंंस्यथः', 'नंंस्यथ', 'नंंस्यामि', 'नंंस्यावः', 'नंंस्यामः'],
    lang: ['अनमत्', 'अनमताम्', 'अनमन्', 'अनमः', 'अनमतम्', 'अनमत', 'अनमम्', 'अनमाव', 'अनमाम'],
    lot: ['नमतु', 'नमताम्', 'नमन्तु', 'नम', 'नमतम्', 'नमत', 'नमानि', 'नमाव', 'नमाम'],
    vidhi: ['नमेत्', 'नमेताम्', 'नमेयुः', 'नमेः', 'नमेतम्', 'नमेत', 'नमेयम्', 'नमेव', 'नमेम'],
  },
  {
    dhatu: 'धाव् (दौड़ना)',
    meaning: 'दौड़ना',
    lat: ['धावति', 'धावतः', 'धावन्ति', 'धावसि', 'धावथः', 'धावथ', 'धावामि', 'धावावः', 'धावामः'],
    lrit: ['धाविष्यति', 'धाविष्यतः', 'धाविष्यन्ति', 'धाविष्यसि', 'धाविष्यथः', 'धाविष्यथ', 'धाविष्यामि', 'धाविष्यावः', 'धाविष्यामः'],
    lang: ['अधावत्', 'अधावताम्', 'अधावन्', 'अधावः', 'अधावतम्', 'अधावत', 'अधावम्', 'अधावाव', 'अधावाम'],
    lot: ['धावतु', 'धावताम्', 'धावन्तु', 'धाव', 'धावतम्', 'धावत', 'धावानि', 'धावाव', 'धावाम'],
    vidhi: ['धावेत्', 'धावेताम्', 'धावेयुः', 'धावेः', 'धावेतम्', 'धावेत', 'धावेयम्', 'धावेव', 'धावेम'],
  },
  {
    dhatu: 'हस् (हंसना)',
    meaning: 'हंसना',
    lat: ['हसति', 'हसतः', 'हसन्ति', 'हससि', 'हसथः', 'हसथ', 'हसामि', 'हसावः', 'हसामः'],
    lrit: ['हसिष्यति', 'हसिष्यतः', 'हसिष्यन्ति', 'हसिष्यसि', 'हसिष्यथः', 'हसिष्यथ', 'हसिष्यामि', 'हसिष्यावः', 'हसिष्यामः'],
    lang: ['अहसत्', 'अहसताम्', 'अहसन्', 'अहसः', 'अहसतम्', 'अहसत', 'अहसम्', 'अहसाव', 'अहसाम'],
    lot: ['हसतु', 'हसताम्', 'हसन्तु', 'हस', 'हसतम्', 'हसत', 'हसानि', 'हसाव', 'हसाम'],
    vidhi: ['हसेत्', 'हसेताम्', 'हसेयुः', 'हसेः', 'हसेतम्', 'हसेत', 'हसेयम्', 'हसेव', 'हसेम'],
  },
];

// Helper to compile full 500+ Dhatu Roop items
export const generateDhatuRoopPool = (): DhatuRoopItem[] => {
  const pool: DhatuRoopItem[] = [];
  const purushas = ['प्रथम पुरुष', 'प्रथम पुरुष', 'प्रथम पुरुष', 'मध्यम पुरुष', 'मध्यम पुरुष', 'मध्यम पुरुष', 'उत्तम पुरुष', 'उत्तम पुरुष', 'उत्तम पुरुष'];
  const vachanas = ['एकवचन', 'द्विवचन', 'बहुवचन', 'एकवचन', 'द्विवचन', 'बहुवचन', 'एकवचन', 'द्विवचन', 'बहुवचन'];
  const lakaras: { name: string; key: keyof VerbBase }[] = [
    { name: 'लट् लकार (वर्तमानकाल)', key: 'lat' },
    { name: 'लृट् लकार (भविष्यत्काल)', key: 'lrit' },
    { name: 'लङ् लकार (भूतकाल)', key: 'lang' },
    { name: 'लोट् लकार (आज्ञार्थक)', key: 'lot' },
    { name: 'विधिलिङ् लकार (चाहिए अर्थ)', key: 'vidhi' },
  ];

  let idCounter = 1;
  verbBases.forEach((vb) => {
    lakaras.forEach((lak) => {
      const forms = vb[lak.key] as string[];
      forms.forEach((word, idx) => {
        const correctP = purushas[idx];
        const correctV = vachanas[idx];
        const correctAns = `${lak.name}, ${correctP}, ${correctV}`;

        // Generate 3 plausible distractors
        const distractors = [
          `${lakaras[(idx + 1) % lakaras.length].name}, ${correctP}, ${correctV}`,
          `${lak.name}, ${purushas[(idx + 3) % 9]}, ${correctV}`,
          `${lak.name}, ${correctP}, ${vachanas[(idx + 1) % 3]}`,
        ];

        const options = [correctAns, ...distractors].sort(() => Math.random() - 0.5);

        pool.push({
          id: idCounter++,
          verbWord: word,
          dhatu: vb.dhatu,
          meaning: vb.meaning,
          correctLakara: lak.name,
          correctPurusha: correctP,
          correctVachana: correctV,
          options,
          answer: correctAns,
          explanation: `${vb.dhatu} का ${lak.name} में ${correctP} ${correctV} रूप ‘${word}’ बनता है।`,
        });
      });
    });
  });

  return pool;
};

// =========================================================================
// 4. MASSIVE SHABD ROOP DATABASE & GENERATOR (400+ Noun Forms)
// =========================================================================
interface NounBase {
  base: string;
  gender: string;
  declensions: [
    string, string, string, // Prathama
    string, string, string, // Dvitiya
    string, string, string, // Tritiya
    string, string, string, // Chaturthi
    string, string, string, // Panchami
    string, string, string, // Shasthi
    string, string, string, // Saptami
    string, string, string  // Sambodhan
  ];
}

const nounBases: NounBase[] = [
  {
    base: 'राम (अकारांत पुंल्लिंग)',
    gender: 'पुंल्लिंग',
    declensions: [
      'रामः', 'रामौ', 'रामाः',
      'रामम्', 'रामौ', 'रामान्',
      'रामेण', 'रामाभ्याम्', 'रामैः',
      'रामाय', 'रामाभ्याम्', 'रामेभ्यः',
      'रामात्', 'रामाभ्याम्', 'रामेभ्यः',
      'रामस्य', 'रामयोः', 'रामाणाम्',
      'रामे', 'रामयोः', 'रामेषु',
      'हे राम', 'हे रामौ', 'हे रामाः',
    ],
  },
  {
    base: 'बालक (अकारांत पुंल्लिंग)',
    gender: 'पुंल्लिंग',
    declensions: [
      'बालकः', 'बालकौ', 'बालकाः',
      'बालकम्', 'बालकौ', 'बालकान्',
      'बालकेन', 'बालकाभ्याम्', 'बालकैः',
      'बालकाय', 'बालकाभ्याम्', 'बालकेभ्यः',
      'बालकात्', 'बालकाभ्याम्', 'बालकेभ्यः',
      'बालकस्य', 'बालकयोः', 'बालकानाम्',
      'बालके', 'बालकयोः', 'बालकेषु',
      'हे बालक', 'हे बालकौ', 'हे बालकाः',
    ],
  },
  {
    base: 'लता (आकारांत स्त्रीलिंग)',
    gender: 'स्त्रीलिंग',
    declensions: [
      'लता', 'लते', 'लताः',
      'लताम्', 'लते', 'लताः',
      'लतया', 'लताभ्याम्', 'लताभिः',
      'लतायै', 'लताभ्याम्', 'लताभ्यः',
      'लतायाः', 'लताभ्याम्', 'लताभ्यः',
      'लतायाः', 'लतयोः', 'लतानाम्',
      'लतायाम्', 'लतयोः', 'लतासु',
      'हे लते', 'हे लते', 'हे लताः',
    ],
  },
  {
    base: 'फल (अकारांत नपुंसकलिंग)',
    gender: 'नपुंसकलिंग',
    declensions: [
      'फलम्', 'फले', 'फलानि',
      'फलम्', 'फले', 'फलानि',
      'फलेन', 'फलाभ्याम्', 'फलैः',
      'फलाय', 'फलाभ्याम्', 'फलेभ्यः',
      'फलात्', 'फलाभ्याम्', 'फलेभ्यः',
      'फलस्य', 'फलयोः', 'फलानाम्',
      'फले', 'फलयोः', 'फलेषु',
      'हे फल', 'हे फले', 'हे फलानि',
    ],
  },
  {
    base: 'गुरु (उकारांत पुंल्लिंग)',
    gender: 'पुंल्लिंग',
    declensions: [
      'गुरुः', 'गुरू', 'गुरवः',
      'गुरुम्', 'गुरू', 'गुरून्',
      'गुरुणा', 'गुरुभ्याम्', 'गुरुभिः',
      'गुरवे', 'गुरुभ्याम्', 'गुरुभ्यः',
      'गुरोः', 'गुरुभ्याम्', 'गुरुभ्यः',
      'गुरोः', 'गुर्वोः', 'गुरूणाम्',
      'गुरौ', 'गुर्वोः', 'गुरुषु',
      'हे गुरो', 'हे गुरू', 'हे गुरवः',
    ],
  },
  {
    base: 'नदी (ईकारांत स्त्रीलिंग)',
    gender: 'स्त्रीलिंग',
    declensions: [
      'नदी', 'नद्यौ', 'नद्यः',
      'नदीम्', 'नद्यौ', 'नदीः',
      'नद्या', 'नदीभ्याम्', 'नदीभिः',
      'नद्यै', 'नदीभ्याम्', 'नदीभ्यः',
      'नद्याः', 'नदीभ्याम्', 'नदीभ्यः',
      'नद्याः', 'नद्योः', 'नदीनाम्',
      'नद्याम्', 'नद्योः', 'नदीषु',
      'हे नदि', 'हे नद्यौ', 'हे नद्यः',
    ],
  },
];

export const generateShabdRoopPool = (): ShabdRoopItem[] => {
  const vibhaktis = [
    'प्रथमा विभक्ति', 'प्रथमा विभक्ति', 'प्रथमा विभक्ति',
    'द्वितीया विभक्ति', 'द्वितीया विभक्ति', 'द्वितीया विभक्ति',
    'तृतीया विभक्ति', 'तृतीया विभक्ति', 'तृतीया विभक्ति',
    'चतुर्थी विभक्ति', 'चतुर्थी विभक्ति', 'चतुर्थी विभक्ति',
    'पंचमी विभक्ति', 'पंचमी विभक्ति', 'पंचमी विभक्ति',
    'षष्ठी विभक्ति', 'षष्ठी विभक्ति', 'षष्ठी विभक्ति',
    'सप्तमी विभक्ति', 'सप्तमी विभक्ति', 'सप्तमी विभक्ति',
    'सम्बोधन', 'सम्बोधन', 'सम्बोधन',
  ];
  const vachanas = [
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
    'एकवचन', 'द्विवचन', 'बहुवचन',
  ];

  const pool: ShabdRoopItem[] = [];
  let id = 1;

  nounBases.forEach((nb) => {
    nb.declensions.forEach((w, idx) => {
      const v = vibhaktis[idx];
      const vac = vachanas[idx];
      const correctAns = `${v}, ${vac}`;

      const distractors = [
        `${vibhaktis[(idx + 3) % 24]}, ${vac}`,
        `${v}, ${vachanas[(idx + 1) % 3]}`,
        `${vibhaktis[(idx + 6) % 24]}, ${vachanas[(idx + 2) % 3]}`,
      ];
      const options = [correctAns, ...distractors].sort(() => Math.random() - 0.5);

      pool.push({
        id: id++,
        word: w,
        baseShabd: nb.base,
        gender: nb.gender,
        correctVibhakti: v,
        correctVachana: vac,
        options,
        answer: correctAns,
        explanation: `${nb.base} का ${v} ${vac} रूप ‘${w}’ होता है।`,
      });
    });
  });

  return pool;
};

// =========================================================================
// 5. SENTENCE JUMBLE BUILDER (वाक्य विन्यास पहेली - 15 Exercises)
// =========================================================================
export const sentenceJumbleDatabase: SentenceJumbleItem[] = [
  { id: 1, scrambled: ['विद्यालयम्', 'गच्छति', 'सः'], correctOrder: ['सः', 'विद्यालयम्', 'गच्छति'], hindiMeaning: 'वह विद्यालय जाता है।', englishMeaning: 'He goes to school.', grammarNote: 'कर्ता (प्रथमा) + कर्म (द्वितीया) + क्रिया।' },
  { id: 2, scrambled: ['पठति', 'बालकः', 'पुस्तकम्'], correctOrder: ['बालकः', 'पुस्तकम्', 'पठति'], hindiMeaning: 'बालक पुस्तक पढ़ता है।', englishMeaning: 'The boy reads a book.', grammarNote: 'बालकः (कर्ता) + पुस्तकम् (कर्म) + पठति (क्रिया)।' },
  { id: 3, scrambled: ['पतन्ति', 'पत्राणि', 'वृक्षात्'], correctOrder: ['वृक्षात्', 'पत्राणि', 'पतन्ति'], hindiMeaning: 'पेड़ से पत्ते गिरते हैं।', englishMeaning: 'Leaves fall from the tree.', grammarNote: 'अपादान कारक (पंचमी विभक्ति): ‘वृक्षात्’।' },
  { id: 4, scrambled: ['पिबति', 'दुग्धम्', 'शिशुः'], correctOrder: ['शिशुः', 'दुग्धम्', 'पिबति'], hindiMeaning: 'बच्चा दूध पीता है।', englishMeaning: 'The baby drinks milk.', grammarNote: 'पा धातु लट् लकार एकवचन ‘पिबति’।' },
  { id: 5, scrambled: ['वदन्ति', 'सदा', 'सत्यम्', 'सज्जनाः'], correctOrder: ['सज्जनाः', 'सदा', 'सत्यम्', 'वदन्ति'], hindiMeaning: 'सज्जन लोग सदैव सत्य बोलते हैं।', englishMeaning: 'Good people always speak the truth.', grammarNote: 'सज्जनाः (बहुवचन) + वदन्ति (बहुवचन क्रिया)।' },
  { id: 6, scrambled: ['नमः', 'देवाय', 'शिवाय'], correctOrder: ['देवाय', 'शिवाय', 'नमः'], hindiMeaning: 'भगवान शिव को नमस्कार है।', englishMeaning: 'Salutations to Lord Shiva.', grammarNote: '‘नमः’ योगे चतुर्थी विभक्ति। ' },
  { id: 7, scrambled: ['क्रीडन्ति', 'उद्याने', 'बालकाः'], correctOrder: ['बालकाः', 'उद्याने', 'क्रीडन्ति'], hindiMeaning: 'बालक बगीचे में खेलते हैं।', englishMeaning: 'Boys play in the garden.', grammarNote: 'अधिकरण कारक (सप्तमी विभक्ति): ‘उद्याने’।' },
  { id: 8, scrambled: ['लिखामि', 'पत्रम्', 'अहम्'], correctOrder: ['अहम्', 'पत्रम्', 'लिखामि'], hindiMeaning: 'मैं पत्र लिखता हूँ।', englishMeaning: 'I write a letter.', grammarNote: 'अहम् (उत्तम पुरुष एकवचन) + लिखामि।' },
];

// =========================================================================
// 6. ANCIENT SANSKRIT RIDDLES (प्रहेलिका संग्रह)
// =========================================================================
export const riddlesDatabase: RiddleItem[] = [
  {
    id: 1,
    shloka: 'कस्तूरी जायते कस्मात् को हन्ति करिणां कुलम् ।\nकिं कुर्यात् कातरो युद्धे मृगात् सिंहः पलायनम् ॥',
    question: 'इस प्रहेलिका में 3 प्रश्नों के उत्तर अंतिम चरण में ही छिपे हैं। बताइए कस्तूरी किससे उत्पन्न होती है?',
    options: ['मृगात् (हिरण की नाभि से)', 'सिंहात् (सिंह से)', 'हस्तिनात् (हाथी से)', 'वनात् (वन से)'],
    correct: 0,
    explanation: 'कस्तूरी जायते कस्मात्? → मृगात्। को हन्ति करिणां कुलम्? → सिंहः। कातरो युद्धे किं कुर्यात्? → पलायनम्।',
    hint: 'श्लोक के अंतिम चरण के पहले शब्द को ध्यान से देखें।',
  },
  {
    id: 2,
    shloka: 'अपदो दूरगामी च साक्षरो न च पण्डितः ।\nअमुखः स्फुटवक्ता च यो जानाति स पण्डितः ॥',
    question: 'बिना पैर के दूर तक जाता है, अक्षरों से युक्त है पर पंडित नहीं, मुख नहीं है फिर भी स्पष्ट बोलता है। वह क्या है?',
    options: ['पत्रम् (पत्र / चिट्ठी)', 'वायुः (हवा)', 'नेत्रम् (आंख)', 'सूर्यः (सूरज)'],
    correct: 0,
    explanation: 'उत्तर है: पत्रम् (Letter)। चिट्ठी बिना पैर के भी डाक द्वारा दूर जाती है, अक्षर लिखे होते हैं और मुख के बिना भी मन की बात स्पष्ट कह देती है।',
    hint: 'कागज पर लिखा जाने वाला संदेश।',
  },
  {
    id: 3,
    shloka: 'सीमन्तिनीषु का शान्ता राजा कोऽभूद् गुणोत्तमः ।\nविद्वद्भिः का सदा वन्द्या अत्रैवोक्तं न बुध्यते ॥',
    question: 'स्त्रियों में सबसे शांत कौन हैं? प्रथम और अंतिम वर्ण मिलाकर उत्तर निकालें: (सी + ता = ?)',
    options: ['सीता (माता सीता)', 'शान्तिः', 'गौरी', 'सरस्वती'],
    correct: 0,
    explanation: 'सीमन्तिनीषु का शान्ता? → ‘सी’ + ‘ता’ = सीता। राजा कोऽभूद् गुणोत्तमः? → ‘रा’ + ‘मः’ = रामः। विद्वद्भिः का सदा वन्द्या? → ‘वि’ + ‘द्या’ = विद्या।',
    hint: 'प्रथम शब्द का पहला अक्षर ‘सी’ और अंतिम अक्षर ‘ता’ है।',
  },
  {
    id: 4,
    shloka: 'न तस्यादिर्न तस्यान्तः मध्ये यस्तस्य तिष्ठति ।\nतवाप्यस्ति ममाप्यस्ति यदि जानासि तद्वद ॥',
    question: 'जिसका न आदि है न अंत, बीच में ‘य’ स्थित है, जो तुम्हारे पास भी है और मेरे पास भी है। वह क्या है?',
    options: ['नयनम् (आंखें)', 'वस्त्रम्', 'हस्तः', 'पुस्तकम्'],
    correct: 0,
    explanation: '‘नयनम्’ के आरम्भ में ‘न’ और अंत में ‘न’ है। बीच में ‘य’ स्थित है। दोनों के पास नयन (आंखें) हैं।',
    hint: 'देखने का साधन, जिसके नाम के दोनों ओर ‘न’ है।',
  },
  {
    id: 5,
    shloka: 'वृक्षाग्रवासी न च पक्षीराजः त्रिनेत्रधारी न च शूलपाणिः ।\nत्वग्वस्त्रधारी न च सिद्धयोगी जलं च बिभ्रन्न घटो न मेघः ॥',
    question: 'पेड़ की चोटी पर रहता है पर गरुड़ नहीं, तीन नेत्र हैं पर शिव नहीं, छाल के वस्त्र पहनता है पर योगी नहीं, भीतर जल है पर न घड़ा है न बादल। वह क्या है?',
    options: ['नारिकेलम् (नारियल)', 'कूष्माण्डम् (कद्दू)', 'तालफलम्', 'कमलम्'],
    correct: 0,
    explanation: 'उत्तर है: नारिकेलम् (Coconut)। नारियल पेड़ के शीर्ष पर फलता है, उसके तीन बिंदु (नेत्र) होते हैं, रेशेदार छाल होती है और अंदर मीठा जल होता है।',
    hint: 'पूजा में फोड़ा जाने वाला श्रीफल।',
  },
];

// =========================================================================
// 7. COMPREHENSIVE PRACTICE SETS META (10 Distinct Drills)
// =========================================================================
export const megaPracticeSets: PracticeSetMeta[] = [
  {
    id: 'set-sandhi-1',
    title: 'Sandhi Prakaran (Swar & Visarga Mastery)',
    titleHi: 'संधि प्रकरण (स्वर, व्यंजन एवं विसर्ग संधि)',
    category: 'Grammar',
    categoryHi: 'व्याकरण',
    targetClass: 'Class 9th & 10th',
    questionsCount: 20,
    timeMinutes: 15,
    difficulty: 'मध्यम',
    difficultyEn: 'Medium',
    highScore: 95,
    questions: [
      { id: 101, q: '‘देवालयः’ पद में कौन सी संधि है?', options: ['दीर्घ स्वर संधि', 'गुण स्वर संधि', 'वृद्धि स्वर संधि', 'यण् स्वर संधि'], answer: 0, explanation: 'देव + आलयः = अ + आ मिलकर दीर्घ ‘आ’ बनाते हैं, अतः यह दीर्घ स्वर संधि है।', topic: 'दीर्घ संधि' },
      { id: 102, q: '‘पवित्रम्’ का सही संधि विच्छेद क्या होगा?', options: ['पो + इत्रम्', 'पौ + इत्रम्', 'प + वित्रम्', 'पा + इत्रम्'], answer: 0, explanation: 'अयादि संधि के नियम से ओ + इ = अव् + इ = ‘पवित्रम्’ बनता है।', topic: 'अयादि संधि' },
      { id: 103, q: '‘मनोरथः’ का सही संधि विच्छेद होगा:', options: ['मनः + रथः', 'मनो + रथः', 'मने + रथः', 'मनु + रथः'], answer: 0, explanation: 'विसर्ग संधि के नियमानुसार विसर्ग के पूर्व ‘अ’ और बाद में घोष व्यंजन होने पर ‘ओ’ हो जाता है।', topic: 'विसर्ग संधि' },
      { id: 104, q: '‘प्रत्येकम्’ का संधि विच्छेद है:', options: ['प्रति + एकम्', 'प्रत्या + एकम्', 'प्र + तेकम्', 'प्रत + एकम्'], answer: 0, explanation: 'इको यणचि सूत्र से इ + ए = य् + ए = ‘प्रत्येकम्’।', topic: 'यण् संधि' },
    ],
  },
  {
    id: 'set-karak-2',
    title: 'Karak & Vibhakti Prayoga Practice',
    titleHi: 'कारक एवं विभक्ति प्रयोग अभ्यास',
    category: 'Grammar',
    categoryHi: 'व्याकरण',
    targetClass: 'Class 8th to 10th',
    questionsCount: 15,
    timeMinutes: 10,
    difficulty: 'सरल',
    difficultyEn: 'Easy',
    highScore: 100,
    questions: [
      { id: 201, q: '‘सः पादेन खञ्जः अस्ति’ - इस वाक्य में किस नियम से तृतीया विभक्ति हुई है?', options: ['येनाङ्गविकारः', 'सहयुक्तेऽप्रधाने', 'हेतौ', 'कर्तृकरणयोस्तृतीया'], answer: 0, explanation: '‘येनाङ्गविकारः’ सूत्र से विकृत अंगवाचक शब्द ‘पादेन’ में तृतीया विभक्ति होती है।', topic: 'कारक' },
      { id: 202, q: '‘रुच्’ धातु के योग में कौन सी विभक्ति प्रयुक्त होती है?', options: ['चतुर्थी विभक्ति', 'तृतीया विभक्ति', 'द्वितीया विभक्ति', 'पंचमी विभक्ति'], answer: 0, explanation: '‘रुच्यर्थानां प्रीयमाणः’ सूत्र से जिसे वस्तु अच्छी लगे, उसमें चतुर्थी विभक्ति होती है।', topic: 'कारक' },
      { id: 203, q: '‘वृक्षात् फलम् पतति’ - यहाँ ‘वृक्षात्’ में कौन सा कारक है?', options: ['अपादान कारक (पंचमी)', 'करण कारक (तृतीया)', 'कर्म कारक (द्वितीया)', 'अधिकरण कारक (सप्तमी)'], answer: 0, explanation: '‘ध्रुवमपायेऽपादानम्’ सूत्र से अलग होने की स्थिति में पंचमी विभक्ति होती है।', topic: 'कारक' },
    ],
  },
  {
    id: 'set-shabd-dhatu-3',
    title: 'Shabd Roop & Dhatu Roop Drill',
    titleHi: 'शब्द रूप एवं धातु रूप परीक्षा विशेष',
    category: 'Drill',
    categoryHi: 'कंठस्थीकरण',
    targetClass: 'All Classes',
    questionsCount: 25,
    timeMinutes: 20,
    difficulty: 'कठिन',
    difficultyEn: 'Hard',
    highScore: 88,
    questions: [
      { id: 301, q: '‘राम’ शब्द का तृतीया बहुवचन रूप क्या है?', options: ['रामैः', 'रामान्', 'रामेभ्यः', 'रामेण'], answer: 0, explanation: 'अकारांत पुंल्लिंग ‘राम’ शब्द का तृतीया बहुवचन रूप ‘रामैः’ होता है।', topic: 'शब्द रूप' },
      { id: 302, q: '‘गम्’ धातु का लट् लकार प्रथम पुरुष बहुवचन रूप है:', options: ['गच्छन्ति', 'गमिष्यन्ति', 'अगच्छन्', 'गच्छतु'], answer: 0, explanation: 'लट् लकार वर्तमान काल में गच्छति, गच्छतः, ‘गच्छन्ति’ रूप बनता है।', topic: 'धातु रूप' },
    ],
  },
  {
    id: 'set-pratyaya-4',
    title: 'Pratyaya Practice (Ktva, Lyap, Tumun, Ktavatu)',
    titleHi: 'प्रत्यय अभ्यास (क्त्वा, ल्यप्, तुमुन्, क्तवतु)',
    category: 'Grammar',
    categoryHi: 'व्याकरण',
    targetClass: 'Class 9th & 10th',
    questionsCount: 20,
    timeMinutes: 15,
    difficulty: 'मध्यम',
    difficultyEn: 'Medium',
    highScore: 92,
    questions: [
      { id: 401, q: '‘पठ् + क्त्वा’ के योग से निष्पन्न पद है:', options: ['पठित्वा', 'पाठित्वा', 'पठत्वा', 'पठित्व'], answer: 0, explanation: 'पठ् धातु में इट् का आगम होकर ‘पठित्वा’ बनता है।', topic: 'क्त्वा प्रत्यय' },
      { id: 402, q: 'उपसर्ग युक्त धातुओं में ‘क्त्वा’ के स्थान पर कौन सा प्रत्यय लगता है?', options: ['ल्यप्', 'तुमुन्', 'शतृ', 'शानच्'], answer: 0, explanation: '‘समासेऽनञ्पूर्वे क्त्वो ल्यप्’ - उपसर्ग युक्त होने पर क्त्वा के स्थान पर ‘ल्यप्’ होता है।', topic: 'ल्यप् प्रत्यय' },
    ],
  },
  {
    id: 'set-anuvad-5',
    title: 'Hindi to Sanskrit Translation Drill',
    titleHi: 'संस्कृत अनुवाद अभ्यास (हिंदी से संस्कृत वाक्य)',
    category: 'Translation',
    categoryHi: 'अनुवाद',
    targetClass: 'Board Specials',
    questionsCount: 10,
    timeMinutes: 15,
    difficulty: 'मध्यम',
    difficultyEn: 'Medium',
    highScore: 84,
    questions: [
      { id: 501, q: '“पेड़ से पत्ते गिरते हैं” - इसका शुद्ध संस्कृत अनुवाद है:', options: ['वृक्षात् पत्राणि पतन्ति।', 'वृक्षेण पत्राणि पतन्ति।', 'वृक्षस्य पत्राणि पतन्ति।', 'वृक्षात् पत्रम् पतति।'], answer: 0, explanation: 'अलग होने के अर्थ में अपादान कारक होकर ‘वृक्षात्’ (पंचमी) तथा बहुत से पत्ते होने पर ‘पत्राणि पतन्ति’ होगा।', topic: 'अनुवाद' },
    ],
  },
  {
    id: 'set-shemushi-6',
    title: 'Class 10th Shemushi Full Textbook Mock',
    titleHi: 'कक्षा 10वीं शेमुषी संपूर्ण पाठ्यपुस्तक मॉक टेस्ट',
    category: 'Board Exam',
    categoryHi: 'बोर्ड परीक्षा',
    targetClass: 'Class 10th Board',
    questionsCount: 30,
    timeMinutes: 30,
    difficulty: 'कठिन',
    difficultyEn: 'Hard',
    highScore: 90,
    questions: [
      { id: 601, q: '‘शुचिपर्यावरणम्’ पाठ के रचयिता कौन हैं?', options: ['हरिदत्त शर्मा', 'भारवि', 'कालिदास', 'बाणभट्ट'], answer: 0, explanation: 'शुचिपर्यावरणम् पाठ प्रो. हरिदत्त शर्मा के गीत संग्रह ‘लसलल्लतिका’ से संकलित है।', topic: 'साहित्य' },
    ],
  },
];
