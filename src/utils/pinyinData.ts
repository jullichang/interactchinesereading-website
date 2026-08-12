/**
 * Comprehensive Chinese Character Pinyin & Bilingual Vocabulary Knowledge Database
 * Strictly adheres to Taiwan Ministry of Education (MOE) Standard Mandarin Pronunciation (教育部國語審音標準)
 */

export interface DictEntry {
  pinyin: string;
  explanation: string;
  english: string;
  example: string;
}

// 1. Single Character Pinyin Knowledge Base (Taiwan MOE Standard Mandarin)
export const EXTENSIVE_CHAR_PINYIN: Record<string, string> = {
  // Pronouns & Particles
  '我': 'wǒ', '你': 'nǐ', '妳': 'nǐ', '他': 'tā', '她': 'tā', '它': 'tā', '們': 'men',
  '的': 'de', '了': 'le', '在': 'zài', '是': 'shì', '有': 'yǒu', '和': 'hé', '就': 'jiù',
  '不': 'bù', '人': 'rén', '這': 'zhè', '個': 'gè', '上': 'shàng', '也': 'yě', '到': 'dào',
  '說': 'shuō', '要': 'yào', '去': 'qù', '會': 'huì', '著': 'zhe', '沒': 'méi',
  '看': 'kàn', '好': 'hǎo', '自': 'zì', '那': 'nà', '後': 'hòu', '能': 'néng',
  '對': 'duì', '下': 'xià', '過': 'guò', '得': 'de', '裡': 'lǐ', '道': 'dào', '麼': 'me',
  '起': 'qǐ', '來': 'lái', '都': 'dōu', '想': 'xiǎng', '生': 'shēng',
  '家': 'jiā', '可': 'kě', '如': 'rú', '但': 'dàn', '因': 'yīn', '為': 'wèi', '只': 'zhǐ',
  '從': 'cóng', '把': 'bǎ', '被': 'bèi', '給': 'gěi', '問': 'wèn', '答': 'dá', '聽': 'tīng',
  '寫': 'xiě', '讀': 'dú', '走': 'zǒu', '跑': 'pǎo', '跳': 'tiào', '爬': 'pá', '飛': 'fēi',
  '游': 'yóu', '開': 'kāi', '關': 'guān', '進': 'jìn', '出': 'chū', '買': 'mǎi', '賣': 'mài',
  '做': 'zuò', '作': 'zuò', '坐': 'zuò', '座': 'zuò', '站': 'zhàn', '吃': 'chī', '喝': 'hē',
  '睡': 'shuì', '醒': 'xǐng', '穿': 'chuān', '戴': 'dài', '洗': 'xǐ', '玩': 'wán', '學': 'xué',
  '教': 'jiào', '記': 'jì', '忘': 'wàng', '帶': 'dài', '拿': 'ná', '放': 'fàng', '找': 'zhǎo',
  
  // Nature & Elements
  '天': 'tiān', '地': 'dì', '日': 'rì', '月': 'yuè', '星': 'xīng', '光': 'guāng', '風': 'fēng',
  '雨': 'yǔ', '雪': 'xuě', '雲': 'yún', '雷': 'léi', '電': 'diàn', '山': 'shān', '水': 'shuǐ',
  '海': 'hǎi', '河': 'hé', '湖': 'hú', '江': 'jiāng', '樹': 'shù', '木': 'mù', '林': 'lín',
  '森': 'sēn', '草': 'cǎo', '花': 'huā', '葉': 'yè', '石': 'shí', '土': 'tǔ', '沙': 'shā',
  '春': 'chūn', '夏': 'xià', '秋': 'qiū', '冬': 'dōng', '晨': 'chén', '晚': 'wǎn', '夜': 'yè',
  '晴': 'qíng', '陰': 'yīn', '冷': 'lěng', '熱': 'rè', '暖': 'nuǎn', '涼': 'liáng',
  
  // Animals
  '兔': 'tù', '烏': 'wū', '龜': 'guī', '鳥': 'niǎo', '魚': 'yú', '貓': 'māo', '狗': 'gǒu',
  '馬': 'mǎ', '牛': 'niú', '羊': 'yáng', '豬': 'zhū', '雞': 'jī', '鴨': 'yā', '鵝': 'é',
  '虎': 'hǔ', '獅': 'shī', '象': 'xiàng', '猴': 'hóu', '鹿': 'lù', '熊': 'xióng', '蝶': 'dié',
  '蟲': 'chóng', '蜜': 'mì', '蜂': 'fēng', '蟻': 'yǐ', '蛇': 'shé', '蛙': 'wā', '豹': 'bào',
  
  // Education & Society
  '中': 'zhōng', '華': 'huá', '語': 'yǔ', '文': 'wén', '字': 'zì', '詞': 'cí', '句': 'jù',
  '課': 'kè', '校': 'xiào', '師': 'shī', '友': 'yǒu', '朋': 'péng', '同': 'tóng',
  '書': 'shū', '筆': 'bǐ', '紙': 'zhǐ', '桌': 'zhuō', '椅': 'yǐ', '室': 'shì', '堂': 'táng',
  '園': 'yuán', '市': 'shì', '國': 'guó', '民': 'mín', '公': 'gōng', '車': 'chē', '路': 'lù',
  '房': 'fáng', '門': 'mén', '窗': 'chuāng', '燈': 'dēng', '鐘': 'zhōng', '表': 'biǎo',
  '故': 'gù', '事': 'shì', '比': 'bǐ', '賽': 'sài', '贏': 'yíng', '輸': 'shū', '終': 'zhōng',
  '點': 'diǎn', '始': 'shǐ', '結': 'jié', '果': 'guǒ', '成': 'chéng', '功': 'gōng',
  '堅': 'jiān', '持': 'chí', '底': 'dǐ', '努': 'nǔ', '力': 'lì', '練': 'liàn',
  '習': 'xí', '愛': 'ài', '喜': 'xǐ', '歡': 'huān', '樂': 'lè', '快': 'kuài', '慢': 'màn',
  '高': 'gāo', '矮': 'ǎi', '長': 'cháng', '短': 'duǎn', '大': 'dà', '小': 'xiǎo', '多': 'duō',
  '少': 'shǎo', '重': 'zhòng', '輕': 'qīng', '美': 'měi', '麗': 'lì', '真': 'zhēn', '假': 'jiǎ',
  '新': 'xīn', '舊': 'jiù', '早': 'zǎo', '遠': 'yuǎn', '近': 'jìn', '深': 'shēn',
  '淺': 'qiǎn', '寬': 'kuān', '窄': 'zhǎi', '紅': 'hóng', '黃': 'huáng', '藍': 'lán', '綠': 'lǜ',
  '白': 'bái', '黑': 'hēi', '紫': 'zǐ', '橙': 'chéng', '金': 'jīn', '銀': 'yín',
  
  // Numbers
  '零': 'líng', '一': 'yī', '二': 'èr', '三': 'sān', '四': 'sì', '五': 'wǔ',
  '六': 'liù', '七': 'qī', '八': 'bā', '九': 'jiǔ', '十': 'shí', '百': 'bǎi',
  '千': 'qiān', '萬': 'wàn', '億': 'yì', '幾': 'jǐ', '第': 'dì', '雙': 'shuāng',
  
  // Body Parts
  '頭': 'tóu', '眼': 'yǎn', '睛': 'jīng', '耳': 'ěr', '朵': 'duǒ', '鼻': 'bí', '子': 'zi',
  '口': 'kǒu', '嘴': 'zuǐ', '手': 'shǒu', '足': 'zú', '腳': 'jiǎo', '心': 'xīn', '身': 'shēn',
  '臉': 'liǎn', '背': 'bèi', '腹': 'fù', '腰': 'yāo', '指': 'zhǐ', '髮': 'fà',
  
  // Verbs & Cognition
  '認': 'rèn', '知': 'zhī', '懂': 'dǒng', '明': 'míng', '感': 'gǎn', '覺': 'jué',
  '謝': 'xiè', '請': 'qǐng', '祝': 'zhù', '賀': 'hè', '迎': 'yíng', '送': 'sòng',
  '幫': 'bāng', '助': 'zhù', '分': 'fēn', '享': 'xiǎng', '合': 'hé', '作': 'zuò', '護': 'hù',
  '保': 'bǎo', '惜': 'xī', '珍': 'zhēn', '安': 'ān', '全': 'quán', '平': 'píng',
  '健': 'jiàn', '康': 'kāng', '創': 'chuàng', '造': 'zào', '改': 'gǎi', '變': 'biàn',
  '希': 'xī', '望': 'wàng', '願': 'yuàn', '夢': 'mèng'
};

// 2. Comprehensive Character English Translation Knowledge Base
export const CHARACTER_ENGLISH_MAP: Record<string, string> = {
  '我': 'I / me', '你': 'you', '妳': 'you (female)', '他': 'he / him', '她': 'she / her', '它': 'it', '們': 'plural suffix',
  '的': 'possessive particle / of', '了': 'completed action particle', '在': 'at / in / on', '是': 'to be / is / are',
  '有': 'to have / there is', '和': 'and / with', '就': 'then / at once', '不': 'not / no', '人': 'person / people',
  '這': 'this / these', '個': 'general measure word', '上': 'up / above / on', '也': 'also / too', '到': 'to arrive / reach',
  '說': 'to speak / say', '要': 'to want / will', '去': 'to go', '會': 'can / will / able to', '著': 'action in progress particle',
  '沒': 'not / without', '看': 'to look / see / watch', '好': 'good / fine / well', '自': 'self / from', '那': 'that / those',
  '後': 'after / behind', '能': 'can / be able to', '對': 'correct / towards / right', '下': 'down / below / under',
  '過': 'to pass / experienced', '得': 'particle / to get', '裡': 'inside / within', '道': 'way / road / path',
  '麼': 'interrogative suffix', '起': 'to rise / start', '來': 'to come', '都': 'all / both', '想': 'to think / want / miss',
  '生': 'to be born / life / student', '家': 'family / home', '可': 'can / may', '如': 'as / if / like', '但': 'but / however',
  '因': 'cause / reason', '為': 'because / for', '只': 'only / merely', '從': 'from / through', '把': 'structural particle / hold',
  '被': 'passive marker / by', '給': 'to give / for', '問': 'to ask', '答': 'to answer / reply', '聽': 'to listen / hear',
  '寫': 'to write', '讀': 'to read / study', '走': 'to walk / leave', '跑': 'to run', '跳': 'to jump / leap',
  '爬': 'to crawl / climb', '飛': 'to fly', '游': 'to swim', '開': 'to open / drive / start', '關': 'to close / turn off',
  '進': 'to enter / advance', '出': 'to go out / exit', '買': 'to buy', '賣': 'to sell', '做': 'to do / make',
  '作': 'to make / work', '坐': 'to sit', '座': 'seat / place', '站': 'to stand / station', '吃': 'to eat',
  '喝': 'to drink', '睡': 'to sleep', '醒': 'to wake up', '穿': 'to wear / put on', '戴': 'to wear (accessories)',
  '洗': 'to wash / clean', '玩': 'to play / enjoy', '學': 'to learn / study', '教': 'to teach', '記': 'to remember / record',
  '忘': 'to forget', '帶': 'to bring / carry', '拿': 'to take / hold', '放': 'to put / release', '找': 'to look for / find',
  '天': 'day / sky / heaven', '地': 'earth / ground / land', '日': 'sun / day', '月': 'moon / month', '星': 'star',
  '光': 'light / bright', '風': 'wind', '雨': 'rain', '雪': 'snow', '雲': 'cloud', '雷': 'thunder', '電': 'electricity / lightning',
  '山': 'mountain / hill', '水': 'water', '海': 'sea / ocean', '河': 'river', '湖': 'lake', '江': 'large river',
  '樹': 'tree', '木': 'wood / timber', '林': 'woods / forest', '森': 'dense forest', '草': 'grass / straw', '花': 'flower / blossom',
  '葉': 'leaf', '石': 'stone / rock', '土': 'soil / earth', '沙': 'sand', '春': 'spring', '夏': 'summer', '秋': 'autumn / fall',
  '冬': 'winter', '晨': 'morning / dawn', '晚': 'evening / late', '夜': 'night', '晴': 'clear / sunny', '陰': 'overcast / cloudy',
  '冷': 'cold', '熱': 'hot / heat', '暖': 'warm', '涼': 'cool / refreshing', '兔': 'rabbit / hare', '烏': 'dark / crow',
  '龜': 'turtle / tortoise', '鳥': 'bird', '魚': 'fish', '貓': 'cat', '狗': 'dog', '馬': 'horse', '牛': 'ox / cow / cattle',
  '羊': 'sheep / goat', '豬': 'pig / swine', '雞': 'chicken', '鴨': 'duck', '鵝': 'goose', '虎': 'tiger', '獅': 'lion',
  '象': 'elephant / shape', '猴': 'monkey', '鹿': 'deer', '熊': 'bear', '蝶': 'butterfly', '蟲': 'insect / worm',
  '中': 'middle / center / Chinese', '華': 'splendid / Chinese', '語': 'language / words', '文': 'language / culture / writing',
  '字': 'character / word', '詞': 'vocabulary / term / word', '句': 'sentence', '課': 'lesson / class', '校': 'school',
  '師': 'teacher / master', '友': 'friend', '朋': 'friend / companion', '同': 'same / together', '書': 'book',
  '筆': 'pen / pencil', '紙': 'paper', '桌': 'table / desk', '椅': 'chair', '室': 'room', '堂': 'hall / classroom',
  '園': 'garden / park', '市': 'city / market', '國': 'country / nation', '民': 'people / citizen', '公': 'public / fair',
  '車': 'vehicle / car', '路': 'road / street', '房': 'house / room', '門': 'door / gate', '窗': 'window', '燈': 'lamp / light',
  '故': 'old / past / cause', '事': 'matter / thing / event', '比': 'to compare / compete', '賽': 'match / competition / contest',
  '贏': 'to win / beat', '輸': 'to lose / transport', '終': 'end / final', '點': 'point / dot / o\'clock', '成': 'to become / succeed',
  '功': 'achievement / merit', '堅': 'firm / resolute', '持': 'to hold / maintain / persevere', '底': 'bottom / base',
  '努': 'to strive / exert', '力': 'power / strength / effort', '練': 'to practice / train', '習': 'to practice / habit',
  '愛': 'to love / affection', '喜': 'happy / like / fond of', '歡': 'joyful / cheerful', '樂': 'happy / music',
  '快': 'fast / quick / happy', '慢': 'slow / leisurely', '高': 'tall / high', '矮': 'short / low', '長': 'long / to grow',
  '短': 'short / brief', '大': 'big / large', '小': 'small / little', '多': 'many / much', '少': 'few / little / young',
  '重': 'heavy / important', '輕': 'light / gentle', '美': 'beautiful / pretty', '麗': 'gorgeous / lovely', '真': 'real / true / really',
  '新': 'new / fresh', '舊': 'old / used', '早': 'early / morning', '遠': 'far / distant', '近': 'near / close',
  '紅': 'red', '黃': 'yellow', '藍': 'blue', '綠': 'green', '白': 'white', '黑': 'black',
  '零': 'zero', '一': 'one', '二': 'two', '三': 'three', '四': 'four', '五': 'five',
  '六': 'six', '七': 'seven', '八': 'eight', '九': 'nine', '十': 'ten', '百': 'hundred', '千': 'thousand', '萬': 'ten thousand'
};

// 3. High Precision Contextual Chinese Vocabulary Knowledge Base
export const VOCABULARY_KNOWLEDGE_BASE: Record<string, DictEntry> = {
  '龜兔賽跑': {
    pinyin: 'guī tù sài pǎo',
    explanation: '經典寓言故事，講述兔子與烏龜賽跑，烏龜憑藉堅持到底最終獲勝。',
    english: 'The Tortoise and the Hare',
    example: '《龜兔賽跑》告訴我們堅持不懈的重要性。'
  },
  '有一天': {
    pinyin: 'yǒu yī tiān',
    explanation: '在過去的某一個日子，故事常見的開頭語。',
    english: 'one day / once upon a time',
    example: '有一天，我和好朋友一起去動物園參觀。'
  },
  '兔子': {
    pinyin: 'tù zi',
    explanation: '長耳朵、短尾巴、性情溫和且跳躍敏捷的小型哺乳動物。',
    english: 'rabbit / hare',
    example: '小白兔在草地上開心地跳躍。'
  },
  '烏龜': {
    pinyin: 'wū guī',
    explanation: '背著堅硬外殼、壽命長且爬行步調緩慢的爬行動物。',
    english: 'turtle / tortoise',
    example: '老烏龜在池塘邊曬著溫暖的太陽。'
  },
  '比賽': {
    pinyin: 'bǐ sài',
    explanation: '在體育、技藝或學業上互相較量勝負與水準的活動。',
    english: 'competition / race / match',
    example: '我們班在這次跑步比賽中獲得了第一名。'
  },
  '跑步': {
    pinyin: 'pǎo bù',
    explanation: '按照一定步調快速向前跑動的全身健康體育運動。',
    english: 'running / to run',
    example: '每天早晨在操場上跑步能鍛鍊強健體魄。'
  },
  '跑得很快': {
    pinyin: 'pǎo de hěn kuài',
    explanation: '移動或奔跑的速度極為迅速敏捷。',
    english: 'runs very fast / running swiftly',
    example: '獵豹在草原上奔馳時跑得很快。'
  },
  '爬得很慢': {
    pinyin: 'pá de hěn màn',
    explanation: '以極緩慢的步伐步步前進。',
    english: 'crawls very slowly / walks sluggishly',
    example: '小蝸牛背著重重的殼在葉片上爬得很慢。'
  },
  '睡覺': {
    pinyin: 'shuì jiào',
    explanation: '閉上眼睛進入睡眠狀態以恢復身體活力。',
    english: 'to sleep / go to bed',
    example: '充足的睡覺能讓我們精神充沛。'
  },
  '覺得': {
    pinyin: 'jué de',
    explanation: '產生某種主觀的看法、感受或體會。',
    english: 'to feel / to think / to reckon',
    example: '我覺得這本故事書非常生動有趣。'
  },
  '自己': {
    pinyin: 'zì jǐ',
    explanation: '指自身本人。',
    english: 'oneself / self',
    example: '我們要學會自己照顧自己的生活。'
  },
  '一定': {
    pinyin: 'yī dìng',
    explanation: '必定、必然，表示毫無疑問。',
    english: 'definitely / certainly / surely',
    example: '只要全力以赴，我們一定能完成任務。'
  },
  '樹下': {
    pinyin: 'shù xià',
    explanation: '樹木遮蔽的下方陰涼處。',
    english: 'under the tree / beneath the tree',
    example: '孩子們在樹下乘涼玩耍。'
  },
  '雖然': {
    pinyin: 'suī rán',
    explanation: '連詞，承認某事實以引出轉折。',
    english: 'although / even though',
    example: '雖然天氣很冷，但他依然堅持晨跑。'
  },
  '但是': {
    pinyin: 'dàn shì',
    explanation: '連詞，表示語意的轉折。',
    english: 'but / however / yet',
    example: '這道題目很難，但是他沒有放棄。'
  },
  '不停地': {
    pinyin: 'bù tíng de',
    explanation: '連綿不斷、持續進行而不中斷。',
    english: 'incessantly / non-stop / continuously',
    example: '窗外不停地下著綿綿細雨。'
  },
  '最後': {
    pinyin: 'zuì hòu',
    explanation: '在時間、順序或過程上的最末端。',
    english: 'finally / in the end / last',
    example: '經過長時間努力，他最後獲得了勝利。'
  },
  '到了': {
    pinyin: 'dào le',
    explanation: '抵達目的地或某特定時間點。',
    english: 'arrived / reached',
    example: '火車準時到了車站。'
  },
  '終點': {
    pinyin: 'zhōng diǎn',
    explanation: '路程或比賽等過程的最後目的地。',
    english: 'finish line / destination / terminus',
    example: '選手們奮力向終點衝刺。'
  },
  '贏得了': {
    pinyin: 'yíng de le',
    explanation: '在較量中獲得勝利或榮譽。',
    english: 'won / triumphed / achieved victory',
    example: '球隊經過苦戰贏得了冠軍。'
  },
  '這個': {
    pinyin: 'zhè ge',
    explanation: '指示代詞，指稱較近的事物。',
    english: 'this / this one',
    example: '這個問題需要大家共同討論。'
  },
  '故事': {
    pinyin: 'gù shì',
    explanation: '具有情節發展的真實或虛構敘事。',
    english: 'story / tale / narrative',
    example: '爺爺常為我們講述精彩的民間故事。'
  },
  '告訴': {
    pinyin: 'gào sù',
    explanation: '使他人知道某事或表明某道理。',
    english: 'to tell / inform / let know',
    example: '老師告訴我們要保持誠實善良。'
  },
  '堅持到底': {
    pinyin: 'jiān chí dào dǐ',
    explanation: '不畏任何困難與挑戰，持續努力奮鬥直到目標達成。',
    english: 'persevere to the end / stick it out',
    example: '無論遇到多大困難，只要堅持到底就一定會成功。'
  },
  '就會成功': {
    pinyin: 'jiù huì chéng gōng',
    explanation: '經過努力付出之後，順利達到預期的美好成果。',
    english: 'will succeed / will achieve success',
    example: '只要肯下苦功認真練習，就一定會成功。'
  },
  '大自然': {
    pinyin: 'dà zì rán',
    explanation: '包含山川、森林、花草、氣候與生物的自然世界。',
    english: 'nature / Mother Nature',
    example: '走向大自然讓我們心情感到放鬆與愉悅。'
  },
  '學習': {
    pinyin: 'xué xí',
    explanation: '透過閱讀、聽講、觀察與實作獲取新知識與技能。',
    english: 'to learn / to study',
    example: '保持好奇心能讓我們在學習中發現無限樂趣。'
  },
  '中文': {
    pinyin: 'zhōng wén',
    explanation: '華人的語言與文字系統。',
    english: 'Chinese language / Mandarin',
    example: '全世界有許多外國朋友正在熱情學習中文。'
  },
  '快樂': {
    pinyin: 'kuài lè',
    explanation: '心中感到喜悅、滿足與歡暢的積極情緒。',
    english: 'happy / joyful / cheerful',
    example: '看到同學進步，老師露出了快樂的笑容。'
  },
  '閱讀': {
    pinyin: 'yuè dú',
    explanation: '觀看書籍或文章並深刻理解其內涵意義。',
    english: 'reading / to read',
    example: '每天閱讀優良讀物能增廣見聞與智慧。'
  },
  '成長': {
    pinyin: 'chéng zhǎng',
    explanation: '在身體、心智、知識或技能上漸漸長大進步。',
    english: 'to grow up / growth',
    example: '在師長關懷下，我們健康快樂地成長。'
  },
  '我們': {
    pinyin: 'wǒ men',
    explanation: '包含說話者自己在內的複數群體稱呼。',
    english: 'we / us',
    example: '我們大家都是同甘共苦的好朋友。'
  },
  '每天': {
    pinyin: 'měi tiān',
    explanation: '一日接連一日，天天如此。',
    english: 'every day / daily',
    example: '多喝水、早睡早起是每天的好習慣。'
  },
  '認真': {
    pinyin: 'rèn zhēn',
    explanation: '態度嚴肅切實，絲毫不馬虎敷衍。',
    english: 'serious / conscientious / diligent',
    example: '他在課堂上總是認真做筆記。'
  },
  '美麗': {
    pinyin: 'měi lì',
    explanation: '形容景物、事物或外貌給人帶來美好的視覺感受。',
    english: 'beautiful / lovely / pretty',
    example: '春天盛開的櫻花顯得格外美麗。'
  },
  '長大': {
    pinyin: 'zhǎng dà',
    explanation: '身體或年齡逐漸成熟。',
    english: 'to grow up',
    example: '小樹苗在細心照顧下慢慢長大了。'
  },
  '老師': {
    pinyin: 'lǎo shī',
    explanation: '傳授知識、引導品德的教育者。',
    english: 'teacher / instructor',
    example: '老師耐心地解答同學們的問題。'
  },
  '學生': {
    pinyin: 'xué shēng',
    explanation: '在學校接受教育學習的人。',
    english: 'student / pupil',
    example: '學生們在課堂上專心聽講。'
  },
  '同學': {
    pinyin: 'tóng xué',
    explanation: '在同一個學校或班級共同學習的人。',
    english: 'classmate / schoolmate',
    example: '下課時我和同學一起玩遊戲。'
  },
  '學校': {
    pinyin: 'xué xiào',
    explanation: '專門進行教育與學習的場所。',
    english: 'school / educational institution',
    example: '我們的學校環境優美且充滿活力。'
  },
  '朋友': {
    pinyin: 'péng yǒu',
    explanation: '彼此友好、互相支持信賴的人。',
    english: 'friend / companion',
    example: '好朋友之間應該互相幫助與體諒。'
  },
  '森林': {
    pinyin: 'sēn lín',
    explanation: '大片生長茂密樹木的天然林區。',
    english: 'forest / woods',
    example: '森林裡住著許多珍貴的小動物。'
  },
  '陽光': {
    pinyin: 'yáng guāng',
    explanation: '太陽發出的光芒與溫暖。',
    english: 'sunlight / sunshine',
    example: '早晨溫暖的陽光灑滿了整座校園。'
  },
  '花朵': {
    pinyin: 'huā duǒ',
    explanation: '植物盛開的花卉。',
    english: 'flower / blossom',
    example: '花園裡的花朵散發出迷人的芬芳。'
  },
  '希望': {
    pinyin: 'xī wàng',
    explanation: '心中對未來美好事物的期待與願景。',
    english: 'hope / wish / aspire',
    example: '春天是一個充滿希望的季節。'
  }
};

/**
 * Intelligent helper to resolve English translation for any Chinese word or character
 */
export function getWordEnglishTranslation(word: string): string {
  if (!word) return '';
  if (VOCABULARY_KNOWLEDGE_BASE[word]?.english) {
    return VOCABULARY_KNOWLEDGE_BASE[word].english;
  }
  if (CHARACTER_ENGLISH_MAP[word]) {
    return CHARACTER_ENGLISH_MAP[word];
  }
  // Try character-by-character translation for compound words
  if (word.length >= 2) {
    const chars = word.split('');
    const charMeanings = chars
      .map((c) => CHARACTER_ENGLISH_MAP[c])
      .filter(Boolean);
    if (charMeanings.length === word.length) {
      return charMeanings.map((m) => m.split('/')[0].trim()).join(' ');
    }
  }
  return `${word} (Chinese vocabulary)`;
}
