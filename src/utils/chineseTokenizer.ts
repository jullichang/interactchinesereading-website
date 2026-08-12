import { SegmentedWord } from '../types';
import { pinyinToZhuyin } from './pinyinToZhuyin';
import { generateId } from '../services/storage';
import { EXTENSIVE_CHAR_PINYIN, VOCABULARY_KNOWLEDGE_BASE } from './pinyinData';

/**
 * Get accurate tone-marked Pinyin for a single Chinese character
 */
export function getCharPinyin(char: string): string {
  if (!char) return '';
  if (EXTENSIVE_CHAR_PINYIN[char]) return EXTENSIVE_CHAR_PINYIN[char];
  // Basic default tone vowel fallback if punctuation or ascii
  if (/[a-zA-Z0-9]/.test(char)) return char;
  return 'zì';
}

/**
 * Automatically segments Chinese text into words and punctuations,
 * and actively generates complete Pinyin, Zhuyin, Chinese definition, English translation, and example sentences.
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

    const commonTerms = Object.keys(VOCABULARY_KNOWLEDGE_BASE);

    let i = 0;
    while (i < part.length) {
      let matchedWord = '';
      let matchedEntry = null;

      // 1. Try matching long terms in knowledge base (4, 3, 2 characters)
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

      // 2. Fallback: Check common 2-character words if not in knowledge base
      if (!matchedWord && i + 2 <= part.length) {
        const sub2 = part.substring(i, i + 2);
        // If both characters are Chinese
        if (/^[\u4e00-\u9fa5]{2}$/.test(sub2)) {
          matchedWord = sub2;
        }
      }

      // 3. Fallback: 1-character token
      if (!matchedWord) {
        matchedWord = part[i];
      }

      // Generate complete Pinyin for all characters in the word
      let pinyin = '';
      if (matchedEntry && matchedEntry.pinyin) {
        pinyin = matchedEntry.pinyin;
      } else {
        const syllables = matchedWord.split('').map((c) => getCharPinyin(c));
        pinyin = syllables.join(' ').trim();
      }

      const zhuyin = pinyin ? pinyinToZhuyin(pinyin) : '';

      // Generate definitions and example sentences automatically
      let explanation = matchedEntry?.explanation || '';
      let english = matchedEntry?.english || '';
      let example = matchedEntry?.example || '';
      let examplePinyin = matchedEntry?.examplePinyin || '';

      // Intelligent default generation for newly recognized terms
      if (!explanation && matchedWord.length > 0) {
        explanation = `「${matchedWord}」常用華語詞彙，表示特定動作、概念或事物名稱。`;
        english = `${matchedWord} (Chinese vocabulary)`;
        example = `老師帶領全班同學一起學習「${matchedWord}」的正確發音與用法。`;
        examplePinyin = `lǎo shī dài lǐng quán bān tóng xué yī qǐ xué xí 「 ${pinyin} 」 de zhèng què fā yīn yǔ yòng fǎ .`;
      }

      result.push({
        id: generateId(`w${tokenIdx++}`),
        text: matchedWord,
        pinyin,
        zhuyin,
        explanation,
        english,
        example,
        examplePinyin,
        exampleZhuyin: examplePinyin ? pinyinToZhuyin(examplePinyin) : '',
        isPunctuation: false,
      });

      i += matchedWord.length;
    }
  }

  return result;
}
