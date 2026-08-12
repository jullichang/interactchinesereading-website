import React, { useState, useEffect } from 'react';
import { Article, SegmentedWord, AppMode, PhoneticDisplayMode } from '../types';
import {
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Square,
  HelpCircle,
  BookOpen,
  ChevronRight,
  Info,
  Star,
  Sparkles,
} from 'lucide-react';
import { ttsService } from '../services/tts';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';
import { getCharPinyin } from '../utils/chineseTokenizer';
import { isWordFavorite, toggleFavoriteWord } from '../services/storage';

interface StudentReaderProps {
  article: Article;
  onSelectWord: (word: SegmentedWord) => void;
  onOpenVocabulary: () => void;
  favoritesCount: number;
}

export const StudentReader: React.FC<StudentReaderProps> = ({
  article,
  onSelectWord,
  onOpenVocabulary,
  favoritesCount,
}) => {
  const [phoneticMode, setPhoneticMode] = useState<PhoneticDisplayMode>('zhuyin');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(0.85);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');

  // Stop TTS when unmounting or switching articles
  useEffect(() => {
    return () => {
      ttsService.stop();
      setIsPlaying(false);
      setActiveWordIndex(null);
    };
  }, [article.id]);

  // Read full text aloud
  const handleReadFullText = () => {
    if (isPlaying) {
      ttsService.stop();
      setIsPlaying(false);
      setActiveWordIndex(null);
      return;
    }

    setIsPlaying(true);
    setActiveWordIndex(0);

    const textToSpeak = article.content;

    let wordCharOffsetCounter = 0;
    const wordOffsets = article.words.map((w) => {
      const start = wordCharOffsetCounter;
      wordCharOffsetCounter += w.text.length;
      return { start, end: wordCharOffsetCounter, word: w };
    });

    ttsService.speak(textToSpeak, {
      rate: speechRate,
      onBoundary: (charIndex) => {
        const found = wordOffsets.findIndex(
          (o) => charIndex >= o.start && charIndex < o.end
        );
        if (found !== -1) {
          setActiveWordIndex(found);
        }
      },
      onEnd: () => {
        setIsPlaying(false);
        setActiveWordIndex(null);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveWordIndex(null);
      },
    });
  };

  const handleToggleFavoriteWord = (word: SegmentedWord, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavoriteWord(article.id, article.title, word);
    onRefreshFavorites();
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'normal':
        return 'text-2xl sm:text-3xl leading-loose';
      case 'large':
        return 'text-3xl sm:text-4xl leading-[2.5]';
      case 'xlarge':
        return 'text-4xl sm:text-5xl leading-[2.8]';
    }
  };

  const getPhoneticSizeClass = () => {
    switch (fontSize) {
      case 'normal':
        return 'text-xs sm:text-sm font-mono';
      case 'large':
        return 'text-xs sm:text-base font-mono';
      case 'xlarge':
        return 'text-sm sm:text-lg font-mono';
    }
  };

  const titleZhuyin = article.titleZhuyin || (article.titlePinyin ? pinyinToZhuyin(article.titlePinyin) : '');
  const titlePhonetic = phoneticMode === 'zhuyin' ? titleZhuyin : phoneticMode === 'pinyin' ? article.titlePinyin : '';

  return (
    <div className="min-h-[calc(100vh-80px)] bg-stone-50 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Article Meta Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                {article.level}
              </span>
              <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-medium">
                {article.category}
              </span>
              {article.author && (
                <span className="text-xs text-stone-400">作者：{article.author}</span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onOpenArticleList}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200/60 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>切換課文</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-1">
            {phoneticMode !== 'none' && titlePhonetic && (
              <div className="text-sm sm:text-base font-mono font-semibold text-emerald-700 tracking-wider">
                {titlePhonetic}
              </div>
            )}
            <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 font-serif tracking-tight">
              {article.title}
            </h1>
          </div>
        </div>

        {/* Global Controls Toolbar */}
        <div className="bg-stone-900 rounded-3xl p-4 sm:p-5 text-stone-100 shadow-lg flex flex-wrap items-center justify-between gap-4">
          {/* Main Action Group: Phonetic Switcher, TTS Read Full Text, Quiz, Vocabulary */}
          <div className="flex flex-wrap items-center gap-3">
            {/* 1. Phonetic 3-Way Switcher */}
            <div className="flex items-center bg-stone-800 p-1 rounded-2xl border border-stone-700">
              <button
                onClick={() => setPhoneticMode('zhuyin')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  phoneticMode === 'zhuyin'
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                注音符號
              </button>
              <button
                onClick={() => setPhoneticMode('pinyin')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  phoneticMode === 'pinyin'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                漢語拼音
              </button>
              <button
                onClick={() => setPhoneticMode('none')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  phoneticMode === 'none'
                    ? 'bg-stone-700 text-white shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                隱藏標音
              </button>
            </div>

            {/* 2. Read Full Text Button */}
            <button
              onClick={handleReadFullText}
              className={`flex items-center gap-2 px-5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-md active:scale-95 ${
                isPlaying
                  ? 'bg-rose-600 hover:bg-rose-500 text-white ring-2 ring-rose-400 animate-pulse'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-stone-950'
              }`}
            >
              {isPlaying ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>停止朗讀</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>朗讀全文</span>
                </>
              )}
            </button>

            {/* 3. Quiz Button */}
            <button
              onClick={onOpenQuiz}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-colors shadow-sm active:scale-95"
            >
              <HelpCircle className="w-4 h-4" />
              <span>閱讀測驗</span>
            </button>

            {/* 4. Vocabulary Button */}
            <button
              onClick={onOpenVocabulary}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-stone-800 hover:bg-stone-700 text-amber-300 text-xs font-bold border border-stone-700 transition-colors shadow-sm active:scale-95"
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>生詞本 ({favoritesCount})</span>
            </button>
          </div>

          {/* Secondary Controls: Speed & Font Size */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Speed */}
            <div className="flex items-center gap-1 bg-stone-800 px-2.5 py-1.5 rounded-xl border border-stone-700">
              <span className="text-stone-400 font-medium">語速:</span>
              {[0.75, 0.85, 1.0].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setSpeechRate(rate)}
                  className={`px-2 py-0.5 rounded text-xs transition-colors ${
                    speechRate === rate
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'text-stone-400 hover:bg-stone-700'
                  }`}
                >
                  {rate === 0.75 ? '慢速' : rate === 0.85 ? '標準' : '快速'}
                </button>
              ))}
            </div>

            {/* Font Size */}
            <div className="flex items-center gap-1 bg-stone-800 px-2.5 py-1.5 rounded-xl border border-stone-700">
              <span className="text-stone-400 font-medium">字體:</span>
              {(['normal', 'large', 'xlarge'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setFontSize(sz)}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    fontSize === sz
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'text-stone-400 hover:bg-stone-700'
                  }`}
                >
                  {sz === 'normal' ? '中' : sz === 'large' ? '大' : '特大'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Text Display Canvas */}
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-stone-200 shadow-xl min-h-[360px]">
          {/* Reader Hint Banner */}
          <div className="mb-6 px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>點選課文中的任何詞語，即可查看完整發音、雙語字典釋義與例句。</span>
            </div>
            <span className="font-mono text-emerald-700 font-semibold">
              目前模式: {phoneticMode === 'zhuyin' ? '注音符號' : phoneticMode === 'pinyin' ? '漢語拼音' : '純漢字閱讀'}
            </span>
          </div>

          {/* Render Segmented Text with Stacked Phonetics */}
          <div className="flex flex-wrap items-end gap-y-6 gap-x-2 sm:gap-x-2.5 font-serif select-none">
            {article.words.map((word, idx) => {
              // 1. Section Header Banner (e.g. 【注釋】, 【語譯】, 【賞析】)
              if (word.isSectionHeader) {
                const icon = word.text.includes('注釋') || word.text.includes('解釋') ? '📝' : word.text.includes('語譯') ? '📖' : word.text.includes('賞析') ? '💡' : word.text.includes('人物') ? '👥' : word.text.includes('前情') ? '📜' : '📌';
                return (
                  <div key={word.id || idx} className="basis-full w-full mt-8 mb-4 pt-5 border-t-2 border-amber-200/90 flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-amber-500 text-stone-950 font-black font-serif text-base sm:text-lg shadow-sm tracking-wide">
                      <span>{icon}</span>
                      <span>{word.text}</span>
                    </span>
                    <div className="h-0.5 flex-1 bg-gradient-to-r from-amber-200 to-transparent rounded-full" />
                  </div>
                );
              }

              // 2. Line Break and Paragraph Break
              if (word.isNewline) {
                if (word.isParagraphBreak) {
                  return <div key={word.id || idx} className="basis-full w-full h-5 sm:h-7" />;
                }
                return <div key={word.id || idx} className="basis-full w-full h-1 sm:h-2" />;
              }

              // 3. Footnote Circled Numbers and Punctuation
              if (word.isPunctuation) {
                if (/^[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬]+$/.test(word.text)) {
                  return (
                    <span key={word.id || idx} className="inline-flex items-center justify-center text-amber-800 bg-amber-100 font-bold px-1.5 py-0.5 rounded-full text-xs font-sans align-super mr-0.5 shadow-sm">
                      {word.text}
                    </span>
                  );
                }
                return (
                  <span
                    key={word.id || idx}
                    className={`${getFontSizeClass()} text-stone-800 font-sans mx-0.5`}
                  >
                    {word.text}
                  </span>
                );
              }

              const isActiveReading = activeWordIndex === idx;
              const resolvedPinyin =
                word.pinyin ||
                word.text
                  .split('')
                  .map((c) => getCharPinyin(c))
                  .join(' ')
                  .trim();
              const resolvedZhuyin =
                word.zhuyin || (resolvedPinyin ? pinyinToZhuyin(resolvedPinyin) : '');
              const phoneticText =
                phoneticMode === 'zhuyin' ? resolvedZhuyin : resolvedPinyin;
              const isFav = isWordFavorite(word.text);

              return (
                <button
                  key={word.id || idx}
                  onClick={() => onSelectWord({ ...word, pinyin: resolvedPinyin, zhuyin: resolvedZhuyin })}
                  className={`group relative inline-flex flex-col items-center justify-end px-2 py-1 rounded-2xl transition-all duration-150 transform hover:-translate-y-0.5 active:scale-95 ${
                    isActiveReading
                      ? 'bg-amber-300 text-amber-950 ring-4 ring-amber-400 shadow-lg font-bold scale-105 z-10'
                      : 'hover:bg-emerald-100/90 hover:text-emerald-900 text-stone-900'
                  }`}
                  title={`點選查看「${word.text}」的發音與解釋`}
                >
                  {/* Phonetic Stacked Annotation */}
                  {phoneticMode !== 'none' && (
                    <span
                      className={`${getPhoneticSizeClass()} text-emerald-700 group-hover:text-emerald-900 font-semibold mb-0.5 transition-opacity duration-200 tracking-wider`}
                    >
                      {phoneticText || ' '}
                    </span>
                  )}

                  {/* Character(s) */}
                  <span className={`${getFontSizeClass()} font-bold tracking-wide`}>
                    {word.text}
                  </span>

                  {/* Favorite Bookmark Star on Hover */}
                  <span
                    onClick={(e) => handleToggleFavoriteWord(word, e)}
                    className={`absolute -top-2 -right-2 p-1 rounded-full bg-white shadow border border-stone-200 transition-all ${
                      isFav ? 'opacity-100 text-amber-500' : 'opacity-0 group-hover:opacity-100 text-stone-300 hover:text-amber-500'
                    }`}
                    title={isFav ? '已在生詞本中' : '加入生詞本'}
                  >
                    <Star className={`w-3 h-3 ${isFav ? 'fill-current' : ''}`} />
                  </span>

                  {/* Subtle underline on hover */}
                  <span className="absolute bottom-0.5 left-2 right-2 h-0.5 bg-emerald-500 rounded opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Learning Features Banner Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            onClick={() => setPhoneticMode(phoneticMode === 'zhuyin' ? 'pinyin' : 'zhuyin')}
            className="bg-white p-4 rounded-3xl border border-stone-200 flex items-center gap-3 cursor-pointer hover:border-emerald-300 transition-all shadow-sm group"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold font-serif text-lg group-hover:scale-105 transition-transform">
              注
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">國語注音 / 漢語拼音</div>
              <div className="text-xs text-stone-500">支援台灣注音與國際拼音切換</div>
            </div>
          </div>

          <div
            onClick={onOpenVocabulary}
            className="bg-white p-4 rounded-3xl border border-stone-200 flex items-center gap-3 cursor-pointer hover:border-amber-300 transition-all shadow-sm group"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform">
              ★
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">生詞本與翻轉字卡</div>
              <div className="text-xs text-stone-500">已收藏 {favoritesCount} 個字詞，隨時複習</div>
            </div>
          </div>

          <div
            onClick={handleReadFullText}
            className="bg-white p-4 rounded-3xl border border-stone-200 flex items-center gap-3 cursor-pointer hover:border-teal-300 transition-all shadow-sm group"
          >
            <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform">
              🔊
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">課文語音朗讀</div>
              <div className="text-xs text-stone-500">點擊播放全文真人語音教學</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
