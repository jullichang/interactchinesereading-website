import React from 'react';
import { SegmentedWord, PhoneticDisplayMode } from '../../types';
import { Split, Merge, Plus, Sparkles, Layers, Volume2, Trash2 } from 'lucide-react';
import { pinyinToZhuyin } from '../../utils/pinyinToZhuyin';
import { ttsService } from '../../services/tts';

interface SegmentationChipsEditorProps {
  words: SegmentedWord[];
  selectedWordIndex: number | null;
  onSelectWordIndex: (index: number | null) => void;
  onMergeNext: (index: number) => void;
  onSplitWord: (index: number) => void;
  onDeleteWord: (index: number) => void;
  phoneticMode: PhoneticDisplayMode;
  onPhoneticModeChange: (mode: PhoneticDisplayMode) => void;
}

export const SegmentationChipsEditor: React.FC<SegmentationChipsEditorProps> = ({
  words,
  selectedWordIndex,
  onSelectWordIndex,
  onMergeNext,
  onSplitWord,
  onDeleteWord,
  phoneticMode,
  onPhoneticModeChange,
}) => {
  const handlePlayWord = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    ttsService.speak(text);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-stone-900 font-serif">視覺化分詞標註與微調</h2>
            <p className="text-xs text-stone-500">
              點擊詞語標籤可進行快速合併、單字拆分或檢視詞庫（共 {words.length} 個分詞/標點）
            </p>
          </div>
        </div>

        {/* Phonetic mode toggle for preview */}
        <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl text-xs font-medium">
          <span className="text-stone-500 px-2">標音:</span>
          <button
            type="button"
            onClick={() => onPhoneticModeChange('pinyin')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              phoneticMode === 'pinyin'
                ? 'bg-emerald-600 text-white font-bold shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            漢語拼音
          </button>
          <button
            type="button"
            onClick={() => onPhoneticModeChange('zhuyin')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              phoneticMode === 'zhuyin'
                ? 'bg-emerald-600 text-white font-bold shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            國語注音
          </button>
          <button
            type="button"
            onClick={() => onPhoneticModeChange('none')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              phoneticMode === 'none'
                ? 'bg-emerald-600 text-white font-bold shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            隱藏
          </button>
        </div>
      </div>

      {/* Words Chips Container */}
      <div className="p-6 bg-stone-50/80 rounded-2xl border border-stone-200/80 min-h-[220px] flex flex-wrap items-end gap-x-2.5 gap-y-5 select-none">
        {words.length === 0 ? (
          <div className="w-full py-12 text-center text-stone-400 text-sm">
            目前尚未建立分詞。請在上方輸入課文內容後，點擊下方「✨ AI 自動分詞與詞庫」！
          </div>
        ) : (
          words.map((word, idx) => {
            const isSelected = selectedWordIndex === idx;
            const phonetic =
              phoneticMode === 'zhuyin'
                ? word.zhuyin || (word.pinyin ? pinyinToZhuyin(word.pinyin) : '')
                : phoneticMode === 'pinyin'
                ? word.pinyin
                : '';

            if (word.isPunctuation) {
              return (
                <span
                  key={word.id || idx}
                  onClick={() => onSelectWordIndex(isSelected ? null : idx)}
                  className={`text-2xl font-sans px-1 py-0.5 rounded cursor-pointer transition-colors ${
                    isSelected ? 'bg-amber-200 ring-2 ring-amber-400 text-stone-950 font-bold' : 'text-stone-500 hover:bg-stone-200'
                  }`}
                  title="標點符號"
                >
                  {word.text}
                </span>
              );
            }

            return (
              <div
                key={word.id || idx}
                onClick={() => onSelectWordIndex(isSelected ? null : idx)}
                className={`group relative inline-flex flex-col items-center justify-end px-2.5 py-1.5 rounded-2xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400 text-amber-950 shadow-md scale-105 z-10'
                    : 'bg-white border-stone-200 text-stone-900 hover:border-emerald-400 hover:bg-emerald-50/50 shadow-sm'
                }`}
              >
                {/* Phonetic label */}
                {phoneticMode !== 'none' && (
                  <span className="text-xs font-mono font-semibold text-emerald-700 mb-0.5">
                    {phonetic || ' '}
                  </span>
                )}

                {/* Main Chinese text */}
                <div className="flex items-center gap-1">
                  <span className="text-xl font-bold font-serif">{word.text}</span>
                  <button
                    type="button"
                    onClick={(e) => handlePlayWord(word.text, e)}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded-full hover:bg-emerald-200 text-emerald-700 transition-opacity"
                    title="播放發音"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Quick actions popup when chip is selected */}
                {isSelected && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute -top-12 left-1/2 -translate-x-1/2 bg-stone-900 text-white rounded-xl shadow-xl px-2 py-1 flex items-center gap-1.5 z-30 whitespace-nowrap text-xs animate-in fade-in zoom-in-95"
                  >
                    {idx < words.length - 1 && (
                      <button
                        type="button"
                        onClick={() => onMergeNext(idx)}
                        className="px-2 py-1 rounded-lg hover:bg-stone-800 text-emerald-400 flex items-center gap-1 font-medium transition-colors"
                        title="將此詞與下一個詞合併為一個詞"
                      >
                        <Merge className="w-3 h-3" />
                        <span>合併後詞</span>
                      </button>
                    )}

                    {word.text.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onSplitWord(idx)}
                        className="px-2 py-1 rounded-lg hover:bg-stone-800 text-amber-400 flex items-center gap-1 font-medium transition-colors"
                        title="將此詞拆解為單個漢字"
                      >
                        <Split className="w-3 h-3" />
                        <span>拆為單字</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteWord(idx)}
                      className="px-2 py-1 rounded-lg hover:bg-stone-800 text-rose-400 flex items-center gap-1 font-medium transition-colors"
                      title="刪除此詞"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>刪除</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
