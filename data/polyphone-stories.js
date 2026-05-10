/**
 * 爱宝贝 AI识字 - 多音字专项学习绘本数据
 * 每本绘本包含4个多音字，展示其全部读音和用法
 * 
 * 数据结构说明：
 * - polyChars: 本册学习的多音字列表（每个字的所有读音，组词与字库一致）
 * - pages: 绘本页面，text中多音字用{字|拼音}格式标注读音
 *   注意：多音字必须以词组形式出现，确保TTS发音正确
 * - quiz: 辨音闯关题目（给句子选正确读音）
 */

var STORIES = [
  // ==================== PL1 入门级 ====================
  {
    id: 'poly_PL1_001',
    title: '小明长大记',
    level: 'PL1',
    levelName: '入门',
    category: '成长',
    stars: 1,
    totalChars: 145,
    readTime: 3,
    cover: '',
    newChars: ['长', '大', '好', '看'],
    polyChars: [
      {
        char: '长',
        readings: [
          { pinyin: 'cháng', meaning: '长度大、距离远', words: ['长城', '长江'], example: '万里长城真雄伟。' },
          { pinyin: 'zhǎng', meaning: '生长、长大', words: ['长大', '成长'], example: '小树长大了。' }
        ]
      },
      {
        char: '大',
        readings: [
          { pinyin: 'dà', meaning: '大小的大', words: ['大人', '大家'], example: '大家一起来。' },
          { pinyin: 'dài', meaning: '大夫（医生）', words: ['大夫', '士大夫'], example: '妈妈带我去看大夫。' }
        ]
      },
      {
        char: '好',
        readings: [
          { pinyin: 'hǎo', meaning: '好的、美好的', words: ['好人', '好看'], example: '这朵花真好看。' },
          { pinyin: 'hào', meaning: '爱好、喜欢', words: ['爱好', '好奇'], example: '弟弟很好奇。' }
        ]
      },
      {
        char: '看',
        readings: [
          { pinyin: 'kàn', meaning: '看见、观看', words: ['看书', '看见'], example: '我在看书。' },
          { pinyin: 'kān', meaning: '看守、照看', words: ['看守', '看门'], example: '小狗在看门。' }
        ]
      }
    ],
    pages: [
      {
        pageNum: 1,
        text: '小明是一个{好孩子|hǎo}，他最喜欢{看书|kàn}。',
        charPinyinMap: { '好': 'hǎo', '看': 'kàn' }
      },
      {
        pageNum: 2,
        text: '他{好奇|hào}地问妈妈："我什么时候才能{长高|zhǎng}{变大|dà}呢？"',
        charPinyinMap: { '好': 'hào', '长': 'zhǎng', '大': 'dà' }
      },
      {
        pageNum: 3,
        text: '妈妈笑着说："你看，{长城|cháng}那么雄伟，你也会一天天{长高|zhǎng}{变大|dà}的。"',
        charPinyinMap: { '长': 'cháng', '长': 'zhǎng', '大': 'dà' }
      },
      {
        pageNum: 4,
        text: '有一天，小明生病了。妈妈带他去医院看{大夫|dài}。',
        charPinyinMap: { '大': 'dài' }
      },
      {
        pageNum: 5,
        text: '回到家，小狗乖乖地{看门|kān}，小明躺在床上休息。',
        charPinyinMap: { '看': 'kān' }
      },
      {
        pageNum: 6,
        text: '过了几天，小明的病好了。他{看见|kàn}窗外的小树也{长高|zhǎng}了。',
        charPinyinMap: { '看': 'kàn', '长': 'zhǎng' }
      },
      {
        pageNum: 7,
        text: '小明开心地说："我也要像小树一样，快快{长高|zhǎng}{变大|dà}！"',
        charPinyinMap: { '长': 'zhǎng', '大': 'dà' }
      },
      {
        pageNum: 8,
        text: '{大家|dà}都夸小明是一个{好学|hào}的{好孩子|hǎo}。他一定会快快{长大|zhǎng}的！',
        charPinyinMap: { '大': 'dà', '好': 'hào', '好': 'hǎo', '长': 'zhǎng' }
      }
    ],
    quiz: [
      { sentence: '万里___城真雄伟。', targetChar: '长', options: ['cháng', 'zhǎng', 'dà', 'hǎo'], answer: 'cháng', voiceText: '万里什么城真雄伟。' },
      { sentence: '小树___大了。', targetChar: '长', options: ['cháng', 'zhǎng', 'dà', 'hǎo'], answer: 'zhǎng', voiceText: '小树什么大了。' },
      { sentence: '妈妈带我去看___夫。', targetChar: '大', options: ['dà', 'dài', 'cháng', 'hào'], answer: 'dài', voiceText: '妈妈带我去看什么夫。' },
      { sentence: '___家一起来。', targetChar: '大', options: ['dài', 'dà', 'cháng', 'hǎo'], answer: 'dà', voiceText: '什么家一起来。' },
      { sentence: '这朵花真___看。', targetChar: '好', options: ['hào', 'hǎo', 'dà', 'kàn'], answer: 'hǎo', voiceText: '这朵花真什么看。' },
      { sentence: '弟弟很___奇。', targetChar: '好', options: ['hǎo', 'hào', 'kàn', 'dà'], answer: 'hào', voiceText: '弟弟很什么奇。' },
      { sentence: '小狗在___门。', targetChar: '看', options: ['kàn', 'kān', 'hǎo', 'dà'], answer: 'kān', voiceText: '小狗在什么门。' },
      { sentence: '我在___书。', targetChar: '看', options: ['kān', 'kàn', 'hǎo', 'hào'], answer: 'kàn', voiceText: '我在什么书。' }
    ]
  },
  {
    id: 'poly_PL1_002',
    title: '校园欢乐多',
    level: 'PL1',
    levelName: '入门',
    category: '校园',
    stars: 1,
    totalChars: 155,
    readTime: 3,
    cover: '',
    newChars: ['乐', '只', '少', '中'],
    polyChars: [
      {
        char: '乐',
        readings: [
          { pinyin: 'lè', meaning: '快乐、高兴', words: ['快乐', '欢乐'], example: '我们玩得很快乐。' },
          { pinyin: 'yuè', meaning: '音乐', words: ['音乐', '乐器'], example: '我喜欢上音乐课。' }
        ]
      },
      {
        char: '只',
        readings: [
          { pinyin: 'zhī', meaning: '一只（量词）', words: ['一只', '只身'], example: '树上一只小鸟在唱歌。' },
          { pinyin: 'zhǐ', meaning: '只有、只是', words: ['只是', '只有'], example: '我只有一本书。' }
        ]
      },
      {
        char: '少',
        readings: [
          { pinyin: 'shǎo', meaning: '不多、数量小', words: ['多少', '少数'], example: '我的铅笔不多了。' },
          { pinyin: 'shào', meaning: '少年、年少', words: ['少年', '少女'], example: '他是少先队员。' }
        ]
      },
      {
        char: '中',
        readings: [
          { pinyin: 'zhōng', meaning: '中间、中国', words: ['中间', '中国'], example: '中午我们在学校吃饭。' },
          { pinyin: 'zhòng', meaning: '打中、猜中', words: ['打中', '中奖'], example: '我打中了靶子！' }
        ]
      }
    ],
    pages: [
      {
        pageNum: 1,
        text: '早上，同学们来到学校，校园里到处都是{快乐|lè}的笑声。',
        charPinyinMap: { '乐': 'lè' }
      },
      {
        pageNum: 2,
        text: '树枝上{一只小鸟|zhī}在唱歌，好像在上{音乐课|yuè}一样。',
        charPinyinMap: { '只': 'zhī', '乐': 'yuè' }
      },
      {
        pageNum: 3,
        text: '{中午|zhōng}，大家一起去食堂吃饭。小红说："我的饭{少了|shǎo}。"',
        charPinyinMap: { '中': 'zhōng', '少': 'shǎo' }
      },
      {
        pageNum: 4,
        text: '小明说："我{只有|zhǐ}这么多，分给你一半吧。"',
        charPinyinMap: { '只': 'zhǐ' }
      },
      {
        pageNum: 5,
        text: '下午上{音乐课|yuè}时，{少先队员|shào}们一起大声唱歌。',
        charPinyinMap: { '乐': 'yuè', '少': 'shào' }
      },
      {
        pageNum: 6,
        text: '老师弹着{乐器|yuè}，大家唱得真{快乐|lè}！',
        charPinyinMap: { '乐': 'yuè', '乐': 'lè' }
      },
      {
        pageNum: 7,
        text: '体育课上玩投球游戏，小明用力一投，一下就{打中|zhòng}了靶子！',
        charPinyinMap: { '中': 'zhòng' }
      },
      {
        pageNum: 8,
        text: '放学了，大家都说，校园生活真{快乐|lè}！',
        charPinyinMap: { '乐': 'lè' }
      }
    ],
    quiz: [
      { sentence: '校园生活真快___。', targetChar: '乐', options: ['lè', 'yuè', 'zhōng', 'shǎo'], answer: 'lè', voiceText: '校园生活真快什么。' },
      { sentence: '我喜欢上音___课。', targetChar: '乐', options: ['yuè', 'lè', 'zhī', 'shào'], answer: 'yuè', voiceText: '我喜欢上音什么课。' },
      { sentence: '树上有___小鸟在唱歌。', targetChar: '只', options: ['zhī', 'zhǐ', 'lè', 'shǎo'], answer: 'zhī', voiceText: '树上有什么小鸟在唱歌。' },
      { sentence: '我___有这么多。', targetChar: '只', options: ['zhǐ', 'zhī', 'lè', 'yuè'], answer: 'zhǐ', voiceText: '我什么有这么多。' },
      { sentence: '我的铅笔不___了。', targetChar: '少', options: ['shǎo', 'shào', 'zhī', 'lè'], answer: 'shǎo', voiceText: '我的铅笔不什么了。' },
      { sentence: '他是___先队员。', targetChar: '少', options: ['shào', 'shǎo', 'zhǐ', 'zhōng'], answer: 'shào', voiceText: '他是什么先队员。' },
      { sentence: '___午我们在学校吃饭。', targetChar: '中', options: ['zhōng', 'zhòng', 'lè', 'shǎo'], answer: 'zhōng', voiceText: '什么午我们在学校吃饭。' },
      { sentence: '小明一下就打___了靶子！', targetChar: '中', options: ['zhòng', 'zhōng', 'zhī', 'shào'], answer: 'zhòng', voiceText: '小明一下就打什么了靶子。' }
    ]
  },
  {
    id: 'poly_PL1_003',
    title: '小雨滴回家',
    level: 'PL1',
    levelName: '入门',
    category: '自然',
    stars: 1,
    totalChars: 165,
    readTime: 3,
    cover: '',
    newChars: ['还', '地', '着', '和'],
    polyChars: [
      {
        char: '还',
        readings: [
          { pinyin: 'hái', meaning: '还有、还是', words: ['还是', '还有'], example: '我还有一个苹果。' },
          { pinyin: 'huán', meaning: '归还、还书', words: ['还书', '归还'], example: '我去图书馆还书。' }
        ]
      },
      {
        char: '地',
        readings: [
          { pinyin: 'dì', meaning: '土地、大地', words: ['大地', '地面'], example: '种子落在地面上。' },
          { pinyin: 'de', meaning: '轻轻地（助词）', words: ['慢慢地', '轻轻地'], example: '小鸟轻轻地飞。' }
        ]
      },
      {
        char: '着',
        readings: [
          { pinyin: 'zhe', meaning: '正在（助词）', words: ['看着', '走着'], example: '弟弟笑着跑过来。' },
          { pinyin: 'zháo', meaning: '着火、着急', words: ['着急', '着火'], example: '别着急，慢慢来。' }
        ]
      },
      {
        char: '和',
        readings: [
          { pinyin: 'hé', meaning: '和、与', words: ['和平', '和谐'], example: '我和小明是好朋友。' },
          { pinyin: 'hè', meaning: '跟着唱（和诗）', words: ['附和', '曲高和寡'], example: '老师唱一句，我们附和一句。' }
        ]
      }
    ],
    pages: [
      {
        pageNum: 1,
        text: '小雨滴住在{地面|dì}上，它{还有|hái}很多好朋友。',
        charPinyinMap: { '地': 'dì', '还': 'hái' }
      },
      {
        pageNum: 2,
        text: '太阳照{着|zhe}{地面|dì}，小雨滴{轻轻地|de}飞上了天空。',
        charPinyinMap: { '着': 'zhe', '地': 'dì', '地': 'de' }
      },
      {
        pageNum: 3,
        text: '它{和朋友们|hé}一起变成了白云，在天上飘{着|zhe}。',
        charPinyinMap: { '和': 'hé', '着': 'zhe' }
      },
      {
        pageNum: 4,
        text: '可是小雨滴有点{着急|zháo}，它想回到{地面|dì}上去。',
        charPinyinMap: { '着': 'zháo', '地': 'dì' }
      },
      {
        pageNum: 5,
        text: '小朋友们唱着歌，老师唱一句，大家{附和|hè}一句，真开心。',
        charPinyinMap: { '着': 'zhe', '和': 'hè' }
      },
      {
        pageNum: 6,
        text: '风一吹，雨落下来，小雨滴{轻轻地|de}回到了{地面|dì}上。',
        charPinyinMap: { '地': 'de', '地': 'dì' }
      },
      {
        pageNum: 7,
        text: '它{还要|hái}叫醒所有的小花和小草，把春天{还给|huán}{地面|dì}。',
        charPinyinMap: { '还': 'hái', '还': 'huán', '地': 'dì' }
      },
      {
        pageNum: 8,
        text: '{地面|dì}上开满了花，小雨滴看{着|zhe}这一切，{开心地|de}笑了。',
        charPinyinMap: { '地': 'dì', '着': 'zhe', '地': 'de' }
      }
    ],
    quiz: [
      { sentence: '我___有一个苹果。', targetChar: '还', options: ['hái', 'huán', 'dì', 'hé'], answer: 'hái', voiceText: '我什么有一个苹果。' },
      { sentence: '我去图书馆___书。', targetChar: '还', options: ['huán', 'hái', 'dì', 'zhe'], answer: 'huán', voiceText: '我去图书馆什么书。' },
      { sentence: '种子落在___面上。', targetChar: '地', options: ['dì', 'de', 'hái', 'hé'], answer: 'dì', voiceText: '种子落在什么面上。' },
      { sentence: '小鸟快快___飞。', targetChar: '地', options: ['de', 'dì', 'zhe', 'hái'], answer: 'de', voiceText: '小鸟快快什么飞。' },
      { sentence: '弟弟笑___跑过来。', targetChar: '着', options: ['zhe', 'zháo', 'de', 'hái'], answer: 'zhe', voiceText: '弟弟笑什么跑过来。' },
      { sentence: '别___急，慢慢来。', targetChar: '着', options: ['zháo', 'zhe', 'de', 'huán'], answer: 'zháo', voiceText: '别什么急，慢慢来。' },
      { sentence: '我___小明是好朋友。', targetChar: '和', options: ['hé', 'hè', 'hái', 'dì'], answer: 'hé', voiceText: '我什么小明是好朋友。' },
      { sentence: '老师唱一句，大家附___一句。', targetChar: '和', options: ['hè', 'hé', 'hái', 'zhe'], answer: 'hè', voiceText: '老师唱一句，大家附什么一句。' }
    ]
  }
];

function getPolyphoneStories() { return STORIES; }
function getPolyphoneStoriesByLevel(level) {
  if (!level || level === 'all') return STORIES;
  return STORIES.filter(function(s) { return s.level === level; });
}
function getPolyphoneStoryById(id) {
  for (var i = 0; i < STORIES.length; i++) {
    if (STORIES[i].id === id) return STORIES[i];
  }
  return null;
}
function getAllPolyphoneChars() {
  var charMap = {};
  for (var i = 0; i < STORIES.length; i++) {
    var chars = STORIES[i].polyChars;
    for (var j = 0; j < chars.length; j++) {
      if (!charMap[chars[j].char]) charMap[chars[j].char] = chars[j];
    }
  }
  var result = [];
  for (var ch in charMap) result.push(charMap[ch]);
  return result;
}
function getPolyphoneLevels() {
  return [
    { level: 'PL1', name: '入门', desc: '常见2音字，读音差异大', color: '#FF6B6B' },
    { level: 'PL2', name: '进阶', desc: '3音字、读音相近字', color: '#4ECDC4' },
    { level: 'PL3', name: '挑战', desc: '易混淆、书面语读音', color: '#6C5CE7' }
  ];
}

module.exports = {
  getPolyphoneStories: getPolyphoneStories,
  getPolyphoneStoriesByLevel: getPolyphoneStoriesByLevel,
  getPolyphoneStoryById: getPolyphoneStoryById,
  getAllPolyphoneChars: getAllPolyphoneChars,
  getPolyphoneLevels: getPolyphoneLevels
};
