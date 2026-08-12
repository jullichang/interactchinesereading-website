/**
 * Pinyin to Zhuyin (Bopomofo) Converter
 * Converts tone-marked Hanyu Pinyin strings to Taiwanese standard Bopomofo (注音符號).
 * e.g., "xiǎo míng" -> "ㄒㄧㄠˇ ㄇㄧㄥˊ", "tù zi" -> "ㄊㄨˋ ㄗ˙"
 */

// Tone mark mapping to tone number and base vowel
const TONE_VOWEL_MAP: Record<string, { base: string; tone: number }> = {
  // First tone
  ā: { base: 'a', tone: 1 },
  ē: { base: 'e', tone: 1 },
  ī: { base: 'i', tone: 1 },
  ō: { base: 'o', tone: 1 },
  ū: { base: 'u', tone: 1 },
  ǖ: { base: 'v', tone: 1 },
  // Second tone
  á: { base: 'a', tone: 2 },
  é: { base: 'e', tone: 2 },
  í: { base: 'i', tone: 2 },
  ó: { base: 'o', tone: 2 },
  ú: { base: 'u', tone: 2 },
  ǘ: { base: 'v', tone: 2 },
  // Third tone
  ǎ: { base: 'a', tone: 3 },
  ě: { base: 'e', tone: 3 },
  ǐ: { base: 'i', tone: 3 },
  ǒ: { base: 'o', tone: 3 },
  ǔ: { base: 'u', tone: 3 },
  ǚ: { base: 'v', tone: 3 },
  // Fourth tone
  à: { base: 'a', tone: 4 },
  è: { base: 'e', tone: 4 },
  ì: { base: 'i', tone: 4 },
  ò: { base: 'o', tone: 4 },
  ù: { base: 'u', tone: 4 },
  ǜ: { base: 'v', tone: 4 },
  // Neutral / 5th tone marked with special vowels
  ü: { base: 'v', tone: 5 },
};

// Zhuyin tone marks
const ZHUYIN_TONE_MARKS: Record<number, string> = {
  1: '', // First tone has no mark in Zhuyin
  2: 'ˊ',
  3: 'ˇ',
  4: 'ˋ',
  5: '˙',
};

// Map of standard pinyin syllables to Zhuyin
const PINYIN_TO_ZHUYIN_TABLE: Record<string, string> = {
  a: 'ㄚ', ai: 'ㄞ', an: 'ㄢ', ang: 'ㄤ', ao: 'ㄠ',
  ba: 'ㄅㄚ', bai: 'ㄅㄞ', ban: 'ㄅㄢ', bang: 'ㄅㄤ', bao: 'ㄅㄠ',
  bei: 'ㄅㄟ', ben: 'ㄅㄣ', beng: 'ㄅㄥ', bi: 'ㄅㄧ', bian: 'ㄅㄧㄢ',
  biao: 'ㄅㄧㄠ', bie: 'ㄅㄧㄝ', bin: 'ㄅㄧㄣ', bing: 'ㄅㄧㄥ', bo: 'ㄅㄛ',
  bu: 'ㄅㄨ',
  ca: 'ㄘㄚ', cai: 'ㄘㄞ', can: 'ㄘㄢ', cang: 'ㄘㄤ', cao: 'ㄘㄠ',
  ce: 'ㄘㄜ', cen: 'ㄘㄣ', ceng: 'ㄘㄥ', cha: 'ㄔㄚ', chai: 'ㄔㄞ',
  chan: 'ㄔㄢ', chang: 'ㄔㄤ', chao: 'ㄔㄠ', che: 'ㄔㄜ', chen: 'ㄔㄣ',
  cheng: 'ㄔㄥ', chi: 'ㄔ', chong: 'ㄔㄨㄥ', chou: 'ㄔㄡ', chu: 'ㄔㄨ',
  chua: 'ㄔㄨㄚ', chuai: 'ㄔㄨㄞ', chuan: 'ㄔㄨㄢ', chuang: 'ㄔㄨㄤ', chui: 'ㄔㄨㄟ',
  chun: 'ㄔㄨㄣ', chuo: 'ㄔㄨㄛ', ci: 'ㄘ', cong: 'ㄘㄨㄥ', cou: 'ㄘㄡ',
  cu: 'ㄘㄨ', cuan: 'ㄘㄨㄢ', cui: 'ㄘㄨㄟ', cun: 'ㄘㄨㄣ', cuo: 'ㄘㄨㄛ',
  da: 'ㄉㄚ', dai: 'ㄉㄞ', dan: 'ㄉㄢ', dang: 'ㄉㄤ', dao: 'ㄉㄠ',
  de: 'ㄉㄜ', dei: 'ㄉㄟ', den: 'ㄉㄣ', deng: 'ㄉㄥ', di: 'ㄉㄧ',
  dian: 'ㄉㄧㄢ', diao: 'ㄉㄧㄠ', die: 'ㄉㄧㄝ', ding: 'ㄉㄧㄥ', diu: 'ㄉㄧㄡ',
  dong: 'ㄉㄨㄥ', dou: 'ㄉㄡ', du: 'ㄉㄨ', duan: 'ㄉㄨㄢ', dui: 'ㄉㄨㄟ',
  dun: 'ㄉㄨㄣ', duo: 'ㄉㄨㄛ',
  e: 'ㄜ', ei: 'ㄟ', en: 'ㄣ', eng: 'ㄥ', er: 'ㄦ',
  fa: 'ㄈㄚ', fan: 'ㄈㄢ', fang: 'ㄈㄤ', fei: 'ㄈㄟ', fen: 'ㄈㄣ',
  feng: 'ㄈㄥ', fo: 'ㄈㄛ', fou: 'ㄈㄡ', fu: 'ㄈㄨ',
  ga: 'ㄍㄚ', gai: 'ㄍㄞ', gan: 'ㄍㄢ', gang: 'ㄍㄤ', gao: 'ㄍㄠ',
  ge: 'ㄍㄜ', gei: 'ㄍㄟ', gen: 'ㄍㄣ', geng: 'ㄍㄥ', gong: 'ㄍㄨㄥ',
  gou: 'ㄍㄡ', gu: 'ㄍㄨ', gua: 'ㄍㄨㄚ', guai: 'ㄍㄨㄞ', guan: 'ㄍㄨㄢ',
  guang: 'ㄍㄨㄤ', gui: 'ㄍㄨㄟ', gun: 'ㄍㄨㄣ', guo: 'ㄍㄨㄛ',
  ha: 'ㄏㄚ', hai: 'ㄏㄞ', han: 'ㄏㄢ', hang: 'ㄏㄤ', hao: 'ㄏㄠ',
  he: 'ㄏㄜ', hei: 'ㄏㄟ', hen: 'ㄏㄣ', heng: 'ㄏㄥ', hong: 'ㄏㄨㄥ',
  hou: 'ㄏㄡ', hu: 'ㄏㄨ', hua: 'ㄏㄨㄚ', huai: 'ㄏㄨㄞ', huan: 'ㄏㄨㄢ',
  huang: 'ㄏㄨㄤ', hui: 'ㄏㄨㄟ', hun: 'ㄏㄨㄣ', huo: 'ㄏㄨㄛ',
  ji: 'ㄐㄧ', jia: 'ㄐㄧㄚ', jian: 'ㄐㄧㄢ', jiang: 'ㄐㄧㄤ', jiao: 'ㄐㄧㄠ',
  jie: 'ㄐㄧㄝ', jin: 'ㄐㄧㄣ', jing: 'ㄐㄧㄥ', jiong: 'ㄐㄩㄥ', jiu: 'ㄐㄧㄡ',
  ju: 'ㄐㄩ', juan: 'ㄐㄩㄢ', jue: 'ㄐㄩㄝ', jun: 'ㄐㄩㄣ',
  ka: 'ㄎㄚ', kai: 'ㄎㄞ', kan: 'ㄎㄢ', kang: 'ㄎㄤ', kao: 'ㄎㄠ',
  ke: 'ㄎㄜ', ken: 'ㄎㄣ', keng: 'ㄎㄥ', kong: 'ㄎㄨㄥ', kou: 'ㄎㄡ',
  ku: 'ㄎㄨ', kua: 'ㄎㄨㄚ', kuai: 'ㄎㄨㄞ', kuan: 'ㄎㄨㄢ', kuang: 'ㄎㄨㄤ',
  kui: 'ㄎㄨㄟ', kun: 'ㄎㄨㄣ', kuo: 'ㄎㄨㄛ',
  la: 'ㄌㄚ', lai: 'ㄌㄞ', lan: 'ㄌㄢ', lang: 'ㄌㄤ', lao: 'ㄌㄠ',
  le: 'ㄌㄜ', lei: 'ㄌㄟ', leng: 'ㄌㄥ', li: 'ㄌㄧ', lia: 'ㄌㄧㄚ',
  lian: 'ㄌㄧㄢ', liang: 'ㄌㄧㄤ', liao: 'ㄌㄧㄠ', lie: 'ㄌㄧㄝ', lin: 'ㄌㄧㄣ',
  ling: 'ㄌㄧㄥ', liu: 'ㄌㄧㄡ', lo: 'ㄌㄛ', long: 'ㄌㄨㄥ', lou: 'ㄌㄡ',
  lu: 'ㄌㄨ', lv: 'ㄌㄩ', lü: 'ㄌㄩ', luan: 'ㄌㄨㄢ', lve: 'ㄌㄩㄝ',
  lüe: 'ㄌㄩㄝ', lun: 'ㄌㄨㄣ', luo: 'ㄌㄨㄛ',
  ma: 'ㄇㄚ', mai: 'ㄇㄞ', man: 'ㄇㄢ', mang: 'ㄇㄤ', mao: 'ㄇㄠ',
  me: 'ㄇㄜ', mei: 'ㄇㄟ', men: 'ㄇㄣ', meng: 'ㄇㄥ', mi: 'ㄇㄧ',
  mian: 'ㄇㄧㄢ', miao: 'ㄇㄧㄠ', mie: 'ㄇㄧㄝ', min: 'ㄇㄧㄣ', ming: 'ㄇㄧㄥ',
  miu: 'ㄇㄧㄡ', mo: 'ㄇㄛ', mou: 'ㄇㄡ', mu: 'ㄇㄨ',
  na: 'ㄋㄚ', nai: 'ㄋㄞ', nan: 'ㄋㄢ', nang: 'ㄋㄤ', nao: 'ㄋㄠ',
  ne: 'ㄋㄜ', nei: 'ㄋㄟ', nen: 'ㄋㄣ', neng: 'ㄋㄥ', ni: 'ㄋㄧ',
  nian: 'ㄋㄧㄢ', niang: 'ㄋㄧㄤ', niao: 'ㄋㄧㄠ', nie: 'ㄋㄧㄝ', nin: 'ㄋㄧㄣ',
  ning: 'ㄋㄧㄥ', niu: 'ㄋㄧㄡ', nong: 'ㄋㄨㄥ', nou: 'ㄋㄡ', nu: 'ㄋㄨ',
  nv: 'ㄋㄩ', nü: 'ㄋㄩ', nuan: 'ㄋㄨㄢ', nve: 'ㄋㄩㄝ', nüe: 'ㄋㄩㄝ',
  nuo: 'ㄋㄨㄛ',
  o: 'ㄛ', ou: 'ㄡ',
  pa: 'ㄆㄚ', pai: 'ㄆㄞ', pan: 'ㄆㄢ', pang: 'ㄆㄤ', pao: 'ㄆㄠ',
  pei: 'ㄆㄟ', pen: 'ㄆㄣ', peng: 'ㄆㄥ', pi: 'ㄆㄧ', pian: 'ㄆㄧㄢ',
  piao: 'ㄆㄧㄠ', pie: 'ㄆㄧㄝ', pin: 'ㄆㄧㄣ', ping: 'ㄆㄧㄥ', po: 'ㄆㄛ',
  pou: 'ㄆㄡ', pu: 'ㄆㄨ',
  qi: 'ㄑㄧ', qia: 'ㄑㄧㄚ', qian: 'ㄑㄧㄢ', qiang: 'ㄑㄧㄤ', qiao: 'ㄑㄧㄠ',
  qie: 'ㄑㄧㄝ', qin: 'ㄑㄧㄣ', qing: 'ㄑㄧㄥ', qiong: 'ㄑㄩㄥ', qiu: 'ㄑㄧㄡ',
  qu: 'ㄑㄩ', quan: 'ㄑㄩㄢ', que: 'ㄑㄩㄝ', qun: 'ㄑㄩㄣ',
  ran: 'ㄖㄢ', rang: 'ㄖㄤ', rao: 'ㄖㄠ', re: 'ㄖㄜ', ren: 'ㄖㄣ',
  reng: 'ㄖㄥ', ri: 'ㄖ', rong: 'ㄖㄨㄥ', rou: 'ㄖㄡ', ru: 'ㄖㄨ',
  ruan: 'ㄖㄨㄢ', rui: 'ㄖㄨㄟ', run: 'ㄖㄨㄣ', ruo: 'ㄖㄨㄛ',
  sa: 'ㄙㄚ', sai: 'ㄙㄞ', san: 'ㄙㄢ', sang: 'ㄙㄤ', sao: 'ㄙㄠ',
  se: 'ㄙㄜ', sen: 'ㄙㄣ', seng: 'ㄙㄥ', sha: 'ㄕㄚ', shai: 'ㄕㄞ',
  shan: 'ㄕㄢ', shang: 'ㄕㄤ', shao: 'ㄕㄠ', she: 'ㄕㄜ', shei: 'ㄕㄟ',
  shen: 'ㄕㄣ', sheng: 'ㄕㄥ', shi: 'ㄕ', shou: 'ㄕㄡ', shu: 'ㄕㄨ',
  shua: 'ㄕㄨㄚ', shuai: 'ㄕㄨㄞ', shuan: 'ㄕㄨㄢ', shuang: 'ㄕㄨㄤ', shui: 'ㄕㄨㄟ',
  shun: 'ㄕㄨㄣ', shuo: 'ㄕㄨㄛ', si: 'ㄙ', song: 'ㄙㄨㄥ', sou: 'ㄙㄡ',
  su: 'ㄙㄨ', suan: 'ㄙㄨㄢ', sui: 'ㄙㄨㄟ', sun: 'ㄙㄨㄣ', suo: 'ㄙㄨㄛ',
  ta: 'ㄊㄚ', tai: 'ㄊㄞ', tan: 'ㄊㄢ', tang: 'ㄊㄤ', tao: 'ㄊㄠ',
  te: 'ㄊㄜ', teng: 'ㄊㄥ', ti: 'ㄊㄧ', tian: 'ㄊㄧㄢ', tiao: 'ㄊㄧㄠ',
  tie: 'ㄊㄧㄝ', ting: 'ㄊㄧㄥ', tong: 'ㄊㄨㄥ', tou: 'ㄊㄡ', tu: 'ㄊㄨ',
  tuan: 'ㄊㄨㄢ', tui: 'ㄊㄨㄟ', tun: 'ㄊㄨㄣ', tuo: 'ㄊㄨㄛ',
  wa: 'ㄨㄚ', wai: 'ㄨㄞ', wan: 'ㄨㄢ', wang: 'ㄨㄤ', wei: 'ㄨㄟ',
  wen: 'ㄨㄣ', weng: 'ㄨㄥ', wo: 'ㄨㄛ', wu: 'ㄨ',
  xi: 'ㄒㄧ', xia: 'ㄒㄧㄚ', xian: 'ㄒㄧㄢ', xiang: 'ㄒㄧㄤ', xiao: 'ㄒㄧㄠ',
  xie: 'ㄒㄧㄝ', xin: 'ㄒㄧㄣ', xing: 'ㄒㄧㄥ', xiong: 'ㄒㄩㄥ', xiu: 'ㄒㄧㄡ',
  xu: 'ㄒㄩ', xuan: 'ㄒㄩㄢ', xue: 'ㄒㄩㄝ', xun: 'ㄒㄩㄣ',
  ya: 'ㄧㄚ', yan: 'ㄧㄢ', yang: 'ㄧㄤ', yao: 'ㄧㄠ', ye: 'ㄧㄝ',
  yi: 'ㄧ', yin: 'ㄧㄣ', ying: 'ㄧㄥ', yo: 'ㄧㄛ', yong: 'ㄩㄥ',
  you: 'ㄧㄡ', yu: 'ㄩ', yuan: 'ㄩㄢ', yue: 'ㄩㄝ', yun: 'ㄩㄣ',
  za: 'ㄗㄚ', zai: 'ㄗㄞ', zan: 'ㄗㄢ', zang: 'ㄗㄤ', zao: 'ㄗㄠ',
  ze: 'ㄗㄜ', zei: 'ㄗㄟ', zen: 'ㄗㄣ', zeng: 'ㄗㄥ', zha: 'ㄓㄚ',
  zhai: 'ㄓㄞ', zhan: 'ㄓㄢ', zhang: 'ㄓㄤ', zhao: 'ㄓㄠ', zhe: 'ㄓㄜ',
  zhei: 'ㄓㄟ', zhen: 'ㄓㄣ', zheng: 'ㄓㄥ', zhi: 'ㄓ', zhong: 'ㄓㄨㄥ',
  zhou: 'ㄓㄡ', zhu: 'ㄓㄨ', zhua: 'ㄓㄨㄚ', zhuai: 'ㄓㄨㄞ', zhuan: 'ㄓㄨㄢ',
  zhuang: 'ㄓㄨㄤ', zhui: 'ㄓㄨㄟ', zhun: 'ㄓㄨㄣ', zhuo: 'ㄓㄨㄛ', zi: 'ㄗ',
  zong: 'ㄗㄨㄥ', zou: 'ㄗㄡ', zu: 'ㄗㄨ', zuan: 'ㄗㄨㄢ', zui: 'ㄗㄨㄟ',
  zun: 'ㄗㄨㄣ', zuo: 'ㄗㄨㄛ',
};

/**
 * Converts a single pinyin syllable (with tone mark or trailing tone number) to Zhuyin
 */
export function singlePinyinToZhuyin(syllable: string): string {
  if (!syllable || !syllable.trim()) return '';

  let cleaned = syllable.trim().toLowerCase();
  // Strip non-alphanumeric punctuation except tone letters
  cleaned = cleaned.replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü1-5]/g, '');
  if (!cleaned) return syllable;

  let tone = 5; // default neutral tone
  let baseSyllable = '';

  // Check for trailing tone digit (e.g. xiao3)
  const trailingToneMatch = cleaned.match(/(\d)$/);
  if (trailingToneMatch) {
    tone = parseInt(trailingToneMatch[1], 10);
    cleaned = cleaned.slice(0, -1);
  }

  // Extract tone vowels
  for (let i = 0; i < cleaned.length; i++) {
    const char = cleaned[i];
    if (TONE_VOWEL_MAP[char]) {
      tone = TONE_VOWEL_MAP[char].tone;
      baseSyllable += TONE_VOWEL_MAP[char].base;
    } else {
      baseSyllable += char;
    }
  }

  // Normalize u-umlaut
  baseSyllable = baseSyllable.replace(/v/g, 'u').replace(/ü/g, 'u');

  const zhuyinBase = PINYIN_TO_ZHUYIN_TABLE[baseSyllable];
  if (!zhuyinBase) {
    // If not directly found, try syllable as-is
    return syllable;
  }

  const toneMark = ZHUYIN_TONE_MARKS[tone] ?? '';
  if (tone === 5) {
    return `${zhuyinBase}˙`;
  }
  return `${zhuyinBase}${toneMark}`;
}

/**
 * Converts a full Pinyin sentence or word into Zhuyin
 * e.g. "xiǎo tù zi" -> "ㄒㄧㄠˇ ㄊㄨˋ ㄗ˙"
 */
export function pinyinToZhuyin(pinyinText: string): string {
  if (!pinyinText) return '';

  // Split by whitespace or punctuation
  const parts = pinyinText.split(/([ \t\n,.'!?-]+)/);
  return parts
    .map((part) => {
      if (!part.trim() || /^[ \t\n,.'!?-]+$/.test(part)) {
        return part;
      }
      return singlePinyinToZhuyin(part);
    })
    .join('');
}
