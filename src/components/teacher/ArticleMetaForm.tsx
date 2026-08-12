import React from 'react';
import { Article } from '../../types';
import { BookOpen, User, Tag, Award, FileText } from 'lucide-react';
import { pinyinToZhuyin } from '../../utils/pinyinToZhuyin';

interface ArticleMetaFormProps {
  title: string;
  setTitle: (title: string) => void;
  titlePinyin: string;
  setTitlePinyin: (pinyin: string) => void;
  level: Article['level'];
  setLevel: (level: Article['level']) => void;
  category: string;
  setCategory: (category: string) => void;
  author: string;
  setAuthor: (author: string) => void;
  content: string;
  setContent: (content: string) => void;
  onAutoSegment?: () => void;
}

export const ArticleMetaForm: React.FC<ArticleMetaFormProps> = ({
  title,
  setTitle,
  titlePinyin,
  setTitlePinyin,
  level,
  setLevel,
  category,
  setCategory,
  author,
  setAuthor,
  content,
  setContent,
  onAutoSegment,
}) => {
  const zhuyinPreview = titlePinyin ? pinyinToZhuyin(titlePinyin) : '';

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
      <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
        <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-stone-900 font-serif">文章基本資料與原文</h2>
          <p className="text-xs text-stone-500">設定標題、標音、難度級別與待教學的中文內容</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Title */}
        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-600" />
            <span>文章標題（繁體中文）</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：龜兔賽跑"
            className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-stone-900 text-sm font-medium"
          />
        </div>

        {/* Title Pinyin */}
        <div className="sm:col-span-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-stone-700">
              標題拼音 / 注音預覽
            </label>
            {zhuyinPreview && (
              <span className="text-xs font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                注音: {zhuyinPreview}
              </span>
            )}
          </div>
          <input
            type="text"
            value={titlePinyin}
            onChange={(e) => setTitlePinyin(e.target.value)}
            placeholder="例如：guī tù sài pǎo"
            className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-stone-900 font-mono text-sm"
          />
        </div>

        {/* Level */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>難度級別</span>
          </label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as Article['level'])}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 bg-white text-stone-900 text-sm"
          >
            <option value="初級">初級 (Beginner)</option>
            <option value="中級">中級 (Intermediate)</option>
            <option value="高級">高級 (Advanced)</option>
          </select>
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-amber-600" />
            <span>文章分類</span>
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="例如：寓言故事、生活常識"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 text-stone-900 text-sm"
          />
        </div>

        {/* Author */}
        <div className="sm:col-span-2 space-y-1.5">
          <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-amber-600" />
            <span>作者 / 出處</span>
          </label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="例如：伊索寓言、自編課文"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 text-stone-900 text-sm"
          />
        </div>
      </div>

      {/* Original Content Textarea */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-bold text-stone-700">
            課文內容全文（請輸入繁體中文文本）
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400">
              字數：{content.replace(/\s+/g, '').length} 字
            </span>
            {onAutoSegment && (
              <button
                type="button"
                onClick={onAutoSegment}
                className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-sm"
              >
                <span>⚡ 立即依全文自動分詞與標音</span>
              </button>
            )}
          </div>
        </div>
        <textarea
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="在此處輸入繁體中文文本，輸入完後可點擊右上角「⚡ 立即依全文自動分詞與標音」，即可在下方進行可視化詞庫編輯與教學管理..."
          className="w-full p-4 rounded-2xl border border-stone-300 focus:ring-2 focus:ring-amber-500 text-stone-900 text-base leading-relaxed font-serif"
        />
      </div>
    </div>
  );
};
