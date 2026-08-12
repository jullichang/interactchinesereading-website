export type PhoneticDisplayMode = 'pinyin' | 'zhuyin' | 'none';

export interface SegmentedWord {
  id: string;
  text: string;
  pinyin: string;
  zhuyin?: string;
  explanation?: string;
  english?: string;
  example?: string;
  examplePinyin?: string;
  exampleZhuyin?: string;
  isPunctuation?: boolean;
  isSectionHeader?: boolean;
  isNewline?: boolean;
  isParagraphBreak?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ArticleQuiz {
  articleId: string;
  title: string;
  questions: QuizQuestion[];
  generatedAt: string;
}

export interface FavoriteWord {
  id: string;
  articleId: string;
  articleTitle: string;
  word: SegmentedWord;
  addedAt: string;
}

export interface Article {
  id: string;
  title: string;
  titlePinyin: string;
  titleZhuyin?: string;
  level: '初級' | '中級' | '高級';
  category: string;
  content: string;
  words: SegmentedWord[];
  quiz?: ArticleQuiz;
  createdAt: string;
  updatedAt: string;
  author?: string;
}

export type AppMode = 'student' | 'teacher';

export interface TTSOptions {
  rate: number;
  pitch: number;
  lang: string;
}
