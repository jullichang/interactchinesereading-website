import React, { useState } from 'react';
import { X, Key, Check, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { getClientGeminiApiKey, setClientGeminiApiKey } from '../services/aiService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState(getClientGeminiApiKey());
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setClientGeminiApiKey(apiKey);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-stone-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-stone-900 text-stone-100 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif">Gemini API 設定</h2>
              <p className="text-xs text-stone-400">啟用 AI 自動分詞、詞庫生成與閱讀測驗</p>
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
        <div className="p-6 space-y-4 text-xs">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-950 space-y-2">
            <div className="flex items-center gap-2 font-bold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>安全儲存提示</span>
            </div>
            <p className="leading-relaxed text-stone-700">
              您的金鑰僅會保存在您當前瀏覽器的本地儲存（LocalStorage），直接向 Google Gemini API 發送請求，不會上傳到任何第三方伺服器。
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-stone-700 block">
              Google Gemini API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="貼上您的 Gemini API Key (AIzaSy...)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 text-stone-900 font-mono text-xs"
            />
          </div>

          <div className="flex items-center justify-between text-stone-500 pt-1">
            <span>還沒有 API 金鑰嗎？</span>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1"
            >
              <span>免費獲取 Gemini Key</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-stone-200 text-stone-700 font-medium hover:bg-stone-300 transition-colors"
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleSave}
            className={`px-5 py-2 rounded-xl text-white font-bold transition-all flex items-center gap-1.5 ${
              isSaved ? 'bg-emerald-600' : 'bg-amber-600 hover:bg-amber-500 shadow-md'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4" />
                <span>已儲存設定！</span>
              </>
            ) : (
              <span>儲存設定</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
