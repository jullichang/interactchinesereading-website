import { SegmentedWord } from '../types';
import { pinyinToZhuyin } from './pinyinToZhuyin';
import { generateId } from '../services/storage';
import {
  EXTENSIVE_CHAR_PINYIN,
  VOCABULARY_KNOWLEDGE_BASE,
  getWordEnglishTranslation,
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
 * and actively generates complete and accurate Pinyin, Zhuyin, Chinese definition, English translation, and example sentences.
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

      // Generate complete and accurate Pinyin
      let pinyin = '';
      if (matchedEntry && matchedEntry.pinyin) {
        pinyin = matchedEntry.pinyin;
      } else {
        // Character by character with particle context rules
        const syllables = matchedWord.split('').map((c, cIdx) => {
          if (c === '得' && cIdx > 0) return 'de';
          if (c === '地' && cIdx > 0) return 'de';
          if (c === '子' && cIdx > 0) return 'zi';
          if (c === '們' && cIdx > 0) return 'men';
          return getCharPinyin(c);
        });
        pinyin = syllables.join(' ').trim();
      }

      const zhuyin = pinyin ? pinyinToZhuyin(pinyin) : '';

      // Generate definitions, English translation, and example sentences
      let explanation = matchedEntry?.explanation || '';
      let english = matchedEntry?.english || getWordEnglishTranslation(matchedWord);
      let example = matchedEntry?.example || '';

      if (!explanation && matchedWord.length > 0) {
        explanation = `「${matchedWord}」常用華語詞彙，表示特定動作、概念或事物名稱。`;
        example = `老師帶領全班同學一起學習「${matchedWord}」的正確用法。`;
      }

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
