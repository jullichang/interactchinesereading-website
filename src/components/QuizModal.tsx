import React, { useState } from 'react';
import { Article, ArticleQuiz, QuizQuestion } from '../types';
import { X, HelpCircle, CheckCircle2, XCircle, Award, RotateCcw, Sparkles, ChevronRight } from 'lucide-react';
import { generateId } from '../services/storage';
import { generateQuiz } from '../services/aiService';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  article: Article;
  onSaveQuiz: (updatedQuiz: ArticleQuiz) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  article,
  onSaveQuiz,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const quiz = article.quiz;
  const questions: QuizQuestion[] = quiz?.questions || [];

  const handleSelectOption = (questionIdx: number, optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIdx]: optionIdx,
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct += 1;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const handleGenerateQuizAi = async () => {
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const result = await generateQuiz(article.title, article.content);

      if (result.success && Array.isArray(result.data)) {
        const newQuiz: ArticleQuiz = {
          articleId: article.id,
          title: `${article.title} - 閱讀理解測驗`,
          questions: result.data.map((q: any, i: number) => ({
            id: generateId(`q${i}`),
            question: q.question,
            options: q.options || [],
            correctIndex: q.correctIndex ?? 0,
            explanation: q.explanation || '',
          })),
          generatedAt: new Date().toISOString(),
        };

        onSaveQuiz(newQuiz);
        setSelectedAnswers({});
        setIsSubmitted(false);
      } else {
        setErrorMsg(result.error || 'AI 測驗生成失敗');
      }
    } catch (e: any) {
      setErrorMsg('連線失敗，請稍後重試。');
    } finally {
      setIsGenerating(false);
    }
  };

  const score = isSubmitted ? calculateScore() : 0;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-stone-900 text-stone-100 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500 text-stone-950 flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">課文閱讀理解測驗</h2>
              <p className="text-xs text-stone-400">文章：《{article.title}》</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {questions.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-stone-800">本篇課文尚未建立測驗題</h3>
                <p className="text-xs text-stone-500">
                  點選下方按鈕，由 Gemini AI 根據課文內容即時命題閱讀理解選擇題！
                </p>
              </div>

              {errorMsg && <p className="text-xs text-rose-600 font-semibold">{errorMsg}</p>}

              <button
                type="button"
                disabled={isGenerating}
                onClick={handleGenerateQuizAi}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-lg shadow-sky-600/20 transition-all active:scale-95 disabled:opacity-50"
              >
                <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? '正在由 Gemini 命題中...' : '✨ 一鍵由 AI 生成閱讀理解測驗'}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Score Result Banner when submitted */}
              {isSubmitted && (
                <div
                  className={`p-6 rounded-2xl border flex items-center justify-between gap-4 ${
                    score >= 80
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : score >= 60
                      ? 'bg-amber-50 border-amber-200 text-amber-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Award className="w-10 h-10 shrink-0 text-amber-500" />
                    <div>
                      <div className="text-lg font-bold">
                        測驗得分：{score} 分
                      </div>
                      <div className="text-xs text-stone-600">
                        {score >= 80 ? '太棒了！完全理解本篇課文主旨與核心詞彙！' : '再接再厲！請參考下方題目詳解複習。'}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl bg-white text-stone-800 text-xs font-bold border border-stone-300 hover:bg-stone-100 shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>重新測驗</span>
                  </button>
                </div>
              )}

              {/* Questions List */}
              {questions.map((q, qIdx) => {
                const selectedOpt = selectedAnswers[qIdx];
                const isCorrect = isSubmitted && selectedOpt === q.correctIndex;
                const isWrong = isSubmitted && selectedOpt !== undefined && selectedOpt !== q.correctIndex;

                return (
                  <div
                    key={q.id || qIdx}
                    className="p-5 rounded-2xl border border-stone-200 bg-white space-y-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-800 font-bold text-xs flex items-center justify-center shrink-0">
                        {qIdx + 1}
                      </span>
                      <h4 className="font-bold text-stone-900 text-sm leading-snug font-serif">
                        {q.question}
                      </h4>
                    </div>

                    {/* 4 Options */}
                    <div className="space-y-2 pl-10">
                      {q.options.map((opt, optIdx) => {
                        const isThisSelected = selectedOpt === optIdx;
                        const isThisCorrectAnswer = isSubmitted && optIdx === q.correctIndex;
                        const isThisWrongChoice = isSubmitted && isThisSelected && optIdx !== q.correctIndex;

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isSubmitted}
                            onClick={() => handleSelectOption(qIdx, optIdx)}
                            className={`w-full p-3 rounded-xl text-left text-xs font-medium transition-all flex items-center justify-between border ${
                              isThisCorrectAnswer
                                ? 'bg-emerald-100/80 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-400'
                                : isThisWrongChoice
                                ? 'bg-rose-100/80 border-rose-500 text-rose-950 line-through ring-2 ring-rose-400'
                                : isThisSelected
                                ? 'bg-sky-50 border-sky-400 text-sky-950 ring-2 ring-sky-300'
                                : 'bg-stone-50/60 border-stone-200 text-stone-700 hover:bg-stone-100'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-white border border-stone-300 flex items-center justify-center text-[10px] font-mono font-bold text-stone-600">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>

                            {isThisCorrectAnswer && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {isThisWrongChoice && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {isSubmitted && q.explanation && (
                      <div className="mt-3 p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 pl-10 leading-relaxed">
                        <span className="font-bold text-stone-900">💡 解析：</span>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        {questions.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerateQuizAi}
              className="text-xs text-stone-500 hover:text-sky-700 flex items-center gap-1.5 font-medium disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>{isGenerating ? 'AI 命題中...' : '重新由 AI 產生新測驗題'}</span>
            </button>

            {!isSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(selectedAnswers).length < questions.length}
                onClick={() => setIsSubmitted(true)}
                className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all disabled:opacity-40"
              >
                提交測驗答案
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-md"
              >
                完成並關閉
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
