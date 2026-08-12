import { SegmentedWord } from '../types';
import { pinyinToZhuyin } from './pinyinToZhuyin';
import { generateId } from '../services/storage';

// Common Chinese Pinyin dictionary for standard educational characters
const CHAR_PINYIN_MAP: Record<string, string> = {
  的: 'de', 一: 'yī', 是: 'shì', 不: 'bù', 了: 'le', 在: 'zài', 人: 'rén', 有: 'yǒu', 我: 'wǒ', 他: 'tā', 這: 'zhè',
  個: 'gè', 們: 'men', 中: 'zhōng', 來: 'lái', 上: 'shàng', 大: 'dà', 為: 'wèi', 和: 'hé', 國: 'guó', 地: 'dì',
  到: 'dào', 以: 'yǐ', 說: 'shuō', 時: 'shí', 要: 'yào', 就: 'jiù', 出: 'chū', 會: 'huì', 可: 'kě', 也: 'yě',
  妳: 'nǐ', 你: 'nǐ', 對: 'duì', 生: 'shēng', 能: 'néng', 而: 'ér', 子: 'zǐ', 那: 'nà', 得: 'de', 於: 'yú',
  著: 'zhe', 下: 'xià', 自: 'zì', 之: 'zhī', 年: 'nián', 過: 'guò', 發: 'fā', 後: 'hòu', 作: 'zuò', 裡: 'lǐ',
  用: 'yòng', 道: 'dào', 行: 'xíng', 所: 'suǒ', 然: 'rán', 家: 'jiā', 種: 'zhǒng', 事: 'shì', 成: 'chéng', 方: 'fāng',
  多: 'duō', 經: 'jīng', 麼: 'me', 去: 'qù', 法: 'fǎ', 學: 'xué', 如: 'rú', 都: 'dōu', 同: 'tóng', 現: 'xiàn',
  當: 'dāng', 沒: 'méi', 動: 'dòng', 面: 'miàn', 起: 'qǐ', 看: 'kàn', 定: 'dìng', 天: 'tiān', 分: 'fēn', 還: 'hái',
  進: 'jìn', 好: 'hǎo', 小: 'xiǎo', 部: 'bù', 其: 'qí', 些: 'xiē', 主: 'zhǔ', 樣: 'yàng', 理: 'lǐ', 心: 'xīn',
  她: 'tā', 本: 'běn', 前: 'qián', 開: 'kāi', 但: 'dàn', 因: 'yīn', 只: 'zhǐ', 從: 'cóng', 想: 'xiǎng', 實: 'shí',
  日: 'rì', 軍: 'jūn', 者: 'zhě', 意: 'yì', 無: 'wú', 力: 'lì', 它: 'tā', 與: 'yǔ', 長: 'cháng', 把: 'bǎ',
  機: 'jī', 十: 'shí', 民: 'mín', 第: 'dì', 公: 'gōng', 此: 'cǐ', 已: 'yǐ', 工: 'gōng', 使: 'shǐ', 情: 'qíng',
  明: 'míng', 性: 'xìng', 知: 'zhī', 全: 'quán', 三: 'sān', 又: 'yòu', 關: 'guān', 點: 'diǎn', 正: 'zhèng', 重: 'zhòng',
  心: 'xīn', 戰: 'zhàn', 向: 'xiàng', 頭: 'tóu', 文: 'wén', 體: 'tǐ', 政: 'zhèng', 美: 'měi', 相: 'xiāng', 見: 'jiàn',
  被: 'bèi', 走: 'zǒu', 化: 'huà', 老: 'lǎo', 信: 'xìn', 總: 'zǒng', 回: 'huí', 原: 'yuán', 兔: 'tù', 烏: 'wū',
  龜: 'guī', 跑: 'pǎo', 步: 'bù', 快: 'kuài', 慢: 'màn', 比: 'bǐ', 賽: 'sài', 贏: 'yíng', 輸: 'shū', 睡: 'shuì',
  覺: 'jiào', 樹: 'shù', 終: 'zhōng', 結: 'jié', 果: 'guǒ', 故: 'gù', 告: 'gào', 訴: 'sù', 持: 'chí', 續: 'xù',
  功: 'gōng', 堅: 'jiān', 課: 'kè', 讀: 'dú', 寫: 'xiě', 字: 'zì', 詞: 'cí', 語: 'yǔ', 音: 'yīn', 注: 'zhù',
  拼: 'pīn', 漢: 'hàn', 華: 'huá', 師: 'shī', 教: 'jiào', 愛: 'ài', 朋: 'péng', 友: 'yǒu', 玩: 'wán', 樂: 'lè',
  高: 'gāo', 興: 'xìng', 早: 'zǎo', 晚: 'wǎn', 吃: 'chī', 飯: 'fàn', 喝: 'hē', 水: 'shuǐ', 草: 'cǎo', 花: 'huā',
  山: 'shān', 海: 'hǎi', 風: 'fēng', 雨: 'yǔ', 雪: 'xuě', 太陽: 'tài yáng', 晴: 'qíng', 陰: 'yīn', 鳥: 'niǎo',
};

// Common 2-4 character Chinese vocabulary terms
const COMMON_WORDS: string[] = [
  '有一天', '龜兔賽跑', '堅持到底', '就會成功', '跑得很快', '爬得很慢',
  '兔子', '烏龜', '比賽', '跑步', '睡覺', '成功', '故事', '告訴', '雖然',
  '但是', '最後', '終點', '贏得', '覺得', '自己', '一定', '樹下', '不停',
  '我們', '他們', '她們', '朋友', '學校', '老師', '同學', '學生', '教室',
  '課文', '中文', '華語', '漢語', '拼音', '注音', '閱讀', '寫字', '說話',
  '喜歡', '高興', '快樂', '美麗', '可愛', '認真', '努力', '練習', '太陽',
  '花草', '樹木', '動物', '公園', '森林', '大自然', '每天', '早上', '晚上'
];

/**
 * Automatically segments Chinese text into words and punctuations,
 * generating initial Pinyin and Zhuyin for each token.
 */
export function autoSegmentChineseText(text: string): SegmentedWord[] {
  if (!text || !text.trim()) return [];

  const punctuationRegex = /([，。！？、；：「」『』（）《》\n\r\t \-\.,!?]+)/g;
  const rawParts = text.split(punctuationRegex).filter(Boolean);

  const result: SegmentedWord[] = [];
  let tokenIdx = 0;

  for (const part of rawParts) {
    if (punctuationRegex.test(part)) {
      // Is punctuation
      result.push({
        id: generateId(`p${tokenIdx++}`),
        text: part,
        pinyin: '',
        zhuyin: '',
        isPunctuation: true,
      });
      continue;
    }

    // Segment Chinese text using forward maximum matching with common word dictionary
    let i = 0;
    while (i < part.length) {
      let matchedWord = '';

      // Try matching 4, 3, 2 character words first
      for (let len = 4; len >= 2; len--) {
        if (i + len <= part.length) {
          const sub = part.substring(i, i + len);
          if (COMMON_WORDS.includes(sub)) {
            matchedWord = sub;
            break;
          }
        }
      }

      // Fallback: 1-character token
      if (!matchedWord) {
        matchedWord = part[i];
      }

      // Calculate initial Pinyin for matched word
      const charPinyins = matchedWord.split('').map((c) => CHAR_PINYIN_MAP[c] || '');
      const pinyin = charPinyins.join(' ').trim();
      const zhuyin = pinyin ? pinyinToZhuyin(pinyin) : '';

      result.push({
        id: generateId(`w${tokenIdx++}`),
        text: matchedWord,
        pinyin,
        zhuyin,
        explanation: '',
        english: '',
        example: '',
        examplePinyin: '',
        isPunctuation: false,
      });

      i += matchedWord.length;
    }
  }

  return result;
}
