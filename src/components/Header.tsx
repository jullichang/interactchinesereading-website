import React from 'react';
import { AppMode, Article } from '../types';
import { BookOpen, GraduationCap, UserCheck, PlusCircle, Star, HelpCircle, FolderOpen, Settings } from 'lucide-react';

interface HeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  activeArticle: Article;
  onOpenArticleList: () => void;
  onOpenNewArticle: () => void;
  onOpenVocabulary: () => void;
  onOpenQuiz: () => void;
  onOpenSettings: () => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  onModeChange,
  activeArticle,
  onOpenArticleList,
  onOpenNewArticle,
  onOpenVocabulary,
  onOpenQuiz,
  onOpenSettings,
  favoritesCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-stone-900/95 backdrop-blur-md text-stone-100 border-b border-stone-800 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md font-bold text-xl font-serif">
            華
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base sm:text-lg text-stone-100 tracking-wide font-serif">
                華語互動閱讀教學平台
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/80 font-mono font-semibold">
                注音·拼音·雙模式
              </span>
            </div>
            <p className="text-[11px] text-stone-400">
              {mode === 'student'
                ? '學生互動閱讀（點選詞語聽發音、注音/拼音標註、生詞本）'
                : '教師教學管理（AI 自動分詞、批量詞庫編撰與測驗命題）'}
            </p>
          </div>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Article Selector */}
          <button
            onClick={onOpenArticleList}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs border border-stone-700 transition-colors shadow-sm"
          >
            <FolderOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span className="max-w-[120px] sm:max-w-[180px] truncate font-medium">
              {activeArticle.title}
            </span>
            <span className="text-[10px] bg-stone-900 text-stone-400 px-1.5 py-0.5 rounded">
              切換
            </span>
          </button>

          {/* Quick Tools in Student Mode */}
          {mode === 'student' && (
            <>
              <button
                onClick={onOpenVocabulary}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 text-xs font-medium border border-stone-700 transition-colors shadow-sm"
                title="查看生詞本"
              >
                <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                <span>生詞本</span>
                {favoritesCount > 0 && (
                  <span className="bg-amber-500 text-stone-950 font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                    {favoritesCount}
                  </span>
                )}
              </button>

              <button
                onClick={onOpenQuiz}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-sky-900/60 text-sky-300 text-xs font-medium border border-stone-700 hover:border-sky-700 transition-colors shadow-sm"
                title="課文測驗"
              >
                <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
                <span>測驗</span>
              </button>
            </>
          )}

          {/* New Article in Teacher Mode */}
          {mode === 'teacher' && (
            <button
              onClick={onOpenNewArticle}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>新增文章</span>
            </button>
          )}

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 transition-colors shadow-sm"
            title="Gemini API 設定"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Role Switcher */}
          <div className="flex items-center bg-stone-950 p-1 rounded-2xl border border-stone-800">
            <button
              onClick={() => onModeChange('student')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                mode === 'student'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>學生</span>
            </button>

            <button
              onClick={() => onModeChange('teacher')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                mode === 'teacher'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>教師</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
