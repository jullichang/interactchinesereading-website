import { GoogleGenAI, Type } from '@google/genai';
import { SegmentedWord, ArticleQuiz, QuizQuestion } from '../types';
import { generateId } from './storage';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';

const API_KEY_STORAGE_KEY = 'zh_reading_gemini_api_key';

export function getClientGeminiApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
  } catch (e) {
    return '';
  }
}

export function setClientGeminiApiKey(key: string): void {
  try {
    localStorage.setItem(API_KEY_STORAGE_KEY, key.trim());
  } catch (e) {
    console.error('Failed to save API key:', e);
  }
}

// Helper to get client-side GenAI instance
function getDirectAiClient(): GoogleGenAI | null {
  const key = getClientGeminiApiKey();
  if (!key) return null;
  return new GoogleGenAI({ apiKey: key });
}

// 1. Analyze Article (Full Auto-Segmentation)
export async function analyzeArticle(
  text: string,
  title: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  // First attempt: Server API endpoint
  try {
    const response = await fetch('/api/analyze-article', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, title }),
    });

    if (response.ok) {
      const resJson = await response.json();
      if (resJson.success) return resJson;
    }
  } catch (e) {
    // Backend not running (e.g. on static GitHub Pages)
  }

  // Fallback: Client-side Gemini API call
  const ai = getDirectAiClient();
  if (!ai) {
    return {
      success: false,
      error:
        '未偵測到後端伺服器。若在 GitHub Pages 靜態環境運行，請點擊右上角「⚙️ API 設定」輸入您的 Gemini API Key。',
    };
  }

  try {
    const prompt = `請分析以下繁體中文文本，進行專業的華語文教學分詞、漢語拼音標註（含聲調符號，如 xiǎo míng）、中文解釋、英文翻譯與造句（含造句拼音）。

文章標題: ${title || '未命名'}
文章內容:
${text}

請將內容完整拆解為連續的詞語與標點符號數組，確保詞語拼接後能完美重構原文。`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `你是一位專業的繁體華語文教學專家與語言學家。請輸出 JSON 格式分詞與詞庫字典資料。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titlePinyin: { type: Type.STRING },
            level: { type: Type.STRING },
            category: { type: Type.STRING },
            words: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  pinyin: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  english: { type: Type.STRING },
                  example: { type: Type.STRING },
                  examplePinyin: { type: Type.STRING },
                  isPunctuation: { type: Type.BOOLEAN },
                },
                required: ['text', 'pinyin', 'explanation', 'english', 'example', 'examplePinyin', 'isPunctuation'],
              },
            },
          },
          required: ['words'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return { success: true, data: parsed };
  } catch (err: any) {
    return { success: false, error: err.message || 'Gemini API 呼叫失敗' };
  }
}

// 2. Batch Word Details
export async function batchWordDetails(
  words: string[],
  context: string
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  try {
    const response = await fetch('/api/batch-word-details', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ words, context }),
    });

    if (response.ok) {
      const resJson = await response.json();
      if (resJson.success) return resJson;
    }
  } catch (e) {
    // Fallback to client-side
  }

  const ai = getDirectAiClient();
  if (!ai) {
    return {
      success: false,
      error: '請點擊右上角「⚙️ API 設定」輸入您的 Gemini API Key。',
    };
  }

  try {
    const prompt = `請為以下繁體中文詞語列表批量產生標準華語教學字典資料：
詞語列表: ${JSON.stringify(words)}
文章上下文背景: ${context || '無'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `你是一位權威繁體華語教學專家。請為輸入的每個詞語生成帶聲調符號的漢語拼音、繁體中文解釋、英文翻譯、實用例句以及例句拼音。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  pinyin: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  english: { type: Type.STRING },
                  example: { type: Type.STRING },
                  examplePinyin: { type: Type.STRING },
                },
                required: ['text', 'pinyin', 'explanation', 'english', 'example', 'examplePinyin'],
              },
            },
          },
          required: ['items'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return { success: true, data: parsed.items || [] };
  } catch (err: any) {
    return { success: false, error: err.message || 'Gemini API 批量生成失敗' };
  }
}

// 3. Single Word Detail
export async function generateSingleWordDetail(
  word: string,
  context: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const response = await fetch('/api/generate-word-detail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word, context }),
    });

    if (response.ok) {
      const resJson = await response.json();
      if (resJson.success) return resJson;
    }
  } catch (e) {
    // Fallback to client-side
  }

  const ai = getDirectAiClient();
  if (!ai) {
    return {
      success: false,
      error: '請點擊右上角「⚙️ API 設定」輸入您的 Gemini API Key。',
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `請為繁體中文詞語「${word}」提供詳細的語言學習辭典資料。上下文參考：${context || '無'}`,
      config: {
        systemInstruction: `你是一位華語教學權威。請輸出繁體中文詞語字典資料。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            pinyin: { type: Type.STRING },
            explanation: { type: Type.STRING },
            english: { type: Type.STRING },
            example: { type: Type.STRING },
            examplePinyin: { type: Type.STRING },
          },
          required: ['word', 'pinyin', 'explanation', 'english', 'example', 'examplePinyin'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return { success: true, data: parsed };
  } catch (err: any) {
    return { success: false, error: err.message || 'Gemini API 單字生成失敗' };
  }
}

// 4. Generate Quiz
export async function generateQuiz(
  title: string,
  content: string
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  try {
    const response = await fetch('/api/generate-quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });

    if (response.ok) {
      const resJson = await response.json();
      if (resJson.success) return resJson;
    }
  } catch (e) {
    // Fallback to client-side
  }

  const ai = getDirectAiClient();
  if (!ai) {
    return {
      success: false,
      error: '請點擊右上角「⚙️ API 設定」輸入您的 Gemini API Key。',
    };
  }

  try {
    const prompt = `請根據以下繁體中文課文，設計 3 到 4 題適合華語學習者的閱讀理解與核心詞彙選擇題：
標題: ${title || '閱讀測驗'}
課文內容:
${content}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `你是一位專業的繁體華語文測驗命題專家。請根據文章內容設計 3~4 題單選題。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['questions'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return { success: true, data: parsed.questions || [] };
  } catch (err: any) {
    return { success: false, error: err.message || 'Gemini API 測驗生成失敗' };
  }
}
