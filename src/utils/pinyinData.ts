/**
 * Comprehensive Chinese Character Pinyin & Vocabulary Knowledge Database
 * Provides instant tone-marked Pinyin, definitions, English translations, and example sentences.
 */

export const EXTENSIVE_CHAR_PINYIN: Record<string, string> = {
  // Common pronouns & particles
  '我': 'wǒ', '你': 'nǐ', '妳': 'nǐ', '他': 'tā', '她': 'tā', '它': 'tā', '們': 'men',
  '的': 'de', '了': 'le', '在': 'zài', '是': 'shì', '有': 'yǒu', '和': 'hé', '就': 'jiù',
  '不': 'bù', '人': 'rén', '這': 'zhè', '個': 'gè', '上': 'shàng', '也': 'yě', '到': 'dào',
  '說': 'shuō', '要': 'yào', '去': 'qù', '妳': 'nǐ', '會': 'huì', '著': 'zhe', '沒': 'méi',
  '看': 'kàn', '好': 'hǎo', '自': 'zì', '這': 'zhè', '那': 'nà', '後': 'hòu', '能': 'néng',
  '對': 'duì', '下': 'xià', '過': 'guò', '得': 'de', '裡': 'lǐ', '道': 'dào', '麼': 'me',
  '起': 'qǐ', '來': 'lái', '都': 'dōu', '他': 'tā', '個': 'gè', '想': 'xiǎng', '生': 'shēng',
  '家': 'jiā', '可': 'kě', '如': 'rú', '但': 'dàn', '因': 'yīn', '為': 'wèi', '只': 'zhǐ',
  '從': 'cóng', '把': 'bǎ', '被': 'bèi', '給': 'gěi', '問': 'wèn', '答': 'dá', '聽': 'tīng',
  '寫': 'xiě', '讀': 'dú', '走': 'zǒu', '跑': 'pǎo', '跳': 'tiào', '爬': 'pá', '飛': 'fēi',
  '游': 'yóu', '開': 'kāi', '關': 'guān', '進': 'jìn', '出': 'chū', '買': 'mǎi', '賣': 'mài',
  '做': 'zuò', '作': 'zuò', '坐': 'zuò', '座': 'zuò', '站': 'zhàn', '吃': 'chī', '喝': 'hē',
  '睡': 'shuì', '醒': 'xǐng', '穿': 'chuān', '戴': 'dài', '洗': 'xǐ', '玩': 'wán', '學': 'xué',
  '教': 'jiào', '記': 'jì', '忘': 'wàng', '帶': 'dài', '拿': 'ná', '放': 'fàng', '找': 'zhǎo',
  
  // Nature & Weather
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
  
  // School, Learning, Society
  '中': 'zhōng', '華': 'huá', '語': 'yǔ', '文': 'wén', '字': 'zì', '詞': 'cí', '句': 'jù',
  '課': 'kè', '校': 'xiào', '師': 'shī', '生': 'shēng', '友': 'yǒu', '朋': 'péng', '同': 'tóng',
  '書': 'shū', '筆': 'bǐ', '紙': 'zhǐ', '桌': 'zhuō', '椅': 'yǐ', '室': 'shì', '堂': 'táng',
  '園': 'yuán', '市': 'shì', '國': 'guó', '民': 'mín', '公': 'gōng', '車': 'chē', '路': 'lù',
  '房': 'fáng', '門': 'mén', '窗': 'chuāng', '燈': 'dēng', '鐘': 'zhōng', '表': 'biǎo',
  '故': 'gù', '事': 'shì', '比': 'bǐ', '賽': 'sài', '贏': 'yíng', '輸': 'shū', '終': 'zhōng',
  '點': 'diǎn', '第': 'dì', '始': 'shǐ', '結': 'jié', '果': 'guǒ', '成': 'chéng', '功': 'gōng',
  '堅': 'jiān', '持': 'chí', '到': 'dào', '底': 'dǐ', '努': 'nǔ', '力': 'lì', '練': 'liàn',
  '習': 'xí', '愛': 'ài', '喜': 'xǐ', '歡': 'huān', '樂': 'lè', '快': 'kuài', '慢': 'màn',
  '高': 'gāo', '矮': 'ǎi', '長': 'cháng', '短': 'duǎn', '大': 'dà', '小': 'xiǎo', '多': 'duō',
  '少': 'shǎo', '重': 'zhòng', '輕': 'qīng', '美': 'měi', '麗': 'lì', '真': 'zhēn', '假': 'jiǎ',
  '新': 'xīn', '舊': 'jiù', '早': 'zǎo', '晚': 'wǎn', '遠': 'yuǎn', '近': 'jìn', '深': 'shēn',
  '淺': 'qiǎn', '寬': 'kuān', '窄': 'zhǎi', '紅': 'hóng', '黃': 'huáng', '藍': 'lán', '綠': 'lǜ',
  '白': 'bái', '黑': 'hēi', '紫': 'zǐ', '橙': 'chéng', '金': 'jīn', '銀': 'yín',
  
  // Numbers
  '零': 'líng', '一': 'yī', '二': 'èr', '三': 'sān', '四': 'sì', '五': 'wǔ',
  '六': 'liù', '七': 'qī', '八': 'bā', '九': 'jiǔ', '十': 'shí', '百': 'bǎi',
  '千': 'qiān', '萬': 'wàn', '億': 'yì', '幾': 'jǐ', '第': 'dì', '雙': 'shuāng',
  
  // Body parts
  '頭': 'tóu', '眼': 'yǎn', '睛': 'jīng', '耳': 'ěr', '朵': 'duǒ', '鼻': 'bí', '子': 'zǐ',
  '口': 'kǒu', '嘴': 'zuǐ', '手': 'shǒu', '足': 'zú', '腳': 'jiǎo', '心': 'xīn', '身': 'shēn',
  '臉': 'liǎn', '背': 'bèi', '腹': 'fù', '腰': 'yāo', '指': 'zhǐ', '髮': 'fà',
  
  // Common verbs & emotions
  '認': 'rèn', '知': 'zhī', '懂': 'dǒng', '明': 'míng', '白': 'bái', '感': 'gǎn', '覺': 'jué',
  '覺': 'jiào', '謝': 'xiè', '請': 'qǐng', '祝': 'zhù', '賀': 'hè', '迎': 'yíng', '送': 'sòng',
  '幫': 'bāng', '助': 'zhù', '分': 'fēn', '享': 'xiǎng', '合': 'hé', '作': 'zuò', '護': 'hù',
  '保': 'bǎo', '惜': 'xī', '珍': 'zhēn', '安': 'ān', '全': 'quán', '平': 'píng', '和': 'hé',
  '健': 'jiàn', '康': 'kāng', '生': 'shēng', '長': 'zhǎng', '成': 'chéng', '創': 'chuàng',
  '造': 'zào', '改': 'gǎi', '變': 'biàn', '希': 'xī', '望': 'wàng', '願': 'yuàn', '夢': 'mèng'
};

export interface DictEntry {
  pinyin: string;
  explanation: string;
  english: string;
  example: string;
  examplePinyin: string;
}

export const VOCABULARY_KNOWLEDGE_BASE: Record<string, DictEntry> = {
  '龜兔賽跑': {
    pinyin: 'guī tù sài pǎo',
    explanation: '經典寓言故事，講述兔子與烏龜賽跑，烏龜憑藉堅持到底最終獲勝。',
    english: 'The Tortoise and the Hare',
    example: '《龜兔賽跑》告訴我們堅持不懈的重要性。',
    examplePinyin: '《 guī tù sài pǎo 》 gào sù wǒ men jiān chí bù xiè de zhòng yào xìng .'
  },
  '有一天': {
    pinyin: 'yǒu yī tiān',
    explanation: '在過去的某一個日子，故事常見的開頭語。',
    english: 'one day / once upon a time',
    example: '有一天，我和好朋友一起去動物園參觀。',
    examplePinyin: 'yǒu yī tiān , wǒ hé hǎo péng yǒu yī qǐ qù dòng wù yuán cān guān .'
  },
  '兔子': {
    pinyin: 'tù zi',
    explanation: '長耳朵、短尾巴、性情溫和且跳躍敏捷的小型哺乳動物。',
    english: 'rabbit / hare',
    example: '小白兔在草地上開心地吃著新鮮胡蘿蔔。',
    examplePinyin: 'xiǎo bái tù zài cǎo dì shàng kāi xīn de chī zhe xīn xiān hú luó bo .'
  },
  '烏龜': {
    pinyin: 'wū guī',
    explanation: '背著堅硬外殼、壽命長且爬行步調緩慢的爬行動物。',
    english: 'turtle / tortoise',
    example: '老烏龜在池塘邊曬著溫暖的太陽。',
    examplePinyin: 'lǎo wū guī zài chí táng biān shài zhe wēn nuǎn de tài yáng .'
  },
  '比賽': {
    pinyin: 'bǐ sài',
    explanation: '在體育、技藝或學業上互相較量勝負與水準的活動。',
    english: 'competition / race / match',
    example: '我們班在這次拔河比賽中獲得了第一名。',
    examplePinyin: 'wǒ men bān zài zhè cì bá hé bǐ sài zhōng huò dé le dì yī míng .'
  },
  '跑步': {
    pinyin: 'pǎo bù',
    explanation: '按照一定步調快速向前跑動的全身健康體育運動。',
    english: 'running / to run',
    example: '每天早晨在操場上跑步能鍛鍊強健體魄。',
    examplePinyin: 'měi tiān zǎo chén zài cāo chǎng shàng pǎo bù néng duàn liàn qiáng jiàn tǐ pò .'
  },
  '跑得很快': {
    pinyin: 'pǎo de hěn kuài',
    explanation: '移動或奔跑的速度極為迅速敏捷。',
    english: 'run very fast',
    example: '獵豹在草原上奔馳時跑得很快。',
    examplePinyin: 'liè bào zài cǎo yuán shàng bēn chí shí pǎo de hěn kuài .'
  },
  '爬得很慢': {
    pinyin: 'pá de hěn màn',
    explanation: '以極緩慢的步伐步步前進。',
    english: 'crawl / walk very slowly',
    example: '小蝸牛背著重重的殼在葉片上爬得很慢。',
    examplePinyin: 'xiǎo guō niú bèi zhe zhòng zhòng de ké zài yè piàn shàng pá de hěn màn .'
  },
  '睡覺': {
    pinyin: 'shuì jiào',
    explanation: '閉上眼睛進入睡眠狀態以恢復身體活力。',
    english: 'to sleep / go to bed',
    example: '充足的睡覺能讓我們精神充沛。',
    examplePinyin: 'chōng zú de shuì jiào néng ràng wǒ men jīng shén chōng pèi .'
  },
  '堅持到底': {
    pinyin: 'jiān chí dào dǐ',
    explanation: '不畏任何困難與挑戰，持續努力奮鬥直到目標達成。',
    english: 'persevere to the end / stick it out',
    example: '無論遇到多大困難，只要堅持到底就一定會看見希望。',
    examplePinyin: 'wú lùn yù dào duō dà kùn nán , zhǐ yào jiān chí dào dǐ jiù yī dìng huì kàn jiàn xī wàng .'
  },
  '就會成功': {
    pinyin: 'jiù huì chéng gōng',
    explanation: '經過努力付出之後，順利達到預期的美好成果。',
    english: 'will succeed',
    example: '只要肯下苦功認真練習，就一定會成功。',
    examplePinyin: 'zhǐ yào kěn xià kǔ gōng rèn zhēn liàn xí , jiù yī dìng huì chéng gōng .'
  },
  '大自然': {
    pinyin: 'dà zì rán',
    explanation: '包含山川、森林、花草、氣候與生物的自然世界。',
    english: 'nature / Mother Nature',
    example: '走向大自然讓我們心情感到放鬆與愉悅。',
    examplePinyin: 'zǒu xiàng dà zì rán ràng wǒ men xīn qíng gǎn dào fàng sōng yǔ yú yuè .'
  },
  '學習': {
    pinyin: 'xué xí',
    explanation: '透過閱讀、聽講、觀察與實作獲取新知識與技能。',
    english: 'to learn / to study',
    example: '保持好奇心能讓我們在學習中發現無限樂趣。',
    examplePinyin: 'bǎo chí hào qí xīn néng ràng wǒ men zài xué xí zhōng fā xiàn wú xiàn lè qù .'
  },
  '中文': {
    pinyin: 'zhōng wén',
    explanation: '華人的語言與文字系統。',
    english: 'Chinese language / Chinese',
    example: '全世界有許多外國朋友正在熱情學習中文。',
    examplePinyin: 'quán shì jiè yǒu xǔ duō wài guó péng yǒu zhèng zài rè qíng xué xí zhōng wén .'
  },
  '快樂': {
    pinyin: 'kuài lè',
    explanation: '心中感到喜悅、滿足與歡暢的積極情緒。',
    english: 'happy / joyful',
    example: '看到同學進步，老師露出了快樂的笑容。',
    examplePinyin: 'kàn dào tóng xué jìn bù , lǎo shī lù chū le kuài lè de xiào róng .'
  },
  '閱讀': {
    pinyin: 'yuè dú',
    explanation: '觀看書籍或文章並深刻理解其內涵意義。',
    english: 'reading / to read',
    example: '每天閱讀優良讀物能增廣見聞與智慧。',
    examplePinyin: 'měi tiān yuè dú yōu liáng dú wù néng zēng guǎng jiàn wén yǔ zhì huì .'
  },
  '成長': {
    pinyin: 'chéng zhǎng',
    explanation: '在身體、心智、知識或技能上漸漸長大進步。',
    english: 'to grow up / growth',
    example: '在師長關懷下，我們健康快樂地成長。',
    examplePinyin: 'zài shī zhǎng guān huái xià , wǒ men jiàn kāng kuài lè de chéng zhǎng .'
  },
  '我們': {
    pinyin: 'wǒ men',
    explanation: '包含說話者自己在內的複數群體稱呼。',
    english: 'we / us',
    example: '我們大家都是同甘共苦的好朋友。',
    examplePinyin: 'wǒ men dà jiā dōu shì tóng gān gòng kǔ de hǎo péng yǒu .'
  },
  '每天': {
    pinyin: 'měi tiān',
    explanation: '一日接連一日，天天如此。',
    english: 'every day / daily',
    example: '多喝水、早睡早起是每天的好習慣。',
    examplePinyin: 'duō hē shuǐ , zǎo shuì zǎo qǐ shì měi tiān de hǎo xí guàn .'
  },
  '認真': {
    pinyin: 'rèn zhēn',
    explanation: '態度嚴肅切實，絲毫不馬虎敷衍。',
    english: 'serious / diligent / earnest',
    example: '他在課堂上總是認真做筆記。',
    examplePinyin: 'tā zài kè táng shàng zǒng shì rèn zhēn zuò bǐ jì .'
  },
  '美麗': {
    pinyin: 'měi lì',
    explanation: '形容景物、事物或外貌給人帶來美好的視覺感受。',
    english: 'beautiful / pretty',
    example: '春天盛開的櫻花顯得格外美麗。',
    examplePinyin: 'chūn tiān shèng kāi de yīng huā xiǎn de gé wài měi lì .'
  }
};
