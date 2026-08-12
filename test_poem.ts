import { autoSegmentChineseText } from './src/utils/chineseTokenizer';
import { pinyinToZhuyin } from './src/utils/pinyinToZhuyin';
import { EXTENSIVE_CHAR_PINYIN, resolveContextPinyin } from './src/utils/pinyinData';

const text = `在天晴了的時候，
該到小徑中去走走：
給雨潤過的泥路，
一定是涼爽又溫柔。
炫耀著新綠的小草，
已一下子洗淨了塵垢。
不再膽怯的小白菊，
慢慢的抬起它們的頭，
試試寒，試試暖，
然後一瓣瓣的綻透。
抖去水珠的鳳蝶兒
在木葉間自在閒遊，
把牠的飾彩的智慧書頁
曝著陽光一開一收。
到小徑中去走走吧！
在天晴了的時候：
赤著腳，攜著手，
踏著新泥，涉過溪流。
新陽推開了陰霾了，
溪水在溫風中暈皺，
看山間移動的暗綠——
雲的腳跡——它也在閒遊。`;

const tokens = autoSegmentChineseText(text);

console.log(`\n=== 總共切出 ${tokens.length} 個分詞/標點 ===\n`);

let missingPinyin = [];
let missingEnglish = [];

tokens.forEach((t, idx) => {
  if (t.isPunctuation) {
    console.log(`[${idx + 1}] (標點) ${t.text}`);
    return;
  }
  const py = t.pinyin;
  const zh = t.zhuyin || (py ? pinyinToZhuyin(py) : '');
  const exp = t.explanation;
  const eng = t.english;
  const ex = t.example;

  if (!py || py === 'zì' || py.includes('zì')) {
    missingPinyin.push(t.text);
  }
  if (!eng || eng.includes('(vocabulary)')) {
    missingEnglish.push(t.text);
  }

  console.log(`[${idx + 1}] 詞語: ${t.text} | 拼音: ${py} | 注音: ${zh} | 英譯: ${eng}`);
  console.log(`     解釋: ${exp}`);
  console.log(`     造句: ${ex}\n`);
});

console.log(`\n=== 檢查摘要 ===`);
console.log(`缺拼音/未收錄字:`, missingPinyin);
console.log(`缺標準英譯詞:`, missingEnglish);
