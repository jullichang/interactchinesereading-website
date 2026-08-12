import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Article, SegmentedWord, PhoneticDisplayMode } from '../types';
import { ArticleMetaForm } from './teacher/ArticleMetaForm';
import { SegmentationChipsEditor } from './teacher/SegmentationChipsEditor';
import { WordDictionaryTable } from './teacher/WordDictionaryTable';
import { AiAssistantPanel } from './teacher/AiAssistantPanel';
import { Trash2, RotateCcw, Sparkles, BookOpen } from 'lucide-react';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';
import { autoSegmentChineseText } from '../utils/chineseTokenizer';
import { generateId } from '../services/storage';
import { analyzeArticle, batchWordDetails, generateSingleWordDetail, generateQuiz } from '../services/aiService';

interface TeacherEditorProps {
  article: Article;
  onSaveArticle: (updatedArticle: Article) => void;
  onDeleteArticle: (articleId: string) => void;
  onSelectWordDetail: (word: SegmentedWord) => void;
  onOpenSettings?: () => void;
  onBackToReader?: () => void;
}

export const TeacherEditor: React.FC<TeacherEditorProps> = ({
  article,
  onSaveArticle,
  onDeleteArticle,
  onSelectWordDetail,
  onOpenSettings,
  onBackToReader,
}) => {
  const [title, setTitle] = useState(article.title);
  const [titlePinyin, setTitlePinyin] = useState(article.titlePinyin);
  const [level, setLevel] = useState(article.level);
  const [category, setCategory] = useState(article.category);
  const [author, setAuthor] = useState(article.author || '');
  const [content, setContent] = useState(article.content);
  const [words, setWords] = useState<SegmentedWord[]>(article.words || []);

  const [phoneticMode, setPhoneticMode] = useState<PhoneticDisplayMode>('zhuyin');
  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null);
  const [loadingWordIndex, setLoadingWordIndex] = useState<number | null>(null);

  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [aiProgress, setAiProgress] = useState<number | null>(null);

  const isInitialMount = useRef(true);

  // Sync state on article change
  useEffect(() => {
    isInitialMount.current = true;
    setTitle(article.title);
    setTitlePinyin(article.titlePinyin);
    setLevel(article.level);
    setCategory(article.category);
    setAuthor(article.author || '');
    setContent(article.content);
    setWords(article.words || []);
    setSelectedWordIndex(null);
  }, [article.id]);

  // Construct current article object
  const buildCurrentArticle = useCallback(
    (customWords?: SegmentedWord[], extraFields?: Partial<Article>): Article => ({
      ...article,
      title: extraFields?.title ?? title,
      titlePinyin: extraFields?.titlePinyin ?? titlePinyin,
      titleZhuyin: pinyinToZhuyin(extraFields?.titlePinyin ?? titlePinyin),
      level: extraFields?.level ?? level,
      category: extraFields?.category ?? category,
      author: extraFields?.author ?? author,
      content: extraFields?.content ?? content,
      words: customWords ?? words,
      quiz: extraFields?.quiz ?? article.quiz,
      updatedAt: new Date().toISOString().split('T')[0],
    }),
    [article, title, titlePinyin, level, category, author, content, words]
  );

  // Auto-save on state changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const updated = buildCurrentArticle();
    onSaveArticle(updated);
  }, [title, titlePinyin, level, category, author, content, words, buildCurrentArticle, onSaveArticle]);

  // 1. AI Full Auto Segmentation & Dictionary Generation
  const handleAutoAnalyze = async () => {
    if (!content.trim()) {
      alert('請先在上方輸入課文內容！');
      return;
    }

    setIsAiProcessing(true);
    setAiMessage('正在呼叫 Gemini AI 進行專業華語自動分詞、拼音/注音標註與字典編撰...');
    setAiProgress(30);

    try {
      const result = await analyzeArticle(content, title);

      if (result.success && result.data) {
        setAiProgress(80);
        const data = result.data;
        const newTitlePinyin = data.titlePinyin || titlePinyin;
        const newLevel = data.level || level;
        const newCategory = data.category || category;

        if (data.titlePinyin) setTitlePinyin(data.titlePinyin);
        if (data.level) setLevel(data.level);
        if (data.category) setCategory(data.category);

        if (Array.isArray(data.words)) {
          const formattedWords: SegmentedWord[] = data.words.map((w: any, idx: number) => {
            const pinyin = w.pinyin || '';
            const examplePinyin = w.examplePinyin || '';
            return {
              id: generateId(`tw${idx}`),
              text: w.text || '',
              pinyin,
              zhuyin: pinyin ? pinyinToZhuyin(pinyin) : '',
              explanation: w.explanation || '',
              english: w.english || '',
              example: w.example || '',
              examplePinyin,
              exampleZhuyin: examplePinyin ? pinyinToZhuyin(examplePinyin) : '',
              isPunctuation: w.isPunctuation || false,
            };
          });

          setWords(formattedWords);
          const updated = buildCurrentArticle(formattedWords, {
            titlePinyin: newTitlePinyin,
            level: newLevel,
            category: newCategory,
          });
          onSaveArticle(updated);
          setAiProgress(100);
          setAiMessage('✨ AI 自動分詞與詞庫生成成功！資料已全部儲存。');
        }
      } else {
        setAiMessage(result.error || 'AI 分析失敗');
      }
    } catch (e: any) {
      console.error('Auto analyze error:', e);
      setAiMessage('連線失敗，請檢查網路或 API 金鑰設定。');
    } finally {
      setIsAiProcessing(false);
      setTimeout(() => setAiProgress(null), 3000);
    }
  };

  // 2. AI Batch Dictionary Enrichment
  const handleBatchEnrichWords = async () => {
    const validWords = words.filter((w) => !w.isPunctuation && w.text.trim());
    if (validWords.length === 0) {
      alert('目前沒有詞語可生成資料。請先輸入原文並點選「全文自動分詞與詞庫生成」。');
      return;
    }

    setIsAiProcessing(true);
    setAiMessage('正在呼叫 Gemini AI 單次批量加速補全所有詞語的拼音、注音、釋義與例句...');
    setAiProgress(40);

    try {
      const result = await batchWordDetails(
        validWords.map((w) => w.text),
        content
      );

      if (result.success && Array.isArray(result.data)) {
        setAiProgress(85);
        const detailMap = new Map<string, any>();
        result.data.forEach((item: any) => {
          if (item && item.text) {
            detailMap.set(item.text, item);
          }
        });

        const updatedWords = words.map((w) => {
          if (w.isPunctuation || !w.text.trim()) return w;
          const detail = detailMap.get(w.text);
          if (detail) {
            const pinyin = detail.pinyin || w.pinyin;
            const examplePinyin = detail.examplePinyin || w.examplePinyin;
            return {
              ...w,
              pinyin,
              zhuyin: pinyin ? pinyinToZhuyin(pinyin) : w.zhuyin,
              explanation: detail.explanation || w.explanation,
              english: detail.english || w.english,
              example: detail.example || w.example,
              examplePinyin,
              exampleZhuyin: examplePinyin ? pinyinToZhuyin(examplePinyin) : w.exampleZhuyin,
            };
          }
          return w;
        });

        setWords(updatedWords);
        const updatedArticle = buildCurrentArticle(updatedWords);
        onSaveArticle(updatedArticle);
        setAiProgress(100);
        setAiMessage('⚡ 已成功在單次請求中批量補全所有詞庫釋義與造句！');
      } else {
        setAiMessage(result.error || '批量補全失敗');
      }
    } catch (e: any) {
      console.error('Batch enrich error:', e);
      setAiMessage('批量生成連線發生錯誤，請稍後重試。');
    } finally {
      setIsAiProcessing(false);
      setTimeout(() => setAiProgress(null), 3000);
    }
  };

  // 3. AI Generate Reading Comprehension Quiz
  const handleGenerateQuiz = async () => {
    if (!content.trim()) {
      alert('請先輸入課文內容！');
      return;
    }

    setIsAiProcessing(true);
    setAiMessage('正在呼叫 Gemini AI 為本篇課文命題閱讀理解測驗題...');
    setAiProgress(50);

    try {
      const result = await generateQuiz(title, content);

      if (result.success && Array.isArray(result.data)) {
        setAiProgress(90);
        const quiz = {
          articleId: article.id,
          title: `${title} - 閱讀理解測驗`,
          questions: result.data.map((q: any, i: number) => ({
            id: generateId(`q${i}`),
            question: q.question,
            options: q.options || [],
            correctIndex: q.correctIndex ?? 0,
            explanation: q.explanation || '',
          })),
          generatedAt: new Date().toISOString(),
        };

        const updatedArticle = buildCurrentArticle(words, { quiz });
        onSaveArticle(updatedArticle);
        setAiProgress(100);
        setAiMessage(`📝 已成功生成 ${quiz.questions.length} 題閱讀理解測驗！學生可於閱讀模式進行即時測驗。`);
      } else {
        setAiMessage(result.error || '測驗生成失敗');
      }
    } catch (e: any) {
      console.error('Quiz generation error:', e);
      setAiMessage('測驗生成失敗，請檢查網路連線。');
    } finally {
      setIsAiProcessing(false);
      setTimeout(() => setAiProgress(null), 3000);
    }
  };

  // 4. AI Single Word Detail Enrichment
  const handleGenerateSingleWordAi = async (index: number) => {
    const targetWord = words[index];
    if (!targetWord || targetWord.isPunctuation) return;

    setLoadingWordIndex(index);
    try {
      const result = await generateSingleWordDetail(targetWord.text, content);

      if (result.success && result.data) {
        const pinyin = result.data.pinyin || targetWord.pinyin;
        const examplePinyin = result.data.examplePinyin || targetWord.examplePinyin;
        const updatedWord: SegmentedWord = {
          ...targetWord,
          pinyin,
          zhuyin: pinyin ? pinyinToZhuyin(pinyin) : targetWord.zhuyin,
          explanation: result.data.explanation || targetWord.explanation,
          english: result.data.english || targetWord.english,
          example: result.data.example || targetWord.example,
          examplePinyin,
          exampleZhuyin: examplePinyin ? pinyinToZhuyin(examplePinyin) : targetWord.exampleZhuyin,
        };

        const updatedWords = [...words];
        updatedWords[index] = updatedWord;
        setWords(updatedWords);
        const updatedArticle = buildCurrentArticle(updatedWords);
        onSaveArticle(updatedArticle);
      }
    } catch (e) {
      console.error('Single word detail error:', e);
    } finally {
      setLoadingWordIndex(null);
    }
  };

  // Visual Word Operations
  const handleMergeNext = (index: number) => {
    if (index >= words.length - 1) return;
    const current = words[index];
    const next = words[index + 1];

    const mergedPinyin = `${current.pinyin} ${next.pinyin}`.trim();
    const merged: SegmentedWord = {
      id: generateId('tw_merge'),
      text: current.text + next.text,
      pinyin: mergedPinyin,
      zhuyin: pinyinToZhuyin(mergedPinyin),
      explanation: `${current.explanation || ''} ${next.explanation || ''}`.trim(),
      english: `${current.english || ''} ${next.english || ''}`.trim(),
      example: current.example || next.example || '',
      examplePinyin: current.examplePinyin || next.examplePinyin || '',
      exampleZhuyin: current.exampleZhuyin || next.exampleZhuyin || '',
      isPunctuation: false,
    };

    const updated = [...words];
    updated.splice(index, 2, merged);
    setWords(updated);
    setSelectedWordIndex(null);
  };

  const handleSplitWord = (index: number) => {
    const target = words[index];
    if (target.text.length <= 1 || target.isPunctuation) return;

    const chars = target.text.split('');
    const pinyinParts = (target.pinyin || '').split(' ');

    const newTokens: SegmentedWord[] = chars.map((c, i) => {
      const pin = pinyinParts[i] || '';
      return {
        id: generateId(`split${i}`),
        text: c,
        pinyin: pin,
        zhuyin: pin ? pinyinToZhuyin(pin) : '',
        explanation: i === 0 ? target.explanation : '',
        english: i === 0 ? target.english : '',
        example: '',
        examplePinyin: '',
        exampleZhuyin: '',
        isPunctuation: false,
      };
    });

    const updated = [...words];
    updated.splice(index, 1, ...newTokens);
    setWords(updated);
    setSelectedWordIndex(null);
  };

  const handleDeleteWord = (index: number) => {
    const updated = [...words];
    updated.splice(index, 1);
    setWords(updated);
    setSelectedWordIndex(null);
  };

  // Quick Offline Auto Segmentation
  const handleQuickAutoSegment = () => {
    if (!content.trim()) {
      alert('請先輸入課文全文內容！');
      return;
    }
    const segmented = autoSegmentChineseText(content);
    setWords(segmented);
    const updated = buildCurrentArticle(segmented);
    onSaveArticle(updated);
    setAiMessage(`✨ 已成功依全文自動生成 ${segmented.length} 個分詞與標音！您可以在下方表格中自由編輯。`);
  };

  const handleUpdateSingleWord = (index: number, updatedWord: SegmentedWord) => {
    const updated = [...words];
    updated[index] = updatedWord;
    setWords(updated);
  };

  const handleSaveManual = () => {
    let currentWords = words;
    const cleanContent = content.replace(/[\s\r\n\t]/g, '');
    const cleanWords = words.map(w => w.text).join('').replace(/[\s\r\n\t]/g, '');
    
    // Auto-update segmentation and dictionary if content changed or words are empty
    if (!currentWords || currentWords.length === 0 || cleanContent !== cleanWords) {
      currentWords = autoSegmentChineseText(content);
      setWords(currentWords);
    }

    const updated = buildCurrentArticle(currentWords);
    onSaveArticle(updated);
    alert('✓ 確定儲存成功！文章、分詞與詞庫均已即時更新並保存。');
  };

  const handleDeleteCurrentArticle = () => {
    if (confirm(`確定要刪除文章「${title}」嗎？此操作不可復原。`)) {
      onDeleteArticle(article.id);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-stone-100 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-stone-900 text-stone-100 px-6 py-4 rounded-3xl shadow-lg border border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
              教
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">華語文教學編輯管理</h1>
              <p className="text-xs text-stone-400">目前編輯：{title || '未命名文章'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveManual}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-black shadow-md transition-all active:scale-95"
            >
              <span>✓ 確定儲存修改</span>
            </button>

            {onBackToReader && (
              <button
                type="button"
                onClick={() => {
                  handleSaveManual();
                  onBackToReader();
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 text-xs font-bold border border-stone-700 shadow-md transition-all active:scale-95"
              >
                <span>👁️ 完成並進入學生模式</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDeleteCurrentArticle}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-rose-900/60 text-rose-300 text-xs font-medium border border-stone-700 hover:border-rose-700 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>刪除本篇</span>
            </button>
          </div>
        </div>

        {/* 1. Article Meta & Original Content Form */}
        <ArticleMetaForm
          title={title}
          setTitle={setTitle}
          titlePinyin={titlePinyin}
          setTitlePinyin={setTitlePinyin}
          level={level}
          setLevel={setLevel}
          category={category}
          setCategory={setCategory}
          author={author}
          setAuthor={setAuthor}
          content={content}
          setContent={setContent}
          onAutoSegment={handleQuickAutoSegment}
        />

        {/* 2. AI Assistant Control Panel */}
        <AiAssistantPanel
          isAiProcessing={isAiProcessing}
          aiMessage={aiMessage}
          aiProgress={aiProgress}
          onAutoAnalyze={handleAutoAnalyze}
          onBatchEnrichWords={handleBatchEnrichWords}
          onGenerateQuiz={handleGenerateQuiz}
          onSaveManual={handleSaveManual}
          hasContent={!!content.trim()}
          wordCount={words.length}
        />

        {/* 3. Visual Word Segmentation Chips Editor */}
        <SegmentationChipsEditor
          words={words}
          selectedWordIndex={selectedWordIndex}
          onSelectWordIndex={setSelectedWordIndex}
          onMergeNext={handleMergeNext}
          onSplitWord={handleSplitWord}
          onDeleteWord={handleDeleteWord}
          phoneticMode={phoneticMode}
          onPhoneticModeChange={setPhoneticMode}
        />

        {/* 4. Full Dictionary Table */}
        <WordDictionaryTable
          words={words}
          onUpdateWord={handleUpdateSingleWord}
          onSelectWordDetail={onSelectWordDetail}
          onGenerateSingleWordAi={handleGenerateSingleWordAi}
          loadingWordIndex={loadingWordIndex}
        />

        {/* 5. Bottom Sticky Save Bar */}
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-stone-900/95 backdrop-blur text-white px-6 py-3 rounded-3xl shadow-2xl border border-stone-700 flex items-center gap-4 animate-in fade-in">
          <span className="text-xs text-stone-300 font-medium hidden sm:inline">
            目前編輯中：《{title}》
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveManual}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-stone-950 rounded-2xl text-xs font-black shadow-lg transition active:scale-95 flex items-center gap-1.5"
            >
              <span>✓ 確定儲存所有修改</span>
            </button>
            {onBackToReader && (
              <button
                type="button"
                onClick={() => {
                  handleSaveManual();
                  onBackToReader();
                }}
                className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-2xl text-xs font-bold shadow-lg transition active:scale-95 flex items-center gap-1.5"
              >
                <span>👁️ 完成並進入學生閱讀模式</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
