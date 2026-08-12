import React, { useState } from 'react';
import { Article, AppMode } from '../types';
import { X, BookOpen, Plus, Trash2, RotateCcw, Check, Sparkles, HelpCircle, User } from 'lucide-react';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';

interface ArticleListModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  activeArticleId: string;
  onSelectArticle: (article: Article) => void;
  onRestoreDefaults: () => void;
  onDeleteArticle: (id: string) => void;
  mode: AppMode;
  onAddNewArticle: () => void;
}

export const ArticleListModal: React.FC<ArticleListModalProps> = ({
  isOpen,
  onClose,
  articles,
  activeArticleId,
  onSelectArticle,
  onRestoreDefaults,
  onDeleteArticle,
  mode,
  onAddNewArticle,
}) => {
  const [filterLevel, setFilterLevel] = useState<string>('全部');

  if (!isOpen) return null;

  const filteredArticles = articles.filter((a) => {
    if (filterLevel === '全部') return true;
    return a.level === filterLevel;
  });

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-stone-900 text-stone-100 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">選擇閱讀文章與課文</h2>
              <p className="text-xs text-stone-400">共有 {articles.length} 篇可供閱讀的故事與教材</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Level Filters & Teacher Actions */}
        <div className="p-4 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <span className="text-stone-500">難度篩選:</span>
            {['全部', '初級', '中級', '高級'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilterLevel(lvl)}
                className={`px-3 py-1 rounded-xl transition-all ${
                  filterLevel === lvl
                    ? 'bg-emerald-600 text-white font-bold shadow-sm'
                    : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {mode === 'teacher' && (
              <button
                onClick={() => {
                  onClose();
                  onAddNewArticle();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>新增文章</span>
              </button>
            )}

            <button
              onClick={onRestoreDefaults}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-700 font-medium transition-colors"
              title="恢復預設經典範例課文"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置範例</span>
            </button>
          </div>
        </div>

        {/* Article Cards List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {filteredArticles.length === 0 ? (
            <div className="py-12 text-center text-stone-400">目前沒有符合該難度的文章</div>
          ) : (
            filteredArticles.map((article) => {
              const isActive = article.id === activeArticleId;
              const zhuyin = article.titleZhuyin || (article.titlePinyin ? pinyinToZhuyin(article.titlePinyin) : '');

              return (
                <div
                  key={article.id}
                  onClick={() => {
                    onSelectArticle(article);
                    onClose();
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isActive
                      ? 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-400/40 shadow-sm'
                      : 'bg-white border-stone-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                  }`}
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {article.level}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-stone-100 text-stone-600 font-medium">
                        {article.category}
                      </span>
                      {article.quiz && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-sky-100 text-sky-800 font-bold flex items-center gap-0.5">
                          <HelpCircle className="w-2.5 h-2.5" />
                          <span>附測驗</span>
                        </span>
                      )}
                    </div>

                    <div className="pt-1">
                      {zhuyin && (
                        <div className="text-xs font-mono text-emerald-700 font-semibold truncate">
                          {zhuyin}
                        </div>
                      )}
                      <h3 className="text-lg font-bold font-serif text-stone-900 truncate">
                        {article.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-stone-400 pt-0.5">
                      <span>{article.words.filter((w) => !w.isPunctuation).length} 個學習詞彙</span>
                      <span>•</span>
                      <span>{article.content.length} 字</span>
                      {article.author && (
                        <>
                          <span>•</span>
                          <span>作者: {article.author}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isActive && (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-xl">
                        <Check className="w-3.5 h-3.5" />
                        <span>閱讀中</span>
                      </span>
                    )}

                    {mode === 'teacher' && articles.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`確定要刪除文章「${article.title}」嗎？`)) {
                            onDeleteArticle(article.id);
                          }
                        }}
                        className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="刪除文章"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
