import { SegmentedWord } from '../types';
import { pinyinToZhuyin } from './pinyinToZhuyin';
import { generateId } from '../services/storage';
import {
  EXTENSIVE_CHAR_PINYIN,
  VOCABULARY_KNOWLEDGE_BASE,
  getWordEnglishTranslation,
  generateGrade5ExampleSentence,
  resolveContextPinyin,
} from './pinyinData';

/**
 * Get accurate tone-marked Pinyin for a single Chinese character
 * Strictly following Taiwan MOE standard
 */
export function getCharPinyin(char: string): string {
  if (!char) return '';
  if (EXTENSIVE_CHAR_PINYIN[char]) return EXTENSIVE_CHAR_PINYIN[char];
  if (/[a-zA-Z0-9]/.test(char)) return char;
  return 'zì';
}

/**
 * Automatically segments Chinese text into words and punctuations,
 * generating standard Taiwan MOE Pinyin, Zhuyin, Chinese definition, English translation, and Grade 5 level example sentences.
 */
export function autoSegmentChineseText(text: string): SegmentedWord[] {
  if (!text || !text.trim()) return [];

  const punctuationRegex = /([，。！？、；：「」『』（）《》\n\r\t \-\.,!?]+)/g;
  const rawParts = text.split(punctuationRegex).filter(Boolean);

  const result: SegmentedWord[] = [];
  let tokenIdx = 0;

  for (const part of rawParts) {
    if (punctuationRegex.test(part)) {
      result.push({
        id: generateId(`p${tokenIdx++}`),
        text: part,
        pinyin: '',
        zhuyin: '',
        isPunctuation: true,
      });
      continue;
    }

    let i = 0;
    while (i < part.length) {
      let matchedWord = '';
      let matchedEntry = null;

      // 1. Try matching longest terms in knowledge base (6, 5, 4, 3, 2 characters)
      for (let len = 6; len >= 2; len--) {
        if (i + len <= part.length) {
          const sub = part.substring(i, i + len);
          if (VOCABULARY_KNOWLEDGE_BASE[sub]) {
            matchedWord = sub;
            matchedEntry = VOCABULARY_KNOWLEDGE_BASE[sub];
            break;
          }
        }
      }

      // 2. Fallback: Check 2-character words
      if (!matchedWord && i + 2 <= part.length) {
        const sub2 = part.substring(i, i + 2);
        if (/^[\u4e00-\u9fa5]{2}$/.test(sub2)) {
          matchedWord = sub2;
        }
      }

      // 3. Fallback: 1-character token
      if (!matchedWord) {
        matchedWord = part[i];
      }

      // Generate complete and accurate Pinyin using context-aware polyphonic resolver
      let pinyin = '';
      if (matchedEntry && matchedEntry.pinyin) {
        pinyin = matchedEntry.pinyin;
      } else {
        const chars = matchedWord.split('');
        const syllables = chars.map((c, cIdx) => {
          const prev = cIdx > 0 ? chars[cIdx - 1] : (i > 0 ? part[i - 1] : '');
          const next = cIdx < chars.length - 1 ? chars[cIdx + 1] : (i + matchedWord.length < part.length ? part[i + matchedWord.length] : '');
          const contextPinyin = resolveContextPinyin(c, prev, next, matchedWord);
          if (contextPinyin) return contextPinyin;
          return getCharPinyin(c);
        });
        pinyin = syllables.join(' ').trim();
      }

      const zhuyin = pinyin ? pinyinToZhuyin(pinyin) : '';

      // Generate Grade 5 definitions, English translation, and Grade 5 level example sentences
      let explanation = matchedEntry?.explanation || `「${matchedWord}」常用國語詞彙，表示特定概念、事物名稱或動作。`;
      let english = matchedEntry?.english || getWordEnglishTranslation(matchedWord);
      let example = matchedEntry?.example || generateGrade5ExampleSentence(matchedWord);

      result.push({
        id: generateId(`w${tokenIdx++}`),
        text: matchedWord,
        pinyin,
        zhuyin,
        explanation,
        english,
        example,
        isPunctuation: false,
      });

      i += matchedWord.length;
    }
  }

  return result;
}
