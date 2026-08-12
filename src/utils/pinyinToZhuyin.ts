/**
 * Standard Taiwanese Mandarin Zhuyin (注音符號) & Pinyin (漢語拼音) Engine
 * Strictly adheres to Taiwan Ministry of Education (MOE) Standard Mandarin Pronunciation (教育部國語審音標準)
 */

// Tone marks in Taiwanese Zhuyin:
// 1st (陰平): none, 2nd (陽平): ˊ, 3rd (上聲): ˇ, 4th (去聲): ˋ, 5th (輕聲): ˙
const ZHUYIN_TONE_MARKS: Record<number, string> = {
  1: '',
  2: 'ˊ',
  3: 'ˇ',
  4: 'ˋ',
  5: '˙',
};

// Map vowels with tone marks to base vowel and tone index (1-4)
const TONE_VOWEL_MAP: Record<string, { base: string; tone: number }> = {
  ā: { base: 'a', tone: 1 }, á: { base: 'a', tone: 2 }, ǎ: { base: 'a', tone: 3 }, à: { base: 'a', tone: 4 },
  ē: { base: 'e', tone: 1 }, é: { base: 'e', tone: 2 }, ě: { base: 'e', tone: 3 }, è: { base: 'e', tone: 4 },
  ī: { base: 'i', tone: 1 }, í: { base: 'i', tone: 2 }, ǐ: { base: 'i', tone: 3 }, ì: { base: 'i', tone: 4 },
  ō: { base: 'o', tone: 1 }, ó: { base: 'o', tone: 2 }, ǒ: { base: 'o', tone: 3 }, ò: { base: 'o', tone: 4 },
  ū: { base: 'u', tone: 1 }, ú: { base: 'u', tone: 2 }, ǔ: { base: 'u', tone: 3 }, ù: { base: 'u', tone: 4 },
  ǖ: { base: 'ü', tone: 1 }, ǘ: { base: 'ü', tone: 2 }, ǚ: { base: 'ü', tone: 3 }, ǜ: { base: 'ü', tone: 4 },
  ü: { base: 'ü', tone: 5 }, v: { base: 'ü', tone: 5 },
};

// Complete standard Taiwanese Mandarin Syllable to Zhuyin Dictionary (All standard combinations, strictly verified)
const PINYIN_TO_ZHUYIN_TABLE: Record<string, string> = {
  // A
  a: 'ㄚ', ai: 'ㄞ', an: 'ㄢ', ang: 'ㄤ', ao: 'ㄠ',
  // B
  ba: 'ㄅㄚ', bai: 'ㄅㄞ', ban: 'ㄅㄢ', bang: 'ㄅㄤ', bao: 'ㄅㄠ',
  bei: 'ㄅㄟ', ben: 'ㄅㄣ', beng: 'ㄅㄥ', bi: 'ㄅㄧ', bian: 'ㄅㄧㄢ',
  biao: 'ㄅㄧㄠ', bie: 'ㄅㄧㄝ', bin: 'ㄅㄧㄣ', bing: 'ㄅㄧㄥ', bo: 'ㄅㄛ', bu: 'ㄅㄨ',
  // C
  ca: 'ㄘㄚ', cai: 'ㄘㄞ', can: 'ㄘㄢ', cang: 'ㄘㄤ', cao: 'ㄘㄠ',
  ce: 'ㄘㄜ', cen: 'ㄘㄣ', ceng: 'ㄘㄥ',
  cha: 'ㄔㄚ', chai: 'ㄔㄞ', chan: 'ㄔㄢ', chang: 'ㄔㄤ', chao: 'ㄔㄠ',
  che: 'ㄔㄜ', chen: 'ㄔㄣ', cheng: 'ㄔㄥ', chi: 'ㄔ', chong: 'ㄔㄨㄥ',
  chou: 'ㄔㄡ', chu: 'ㄔㄨ', chua: 'ㄔㄨㄚ', chuai: 'ㄔㄨㄞ', chuan: 'ㄔㄨㄢ',
  chuang: 'ㄔㄨㄤ', chui: 'ㄔㄨㄟ', chun: 'ㄔㄨㄣ', chuo: 'ㄔㄨㄛ',
  ci: 'ㄘ', cong: 'ㄘㄨㄥ', cou: 'ㄘㄡ', cu: 'ㄘㄨ', cuan: 'ㄘㄨㄢ',
  cui: 'ㄘㄨㄟ', cun: 'ㄘㄨㄣ', cuo: 'ㄘㄨㄛ',
  // D
  da: 'ㄉㄚ', dai: 'ㄉㄞ', dan: 'ㄉㄢ', dang: 'ㄉㄤ', dao: 'ㄉㄠ',
  de: 'ㄉㄜ', dei: 'ㄉㄟ', den: 'ㄉㄣ', deng: 'ㄉㄥ', di: 'ㄉㄧ',
  dia: 'ㄉㄧㄚ', dian: 'ㄉㄧㄢ', diao: 'ㄉㄧㄠ', die: 'ㄉㄧㄝ', ding: 'ㄉㄧㄥ', diu: 'ㄉㄧㄡ',
  dong: 'ㄉㄨㄥ', dou: 'ㄉㄡ', du: 'ㄉㄨ', duan: 'ㄉㄨㄢ', dui: 'ㄉㄨㄟ',
  dun: 'ㄉㄨㄣ', duo: 'ㄉㄨㄛ',
  // E
  e: 'ㄜ', ei: 'ㄟ', en: 'ㄣ', eng: 'ㄥ', er: 'ㄦ',
  // F
  fa: 'ㄈㄚ', fan: 'ㄈㄢ', fang: 'ㄈㄤ', fei: 'ㄈㄟ', fen: 'ㄈㄣ',
  feng: 'ㄈㄥ', fo: 'ㄈㄛ', fou: 'ㄈㄡ', fu: 'ㄈㄨ',
  // G
  ga: 'ㄍㄚ', gai: 'ㄍㄞ', gan: 'ㄍㄢ', gang: 'ㄍㄤ', gao: 'ㄍㄠ',
  ge: 'ㄍㄜ', gei: 'ㄍㄟ', gen: 'ㄍㄣ', geng: 'ㄍㄥ', gong: 'ㄍㄨㄥ',
  gou: 'ㄍㄡ', gu: 'ㄍㄨ', gua: 'ㄍㄨㄚ', guai: 'ㄍㄨㄞ', guan: 'ㄍㄨㄢ',
  guang: 'ㄍㄨㄤ', gui: 'ㄍㄨㄟ', gun: 'ㄍㄨㄣ', guo: 'ㄍㄨㄛ',
  // H
  ha: 'ㄏㄚ', hai: 'ㄏㄞ', han: 'ㄏㄢ', hang: 'ㄏㄤ', hao: 'ㄏㄠ',
  he: 'ㄏㄜ', hei: 'ㄏㄟ', hen: 'ㄏㄣ', heng: 'ㄏㄥ', hong: 'ㄏㄨㄥ',
  hou: 'ㄏㄡ', hu: 'ㄏㄨ', hua: 'ㄏㄨㄚ', huai: 'ㄏㄨㄞ', huan: 'ㄏㄨㄢ',
  huang: 'ㄏㄨㄤ', hui: 'ㄏㄨㄟ', hun: 'ㄏㄨㄣ', huo: 'ㄏㄨㄛ',
  // J (u after j, q, x, y is ü -> ㄐㄩ)
  ji: 'ㄐㄧ', jia: 'ㄐㄧㄚ', jian: 'ㄐㄧㄢ', jiang: 'ㄐㄧㄤ', jiao: 'ㄐㄧㄠ',
  jie: 'ㄐㄧㄝ', jin: 'ㄐㄧㄣ', jing: 'ㄐㄧㄥ', jiong: 'ㄐㄩㄥ', jiu: 'ㄐㄧㄡ',
  ju: 'ㄐㄩ', jü: 'ㄐㄩ', jv: 'ㄐㄩ',
  juan: 'ㄐㄩㄢ', jüan: 'ㄐㄩㄢ', jvan: 'ㄐㄩㄢ',
  jue: 'ㄐㄩㄝ', jüe: 'ㄐㄩㄝ', jve: 'ㄐㄩㄝ',
  jun: 'ㄐㄩㄣ', jün: 'ㄐㄩㄣ', jvn: 'ㄐㄩㄣ',
  // K
  ka: 'ㄎㄚ', kai: 'ㄎㄞ', kan: 'ㄎㄢ', kang: 'ㄎㄤ', kao: 'ㄎㄠ',
  ke: 'ㄎㄜ', ken: 'ㄎㄣ', keng: 'ㄎㄥ', kong: 'ㄎㄨㄥ', kou: 'ㄎㄡ',
  ku: 'ㄎㄨ', kua: 'ㄎㄨㄚ', kuai: 'ㄎㄨㄞ', kuan: 'ㄎㄨㄢ', kuang: 'ㄎㄨㄤ',
  kui: 'ㄎㄨㄟ', kun: 'ㄎㄨㄣ', kuo: 'ㄎㄨㄛ',
  // L
  la: 'ㄌㄚ', lai: 'ㄌㄞ', lan: 'ㄌㄢ', lang: 'ㄌㄤ', lao: 'ㄌㄠ',
  le: 'ㄌㄜ', lei: 'ㄌㄟ', leng: 'ㄌㄥ', li: 'ㄌㄧ', lia: 'ㄌㄧㄚ',
  lian: 'ㄌㄧㄢ', liang: 'ㄌㄧㄤ', liao: 'ㄌㄧㄠ', lie: 'ㄌㄧㄝ', lin: 'ㄌㄧㄣ',
  ling: 'ㄌㄧㄥ', liu: 'ㄌㄧㄡ', lo: 'ㄌㄛ', long: 'ㄌㄨㄥ', lou: 'ㄌㄡ',
  lu: 'ㄌㄨ', luan: 'ㄌㄨㄢ', lun: 'ㄌㄨㄣ', luo: 'ㄌㄨㄛ',
  lü: 'ㄌㄩ', lv: 'ㄌㄩ', lüe: 'ㄌㄩㄝ', lve: 'ㄌㄩㄝ',
  // M
  ma: 'ㄇㄚ', mai: 'ㄇㄞ', man: 'ㄇㄢ', mang: 'ㄇㄤ', mao: 'ㄇㄠ',
  me: 'ㄇㄜ', mei: 'ㄇㄟ', men: 'ㄇㄣ', meng: 'ㄇㄥ', mi: 'ㄇㄧ',
  mian: 'ㄇㄧㄢ', miao: 'ㄇㄧㄠ', mie: 'ㄇㄧㄝ', min: 'ㄇㄧㄣ', ming: 'ㄇㄧㄥ',
  miu: 'ㄇㄧㄡ', mo: 'ㄇㄛ', mou: 'ㄇㄡ', mu: 'ㄇㄨ',
  // N
  na: 'ㄋㄚ', nai: 'ㄋㄞ', nan: 'ㄋㄢ', nang: 'ㄋㄤ', nao: 'ㄋㄠ',
  ne: 'ㄋㄜ', nei: 'ㄋㄟ', nen: 'ㄋㄣ', neng: 'ㄋㄥ', ni: 'ㄋㄧ',
  nia: 'ㄋㄧㄚ', nian: 'ㄋㄧㄢ', niang: 'ㄋㄧㄤ', niao: 'ㄋㄧㄠ', nie: 'ㄋㄧㄝ',
  nin: 'ㄋㄧㄣ', ning: 'ㄋㄧㄥ', niu: 'ㄋㄧㄡ', nong: 'ㄋㄨㄥ', nou: 'ㄋㄡ',
  nu: 'ㄋㄨ', nuan: 'ㄋㄨㄢ', nuo: 'ㄋㄨㄛ', nun: 'ㄋㄨㄣ',
  nü: 'ㄋㄩ', nv: 'ㄋㄩ', nüe: 'ㄋㄩㄝ', nve: 'ㄋㄩㄝ',
  // O
  o: 'ㄛ', ou: 'ㄡ',
  // P
  pa: 'ㄆㄚ', pai: 'ㄆㄞ', pan: 'ㄆㄢ', pang: 'ㄆㄤ', pao: 'ㄆㄠ',
  pei: 'ㄆㄟ', pen: 'ㄆㄣ', peng: 'ㄆㄥ', pi: 'ㄆㄧ', pian: 'ㄆㄧㄢ',
  piao: 'ㄆㄧㄠ', pie: 'ㄆㄧㄝ', pin: 'ㄆㄧㄣ', ping: 'ㄆㄧㄥ', po: 'ㄆㄛ',
  pou: 'ㄆㄡ', pu: 'ㄆㄨ',
  // Q
  qi: 'ㄑㄧ', qia: 'ㄑㄧㄚ', qian: 'ㄑㄧㄢ', qiang: 'ㄑㄧㄤ', qiao: 'ㄑㄧㄠ',
  qie: 'ㄑㄧㄝ', qin: 'ㄑㄧㄣ', qing: 'ㄑㄧㄥ', qiong: 'ㄑㄩㄥ', qiu: 'ㄑㄧㄡ',
  qu: 'ㄑㄩ', qü: 'ㄑㄩ', qv: 'ㄑㄩ',
  quan: 'ㄑㄩㄢ', qüan: 'ㄑㄩㄢ', qvan: 'ㄑㄩㄢ',
  que: 'ㄑㄩㄝ', qüe: 'ㄑㄩㄝ', qve: 'ㄑㄩㄝ',
  qun: 'ㄑㄩㄣ', qün: 'ㄑㄩㄣ', qvn: 'ㄑㄩㄣ',
  // R
  ran: 'ㄖㄢ', rang: 'ㄖㄤ', rao: 'ㄖㄠ', re: 'ㄖㄜ', ren: 'ㄖㄣ',
  reng: 'ㄖㄥ', ri: 'ㄖ', rong: 'ㄖㄨㄥ', rou: 'ㄖㄡ', ru: 'ㄖㄨ',
  ruan: 'ㄖㄨㄢ', rui: 'ㄖㄨㄟ', run: 'ㄖㄨㄣ', ruo: 'ㄖㄨㄛ',
  // S
  sa: 'ㄙㄚ', sai: 'ㄙㄞ', san: 'ㄙㄢ', sang: 'ㄙㄤ', sao: 'ㄙㄠ',
  se: 'ㄙㄜ', sen: 'ㄙㄣ', seng: 'ㄙㄥ',
  sha: 'ㄕㄚ', shai: 'ㄕㄞ', shan: 'ㄕㄢ', shang: 'ㄕㄤ', shao: 'ㄕㄠ',
  she: 'ㄕㄜ', shei: 'ㄕㄟ', shen: 'ㄕㄣ', sheng: 'ㄕㄥ', shi: 'ㄕ',
  shou: 'ㄕㄡ', shu: 'ㄕㄨ', shua: 'ㄕㄨㄚ', shuai: 'ㄕㄨㄞ', shuan: 'ㄕㄨㄢ',
  shuang: 'ㄕㄨㄤ', shui: 'ㄕㄨㄟ', shun: 'ㄕㄨㄣ', shuo: 'ㄕㄨㄛ',
  si: 'ㄙ', song: 'ㄙㄨㄥ', sou: 'ㄙㄡ', su: 'ㄙㄨ', suan: 'ㄙㄨㄢ',
  sui: 'ㄙㄨㄟ', sun: 'ㄙㄨㄣ', suo: 'ㄙㄨㄛ',
  // T
  ta: 'ㄊㄚ', tai: 'ㄊㄞ', tan: 'ㄊㄢ', tang: 'ㄊㄤ', tao: 'ㄊㄠ',
  te: 'ㄊㄜ', teng: 'ㄊㄥ', ti: 'ㄊㄧ', tian: 'ㄊㄧㄢ', tiao: 'ㄊㄧㄠ',
  tie: 'ㄊㄧㄝ', ting: 'ㄊㄧㄥ', tong: 'ㄊㄨㄥ', tou: 'ㄊㄡ', tu: 'ㄊㄨ',
  tuan: 'ㄊㄨㄢ', tui: 'ㄊㄨㄟ', tun: 'ㄊㄨㄣ', tuo: 'ㄊㄨㄛ',
  // W
  wa: 'ㄨㄚ', wai: 'ㄨㄞ', wan: 'ㄨㄢ', wang: 'ㄨㄤ', wei: 'ㄨㄟ',
  wen: 'ㄨㄣ', weng: 'ㄨㄥ', wo: 'ㄨㄛ', wu: 'ㄨ',
  // X
  xi: 'ㄒㄧ', xia: 'ㄒㄧㄚ', xian: 'ㄒㄧㄢ', xiang: 'ㄒㄧㄤ', xiao: 'ㄒㄧㄠ',
  xie: 'ㄒㄧㄝ', xin: 'ㄒㄧㄣ', xing: 'ㄒㄧㄥ', xiong: 'ㄒㄩㄥ', xiu: 'ㄒㄧㄡ',
  xu: 'ㄒㄩ', xü: 'ㄒㄩ', xv: 'ㄒㄩ',
  xuan: 'ㄒㄩㄢ', xüan: 'ㄒㄩㄢ', xvan: 'ㄒㄩㄢ',
  xue: 'ㄒㄩㄝ', xüe: 'ㄒㄩㄝ', xve: 'ㄒㄩㄝ',
  xun: 'ㄒㄩㄣ', xün: 'ㄒㄩㄣ', xvn: 'ㄒㄩㄣ',
  // Y
  ya: 'ㄧㄚ', yan: 'ㄧㄢ', yang: 'ㄧㄤ', yao: 'ㄧㄠ', ye: 'ㄧㄝ',
  yi: 'ㄧ', yin: 'ㄧㄣ', ying: 'ㄧㄥ', yo: 'ㄧㄛ', yong: 'ㄩㄥ',
  you: 'ㄧㄡ',
  yu: 'ㄩ', yü: 'ㄩ', yv: 'ㄩ',
  yuan: 'ㄩㄢ', yüan: 'ㄩㄢ', yvan: 'ㄩㄢ',
  yue: 'ㄩㄝ', yüe: 'ㄩㄝ', yve: 'ㄩㄝ',
  yun: 'ㄩㄣ', yün: 'ㄩㄣ', yvn: 'ㄩㄣ',
  // Z
  za: 'ㄗㄚ', zai: 'ㄗㄞ', zan: 'ㄗㄢ', zang: 'ㄗㄤ', zao: 'ㄗㄠ',
  ze: 'ㄗㄜ', zei: 'ㄗㄟ', zen: 'ㄗㄣ', zeng: 'ㄗㄥ',
  zha: 'ㄓㄚ', zhai: 'ㄓㄞ', zhan: 'ㄓㄢ', zhang: 'ㄓㄤ', zhao: 'ㄓㄠ',
  zhe: 'ㄓㄜ', zhei: 'ㄓㄟ', zhen: 'ㄓㄣ', zheng: 'ㄓㄥ', zhi: 'ㄓ',
  zhong: 'ㄓㄨㄥ', zhou: 'ㄓㄡ', zhu: 'ㄓㄨ', zhua: 'ㄓㄨㄚ', zhuai: 'ㄓㄨㄞ',
  zhuan: 'ㄓㄨㄢ', zhuang: 'ㄓㄨㄤ', zhui: 'ㄓㄨㄟ', zhun: 'ㄓㄨㄣ', zhuo: 'ㄓㄨㄛ',
  zi: 'ㄗ', zong: 'ㄗㄨㄥ', zou: 'ㄗㄡ', zu: 'ㄗㄨ', zuan: 'ㄗㄨㄢ',
  zui: 'ㄗㄨㄟ', zun: 'ㄗㄨㄣ', zuo: 'ㄗㄨㄛ',
};

/**
 * Converts a single pinyin syllable (with tone mark or trailing tone number) to Taiwanese Zhuyin
 * e.g. "bǐ" -> "ㄅㄧˇ", "zi" -> "ㄗ˙", "lǜ" -> "ㄌㄩˋ", "chí" -> "ㄔˊ", "de" -> "ㄉㄜ˙"
 */
export function singlePinyinToZhuyin(syllable: string): string {
  if (!syllable || !syllable.trim()) return '';

  let cleaned = syllable.trim().toLowerCase();
  // Strip non-alphanumeric punctuation except tone letters
  cleaned = cleaned.replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüv1-5]/g, '');
  if (!cleaned) return syllable;

  let tone = 5; // default neutral tone
  let baseSyllable = '';

  // 1. Check for trailing tone digit (e.g. xiao3, de5)
  const trailingToneMatch = cleaned.match(/(\d)$/);
  if (trailingToneMatch) {
    tone = parseInt(trailingToneMatch[1], 10);
    cleaned = cleaned.slice(0, -1);
  }

  // 2. Extract tone vowels
  for (let i = 0; i < cleaned.length; i++) {
    const char = cleaned[i];
    if (TONE_VOWEL_MAP[char]) {
      tone = TONE_VOWEL_MAP[char].tone;
      baseSyllable += TONE_VOWEL_MAP[char].base;
    } else {
      baseSyllable += char;
    }
  }

  // Handle special mappings for u/ü in j/q/x/y
  let zhuyinBase = PINYIN_TO_ZHUYIN_TABLE[baseSyllable];
  if (!zhuyinBase) {
    zhuyinBase = PINYIN_TO_ZHUYIN_TABLE[baseSyllable.replace(/ü/g, 'v')] ||
                 PINYIN_TO_ZHUYIN_TABLE[baseSyllable.replace(/ü/g, 'u')] ||
                 PINYIN_TO_ZHUYIN_TABLE[baseSyllable.replace(/v/g, 'u')];
  }

  if (!zhuyinBase) {
    return syllable;
  }

  const toneMark = ZHUYIN_TONE_MARKS[tone] ?? '';
  if (tone === 5) {
    return `${zhuyinBase}˙`;
  }
  return `${zhuyinBase}${toneMark}`;
}

/**
 * Converts a full Pinyin sentence or multi-syllable word into Zhuyin
 * e.g. "guī tù sài pǎo" -> "ㄍㄨㄟ ㄊㄨˋ ㄙㄞˋ ㄆㄠˇ"
 */
export function pinyinToZhuyin(pinyinText: string): string {
  if (!pinyinText) return '';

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
