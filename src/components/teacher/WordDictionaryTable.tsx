import React, { useState } from 'react';
import { SegmentedWord, PhoneticDisplayMode } from '../../types';
import { Edit3, Sparkles, BookOpen, Volume2, Check, ArrowRight } from 'lucide-react';
import { pinyinToZhuyin } from '../../utils/pinyinToZhuyin';
import { ttsService } from '../../services/tts';

interface WordDictionaryTableProps {
  words: SegmentedWord[];
  onUpdateWord: (index: number, updatedWord: SegmentedWord) => void;
  onSelectWordDetail: (word: SegmentedWord) => void;
  onGenerateSingleWordAi: (index: number) => Promise<void>;
  loadingWordIndex: number | null;
}

export const WordDictionaryTable: React.FC<WordDictionaryTableProps> = ({
  words,
  onUpdateWord,
  onSelectWordDetail,
  onGenerateSingleWordAi,
  loadingWordIndex,
}) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<SegmentedWord | null>(null);

  const nonPunctuationWords = words
    .map((w, originalIdx) => ({ word: w, originalIdx }))
    .filter((item) => !item.word.isPunctuation && item.word.text.trim());

  const handleStartEdit = (originalIdx: number, word: SegmentedWord) => {
    setEditingIndex(originalIdx);
    setEditForm({ ...word });
  };

  const handleSaveEdit = (originalIdx: number) => {
    if (editForm) {
      const pinyin = editForm.pinyin || '';
      const zhuyin = editForm.zhuyin || (pinyin ? pinyinToZhuyin(pinyin) : '');
      const examplePinyin = editForm.examplePinyin || '';
      const exampleZhuyin = editForm.exampleZhuyin || (examplePinyin ? pinyinToZhuyin(examplePinyin) : '');

      onUpdateWord(originalIdx, {
        ...editForm,
        pinyin,
        zhuyin,
        examplePinyin,
        exampleZhuyin,
      });
    }
    setEditingIndex(null);
    setEditForm(null);
  };

  const handlePlay = (text: string) => {
    ttsService.speak(text);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-stone-900 font-serif">詞庫辭典與造句列表</h2>
            <p className="text-xs text-stone-500">
              共收錄 {nonPunctuationWords.length} 個教學詞條，支援編輯拼音、注音、釋義、英文與例句
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-stone-100/80 text-stone-700 font-bold border-b border-stone-200">
              <th className="py-3 px-3 w-12 text-center">序號</th>
              <th className="py-3 px-3 w-28">詞語 (漢字)</th>
              <th className="py-3 px-3 w-36">拼音 / 注音</th>
              <th className="py-3 px-3 w-40">繁體中文解釋</th>
              <th className="py-3 px-3 w-32">英文翻譯</th>
              <th className="py-3 px-3 min-w-[200px]">教學造句與例句</th>
              <th className="py-3 px-3 w-32 text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {nonPunctuationWords.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-stone-400">
                  尚無詞庫資料
                </td>
              </tr>
            ) : (
              nonPunctuationWords.map(({ word, originalIdx }, displayIdx) => {
                const isEditing = editingIndex === originalIdx;
                const isAiLoading = loadingWordIndex === originalIdx;
                const zhuyin = word.zhuyin || (word.pinyin ? pinyinToZhuyin(word.pinyin) : '');

                if (isEditing && editForm) {
                  return (
                    <tr key={word.id || originalIdx} className="bg-amber-50/60">
                      <td className="py-2.5 px-3 text-center font-mono text-stone-400">
                        {displayIdx + 1}
                      </td>
                      <td className="py-2.5 px-3">
                        <input
                          type="text"
                          value={editForm.text}
                          onChange={(e) => setEditForm({ ...editForm, text: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded font-serif font-bold text-stone-900"
                        />
                      </td>
                      <td className="py-2.5 px-3 space-y-1">
                        <input
                          type="text"
                          value={editForm.pinyin}
                          placeholder="拼音"
                          onChange={(e) => {
                            const newPin = e.target.value;
                            setEditForm({
                              ...editForm,
                              pinyin: newPin,
                              zhuyin: pinyinToZhuyin(newPin),
                            });
                          }}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded font-mono text-xs"
                        />
                        <div className="text-[10px] text-emerald-700 font-mono">
                          注音: {editForm.zhuyin || pinyinToZhuyin(editForm.pinyin)}
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <textarea
                          rows={2}
                          value={editForm.explanation || ''}
                          onChange={(e) => setEditForm({ ...editForm, explanation: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded text-xs"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <input
                          type="text"
                          value={editForm.english || ''}
                          onChange={(e) => setEditForm({ ...editForm, english: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded text-xs"
                        />
                      </td>
                      <td className="py-2.5 px-3 space-y-1">
                        <textarea
                          rows={2}
                          value={editForm.example || ''}
                          placeholder="例句"
                          onChange={(e) => setEditForm({ ...editForm, example: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded text-xs"
                        />
                        <input
                          type="text"
                          value={editForm.examplePinyin || ''}
                          placeholder="例句拼音"
                          onChange={(e) => {
                            const newEp = e.target.value;
                            setEditForm({
                              ...editForm,
                              examplePinyin: newEp,
                              exampleZhuyin: pinyinToZhuyin(newEp),
                            });
                          }}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded font-mono text-[11px]"
                        />
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(originalIdx)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center gap-1 font-medium transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>完成</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr
                    key={word.id || originalIdx}
                    className="hover:bg-stone-50 transition-colors group"
                  >
                    <td className="py-3 px-3 text-center font-mono text-stone-400">
                      {displayIdx + 1}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5 font-bold font-serif text-sm text-stone-900">
                        <span>{word.text}</span>
                        <button
                          type="button"
                          onClick={() => handlePlay(word.text)}
                          className="text-stone-400 hover:text-emerald-700 p-0.5"
                          title="聽單字發音"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono space-y-0.5">
                      <div className="text-emerald-700 font-semibold">{word.pinyin || '-'}</div>
                      {zhuyin && <div className="text-[11px] text-stone-500">{zhuyin}</div>}
                    </td>
                    <td className="py-3 px-3 text-stone-700 leading-relaxed">
                      {word.explanation ? (
                        <div className="flex items-start gap-1">
                          <span className="flex-1">{word.explanation}</span>
                          <button
                            type="button"
                            onClick={() => handlePlay(word.explanation!)}
                            className="text-stone-400 hover:text-emerald-700 p-0.5 shrink-0 mt-0.5"
                            title="聽中文解釋朗讀"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-stone-300">尚未填寫</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-stone-800 font-semibold">
                      {word.english ? (
                        <span className="text-emerald-950 bg-emerald-50/80 px-2 py-0.5 rounded-lg border border-emerald-100 inline-block text-xs">
                          {word.english}
                        </span>
                      ) : (
                        <span className="text-stone-300">尚未填寫</span>
                      )}
                    </td>
                    <td className="py-3 px-3 space-y-0.5">
                      {word.example ? (
                        <div>
                          <div className="flex items-center gap-1 text-stone-800 font-serif">
                            <span>{word.example}</span>
                            <button
                              type="button"
                              onClick={() => handlePlay(word.example!)}
                              className="text-stone-400 hover:text-emerald-700 p-0.5"
                              title="聽例句發音"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                          </div>
                          {word.examplePinyin && (
                            <div className="text-[11px] text-stone-400 font-mono">
                              {word.examplePinyin}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-stone-300">無造句</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(originalIdx, word)}
                          className="p-1.5 rounded-lg text-stone-500 hover:text-amber-700 hover:bg-amber-100 transition-colors"
                          title="直接編輯"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isAiLoading}
                          onClick={() => onGenerateSingleWordAi(originalIdx)}
                          className={`p-1.5 rounded-lg text-emerald-600 hover:text-emerald-800 hover:bg-emerald-100 transition-colors ${
                            isAiLoading ? 'animate-spin opacity-50' : ''
                          }`}
                          title="AI 單詞智能補全"
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectWordDetail(word)}
                          className="p-1.5 rounded-lg text-sky-600 hover:text-sky-800 hover:bg-sky-100 transition-colors"
                          title="打開詳情頁"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
