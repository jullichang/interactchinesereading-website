import React, { useState } from 'react';
import { SegmentedWord, Article, AppMode, PhoneticDisplayMode } from '../types';
import { ArrowLeft, Volume2, Sparkles, BookOpen, Edit3, Save, CheckCircle2, MessageSquare, Globe, Star } from 'lucide-react';
import { ttsService } from '../services/tts';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';
import { isWordFavorite, toggleFavoriteWord } from '../services/storage';
import { generateSingleWordDetail } from '../services/aiService';

interface WordDetailPageProps {
  word: SegmentedWord;
  article: Article;
  mode: AppMode;
  onBackToArticle: () => void;
  onUpdateWord?: (updatedWord: SegmentedWord) => void;
}

export const WordDetailPage: React.FC<WordDetailPageProps> = ({
  word,
  article,
  mode,
  onBackToArticle,
  onUpdateWord,
}) => {
  const [isPlayingWord, setIsPlayingWord] = useState(false);
  const [isPlayingExample, setIsPlayingExample] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isFav, setIsFav] = useState(() => isWordFavorite(word.text));
  const [phoneticMode, setPhoneticMode] = useState<PhoneticDisplayMode>('zhuyin');

  // Edit form state
  const [editPinyin, setEditPinyin] = useState(word.pinyin || '');
  const [editZhuyin, setEditZhuyin] = useState(word.zhuyin || (word.pinyin ? pinyinToZhuyin(word.pinyin) : ''));
  const [editExplanation, setEditExplanation] = useState(word.explanation || '');
  const [editEnglish, setEditEnglish] = useState(word.english || '');
  const [editExample, setEditExample] = useState(word.example || '');
  const [editExamplePinyin, setEditExamplePinyin] = useState(word.examplePinyin || '');

  useEffect(() => {
    setIsFav(isWordFavorite(word.text));
    setEditPinyin(word.pinyin || '');
    setEditZhuyin(word.zhuyin || (word.pinyin ? pinyinToZhuyin(word.pinyin) : ''));
    setEditExplanation(word.explanation || '');
    setEditEnglish(word.english || '');
    setEditExample(word.example || '');
    setEditExamplePinyin(word.examplePinyin || '');
  }, [word]);

  const zhuyin = word.zhuyin || (word.pinyin ? pinyinToZhuyin(word.pinyin) : '');

  const handlePlayWord = () => {
    setIsPlayingWord(true);
    ttsService.speak(word.text, {
      onEnd: () => setIsPlayingWord(false),
      onError: () => setIsPlayingWord(false),
    });
  };

  const handlePlayExplanation = () => {
    if (!word.explanation) return;
    setIsPlayingExplanation(true);
    ttsService.speak(word.explanation, {
      onEnd: () => setIsPlayingExplanation(false),
      onError: () => setIsPlayingExplanation(false),
    });
  };

  const handlePlayExample = () => {
    if (!word.example) return;
    setIsPlayingExample(true);
    ttsService.speak(word.example, {
      onEnd: () => setIsPlayingExample(false),
      onError: () => setIsPlayingExample(false),
    });
  };

  const handleToggleFavorite = () => {
    const res = toggleFavoriteWord(article.id, article.title, word);
    setIsFav(res.isFavorite);
  };

  const handleSaveEdit = () => {
    const finalZhuyin = editZhuyin || (editPinyin ? pinyinToZhuyin(editPinyin) : '');

    const updated: SegmentedWord = {
      ...word,
      pinyin: editPinyin,
      zhuyin: finalZhuyin,
      explanation: editExplanation,
      english: editEnglish,
      example: editExample,
      examplePinyin: editExamplePinyin,
    };
    if (onUpdateWord) {
      onUpdateWord(updated);
    }
    setIsEditing(false);
  };

  const handleAiRefill = async () => {
    setIsAiLoading(true);
    try {
      const data = await generateSingleWordDetail(word.text, article.content);
      if (data.success && data.data) {
        const pin = data.data.pinyin || editPinyin;
        setEditPinyin(pin);
        setEditZhuyin(pinyinToZhuyin(pin));
        setEditExplanation(data.data.explanation || editExplanation);
        setEditEnglish(data.data.english || editEnglish);
        setEditExample(data.data.example || editExample);
        setEditExamplePinyin(data.data.examplePinyin || editExamplePinyin);
        setIsEditing(true);
      }
    } catch (e) {
      console.error('Failed to fetch AI word detail:', e);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-stone-50 py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Top Navigation & Return Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBackToArticle}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-100 font-medium shadow-sm transition-all active:scale-95 text-xs sm:text-sm"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>返回課文《{article.title}》</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Phonetic mode toggle */}
            <div className="flex items-center gap-1 bg-stone-200/80 p-1 rounded-xl text-xs font-medium">
              <button
                onClick={() => setPhoneticMode('zhuyin')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  phoneticMode === 'zhuyin' ? 'bg-white text-stone-900 font-bold shadow-sm' : 'text-stone-600'
                }`}
              >
                國語注音
              </button>
              <button
                onClick={() => setPhoneticMode('pinyin')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  phoneticMode === 'pinyin' ? 'bg-white text-stone-900 font-bold shadow-sm' : 'text-stone-600'
                }`}
              >
                漢語拼音
              </button>
            </div>

            {/* Favorite Bookmark Button */}
            <button
              onClick={handleToggleFavorite}
              className={`p-2.5 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all shadow-sm ${
                isFav
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
              title={isFav ? '已在生詞本中，點擊取消' : '加入生詞本'}
            >
              <Star className={`w-4 h-4 ${isFav ? 'text-amber-500 fill-amber-500' : 'text-stone-400'}`} />
              <span>{isFav ? '已收藏' : '加入生詞'}</span>
            </button>
          </div>
        </div>

        {/* Word Hero Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-lg space-y-6 relative overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3">
              {/* Dual Phonetic Tag */}
              <div className="flex items-center gap-3 font-mono">
                <span className="text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl text-base font-bold">
                  {phoneticMode === 'zhuyin' ? zhuyin || '-' : word.pinyin || '-'}
                </span>
                <span className="text-xs text-stone-400">
                  {phoneticMode === 'zhuyin' ? `拼音: ${word.pinyin || '-'}` : `注音: ${zhuyin || '-'}`}
                </span>
              </div>

              {/* Huge Word Character(s) */}
              <h1 className="text-5xl sm:text-6xl font-black font-serif text-stone-900 tracking-tight">
                {word.text}
              </h1>
            </div>

            {/* Audio Button */}
            <button
              onClick={handlePlayWord}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold shadow-md transition-all active:scale-95 ${
                isPlayingWord
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              <Volume2 className="w-5 h-5" />
              <span>{isPlayingWord ? '發音中...' : '聆聽發音'}</span>
            </button>
          </div>

          {/* English & Explanation Details */}
          {!isEditing ? (
            <div className="space-y-6 pt-4 border-t border-stone-100">
              {/* English Translation */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-400 uppercase tracking-wider">
                  <Globe className="w-3.5 h-3.5" />
                  <span>英文翻譯 (English Translation)</span>
                </div>
                <div className="text-lg font-semibold text-stone-800">
                  {word.english || <span className="text-stone-300 italic">尚無英文翻譯</span>}
                </div>
              </div>

              {/* Chinese Explanation */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-stone-400 uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>繁體中文解釋 (Definition)</span>
                  </div>
                  {word.explanation && (
                    <button
                      onClick={handlePlayExplanation}
                      className="text-xs text-emerald-700 hover:text-emerald-800 flex items-center gap-1 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isPlayingExplanation ? '朗讀中...' : '朗讀解釋'}</span>
                    </button>
                  )}
                </div>
                <div className="text-base text-stone-800 leading-relaxed font-serif bg-stone-50 p-4 rounded-2xl border border-stone-100">
                  {word.explanation || <span className="text-stone-300 italic">尚無中文解釋</span>}
                </div>
              </div>

              {/* Example Sentence without Zhuyin */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-stone-400 uppercase tracking-wider">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>實用造句與例句 (Example Sentence)</span>
                  </div>
                  {word.example && (
                    <button
                      onClick={handlePlayExample}
                      className="text-xs text-emerald-700 hover:text-emerald-800 flex items-center gap-1 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isPlayingExample ? '朗讀中...' : '朗讀造句'}</span>
                    </button>
                  )}
                </div>

                {word.example ? (
                  <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5">
                    <div className="text-lg font-serif font-bold text-stone-900 leading-relaxed">
                      {word.example}
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-stone-300 italic">尚無例句</div>
                )}
              </div>

              {/* Teacher Edit Trigger */}
              {mode === 'teacher' && (
                <div className="pt-4 flex items-center justify-between border-t border-stone-100">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>編輯此詞字典資料</span>
                  </button>

                  <button
                    disabled={isAiLoading}
                    onClick={handleAiRefill}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-bold transition-colors disabled:opacity-50"
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
                    <span>{isAiLoading ? 'AI 生成中...' : '由 AI 重新編撰釋義'}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Inline Teacher Editing Form */
            <div className="space-y-4 pt-4 border-t border-stone-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-stone-700">拼音</label>
                  <input
                    type="text"
                    value={editPinyin}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditPinyin(val);
                      setEditZhuyin(pinyinToZhuyin(val));
                    }}
                    className="w-full mt-1 p-2.5 rounded-xl border border-stone-300 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">注音</label>
                  <input
                    type="text"
                    value={editZhuyin}
                    onChange={(e) => setEditZhuyin(e.target.value)}
                    className="w-full mt-1 p-2.5 rounded-xl border border-stone-300 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700">英文翻譯</label>
                <input
                  type="text"
                  value={editEnglish}
                  onChange={(e) => setEditEnglish(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-stone-300 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700">中文解釋</label>
                <textarea
                  rows={3}
                  value={editExplanation}
                  onChange={(e) => setEditExplanation(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-stone-300 text-xs font-serif"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700">造句例句</label>
                <textarea
                  rows={2}
                  value={editExample}
                  onChange={(e) => setEditExample(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-stone-300 text-xs font-serif"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700">例句拼音</label>
                <input
                  type="text"
                  value={editExamplePinyin}
                  onChange={(e) => setEditExamplePinyin(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-stone-300 text-xs font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl bg-stone-200 text-stone-700 text-xs font-bold"
                >
                  取消
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md"
                >
                  儲存修改
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
