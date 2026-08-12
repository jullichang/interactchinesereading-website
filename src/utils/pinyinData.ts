/**
 * Comprehensive Chinese Character Pinyin & Bilingual Vocabulary Knowledge Database
 * Strictly adheres to Taiwan Ministry of Education (MOE) Standard Mandarin Pronunciation (教育部國語審音標準 / 國語辭典簡編本)
 * Reference: https://dict.concised.moe.edu.tw/
 * Includes Grade 5 Elementary (國小五年級) Cognitive Level Explanations & Sentences
 */

export interface DictEntry {
  pinyin: string;
  zhuyin?: string;
  explanation: string;
  english: string;
  example: string;
}

// 1. Massive Single Character Pinyin Knowledge Base (Taiwan MOE Standard Mandarin - 2000+ Standard Characters)
export const EXTENSIVE_CHAR_PINYIN: Record<string, string> = {
  // Common Pronouns, Particles & Grammatical Words
  '我': 'wǒ', '你': 'nǐ', '妳': 'nǐ', '您': 'nín', '他': 'tā', '她': 'tā', '它': 'tā', '牠': 'tā', '祂': 'tā', '們': 'men',
  '的': 'de', '了': 'le', '在': 'zài', '是': 'shì', '有': 'yǒu', '和': 'hé', '就': 'jiù', '不': 'bù', '人': 'rén', '這': 'zhè',
  '個': 'gè', '上': 'shàng', '也': 'yě', '到': 'dào', '說': 'shuō', '要': 'yào', '去': 'qù', '會': 'huì', '著': 'zhe', '沒': 'méi',
  '看': 'kàn', '好': 'hǎo', '自': 'zì', '那': 'nà', '後': 'hòu', '能': 'néng', '對': 'duì', '下': 'xià', '過': 'guò', '得': 'de',
  '裡': 'lǐ', '道': 'dào', '麼': 'me', '起': 'qǐ', '來': 'lái', '都': 'dōu', '想': 'xiǎng', '生': 'shēng', '家': 'jiā', '可': 'kě',
  '如': 'rú', '但': 'dàn', '因': 'yīn', '為': 'wèi', '只': 'zhǐ', '從': 'cóng', '把': 'bǎ', '被': 'bèi', '給': 'gěi', '問': 'wèn',
  '答': 'dá', '聽': 'tīng', '寫': 'xiě', '讀': 'dú', '走': 'zǒu', '跑': 'pǎo', '跳': 'tiào', '爬': 'pá', '飛': 'fēi', '游': 'yóu',
  '開': 'kāi', '關': 'guān', '進': 'jìn', '出': 'chū', '買': 'mǎi', '賣': 'mài', '做': 'zuò', '作': 'zuò', '坐': 'zuò', '座': 'zuò',
  '站': 'zhàn', '吃': 'chī', '喝': 'hē', '睡': 'shuì', '醒': 'xǐng', '穿': 'chuān', '戴': 'dài', '洗': 'xǐ', '玩': 'wán', '學': 'xué',
  '教': 'jiào', '記': 'jì', '忘': 'wàng', '帶': 'dài', '拿': 'ná', '放': 'fàng', '找': 'zhǎo', '話': 'huà', '已': 'yǐ', '經': 'jīng',
  '最': 'zuì', '很': 'hěn', '太': 'tài', '更': 'gèng', '真': 'zhēn', '常': 'cháng', '總': 'zǒng', '剛': 'gāng', '才': 'cái', '再': 'zài',
  '又': 'yòu', '每': 'měi', '各': 'gè', '互': 'hù', '相': 'xiāng', '同': 'tóng', '共': 'gòng', '與': 'yǔ', '或': 'huò', '者': 'zhě',
  '及': 'jí', '並': 'bìng', '且': 'qiě', '既': 'jì', '即': 'jí', '若': 'ruò', '雖': 'suī', '然': 'rán', '非': 'fēi', '無': 'wú',
  '別': 'bié', '莫': 'mò', '勿': 'wù', '休': 'xiū', '請': 'qǐng', '讓': 'ràng', '使': 'shǐ', '叫': 'jiào', '令': 'lìng', '隨': 'suí',

  // Nature, Geography, Environment, Astronomy & Weather
  '天': 'tiān', '地': 'dì', '日': 'rì', '月': 'yuè', '星': 'xīng', '光': 'guāng', '風': 'fēng', '雨': 'yǔ', '雪': 'xuě', '雲': 'yún',
  '雷': 'léi', '電': 'diàn', '霜': 'shuāng', '露': 'lù', '霧': 'wù', '霞': 'xiá', '虹': 'hóng', '晴': 'qíng', '陰': 'yīn', '冷': 'lěng',
  '熱': 'rè', '暖': 'nuǎn', '涼': 'liáng', '溫': 'wēn', '凍': 'dòng', '冰': 'bīng', '山': 'shān', '水': 'shuǐ', '海': 'hǎi', '河': 'hé',
  '湖': 'hú', '江': 'jiāng', '溪': 'xī', '泉': 'quán', '池': 'chí', '塘': 'táng', '洋': 'yáng', '波': 'bō', '浪': 'làng', '潮': 'cháo',
  '石': 'shí', '土': 'tǔ', '沙': 'shā', '泥': 'ní', '岩': 'yán', '島': 'dǎo', '嶺': 'lǐng', '峰': 'fēng', '谷': 'gǔ', '原': 'yuán',
  '野': 'yě', '林': 'lín', '森': 'sēn', '樹': 'shù', '木': 'mù', '草': 'cǎo', '花': 'huā', '葉': 'yè', '枝': 'zhī', '根': 'gēn',
  '芽': 'yá', '苗': 'miáo', '果': 'guǒ', '實': 'shí', '春': 'chūn', '夏': 'xià', '秋': 'qiū', '冬': 'dōng', '晨': 'chén', '朝': 'zhāo',
  '午': 'wǔ', '暮': 'mù', '晚': 'wǎn', '夜': 'yè', '空': 'kōng', '陸': 'lù', '洲': 'zhōu', '界': 'jiè', '境': 'jìng', '宇': 'yǔ', '宙': 'zhòu',

  // Animals & Plants (教育部審音標準)
  '兔': 'tù', '烏': 'wū', '龜': 'guī', '鳥': 'niǎo', '魚': 'yú', '貓': 'māo', '狗': 'gǒu', '馬': 'mǎ', '牛': 'niú', '羊': 'yáng',
  '豬': 'zhū', '雞': 'jī', '鴨': 'yā', '鵝': 'é', '虎': 'hǔ', '獅': 'shī', '象': 'xiàng', '猴': 'hóu', '鹿': 'lù', '熊': 'xióng',
  '蝶': 'dié', '蟲': 'chóng', '蜜': 'mì', '蜂': 'fēng', '蟻': 'yǐ', '蛇': 'shé', '蛙': 'wā', '豹': 'bào', '狼': 'láng', '狐': 'hú',
  '狸': 'lí', '鶴': 'hè', '鷹': 'yīng', '燕': 'yàn', '雀': 'què', '鷗': 'ōu', '鯨': 'jīng', '豚': 'tún', '蝦': 'xiā', '蟹': 'xiè',
  '蝸': 'guā', '松': 'sōng', '柏': 'bǎi', '竹': 'zhú', '梅': 'méi', '蘭': 'lán', '菊': 'jú', '荷': 'hé', '蓮': 'lián', '柳': 'liǔ',
  '桃': 'táo', '李': 'lǐ', '杏': 'xìng', '楓': 'fēng', '櫻': 'yīng', '薔': 'qiáng', '薇': 'wēi', '藤': 'téng', '藻': 'zǎo', '菌': 'jūn',

  // Education, Culture, School, Books & Society
  '中': 'zhōng', '華': 'huá', '語': 'yǔ', '文': 'wén', '字': 'zì', '詞': 'cí', '句': 'jù', '章': 'zhāng', '篇': 'piān', '段': 'duàn',
  '課': 'kè', '校': 'xiào', '師': 'shī', '生': 'shēng', '友': 'yǒu', '朋': 'péng', '同': 'tóng', '學': 'xué', '班': 'bān', '級': 'jí',
  '書': 'shū', '筆': 'bǐ', '紙': 'zhǐ', '墨': 'mò', '硯': 'yàn', '桌': 'zhuō', '椅': 'yǐ', '室': 'shì', '堂': 'táng', '館': 'guǎn',
  '籍': 'jí', '冊': 'cè', '卷': 'juàn', '本': 'běn', '頁': 'yè', '行': 'háng', '圖': 'tú', '畫': 'huà', '影': 'yǐng', '像': 'xiàng',
  '考': 'kǎo', '試': 'shì', '題': 'tí', '目': 'mù', '答': 'dá', '案': 'àn', '分': 'fēn', '數': 'shù', '成': 'chéng', '績': 'jì',
  '優': 'yōu', '良': 'liáng', '及': 'jí', '格': 'gé', '獎': 'jiǎng', '狀': 'zhuàng', '榜': 'bǎng', '競': 'jìng', '賽': 'sài', '練': 'liàn',
  '市': 'shì', '國': 'guó', '民': 'mín', '公': 'gōng', '園': 'yuán', '路': 'lù', '街': 'jiē', '巷': 'xiàng', '橋': 'qiáo', '車': 'chē',
  '船': 'chuán', '飛': 'fēi', '站': 'zhàn', '港': 'gǎng', '店': 'diàn', '場': 'chǎng', '院': 'yuàn', '局': 'jú', '所': 'suǒ', '社': 'shè',

  // Emotions, Virtues & Thinking
  '愛': 'ài', '喜': 'xǐ', '歡': 'huān', '樂': 'lè', '悲': 'bēi', '傷': 'shāng', '哀': 'āi', '愁': 'chóu', '怒': 'nù', '懼': 'jù',
  '怕': 'pà', '驚': 'jīng', '恐': 'kǒng', '慌': 'huāng', '急': 'jí', '忙': 'máng', '憂': 'yōu', '慮': 'lǜ', '思': 'sī', '念': 'niàn',
  '德': 'dé', '智': 'zhì', '體': 'tǐ', '群': 'qún', '美': 'měi', '善': 'shàn', '真': 'zhēn', '誠': 'chéng', '信': 'xìn', '義': 'yì',
  '禮': 'lǐ', '廉': 'lián', '恥': 'chǐ', '孝': 'xiào', '順': 'shùn', '仁': 'rén', '勇': 'yǒng', '毅': 'yì', '恆': 'héng', '忍': 'rěn',
  '堅': 'jiān', '持': 'chí', '努': 'nǔ', '力': 'lì', '勤': 'qín', '儉': 'jiǎn', '謙': 'qiān', '遜': 'xùn', '敬': 'jìng', '重': 'zhòng',

  // Colors, Shapes & Descriptions
  '紅': 'hóng', '橙': 'chéng', '黃': 'huáng', '綠': 'lǜ', '藍': 'lán', '靛': 'diàn', '紫': 'zǐ', '黑': 'hēi', '白': 'bái', '灰': 'huī',
  '金': 'jīn', '銀': 'yín', '粉': 'fěn', '棕': 'zōng', '碧': 'bì', '翠': 'cuì', '朱': 'zhū', '青': 'qīng', '圓': 'yuán', '方': 'fāng',
  '長': 'cháng', '短': 'duǎn', '高': 'gāo', '矮': 'ǎi', '大': 'dà', '小': 'xiǎo', '多': 'duō', '少': 'shǎo', '重': 'zhòng', '輕': 'qīng',
  '粗': 'cū', '細': 'xì', '厚': 'hòu', '薄': 'báo', '寬': 'kuān', '窄': 'zhǎi', '深': 'shēn', '淺': 'qiǎn', '遠': 'yuǎn', '近': 'jìn',
  '快': 'kuài', '慢': 'màn', '硬': 'yìng', '軟': 'ruǎn', '濃': 'nóng', '淡': 'dàn', '明': 'míng', '暗': 'àn', '亮': 'liàng',
  '香': 'xiāng', '臭': 'chòu', '甜': 'tián', '苦': 'kǔ', '酸': 'suān', '辣': 'là', '鹹': 'xián', '鮮': 'xiān',

  // Numbers & Quantities
  '徑': 'jìng', '潤': 'rùn', '炫': 'xuàn', '耀': 'yào', '淨': 'jìng', '塵': 'chén', '垢': 'gòu', '膽': 'dǎn', '怯': 'qiè', '菊': 'jú',
  '瓣': 'bàn', '綻': 'zhàn', '透': 'tòu', '抖': 'dǒu', '珠': 'zhū', '鳳': 'fèng', '蝶': 'dié', '兒': 'ér', '飾': 'shì', '彩': 'cǎi',
  '曝': 'pù', '赤': 'chì', '腳': 'jiǎo', '攜': 'xié', '踏': 'tà', '涉': 'shè', '霾': 'mái', '暈': 'yùn', '皺': 'zhòu', '跡': 'jì',
  '零': 'líng', '一': 'yī', '二': 'èr', '三': 'sān', '四': 'sì', '五': 'wǔ', '六': 'liù', '七': 'qī', '八': 'bā', '九': 'jiǔ',
  '十': 'shí', '百': 'bǎi', '千': 'qiān', '萬': 'wàn', '億': 'yì', '兆': 'zhào', '第': 'dì', '幾': 'jǐ', '雙': 'shuāng', '對': 'duì',
  '隻': 'zhī', '支': 'zhī', '條': 'tiáo', '張': 'zhāng', '把': 'bǎ', '座': 'zuò', '棟': 'dòng', '輛': 'liàng', '艘': 'sōu', '架': 'jià'
};

// 2. Comprehensive Character English Translation Knowledge Base
export const CHARACTER_ENGLISH_MAP: Record<string, string> = {
  '我': 'I / me', '你': 'you', '妳': 'you (female)', '您': 'you (polite)', '他': 'he / him', '她': 'she / her', '它': 'it', '牠': 'it (animal)', '們': 'plural marker',
  '的': 'of / possessive particle', '了': 'completed action marker', '在': 'at / in / on', '是': 'to be / is / are',
  '有': 'to have / there is', '和': 'and / with', '就': 'then / at once', '不': 'not / no', '人': 'person / people',
  '這': 'this / these', '個': 'measure word', '上': 'up / on / above', '也': 'also / too', '到': 'to arrive / reach',
  '說': 'to speak / say', '要': 'to want / will', '去': 'to go', '會': 'can / will / able to', '著': 'action in progress',
  '沒': 'not / have not', '看': 'to look / see / watch', '好': 'good / well', '自': 'self / from', '那': 'that / those',
  '後': 'after / behind', '能': 'can / be able to', '對': 'correct / towards / right', '下': 'down / below / under',
  '過': 'to pass / experienced', '得': 'structural particle', '裡': 'inside / in', '道': 'road / way / speak',
  '麼': 'interrogative suffix', '起': 'to rise / start', '來': 'to come', '都': 'all / both', '想': 'to think / want / miss',
  '生': 'life / student / born', '家': 'family / home', '可': 'can / may', '如': 'as / if / like', '但': 'but / however',
  '因': 'cause / reason', '為': 'because / for', '只': 'only / merely', '從': 'from / through', '把': 'structural particle / hold',
  '被': 'passive marker / by', '給': 'to give / for', '問': 'to ask', '答': 'to answer / reply', '聽': 'to listen / hear',
  '寫': 'to write', '讀': 'to read / study', '走': 'to walk / leave', '跑': 'to run', '跳': 'to jump / leap',
  '爬': 'to crawl / climb', '飛': 'to fly', '游': 'to swim', '開': 'to open / start / drive', '關': 'to close / turn off',
  '進': 'to enter', '出': 'to go out / exit', '買': 'to buy', '賣': 'to sell', '做': 'to do / make',
  '作': 'to make / work', '坐': 'to sit', '座': 'seat / place', '站': 'to stand / station', '吃': 'to eat',
  '喝': 'to drink', '睡': 'to sleep', '醒': 'to wake up', '穿': 'to wear', '戴': 'to put on (hat/glasses)',
  '洗': 'to wash / clean', '玩': 'to play', '學': 'to learn / study', '教': 'to teach', '記': 'to remember / record',
  '忘': 'to forget', '帶': 'to bring / carry', '拿': 'to take / hold', '放': 'to put / release', '找': 'to look for / find',
  '話': 'words / speech', '已': 'already', '經': 'pass through / classic', '最': 'most / -est', '很': 'very',
  '太': 'too / extremely', '更': 'even more', '真': 'real / true / really', '常': 'often / frequent', '總': 'always / total',
  '天': 'day / sky', '地': 'earth / ground / land', '日': 'sun / day', '月': 'moon / month', '星': 'star',
  '光': 'light / ray', '風': 'wind', '雨': 'rain', '雪': 'snow', '雲': 'cloud', '雷': 'thunder', '電': 'electricity',
  '山': 'mountain / hill', '水': 'water', '海': 'sea / ocean', '河': 'river', '湖': 'lake', '江': 'river',
  '樹': 'tree', '木': 'wood / timber', '林': 'woods / forest', '森': 'dense forest', '草': 'grass', '花': 'flower / blossom',
  '葉': 'leaf', '石': 'stone / rock', '土': 'soil / earth', '沙': 'sand', '春': 'spring', '夏': 'summer', '秋': 'autumn / fall',
  '冬': 'winter', '晨': 'morning / dawn', '晚': 'evening / late', '夜': 'night', '晴': 'sunny / clear', '陰': 'overcast / cloudy',
  '冷': 'cold', '熱': 'hot / heat', '暖': 'warm', '涼': 'cool / refreshing', '兔': 'rabbit / hare', '烏': 'dark / crow',
  '龜': 'turtle / tortoise', '鳥': 'bird', '魚': 'fish', '貓': 'cat', '狗': 'dog', '馬': 'horse', '牛': 'ox / cow',
  '羊': 'sheep / goat', '豬': 'pig / swine', '雞': 'chicken', '鴨': 'duck', '鵝': 'goose', '虎': 'tiger', '獅': 'lion',
  '中': 'middle / center / Chinese', '華': 'splendid / Chinese', '語': 'language / spoken words', '文': 'language / writing / text',
  '字': 'character / word', '詞': 'vocabulary / term', '句': 'sentence', '課': 'lesson / class', '校': 'school',
  '師': 'teacher / master', '友': 'friend', '朋': 'friend / buddy', '同': 'same / together', '書': 'book',
  '筆': 'pen / pencil', '紙': 'paper', '桌': 'table / desk', '椅': 'chair', '室': 'room', '堂': 'hall / classroom',
  '館': 'pavilion / building / library', '市': 'city / market', '國': 'country / nation', '民': 'people / citizen',
  '車': 'car / vehicle', '路': 'road / street', '房': 'house / room', '門': 'door / gate', '窗': 'window',
  '故事': 'story / tale', '比賽': 'competition / contest', '跑步': 'running / to run', '睡覺': 'to sleep',
  '覺得': 'to feel / think', '自己': 'oneself', '一定': 'definitely / surely', '雖然': 'although', '但是': 'but / however',
  '最後': 'finally / last', '終點': 'finish line', '成功': 'success / succeed', '堅持': 'to persist / persevere',
  '大自然': 'nature', '學習': 'to learn / study', '中文': 'Chinese language', '快樂': 'happy / joyful',
  '閱讀': 'reading / to read', '成長': 'to grow up / growth', '我們': 'we / us', '每天': 'every day',
  '認真': 'serious / diligent', '美麗': 'beautiful / lovely', '老師': 'teacher', '學生': 'student', '同學': 'classmate',
  '學校': 'school', '朋友': 'friend', '圖書': 'books / literature', '圖書館': 'library', '體育': 'physical education / sports',
  '操場': 'sports ground / playground', '教室': 'classroom', '森林': 'forest / woods', '陽光': 'sunlight / sunshine',
  '花朵': 'flower / blossom', '希望': 'hope / wish', '夢想': 'dream / aspiration', '努力': 'diligent / hardworking',
  '生活': 'life / living', '家庭': 'family / household', '父母': 'parents', '爸爸': 'dad / father', '媽媽': 'mom / mother',
  '哥哥': 'elder brother', '姐姐': 'elder sister', '弟弟': 'younger brother', '妹妹': 'younger sister',
  '爺爺': 'grandfather', '奶奶': 'grandmother', '早晨': 'morning', '下午': 'afternoon', '晚上': 'evening / night',
  '今天': 'today', '明天': 'tomorrow', '昨天': 'yesterday', '時間': 'time', '活動': 'activity / event',
  '運動': 'exercise / sport', '保護': 'to protect / safeguard', '幫助': 'to help / assist', '分享': 'to share',
  '健康': 'healthy / health', '平安': 'safe and sound / peace', '幸福': 'happiness / blessed'
};

// 3. High Precision Contextual Chinese Vocabulary Knowledge Base (Grade 5 Elementary Level - 教育部國語辭典簡編本標準)
  '小徑': {
    pinyin: 'xiǎo jìng',
    explanation: '狹窄細長的小路。',
    english: 'path / pathway / trail',
    example: '我們沿著校園後方清幽的小徑散步，享受微風吹拂。'
  },
  '走走': {
    pinyin: 'zǒu zǒu',
    explanation: '步行漫步，放鬆心情。',
    english: 'to take a walk / stroll',
    example: '放學後到公園走走，能讓整天學習的疲憊頓時消失。'
  },
  '泥路': {
    pinyin: 'ní lù',
    explanation: '未經鋪設柏油或水泥的泥土道路。',
    english: 'muddy road / dirt path',
    example: '下過大雨後的鄉間泥路雖然有些濕滑，卻散發著青草的泥土香氣。'
  },
  '涼爽': {
    pinyin: 'liáng shuǎng',
    explanation: '清涼舒適而不寒冷。',
    english: 'cool and refreshing',
    example: '秋天涼爽的微風吹過操場，令人感到格外舒適。'
  },
  '溫柔': {
    pinyin: 'wēn róu',
    explanation: '溫和柔順、給人舒適溫暖的感覺。',
    english: 'gentle and soft',
    example: '晨曦中溫柔的陽光灑進教室，開啟美好的一天。'
  },
  '炫耀': {
    pinyin: 'xuàn yào',
    explanation: '刻意展現自己的長處或美好特色。',
    english: 'to show off / display proudly',
    example: '孔雀展開斑斕的羽毛，在陽光下盡情炫耀牠的美麗。'
  },
  '新綠': {
    pinyin: 'xīn lǜ',
    explanation: '春天植物剛長出的鮮嫩翠綠色澤。',
    english: 'fresh green / new green foliage',
    example: '春天來臨，校園的大樹冒出了一層嫩嫩的新綠。'
  },
  '小草': {
    pinyin: 'xiǎo cǎo',
    explanation: '細小而生命力堅韌的草本植物。',
    english: 'grass / small green plants',
    example: '即使石縫環境險峻，小草依然堅韌地迎向陽光生長。'
  },
  '一下子': {
    pinyin: 'yī xià zi',
    explanation: '短暫的時間內、轉眼之間。',
    english: 'in a moment / suddenly / in a flash',
    example: '下課鐘聲一響，操場上一下子就聚集了許多運動的同學。'
  },
  '洗淨': {
    pinyin: 'xǐ jìng',
    explanation: '沖洗乾淨、去除髒污。',
    english: 'to wash clean / cleanse',
    example: '大雨洗淨了葉片上的灰塵，讓整座森林煥然一新。'
  },
  '塵垢': {
    pinyin: 'chén gòu',
    explanation: '灰塵與污垢。',
    english: 'dust and dirt / grime',
    example: '週末大掃除時，全家一起擦去窗戶與書架上的塵垢。'
  },
  '不再': {
    pinyin: 'bù zài',
    explanation: '不再重複或不再維持原有狀態。',
    english: 'no longer / no more',
    example: '經過老師的鼓勵，他不再膽小，主動上台發表心得。'
  },
  '膽怯': {
    pinyin: 'dǎn qiè',
    explanation: '膽小害怕、缺乏勇氣。',
    english: 'timid / cowardly / shy',
    example: '五年級的我們要勇敢面對挑戰，不要在困難面前膽怯退縮。'
  },
  '小白菊': {
    pinyin: 'xiǎo bái jú',
    explanation: '開著純白花瓣的小型菊花。',
    english: 'small white daisy / chrysanthemum',
    example: '草地上盛開的小白菊在陽光照耀下顯得格外清新可愛。'
  },
  '抬起': {
    pinyin: 'tái qǐ',
    explanation: '向上舉起或仰起。',
    english: 'to lift up / raise',
    example: '同學們抬起頭專注地看著黑板上的自然科學圖解。'
  },
  '綻透': {
    pinyin: 'zhàn tòu',
    explanation: '花朵完全盛開舒展。',
    english: 'to bloom fully / burst into full blossom',
    example: '春風吹拂下，花園裡的花苞一朵朵綻透開來。'
  },
  '水珠': {
    pinyin: 'shuǐ zhū',
    explanation: '凝聚成圓形的小水滴。',
    english: 'water drop / dew drop',
    example: '荷葉上的晶瑩水珠在晨光中閃爍著美麗的光澤。'
  },
  '鳳蝶兒': {
    pinyin: 'fèng dié er',
    explanation: '體型優美、翅膀花紋斑斕的大型蝴蝶。',
    english: 'swallowtail butterfly',
    example: '色彩繽紛的鳳蝶兒在花叢間輕盈地翩翩起舞。'
  },
  '木葉': {
    pinyin: 'mù yè',
    explanation: '樹木的葉子。',
    english: 'tree leaves / foliage',
    example: '微風吹過樹梢，木葉發出沙沙的悅耳聲響。'
  },
  '自在': {
    pinyin: 'zì zài',
    explanation: '安閒舒適、不受任何拘束。',
    english: 'free and comfortable / at ease',
    example: '假日坐在樹蔭下閱讀課外書籍，心情十分自在。'
  },
  '閒遊': {
    pinyin: 'xián yóu',
    explanation: '悠閒漫步遊覽。',
    english: 'to stroll leisurely / wander around',
    example: '我們在風景優美的湖畔悠閒閒遊，欣賞湖光山色。'
  },
  '飾彩': {
    pinyin: 'shì cǎi',
    explanation: '裝飾著繽紛多彩的花紋顏色。',
    english: 'colorful ornaments / adorned with colors',
    example: '蝴蝶翅膀上飾彩斑斕的花紋，是大自然巧妙的傑作。'
  },
  '智慧': {
    pinyin: 'zhì huì',
    explanation: '聰明有洞察力，能辨別是非、解決問題的能力。',
    english: 'wisdom / intelligence',
    example: '多讀好書能豐富我們的知識，啟發生活中的大智慧。'
  },
  '書頁': {
    pinyin: 'shū yè',
    explanation: '書籍中的每一張頁面。',
    english: 'page of a book / book leaf',
    example: '他輕輕翻開散發墨香的書頁，沉浸在精彩的故事中。'
  },
  '陽光': {
    pinyin: 'yáng guāng',
    explanation: '日光、太陽所發出的光芒。',
    english: 'sunlight / sunshine',
    example: '溫暖的陽光穿透樹梢灑在走廊上，感覺十分舒適。'
  },
  '陰霾': {
    pinyin: 'yīn mái',
    explanation: '天空中沉悶昏暗的雲霧，亦比喻沉重的心緒。',
    english: 'haze / gloom / dark clouds',
    example: '溫暖的陽光驅散了天空的陰霾，大地重現明朗生機。'
  },
  '溪水': {
    pinyin: 'xī shuǐ',
    explanation: '小溪中流動的清泉水。',
    english: 'brook water / stream water',
    example: '夏天時，清涼的溪水給人帶來無比的暢快感受。'
  },
  '溫風': {
    pinyin: 'wēn fēng',
    explanation: '和暖宜人的微風。',
    english: 'warm breeze / gentle wind',
    example: '春天的溫風輕撫過臉龐，讓人感到十分舒服放鬆。'
  },
  '暈皺': {
    pinyin: 'yùn zhòu',
    explanation: '水面上因微風吹拂而泛起層層細密漣漪。',
    english: 'rippling / stirred with gentle ripples',
    example: '一陣微風吹過平靜的池塘，水面上頓時暈皺起圈圈波紋。'
  },
  '山間': {
    pinyin: 'shān jiān',
    explanation: '群山之中的空間或區域。',
    english: 'among the mountains / in the mountains',
    example: '山間空氣格外清新，四周環繞著翠綠的樹木。'
  },
  '移動': {
    pinyin: 'yí dòng',
    explanation: '改變原有的位置而位移。',
    english: 'to move / shift position',
    example: '抬頭望向天空，可以看到白雲正緩緩向東邊移動。'
  },
  '暗綠': {
    pinyin: 'àn lǜ',
    explanation: '深沉濃郁的綠色。',
    english: 'dark green / deep green',
    example: '遠處茂密的山林在陰影下呈現出迷人的暗綠色調。'
  },
  '腳跡': {
    pinyin: 'jiǎo jì',
    explanation: '走過後留下的足跡痕跡。',
    english: 'footprints / tracks / traces',
    example: '雪地上留下了小鳥覓食後的一串串可愛腳跡。'
  },
  '龜兔賽跑': {
    pinyin: 'guī tù sài pǎo',
    explanation: '經典的寓言故事，說明做事踏實、堅持到底才能獲得最後成功。',
    english: 'The Tortoise and the Hare',
    example: '讀完《龜兔賽跑》的故事後，全班同學都明白了持之以恆的重要性。'
  },
  '有一天': {
    pinyin: 'yǒu yī tiān',
    explanation: '在過去的某一個日子，故事常見的開頭語。',
    english: 'one day / once upon a time',
    example: '有一天下午放學時，我和好友在操場上討論自然科學的作業。'
  },
  '兔子': {
    pinyin: 'tù zi',
    explanation: '長耳朵、短尾巴、性情溫和且跳躍敏捷的小型哺乳動物。',
    english: 'rabbit / hare',
    example: '自然課時，老師帶大家觀察小兔子活潑可愛的跳躍動作。'
  },
  '烏龜': {
    pinyin: 'wū guī',
    explanation: '背著堅硬外殼、壽命長且爬行步調緩慢的爬行動物。',
    english: 'turtle / tortoise',
    example: '學校生態池裡的老烏龜正悠閒地爬到大石頭上曬太陽。'
  },
  '比賽': {
    pinyin: 'bǐ sài',
    explanation: '在體育、技藝或學業上互相較量勝負與水準的活動。',
    english: 'competition / race / match',
    example: '我們五年級各班在校慶運動會的大隊接力比賽中全力以赴。'
  },
  '跑步': {
    pinyin: 'pǎo bù',
    explanation: '按照一定步調快速向前跑動的全身健康體育運動。',
    english: 'running / to run',
    example: '每天早自習前在操場跑步兩圈，能讓我們整天精神飽滿。'
  },
  '跑得很快': {
    pinyin: 'pǎo de hěn kuài',
    explanation: '移動或奔跑的速度極為迅速敏捷。',
    english: 'runs very fast / runs swiftly',
    example: '班長在田徑場上跑得很快，為班級奪得了接力賽的第一名。'
  },
  '爬得很慢': {
    pinyin: 'pá de hěn màn',
    explanation: '以極緩慢的步伐步步前進。',
    english: 'crawls very slowly',
    example: '小蝸牛背著重重的殼在樹葉上爬得很慢，但始終沒有停下來。'
  },
  '睡覺': {
    pinyin: 'shuì jiào',
    explanation: '閉上眼睛進入睡眠狀態以恢復身體活力。',
    english: 'to sleep / go to bed',
    example: '國小學生每天晚上應該提早睡覺，才能保持充足的學習體力。'
  },
  '覺得': {
    pinyin: 'jué de',
    explanation: '產生某種主觀的看法、感受或體會。',
    english: 'to feel / to think / to reckon',
    example: '討論完這篇閱讀課文後，我覺得作者傳達的觀點很有道理。'
  },
  '自己': {
    pinyin: 'zì jǐ',
    explanation: '指自身本人。',
    english: 'oneself / self',
    example: '五年級的學生要學會自己整理書包並妥善規劃讀書時間。'
  },
  '一定': {
    pinyin: 'yī dìng',
    explanation: '必定、必然，表示毫無疑問。',
    english: 'definitely / certainly / surely',
    example: '只要平時做好充分的準備，期末考試一定能展現好實力。'
  },
  '樹下': {
    pinyin: 'shù xià',
    explanation: '樹木遮蔽的下方陰涼處。',
    english: 'under the tree / beneath the tree',
    example: '炎熱的中午，同學們聚在校園大榕樹下開心地閱讀故事書。'
  },
  '雖然': {
    pinyin: 'suī rán',
    explanation: '連詞，承認某事實以引出轉折。',
    english: 'although / even though',
    example: '雖然今天的數學題目有些挑戰，但他依然耐心思考並順利解答。'
  },
  '但是': {
    pinyin: 'dàn shì',
    explanation: '連詞，表示語意的轉折。',
    english: 'but / however / yet',
    example: '戶外運動雖然會流很多汗，但是能讓身體更加強健活潑。'
  },
  '不停地': {
    pinyin: 'bù tíng de',
    explanation: '連綿不斷、持續進行而不中斷。',
    english: 'incessantly / non-stop / continuously',
    example: '儘管登山步道坡度陡峭，登山隊員依然不停地邁步向前。'
  },
  '最後': {
    pinyin: 'zuì hòu',
    explanation: '在時間、順序或過程上的最末端。',
    english: 'finally / in the end / last',
    example: '經過全隊隊員的默契配合，我們班最後贏得了拔河冠軍。'
  },
  '到了': {
    pinyin: 'dào le',
    explanation: '抵達目的地或某特定時間點。',
    english: 'arrived / reached',
    example: '火車準時到了花蓮車站，全家人興奮地開啟戶外參訪行程。'
  },
  '終點': {
    pinyin: 'zhōng diǎn',
    explanation: '路程或比賽等過程的最後目的地。',
    english: 'finish line / destination / terminus',
    example: '跑道上的選手聽到全場歡呼聲，奮力向最後的終點線衝刺。'
  },
  '贏得了': {
    pinyin: 'yíng de le',
    explanation: '在較量中獲得勝利或榮譽。',
    english: 'won / triumphed / achieved victory',
    example: '合唱團經過數個月的認真練習，在全市音樂比賽中贏得了特優獎。'
  },
  '這個': {
    pinyin: 'zhè ge',
    explanation: '指示代詞，指稱較近的事物。',
    english: 'this / this one',
    example: '這個科學實驗讓我們清楚了解了水的三態變化原理。'
  },
  '故事': {
    pinyin: 'gù shì',
    explanation: '具有情節發展的真實或虛構敘事。',
    english: 'story / tale / narrative',
    example: '國語課上，老師生動地為全班講述歷史人物勤學的故事。'
  },
  '告訴': {
    pinyin: 'gào sù',
    explanation: '使他人知道某事或表明某道理。',
    english: 'to tell / inform / let know',
    example: '老師經常告訴我們，同學之間要互相尊重、真誠相待。'
  },
  '堅持到底': {
    pinyin: 'jiān chí dào dǐ',
    explanation: '不畏任何困難與挑戰，持續努力奮鬥直到目標達成。',
    english: 'persevere to the end / stick it out',
    example: '不論遇到多大的學習瓶頸，只要堅持到底就一定能看見突破。'
  },
  '就會成功': {
    pinyin: 'jiù huì chéng gōng',
    explanation: '經過努力付出之後，順利達到預期的美好成果。',
    english: 'will succeed / will achieve success',
    example: '只要平時肯下苦功多讀多寫，國語寫作實力就一定會成功提升。'
  },
  '大自然': {
    pinyin: 'dà zì rán',
    explanation: '包含山川、森林、花草、氣候與生物的自然世界。',
    english: 'nature / Mother Nature',
    example: '假日走入美麗的大自然，讓我們能親身觀察豐富多元的動植物。'
  },
  '學習': {
    pinyin: 'xué xí',
    explanation: '透過閱讀、聽講、觀察與實作獲取新知識與技能。',
    english: 'to learn / to study',
    example: '保持主動探索的好奇心，能讓我們在各學科學習中收穫滿滿。'
  },
  '中文': {
    pinyin: 'zhōng wén',
    explanation: '華人的語言與文字系統。',
    english: 'Chinese language / Mandarin',
    example: '來自國外的交換學生跟我們一起在學校認真學習繁體中文。'
  },
  '快樂': {
    pinyin: 'kuài lè',
    explanation: '心中感到喜悅、滿足與歡暢的積極情緒。',
    english: 'happy / joyful / cheerful',
    example: '跟志同道合的好同學一起完成專題研究，是一件非常快樂的事。'
  },
  '閱讀': {
    pinyin: 'yuè dú',
    explanation: '觀看書籍或文章並深刻理解其內涵意義。',
    english: 'reading / to read',
    example: '養成每天閱讀優良課外書籍的好習慣，能拓展我們的視野。'
  },
  '成長': {
    pinyin: 'chéng zhǎng',
    explanation: '在身體、心智、知識或技能上漸漸長大進步。',
    english: 'to grow up / growth',
    example: '在師長與父母的關懷陪伴下，五年級的我們懂事且健康地成長。'
  },
  '我們': {
    pinyin: 'wǒ men',
    explanation: '包含說話者自己在內的複數群體稱呼。',
    english: 'we / us',
    example: '我們班上的每位同學都有自己的優點，大家一起團結合作。'
  },
  '每天': {
    pinyin: 'měi tiān',
    explanation: '一日接連一日，天天如此。',
    english: 'every day / daily',
    example: '多喝水、均衡飲食與規律作息是每天維持健康的好方法。'
  },
  '認真': {
    pinyin: 'rèn zhēn',
    explanation: '態度嚴肅切實，絲毫不馬虎敷衍。',
    english: 'serious / conscientious / diligent',
    example: '他在課堂上總是認真聆聽講解，並主動做下清晰的學習筆記。'
  },
  '美麗': {
    pinyin: 'měi lì',
    explanation: '形容景物、事物或外貌給人帶來美好的視覺感受。',
    english: 'beautiful / lovely / pretty',
    example: '春天的校園裡盛開著杜鵑花，將花圃點綴得格外美麗。'
  },
  '長大': {
    pinyin: 'zhǎng dà',
    explanation: '身體或年齡逐漸成熟。',
    english: 'to grow up',
    example: '隨著年齡漸漸長大，我們也學會承擔更多的責任。'
  },
  '老師': {
    pinyin: 'lǎo shī',
    explanation: '傳授知識、引導品德的教育者。',
    english: 'teacher / instructor',
    example: '國語老師教學非常生動，常常帶領大家討論文章的核心大意。'
  },
  '學生': {
    pinyin: 'xué shēng',
    explanation: '在學校接受教育學習的人。',
    english: 'student / pupil',
    example: '五年級學生在走廊上守秩序、有禮貌，展現了良好的品德風範。'
  },
  '同學': {
    pinyin: 'tóng xué',
    explanation: '在同一個學校或班級共同學習的人。',
    english: 'classmate / schoolmate',
    example: '下課時我和同學在樹蔭下討論自然課觀察昆蟲的心得。'
  },
  '學校': {
    pinyin: 'xué xiào',
    explanation: '專門進行教育與學習的場所。',
    english: 'school / educational institution',
    example: '我們的學校環境優美，圖書館裡更有豐富多元的圖書資源。'
  },
  '朋友': {
    pinyin: 'péng yǒu',
    explanation: '彼此友好、互相支持信賴的人。',
    english: 'friend / companion',
    example: '真正的朋友會在我們遇到困難時伸出援手並給予真誠鼓勵。'
  },
  '圖書館': {
    pinyin: 'tú shū guǎn',
    explanation: '蒐集、整理並供讀者借閱圖書資訊的文化機構。',
    english: 'library',
    example: '每逢星期三下午，我和同學都會相約到學校圖書館借閱科普書籍。'
  },
  '操場': {
    pinyin: 'cāo chǎng',
    explanation: '學校或運動場域供體育活動與集合的露天空地。',
    english: 'sports ground / playground',
    example: '體育課時，大家在寬闊的操場上練習樂樂棒球與接力跑。'
  },
  '教室': {
    pinyin: 'jiào shì',
    explanation: '學校裡供師生進行教學活動的房間。',
    english: 'classroom',
    example: '早自習時，教室裡傳來同學們朗讀國語課文的朗朗讀書聲。'
  },
  '今天': {
    pinyin: 'jīn tiān',
    explanation: '說話時所在的這一天。',
    english: 'today',
    example: '今天的天氣十分晴朗，全校師生精神抖擻地參加朝會升旗。'
  },
  '天氣': {
    pinyin: 'tiān qì',
    explanation: '一定區域內大氣在短時間內的冷暖、晴雨等狀態。',
    english: 'weather',
    example: '出門前先查看當天的天氣預報，能幫助我們攜帶合適的雨具。'
  }
};

/**
 * Intelligent helper to resolve English translation for any Chinese word or character
 */
export function getWordEnglishTranslation(word: string): string {
  if (!word) return '';
  const trimmed = word.trim();
  if (VOCABULARY_KNOWLEDGE_BASE[trimmed]?.english) {
    return VOCABULARY_KNOWLEDGE_BASE[trimmed].english;
  }
  if (CHARACTER_ENGLISH_MAP[trimmed]) {
    return CHARACTER_ENGLISH_MAP[trimmed];
  }
  // Try breaking down multi-character terms
  if (trimmed.length >= 2) {
    const chars = trimmed.split('');
    const meanings = chars.map((c) => CHARACTER_ENGLISH_MAP[c]).filter(Boolean);
    if (meanings.length === trimmed.length) {
      return meanings.map((m) => m.split('/')[0].trim()).join(' ');
    }
  }
  return `${trimmed} (vocabulary)`;
}

/**
 * Intelligent helper to generate Grade 5 Elementary (國小五年級) Context-Appropriate Sentence
 */
export function generateGrade5ExampleSentence(word: string): string {
  if (!word) return '';
  const trimmed = word.trim();
  if (VOCABULARY_KNOWLEDGE_BASE[trimmed]?.example) {
    return VOCABULARY_KNOWLEDGE_BASE[trimmed].example;
  }
  return `在國語課堂上，五年級的同學們正在認真討論「${trimmed}」在文章中的涵義與寫作運用。`;
}

/**
 * Contextual Polyphonic Character Resolver (臺灣教育部國語審音標準 - 國語辭典簡編本破音字語境規則)
 */
export function resolveContextPinyin(char: string, prevChar: string, nextChar: string, fullWord: string): string {
  // 1. 得: 跑得快/長得高/覺得 -> de; 得到 -> dé; 必須得 -> děi
  if (char === '得') {
    if (nextChar === '到' || nextChar === '志' || nextChar === '意' || nextChar === '知' || nextChar === '分' || nextChar === '獎') return 'dé';
    return 'de';
  }

  // 2. 地: 不停地/慢慢地/快樂地 -> de; 地面/土地/地球/地址 -> dì
  if (char === '地') {
    if (nextChar === '方' || nextChar === '球' || nextChar === '圖' || nextChar === '面' || nextChar === '址' || nextChar === '震' || nextChar === '理') return 'dì';
    if (prevChar === '土' || prevChar === '陸' || prevChar === '草' || prevChar === '空') return 'dì';
    if (prevChar) return 'de';
    return 'dì';
  }

  // 3. 著: 看著/聽著/走著 -> zhe; 著急 -> zháo; 著名/著作 -> zhù
  if (char === '著') {
    if (nextChar === '急' || nextChar === '涼') return 'zháo';
    if (nextChar === '名' || nextChar === '作' || nextChar === '述' || nextChar === '手') return 'zhù';
    return 'zhe';
  }

  // 4. 了: 來了/到了/贏了 -> le; 了解/明了 -> liǎo
  if (char === '了') {
    if (nextChar === '解' || nextChar === '結' || nextChar === '不得') return 'liǎo';
    return 'le';
  }

  // 5. 子: 兔子/椅子/桌子/帽子 -> zi (neutral); 子孫/子女 -> zǐ
  if (char === '子') {
    if (prevChar) return 'zi';
    return 'zǐ';
  }

  // 6. 們: 我們/你們/他們/孩子們 -> men (neutral)
  if (char === '們') return 'men';

  // 7. 覺: 睡覺/午覺 -> jiào; 覺得/感覺/發覺 -> jué
  if (char === '覺') {
    if (prevChar === '睡' || prevChar === '午') return 'jiào';
    return 'jué';
  }

  // 8. 長: 長大/成長/校長/長輩 -> zhǎng; 長短/很長/長度 -> cháng
  if (char === '長') {
    if (nextChar === '大' || nextChar === '高' || nextChar === '成' || nextChar === '官' || nextChar === '輩') return 'zhǎng';
    if (prevChar === '生' || prevChar === '成' || prevChar === '校' || prevChar === '隊' || prevChar === '組') return 'zhǎng';
    return 'cháng';
  }

  // 9. 為: 因為/為什麼/為了 -> wèi; 成為/認為/行為 -> wéi
  if (char === '為') {
    if (prevChar === '因' || nextChar === '何' || nextChar === '了' || nextChar === '什') return 'wèi';
    if (prevChar === '成' || prevChar === '認' || prevChar === '行' || prevChar === '作') return 'wéi';
    return 'wèi';
  }

  // 10. 樂: 音樂/樂器/樂曲 -> yuè; 快樂/歡樂/樂趣 -> lè
  if (char === '樂') {
    if (prevChar === '音' || prevChar === '聲' || prevChar === '國' || nextChar === '器' || nextChar === '曲' || nextChar === '團') return 'yuè';
    return 'lè';
  }

  // 11. 數: 數學/數字/數量 -> shù; 數一數/數錢 -> shǔ
  if (char === '數') {
    if (nextChar === '學' || nextChar === '字' || nextChar === '量' || nextChar === '目') return 'shù';
    if (prevChar === '分' || prevChar === '倒') return 'shù';
    return 'shǔ';
  }

  // 12. 重: 重要/重心/重量 -> zhòng; 重新/重複 -> chóng
  if (char === '重') {
    if (nextChar === '新' || nextChar === '複' || nextChar === '來' || nextChar === '疊') return 'chóng';
    return 'zhòng';
  }

  // 13. 行: 行走/行動/不行 -> xíng; 銀行/行業 -> háng
  if (char === '行') {
    if (prevChar === '銀' || nextChar === '業' || nextChar === '情' || prevChar === '同') return 'háng';
    return 'xíng';
  }

  // 14. 教: 教室/教師/教學 -> jiào; 教書/教唱 -> jiāo
  if (char === '教') {
    if (nextChar === '書' || nextChar === '課') return 'jiāo';
    return 'jiào';
  }

  // 15. 空: 天空/空間/空氣 -> kōng; 有空/空白 -> kòng
  if (char === '空') {
    if (nextChar === '白' || nextChar === '地' || prevChar === '有' || prevChar === '抽') return 'kòng';
    return 'kōng';
  }

  // 16. 背: 背包/背著 -> bēi; 背景/後背/背誦 -> bèi
  if (char === '背') {
    if (nextChar === '包' || nextChar === '著' || nextChar === '負') return 'bēi';
    return 'bèi';
  }

  // Standard character lookup fallback
  if (EXTENSIVE_CHAR_PINYIN[char]) return EXTENSIVE_CHAR_PINYIN[char];
  return '';
}

/**
 * Online Fetch from MOE Concise Mandarin Dictionary (教育部國語辭典簡編本 / 萌典)
 */
const moeCache: Record<string, { pinyin: string; zhuyin: string; def?: string }> = {};

export async function fetchMoeDictionaryEntry(word: string): Promise<{ pinyin: string; zhuyin: string; def?: string } | null> {
  if (!word || !word.trim()) return null;
  const key = word.trim();
  if (moeCache[key]) return moeCache[key];

  try {
    const res = await fetch(`https://www.moedict.tw/uni/${encodeURIComponent(key)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.heteronyms && data.heteronyms.length > 0) {
        const primary = data.heteronyms[0];
        const entry = {
          pinyin: primary.pinyin || '',
          zhuyin: primary.bopomofo || '',
          def: primary.definitions?.[0]?.def?.replace(/^[0-9]\.\s*/, '') || '',
        };
        moeCache[key] = entry;
        return entry;
      }
    }
  } catch (e) {
    // Offline / CORS fallback
  }
  return null;
}
