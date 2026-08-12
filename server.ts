import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini API client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('未設定 GEMINI_API_KEY 環境變數，請在 .env 檔案中設定。');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API Endpoint 1: Full Article Analysis and Segmentation
app.post('/api/analyze-article', async (req, res) => {
  try {
    const { text, title } = req.body;
    if (!text || typeof text !== 'string') {
      res.status(400).json({ error: '請提供文章內容 (text)' });
      return;
    }

    const ai = getAiClient();

    const prompt = `請分析以下繁體中文文本，進行專業的華語文教學分詞、漢語拼音標註（含聲調符號，如 xiǎo míng）、中文解釋、英文翻譯與造句（含造句拼音）。

文章標題: ${title || '未命名'}
文章內容:
${text}

請將內容完整拆解為連續的詞語與標點符號數組，確保詞語拼接後能完美重構原文。`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `你是一位專業的繁體華語文教學專家與語言學家。你的任務是將輸入的中文文章拆解為適合語言學習者閱讀的分詞列表，並為每一個詞語提供完整的字典釋義資料。
要求：
1. 完整保留原文順序，包含標點符號與換行。
2. 對於標點符號（如：，。！？「」與換行符號 \\n），設定 isPunctuation 為 true，其餘 pinyin、explanation、english、example、examplePinyin 均填入空字串 ""。
3. 對於所有中文詞語（isPunctuation 為 false），你必須自動生成：
   - text: 詞語（繁體中文，如：兔子、爬得很慢、比賽）
   - pinyin: 正確帶聲調符號的漢語拼音（如：tù zi, pá de hěn màn）
   - explanation: 適合華語學習者的簡明繁體中文解釋（如：一種長耳朵、短尾巴的可愛小動物）
   - english: 精準英文翻譯（如：rabbit / hare）
   - example: 實用的繁體中文例句/造句（如：小兔子在草地上快樂地跳躍。）
   - examplePinyin: 造句帶聲調符號的漢語拼音（如：Xiǎo tù zi zài cǎo dì shàng kuài lè de tiào yuè.）
4. 必須確保「每一個」非標點的中文詞語都有拼音、英文翻譯、中文解釋與造句，不可留空。
5. 生成 titlePinyin 為標題的漢語拼音，並且建議一個適當的閱讀難度 level（初級、中級、高級）與 category（如：寓言故事、生活短文、成語典故）。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titlePinyin: { type: Type.STRING, description: '標題的漢語拼音' },
            level: { type: Type.STRING, description: '閱讀等級：初級, 中級, 高級' },
            category: { type: Type.STRING, description: '文章分類' },
            words: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING, description: '詞語或標點符號' },
                  pinyin: { type: Type.STRING, description: '漢語拼音，含聲調' },
                  explanation: { type: Type.STRING, description: '中文解釋' },
                  english: { type: Type.STRING, description: '英文翻譯' },
                  example: { type: Type.STRING, description: '造句例句' },
                  examplePinyin: { type: Type.STRING, description: '造句拼音' },
                  isPunctuation: { type: Type.BOOLEAN, description: '是否為標點符號' },
                },
                required: ['text', 'pinyin', 'explanation', 'english', 'example', 'examplePinyin', 'isPunctuation'],
              },
            },
          },
          required: ['words'],
        },
      },
    });

    const jsonText = response.text || '{}';
    const result = JSON.parse(jsonText);

    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error('Error analyzing article with Gemini:', error);
    res.status(500).json({
      error: error.message || 'AI 文章分析失敗',
    });
  }
});

// API Endpoint 2: Batch Word Details Generation (Single Gemini API call for multiple words)
app.post('/api/batch-word-details', async (req, res) => {
  try {
    const { words, context } = req.body;
    if (!Array.isArray(words) || words.length === 0) {
      res.status(400).json({ error: '請提供詞語列表 (words)' });
      return;
    }

    const wordTexts = words.map((w: any) => (typeof w === 'string' ? w : w.text)).filter(Boolean);
    if (wordTexts.length === 0) {
      res.status(400).json({ error: '詞語列表中無有效字詞' });
      return;
    }

    const ai = getAiClient();

    const prompt = `請為以下繁體中文詞語列表批量產生標準華語教學字典資料：
詞語列表: ${JSON.stringify(wordTexts)}
文章上下文背景: ${context || '無'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `你是一位權威繁體華語教學專家。請為輸入的每個詞語生成帶聲調符號的漢語拼音、繁體中文解釋、英文翻譯、實用例句以及例句拼音。輸出結構為 JSON 數組。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING, description: '詞語原文' },
                  pinyin: { type: Type.STRING, description: '帶聲調符號的漢語拼音' },
                  explanation: { type: Type.STRING, description: '繁體中文解釋' },
                  english: { type: Type.STRING, description: '英文翻譯' },
                  example: { type: Type.STRING, description: '繁體中文例句' },
                  examplePinyin: { type: Type.STRING, description: '例句拼音' },
                },
                required: ['text', 'pinyin', 'explanation', 'english', 'example', 'examplePinyin'],
              },
            },
          },
          required: ['items'],
        },
      },
    });

    const jsonText = response.text || '{}';
    const result = JSON.parse(jsonText);

    res.json({
      success: true,
      data: result.items || [],
    });
  } catch (error: any) {
    console.error('Error in batch word details generation:', error);
    res.status(500).json({ error: error.message || 'AI 批量詞庫生成失敗' });
  }
});

// API Endpoint 3: Generate Single Word Detail
app.post('/api/generate-word-detail', async (req, res) => {
  try {
    const { word, context } = req.body;
    if (!word) {
      res.status(400).json({ error: '請提供詞語 (word)' });
      return;
    }

    const ai = getAiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `請為繁體中文詞語「${word}」提供詳細的語言學習辭典資料。上下文參考：${context || '無'}`,
      config: {
        systemInstruction: `你是一位華語教學權威。請輸出繁體中文詞語字典資料，包含帶聲調的漢語拼音（如 xiǎo míng）、生動簡明中文解釋、英文翻譯、以及含拼音的造句例句。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            pinyin: { type: Type.STRING, description: '帶聲調符號的漢語拼音' },
            explanation: { type: Type.STRING, description: '繁體中文解釋' },
            english: { type: Type.STRING, description: '英文翻譯' },
            example: { type: Type.STRING, description: '繁體中文造句' },
            examplePinyin: { type: Type.STRING, description: '造句漢語拼音' },
          },
          required: ['word', 'pinyin', 'explanation', 'english', 'example', 'examplePinyin'],
        },
      },
    });

    const jsonText = response.text || '{}';
    const result = JSON.parse(jsonText);

    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error('Error generating single word detail:', error);
    res.status(500).json({ error: error.message || 'AI 單詞辭典生成失敗' });
  }
});

// API Endpoint 4: AI Reading Comprehension & Vocabulary Quiz Generator
app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!content) {
      res.status(400).json({ error: '請提供文章內容 (content)' });
      return;
    }

    const ai = getAiClient();

    const prompt = `請根據以下繁體中文課文，設計 3 到 4 題適合華語學習者的閱讀理解與核心詞彙選擇題：

標題: ${title || '閱讀測驗'}
課文內容:
${content}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `你是一位專業的繁體華語文測驗命題專家。請根據文章內容設計 3~4 題單選題。
每題包含：
1. question: 繁體中文題目（涵蓋文章主旨、細節理解或重點生詞含意）。
2. options: 4 個繁體中文選項陣列 (Array of 4 strings)。
3. correctIndex: 正確選項索引（0, 1, 2 或 3）。
4. explanation: 簡明繁體中文詳解，說明為何該選項正確。`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING, description: '題目' },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '4個選項',
                  },
                  correctIndex: { type: Type.INTEGER, description: '正確答案索引 0-3' },
                  explanation: { type: Type.STRING, description: '解析' },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['questions'],
        },
      },
    });

    const jsonText = response.text || '{}';
    const result = JSON.parse(jsonText);

    res.json({
      success: true,
      data: result.questions || [],
    });
  } catch (error: any) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ error: error.message || 'AI 測驗生成失敗' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
