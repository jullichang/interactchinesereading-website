import React, { useState } from 'react';
import { SegmentedWord, PhoneticDisplayMode } from '../../types';
import { Edit3, Sparkles, BookOpen, Volume2, Check, CheckSquare, Square, RefreshCw } from 'lucide-react';
import { pinyinToZhuyin } from '../../utils/pinyinToZhuyin';
import { ttsService } from '../../services/tts';
import {
  getWordEnglishTranslation,
  generateGrade5ExampleSentence,
  VOCABULARY_KNOWLEDGE_BASE,
} from '../../utils/pinyinData';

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

  // Selected word IDs for targeted AI generation
  const [selectedWordIds, setSelectedWordIds] = useState<Set<string>>(new Set());

  // Target generation field options
  const [optExplanation, setOptExplanation] = useState(true);
  const [optEnglish, setOptEnglish] = useState(true);
  const [optExample, setOptExample] = useState(true);
  const [batchLoading, setBatchLoading] = useState(false);

  const nonPunctuationWords = words
    .map((w, originalIdx) => ({ word: w, originalIdx }))
    .filter((item) => !item.word.isPunctuation && item.word.text.trim());

  // Toggle selection for a single word
  const toggleSelectWord = (id: string) => {
    const next = new Set(selectedWordIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedWordIds(next);
  };

  // Select all or deselect all
  const toggleSelectAll = () => {
    if (selectedWordIds.size === nonPunctuationWords.length) {
      setSelectedWordIds(new Set());
    } else {
      setSelectedWordIds(new Set(nonPunctuationWords.map((item) => item.word.id)));
    }
  };

  // Quick Filters
  const selectWordsMissingField = (field: 'explanation' | 'english' | 'example') => {
    const matchedIds = nonPunctuationWords
      .filter(({ word }) => !word[field] || word[field]!.trim() === '')
      .map(({ word }) => word.id);
    setSelectedWordIds(new Set(matchedIds));
  };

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

  // AI generator for a single word
  const generateAiForWord = (
    originalIdx: number,
    word: SegmentedWord,
    fields: { explanation?: boolean; english?: boolean; example?: boolean }
  ) => {
    const text = word.text.trim();
    const matched = VOCABULARY_KNOWLEDGE_BASE[text];

    const updated: SegmentedWord = {
      ...word,
      explanation: fields.explanation
        ? (matched?.explanation || `「${text}」常用國語詞彙，表示特定概念、事物名稱或動作。`)
        : word.explanation,
      english: fields.english
        ? (matched?.english || getWordEnglishTranslation(text))
        : word.english,
      example: fields.example
        ? (matched?.example || generateGrade5ExampleSentence(text))
        : word.example,
    };

    onUpdateWord(originalIdx, updated);
  };

  // AI Field Generaters for single editing row
  const handleAiGenFieldInForm = (field: 'explanation' | 'english' | 'example') => {
    if (!editForm) return;
    const text = editForm.text.trim();
    const matched = VOCABULARY_KNOWLEDGE_BASE[text];

    if (field === 'explanation') {
      const explanation = matched?.explanation || `「${text}」常用國語詞彙，表示特定概念、事物名稱或動作。`;
      setEditForm({ ...editForm, explanation });
    } else if (field === 'english') {
      const english = matched?.english || getWordEnglishTranslation(text);
      setEditForm({ ...editForm, english });
    } else if (field === 'example') {
      const example = matched?.example || generateGrade5ExampleSentence(text);
      setEditForm({ ...editForm, example });
    }
  };

  // Batch generate ONLY FOR TEACHER-SELECTED WORDS
  const handleGenerateForSelectedWords = () => {
    if (selectedWordIds.size === 0) {
      alert('請先勾選您想要由 AI 生成資料的詞語！');
      return;
    }
    if (!optExplanation && !optEnglish && !optExample) {
      alert('請至少勾選一項 AI 生成項目（中文解釋、英文翻譯或五年級造句）！');
      return;
    }

    setBatchLoading(true);
    nonPunctuationWords.forEach(({ word, originalIdx }) => {
      if (selectedWordIds.has(word.id)) {
        generateAiForWord(originalIdx, word, {
          explanation: optExplanation,
          english: optEnglish,
          example: optExample,
        });
      }
    });

    setTimeout(() => {
      setBatchLoading(false);
    }, 400);
  };

  const isAllSelected = nonPunctuationWords.length > 0 && selectedWordIds.size === nonPunctuationWords.length;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
      {/* Table Header & Selective Word AI Generation Toolbar */}
      <div className="space-y-4 border-b border-stone-100 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900 font-serif">詞庫辭典與造句列表</h2>
              <p className="text-xs text-stone-500">
                教師可勾選特定詞語，並自訂由 AI 智慧生成繁體中文解釋、雙語英文翻譯或五年級教學造句
              </p>
            </div>
          </div>
        </div>

        {/* Selective Target Word & AI Generation Options Card */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50/60 border border-amber-200 rounded-2xl p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/60 pb-2.5">
            {/* Quick Word Selectors */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-stone-800 flex items-center gap-1">
                <span>🎯 詞語選取：</span>
                <span className="bg-amber-200 text-amber-950 px-2 py-0.5 rounded-full font-bold">
                  已選 {selectedWordIds.size} / {nonPunctuationWords.length} 詞
                </span>
              </span>
              <button
                type="button"
                onClick={toggleSelectAll}
                className="px-2.5 py-1 bg-white hover:bg-stone-100 text-stone-700 rounded-lg border border-amber-200 font-semibold shadow-xs"
              >
                {isAllSelected ? '取消全選' : '全選詞語'}
              </button>
              <button
                type="button"
                onClick={() => selectWordsMissingField('explanation')}
                className="px-2.5 py-1 bg-white hover:bg-stone-100 text-stone-700 rounded-lg border border-amber-200 font-medium"
              >
                只選缺解釋
              </button>
              <button
                type="button"
                onClick={() => selectWordsMissingField('english')}
                className="px-2.5 py-1 bg-white hover:bg-stone-100 text-stone-700 rounded-lg border border-amber-200 font-medium"
              >
                只選缺英文
              </button>
              <button
                type="button"
                onClick={() => selectWordsMissingField('example')}
                className="px-2.5 py-1 bg-white hover:bg-stone-100 text-stone-700 rounded-lg border border-amber-200 font-medium"
              >
                只選缺造句
              </button>
              {selectedWordIds.size > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedWordIds(new Set())}
                  className="px-2 py-1 text-stone-400 hover:text-stone-700 underline"
                >
                  清空選取
                </button>
              )}
            </div>
          </div>

          {/* AI Field Targets & Action Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-bold text-stone-800 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>AI 生成內容：</span>
              </span>
              <label className="flex items-center gap-1.5 cursor-pointer select-none font-semibold text-stone-800">
                <input
                  type="checkbox"
                  checked={optExplanation}
                  onChange={(e) => setOptExplanation(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
                <span>繁體中文解釋</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer select-none font-semibold text-stone-800">
                <input
                  type="checkbox"
                  checked={optEnglish}
                  onChange={(e) => setOptEnglish(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
                <span>雙語英文翻譯</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer select-none font-semibold text-stone-800">
                <input
                  type="checkbox"
                  checked={optExample}
                  onChange={(e) => setOptExample(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
                <span>五年級教學造句</span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleGenerateForSelectedWords}
              disabled={batchLoading || selectedWordIds.size === 0}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-xl font-black transition shadow flex items-center gap-1.5 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {batchLoading
                  ? '生成中...'
                  : selectedWordIds.size > 0
                  ? `⚡ 為選取的 (${selectedWordIds.size}) 個詞語進行 AI 生成`
                  : '請先在下方勾選詞語'}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-stone-100/80 text-stone-700 font-bold border-b border-stone-200">
              <th className="py-3 px-3 w-10 text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={toggleSelectAll}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                  title="全選 / 取消全選"
                />
              </th>
              <th className="py-3 px-2 w-10 text-center">序號</th>
              <th className="py-3 px-3 w-28">詞語 (漢字)</th>
              <th className="py-3 px-3 w-36">拼音 / 注音</th>
              <th className="py-3 px-3 w-40">繁體中文解釋</th>
              <th className="py-3 px-3 w-36">英文翻譯</th>
              <th className="py-3 px-3 min-w-[200px]">五年級教學造句</th>
              <th className="py-3 px-3 w-36 text-center">操作 / AI 單詞生成</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {nonPunctuationWords.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-stone-400">
                  尚無詞庫資料
                </td>
              </tr>
            ) : (
              nonPunctuationWords.map(({ word, originalIdx }, displayIdx) => {
                const isEditing = editingIndex === originalIdx;
                const zhuyin = word.zhuyin || (word.pinyin ? pinyinToZhuyin(word.pinyin) : '');
                const isChecked = selectedWordIds.has(word.id);

                if (isEditing && editForm) {
                  return (
                    <tr key={word.id || originalIdx} className="bg-amber-50/70">
                      <td className="py-2.5 px-3 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectWord(word.id)}
                          className="rounded text-amber-600 w-4 h-4"
                        />
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono text-stone-400">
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
                      <td className="py-2.5 px-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-stone-400">中文解釋</span>
                          <button
                            type="button"
                            onClick={() => handleAiGenFieldInForm('explanation')}
                            className="text-[10px] text-amber-800 bg-amber-200/90 hover:bg-amber-300 px-1.5 py-0.5 rounded font-bold"
                          >
                            ✨ AI 生成
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={editForm.explanation || ''}
                          onChange={(e) => setEditForm({ ...editForm, explanation: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded text-xs"
                        />
                      </td>
                      <td className="py-2.5 px-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-stone-400">英文翻譯</span>
                          <button
                            type="button"
                            onClick={() => handleAiGenFieldInForm('english')}
                            className="text-[10px] text-amber-800 bg-amber-200/90 hover:bg-amber-300 px-1.5 py-0.5 rounded font-bold"
                          >
                            ✨ AI 生成
                          </button>
                        </div>
                        <input
                          type="text"
                          value={editForm.english || ''}
                          onChange={(e) => setEditForm({ ...editForm, english: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded text-xs"
                        />
                      </td>
                      <td className="py-2.5 px-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-stone-400">教學造句</span>
                          <button
                            type="button"
                            onClick={() => handleAiGenFieldInForm('example')}
                            className="text-[10px] text-amber-800 bg-amber-200/90 hover:bg-amber-300 px-1.5 py-0.5 rounded font-bold"
                          >
                            ✨ AI 造句
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={editForm.example || ''}
                          placeholder="例句（無須注音）"
                          onChange={(e) => setEditForm({ ...editForm, example: e.target.value })}
                          className="w-full px-2 py-1 bg-white border border-amber-300 rounded text-xs font-serif"
                        />
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(originalIdx)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow flex items-center gap-1 mx-auto"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>完成</span>
                        </button>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr
                    key={word.id || originalIdx}
                    className={`transition-colors ${isChecked ? 'bg-amber-50/50' : 'hover:bg-stone-50'}`}
                  >
                    <td className="py-3 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleSelectWord(word.id)}
                        className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-2 text-center font-mono text-stone-400">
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
                              className="text-stone-400 hover:text-emerald-700 p-0.5 shrink-0"
                              title="聽造句朗讀"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-stone-300">尚未填寫</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(originalIdx, word)}
                          className="px-2 py-1 bg-stone-100 hover:bg-amber-100 hover:text-amber-800 text-stone-600 rounded-lg flex items-center gap-1 font-medium transition"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>編輯</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            generateAiForWord(originalIdx, word, {
                              explanation: true,
                              english: true,
                              example: true,
                            })
                          }
                          className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg flex items-center gap-0.5 font-bold transition text-[11px]"
                          title="為此單字由 AI 生成全套資料"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>AI 生成</span>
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
