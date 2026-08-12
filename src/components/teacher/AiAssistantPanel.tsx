import React from 'react';
import { Sparkles, Zap, BrainCircuit, HelpCircle, CheckCircle2, AlertCircle, Save } from 'lucide-react';

interface AiAssistantPanelProps {
  isAiProcessing: boolean;
  aiMessage: string | null;
  aiProgress: number | null;
  onAutoAnalyze: () => void;
  onBatchEnrichWords: () => void;
  onGenerateQuiz: () => void;
  onSaveManual: () => void;
  hasContent: boolean;
  wordCount: number;
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({
  isAiProcessing,
  aiMessage,
  aiProgress,
  onAutoAnalyze,
  onBatchEnrichWords,
  onGenerateQuiz,
  onSaveManual,
  hasContent,
  wordCount,
}) => {
  return (
    <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-white rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-emerald-400 flex items-center justify-center text-stone-950 font-bold shadow-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-stone-100">Gemini 華語教學 AI 助理</h3>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                Gemini 2.5 Flash
              </span>
            </div>
            <p className="text-xs text-stone-400">
              一鍵完成專業繁體分詞、標準聲調拼音/注音、雙語辭典編撰與閱讀測驗命題
            </p>
          </div>
        </div>

        {/* Manual Save Button */}
        <button
          type="button"
          onClick={onSaveManual}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold border border-stone-700 transition-all shadow-sm active:scale-95"
        >
          <Save className="w-4 h-4 text-emerald-400" />
          <span>手動即時存檔</span>
        </button>
      </div>

      {/* AI Action Trigger Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Action 1: Auto Segment & Generate All */}
        <button
          type="button"
          disabled={isAiProcessing || !hasContent}
          onClick={onAutoAnalyze}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
            isAiProcessing || !hasContent
              ? 'opacity-50 cursor-not-allowed bg-stone-800/40 border-stone-800'
              : 'bg-emerald-950/40 border-emerald-700/60 hover:border-emerald-500 hover:bg-emerald-900/40 shadow-lg'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-emerald-600 text-white group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-wider font-mono text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded-md">
              核心推薦
            </span>
          </div>
          <div className="font-bold text-sm text-stone-100 mb-1">
            ✨ 全文自動分詞與詞庫生成
          </div>
          <p className="text-xs text-stone-400 leading-relaxed">
            輸入課文後一鍵拆解分詞、產生拼音注音、繁體中文解釋、英文與造句。
          </p>
        </button>

        {/* Action 2: Batch Enrich Definitions */}
        <button
          type="button"
          disabled={isAiProcessing || wordCount === 0}
          onClick={onBatchEnrichWords}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
            isAiProcessing || wordCount === 0
              ? 'opacity-50 cursor-not-allowed bg-stone-800/40 border-stone-800'
              : 'bg-amber-950/40 border-amber-700/60 hover:border-amber-500 hover:bg-amber-900/40 shadow-lg'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-amber-600 text-white group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-wider font-mono text-amber-400 font-bold bg-amber-950 px-2 py-0.5 rounded-md">
              單次批量加速
            </span>
          </div>
          <div className="font-bold text-sm text-stone-100 mb-1">
            ⚡ 批量補全詞庫與造句
          </div>
          <p className="text-xs text-stone-400 leading-relaxed">
            若手動調整或微調分詞後，單次請求快速為所有分詞補全完整釋義與例句。
          </p>
        </button>

        {/* Action 3: Generate Quiz */}
        <button
          type="button"
          disabled={isAiProcessing || !hasContent}
          onClick={onGenerateQuiz}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
            isAiProcessing || !hasContent
              ? 'opacity-50 cursor-not-allowed bg-stone-800/40 border-stone-800'
              : 'bg-sky-950/40 border-sky-700/60 hover:border-sky-500 hover:bg-sky-900/40 shadow-lg'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-sky-600 text-white group-hover:scale-110 transition-transform">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-wider font-mono text-sky-400 font-bold bg-sky-950 px-2 py-0.5 rounded-md">
              閱讀理解
            </span>
          </div>
          <div className="font-bold text-sm text-stone-100 mb-1">
            📝 AI 閱讀理解測驗命題
          </div>
          <p className="text-xs text-stone-400 leading-relaxed">
            根據課文內容由 AI 命題 3~4 題選擇題，附選項與解析，供學生即時測驗。
          </p>
        </button>
      </div>

      {/* AI Processing Status Bar */}
      {aiMessage && (
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed transition-all ${
            isAiProcessing
              ? 'bg-amber-950/50 border-amber-800 text-amber-200 animate-pulse'
              : aiMessage.includes('失敗') || aiMessage.includes('錯誤')
              ? 'bg-rose-950/50 border-rose-800 text-rose-200'
              : 'bg-emerald-950/50 border-emerald-800 text-emerald-200'
          }`}
        >
          {isAiProcessing ? (
            <BrainCircuit className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-spin" />
          ) : aiMessage.includes('失敗') ? (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <div className="font-semibold">{aiMessage}</div>
            {aiProgress !== null && (
              <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden mt-2">
                <div
                  className="bg-emerald-500 h-full transition-all duration-300"
                  style={{ width: `${aiProgress}%` }}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
