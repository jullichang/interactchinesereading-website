import React, { useState } from 'react';
import { FavoriteWord, PhoneticDisplayMode } from '../types';
import { X, Star, Volume2, BookOpen, Trash2, ArrowRight, RotateCw, Sparkles, Check } from 'lucide-react';
import { ttsService } from '../services/tts';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';

interface VocabularyModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: FavoriteWord[];
  onRemoveFavorite: (wordText: string) => void;
  onSelectWord: (word: FavoriteWord['word'], articleId: string) => void;
}

export const VocabularyModal: React.FC<VocabularyModalProps> = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onSelectWord,
}) => {
  const [activeTab, setActiveTab] = useState<'list' | 'flashcards'>('list');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [phoneticMode, setPhoneticMode] = useState<PhoneticDisplayMode>('zhuyin');

  if (!isOpen) return null;

  const currentCard = favorites[cardIndex];

  const handlePlay = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    ttsService.speak(text);
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % favorites.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + favorites.length) % favorites.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-stone-900 text-stone-100 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">我的生詞本 (Vocabulary Book)</h2>
              <p className="text-xs text-stone-400">已收藏 {favorites.length} 個重點生詞</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher & Phonetic Toggle */}
        <div className="p-4 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Tab Buttons */}
          <div className="flex items-center bg-stone-200/80 p-1 rounded-xl">
            <button
              onClick={() => {
                setActiveTab('list');
                setIsFlipped(false);
              }}
              className={`px-4 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'list' ? 'bg-white text-stone-900 shadow-sm font-bold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              條列清單 ({favorites.length})
            </button>
            <button
              disabled={favorites.length === 0}
              onClick={() => {
                setActiveTab('flashcards');
                setIsFlipped(false);
              }}
              className={`px-4 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'flashcards'
                  ? 'bg-amber-500 text-stone-950 shadow-sm font-bold'
                  : 'text-stone-600 hover:text-stone-900 disabled:opacity-40'
              }`}
            >
              📇 翻轉單字卡複習
            </button>
          </div>

          {/* Phonetic Selector */}
          <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-xl border border-stone-200 font-medium">
            <span className="text-stone-400">標音:</span>
            <button
              onClick={() => setPhoneticMode('zhuyin')}
              className={`px-2 py-0.5 rounded ${
                phoneticMode === 'zhuyin' ? 'bg-emerald-600 text-white font-bold' : 'text-stone-600'
              }`}
            >
              注音
            </button>
            <button
              onClick={() => setPhoneticMode('pinyin')}
              className={`px-2 py-0.5 rounded ${
                phoneticMode === 'pinyin' ? 'bg-emerald-600 text-white font-bold' : 'text-stone-600'
              }`}
            >
              拼音
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {favorites.length === 0 ? (
            <div className="py-16 text-center text-stone-400 space-y-3">
              <Star className="w-12 h-12 mx-auto text-stone-300 stroke-[1.5]" />
              <p className="text-sm font-medium">目前生詞本還是空的喔！</p>
              <p className="text-xs text-stone-400">在閱讀課文時點擊詞語星號 ★ 即可加入收藏生詞。</p>
            </div>
          ) : activeTab === 'list' ? (
            /* List View */
            <div className="space-y-3">
              {favorites.map((fav) => {
                const zhuyin = fav.word.zhuyin || (fav.word.pinyin ? pinyinToZhuyin(fav.word.pinyin) : '');
                const phoneticDisplay = phoneticMode === 'zhuyin' ? zhuyin : fav.word.pinyin;

                return (
                  <div
                    key={fav.id}
                    className="p-4 rounded-2xl border border-stone-200 hover:border-emerald-300 bg-white hover:bg-emerald-50/20 transition-all flex items-start justify-between gap-4 group"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="text-2xl font-bold font-serif text-stone-900">
                          {fav.word.text}
                        </span>
                        {phoneticDisplay && (
                          <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                            {phoneticDisplay}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handlePlay(fav.word.text)}
                          className="p-1 rounded-full text-stone-400 hover:text-emerald-700 hover:bg-emerald-100 transition-colors"
                          title="播放單字發音"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <span className="text-[11px] text-stone-400">來自：《{fav.articleTitle}》</span>
                      </div>

                      {fav.word.english && (
                        <div className="text-xs text-stone-600 font-medium">{fav.word.english}</div>
                      )}

                      {fav.word.explanation && (
                        <div className="text-xs text-stone-700 leading-relaxed">
                          {fav.word.explanation}
                        </div>
                      )}

                      {fav.word.example && (
                        <div className="mt-2 text-xs bg-stone-50 p-2.5 rounded-xl border border-stone-100 text-stone-800 font-serif flex items-start justify-between gap-2">
                          <div>
                            <div>{fav.word.example}</div>
                            {fav.word.examplePinyin && (
                              <div className="text-[11px] text-stone-400 font-mono mt-0.5">
                                {phoneticMode === 'zhuyin'
                                  ? fav.word.exampleZhuyin || pinyinToZhuyin(fav.word.examplePinyin)
                                  : fav.word.examplePinyin}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handlePlay(fav.word.example!)}
                            className="text-stone-400 hover:text-emerald-700 p-1"
                            title="播放例句發音"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectWord(fav.word, fav.articleId);
                        }}
                        className="p-2 rounded-xl text-sky-600 hover:bg-sky-50 transition-colors"
                        title="查看完整詳情"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveFavorite(fav.word.text)}
                        className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="移出生詞本"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Flashcard Interactive Mode */
            currentCard && (
              <div className="space-y-6 flex flex-col items-center justify-center py-4">
                <div className="text-xs text-stone-400 font-mono">
                  字卡 {cardIndex + 1} / {favorites.length}
                </div>

                {/* Flip Card */}
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="w-full max-w-md h-72 bg-gradient-to-br from-white to-amber-50/40 rounded-3xl p-8 border-2 border-amber-200 shadow-xl cursor-pointer flex flex-col items-center justify-center text-center relative group transition-all transform hover:scale-[1.02]"
                >
                  <div className="absolute top-4 right-4 text-xs text-stone-400 flex items-center gap-1">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>點擊卡片翻面</span>
                  </div>

                  {!isFlipped ? (
                    /* Front: Character, Phonetic & Audio */
                    <div className="space-y-4">
                      <div className="text-sm font-mono text-emerald-700 font-bold tracking-widest">
                        {phoneticMode === 'zhuyin'
                          ? currentCard.word.zhuyin || (currentCard.word.pinyin ? pinyinToZhuyin(currentCard.word.pinyin) : '')
                          : currentCard.word.pinyin}
                      </div>
                      <div className="text-6xl font-extrabold font-serif text-stone-900 tracking-tight">
                        {currentCard.word.text}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handlePlay(currentCard.word.text, e)}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors shadow-sm"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>聽發音</span>
                      </button>
                    </div>
                  ) : (
                    /* Back: Meaning, Translation & Example */
                    <div className="space-y-3 text-left w-full overflow-y-auto max-h-56">
                      <div className="border-b border-amber-200 pb-2">
                        <div className="text-xl font-bold font-serif text-stone-900">
                          {currentCard.word.text}
                        </div>
                        <div className="text-xs text-emerald-800 font-medium">
                          {currentCard.word.english}
                        </div>
                      </div>
                      <div className="text-xs text-stone-700 leading-relaxed font-medium">
                        {currentCard.word.explanation}
                      </div>
                      {currentCard.word.example && (
                        <div className="text-xs bg-amber-100/60 p-2.5 rounded-xl border border-amber-200 text-stone-800 font-serif">
                          <div>{currentCard.word.example}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Controls */}
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    className="px-5 py-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold transition-colors"
                  >
                    上一個
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-colors shadow-md"
                  >
                    {isFlipped ? '看字卡正面' : '查看釋義背面'}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="px-5 py-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold transition-colors"
                  >
                    下一個
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
