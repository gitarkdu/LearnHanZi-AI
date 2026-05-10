'use strict';

/**
 * 爱宝贝 AI识字 - 字库数据模块
 * 数据来源: 人教版(部编版)小学1-6年级上下册生字表
 * 总条目: 3034 条（含跨册重复字）
 * 独立汉字: 2885 个
 * 版本: 8.1.0
 */

const GRADE_MAP = {
  'G1上': '一年级上册',
  'G1下': '一年级下册',
  'G2上': '二年级上册',
  'G2下': '二年级下册',
  'G3上': '三年级上册',
  'G3下': '三年级下册',
  'G4上': '四年级上册',
  'G4下': '四年级下册',
  'G5上': '五年级上册',
  'G5下': '五年级下册',
  'G6上': '六年级上册',
  'G6下': '六年级下册'
};

const GRADE_ORDER = ['G1上','G1下','G2上','G2下','G3上','G3下','G4上','G4下','G5上','G5下','G6上','G6下'];

const charData = [
  {
    "char": "天",
    "pinyin": "tiān",
    "grade": "G1上",
    "strokes": 4,
    "seq": 1,
    "words": [
      "天空",
      "天气"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第1课"
  },
  {
    "char": "地",
    "pinyin": "de",
    "grade": "G1上",
    "strokes": 6,
    "seq": 2,
    "words": [
      "慢慢地",
      "轻轻地"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "de",
      "dì"
    ],
    "section": "识字",
    "lesson": "第1课"
  },
  {
    "char": "人",
    "pinyin": "rén",
    "grade": "G1上",
    "strokes": 2,
    "seq": 3,
    "words": [
      "人民",
      "大人"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第1课"
  },
  {
    "char": "你",
    "pinyin": "nǐ",
    "grade": "G1上",
    "strokes": 7,
    "seq": 4,
    "words": [
      "你好",
      "你们"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第1课"
  },
  {
    "char": "我",
    "pinyin": "wǒ",
    "grade": "G1上",
    "strokes": 7,
    "seq": 5,
    "words": [
      "我们",
      "自我"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第1课"
  },
  {
    "char": "他",
    "pinyin": "tā",
    "grade": "G1上",
    "strokes": 5,
    "seq": 6,
    "words": [
      "他们",
      "其他"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第1课"
  },
  {
    "char": "一",
    "pinyin": "yī",
    "grade": "G1上",
    "strokes": 1,
    "seq": 7,
    "words": [
      "一个",
      "一起"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "二",
    "pinyin": "èr",
    "grade": "G1上",
    "strokes": 2,
    "seq": 8,
    "words": [
      "二月",
      "第二"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "三",
    "pinyin": "sān",
    "grade": "G1上",
    "strokes": 3,
    "seq": 9,
    "words": [
      "三个",
      "三天"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "四",
    "pinyin": "sì",
    "grade": "G1上",
    "strokes": 5,
    "seq": 10,
    "words": [
      "四个",
      "四方"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "五",
    "pinyin": "wǔ",
    "grade": "G1上",
    "strokes": 4,
    "seq": 11,
    "words": [
      "五个",
      "五月"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "上",
    "pinyin": "shàng",
    "grade": "G1上",
    "strokes": 3,
    "seq": 12,
    "words": [
      "上面",
      "上学"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "下",
    "pinyin": "xià",
    "grade": "G1上",
    "strokes": 3,
    "seq": 13,
    "words": [
      "下面",
      "下雨"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第2课"
  },
  {
    "char": "口",
    "pinyin": "kǒu",
    "grade": "G1上",
    "strokes": 3,
    "seq": 14,
    "words": [
      "口水",
      "门口"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "耳",
    "pinyin": "ěr",
    "grade": "G1上",
    "strokes": 6,
    "seq": 15,
    "words": [
      "耳朵",
      "木耳"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "目",
    "pinyin": "mù",
    "grade": "G1上",
    "strokes": 5,
    "seq": 16,
    "words": [
      "目光",
      "目的"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "手",
    "pinyin": "shǒu",
    "grade": "G1上",
    "strokes": 4,
    "seq": 17,
    "words": [
      "手工",
      "握手"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "足",
    "pinyin": "zú",
    "grade": "G1上",
    "strokes": 7,
    "seq": 18,
    "words": [
      "足球",
      "不足"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "站",
    "pinyin": "zhàn",
    "grade": "G1上",
    "strokes": 10,
    "seq": 19,
    "words": [
      "站立",
      "车站"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "坐",
    "pinyin": "zuò",
    "grade": "G1上",
    "strokes": 7,
    "seq": 20,
    "words": [
      "坐下",
      "坐立"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第3课"
  },
  {
    "char": "日",
    "pinyin": "rì",
    "grade": "G1上",
    "strokes": 4,
    "seq": 21,
    "words": [
      "日出",
      "日记"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "月",
    "pinyin": "yuè",
    "grade": "G1上",
    "strokes": 4,
    "seq": 22,
    "words": [
      "月亮",
      "月光"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "山",
    "pinyin": "shān",
    "grade": "G1上",
    "strokes": 3,
    "seq": 23,
    "words": [
      "山上",
      "高山"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "川",
    "pinyin": "chuān",
    "grade": "G1上",
    "strokes": 3,
    "seq": 24,
    "words": [
      "四川",
      "山川"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "水",
    "pinyin": "shuǐ",
    "grade": "G1上",
    "strokes": 4,
    "seq": 25,
    "words": [
      "水果",
      "河水"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "火",
    "pinyin": "huǒ",
    "grade": "G1上",
    "strokes": 4,
    "seq": 26,
    "words": [
      "火车",
      "火山"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "田",
    "pinyin": "tián",
    "grade": "G1上",
    "strokes": 5,
    "seq": 27,
    "words": [
      "田地",
      "水田"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "禾",
    "pinyin": "hé",
    "grade": "G1上",
    "strokes": 5,
    "seq": 28,
    "words": [
      "禾苗",
      "禾田"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第4课"
  },
  {
    "char": "六",
    "pinyin": "liù",
    "grade": "G1上",
    "strokes": 4,
    "seq": 29,
    "words": [
      "六个",
      "六月"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "七",
    "pinyin": "qī",
    "grade": "G1上",
    "strokes": 2,
    "seq": 30,
    "words": [
      "七个",
      "七月"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "八",
    "pinyin": "bā",
    "grade": "G1上",
    "strokes": 2,
    "seq": 31,
    "words": [
      "八个",
      "八方"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "九",
    "pinyin": "jiǔ",
    "grade": "G1上",
    "strokes": 2,
    "seq": 32,
    "words": [
      "九个",
      "九月"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "十",
    "pinyin": "shí",
    "grade": "G1上",
    "strokes": 2,
    "seq": 33,
    "words": [
      "十个",
      "十月"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "爸",
    "pinyin": "bà",
    "grade": "G1上",
    "strokes": 8,
    "seq": 34,
    "words": [
      "爸爸",
      "老爸"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第3课"
  },
  {
    "char": "妈",
    "pinyin": "mā",
    "grade": "G1上",
    "strokes": 6,
    "seq": 35,
    "words": [
      "妈妈",
      "姑妈"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第3课"
  },
  {
    "char": "大",
    "pinyin": "dà",
    "grade": "G1上",
    "strokes": 3,
    "seq": 36,
    "words": [
      "大人",
      "大家"
    ],
    "isDuoyinzi": true,
    "section": "汉语拼音",
    "lesson": "第4课",
    "pronunciations": [
      "dà",
      "dài"
    ]
  },
  {
    "char": "马",
    "pinyin": "mǎ",
    "grade": "G1上",
    "strokes": 3,
    "seq": 37,
    "words": [
      "小马",
      "马上"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第4课"
  },
  {
    "char": "路",
    "pinyin": "lù",
    "grade": "G1上",
    "strokes": 13,
    "seq": 38,
    "words": [
      "马路",
      "路上"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第4课"
  },
  {
    "char": "土",
    "pinyin": "tǔ",
    "grade": "G1上",
    "strokes": 3,
    "seq": 39,
    "words": [
      "土地",
      "泥土"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第4课"
  },
  {
    "char": "本",
    "pinyin": "běn",
    "grade": "G1上",
    "strokes": 5,
    "seq": 40,
    "words": [
      "书本",
      "本来"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "学",
    "pinyin": "xué",
    "grade": "G1上",
    "strokes": 8,
    "seq": 41,
    "words": [
      "学习",
      "学校"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "校",
    "pinyin": "xiào",
    "grade": "G1上",
    "strokes": 10,
    "seq": 42,
    "words": [
      "学校",
      "校长"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "班",
    "pinyin": "bān",
    "grade": "G1上",
    "strokes": 10,
    "seq": 43,
    "words": [
      "班级",
      "上班"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "级",
    "pinyin": "jí",
    "grade": "G1上",
    "strokes": 6,
    "seq": 44,
    "words": [
      "年级",
      "级别"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "姓",
    "pinyin": "xìng",
    "grade": "G1上",
    "strokes": 8,
    "seq": 45,
    "words": [
      "姓名",
      "百姓"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "名",
    "pinyin": "míng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 46,
    "words": [
      "名字",
      "有名"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "王",
    "pinyin": "wáng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 47,
    "words": [
      "国王",
      "大王"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地二"
  },
  {
    "char": "哥",
    "pinyin": "gē",
    "grade": "G1上",
    "strokes": 10,
    "seq": 48,
    "words": [
      "哥哥",
      "大哥"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第5课"
  },
  {
    "char": "弟",
    "pinyin": "dì",
    "grade": "G1上",
    "strokes": 7,
    "seq": 49,
    "words": [
      "弟弟",
      "兄弟"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第5课"
  },
  {
    "char": "画",
    "pinyin": "huà",
    "grade": "G1上",
    "strokes": 8,
    "seq": 50,
    "words": [
      "画画",
      "图画"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第5课"
  },
  {
    "char": "花",
    "pinyin": "huā",
    "grade": "G1上",
    "strokes": 7,
    "seq": 51,
    "words": [
      "花朵",
      "开花"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第5课"
  },
  {
    "char": "打",
    "pinyin": "dǎ",
    "grade": "G1上",
    "strokes": 5,
    "seq": 52,
    "words": [
      "打球",
      "打架"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第6课"
  },
  {
    "char": "棋",
    "pinyin": "qí",
    "grade": "G1上",
    "strokes": 12,
    "seq": 53,
    "words": [
      "下棋",
      "棋子"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第6课"
  },
  {
    "char": "积",
    "pinyin": "jī",
    "grade": "G1上",
    "strokes": 10,
    "seq": 54,
    "words": [
      "积木",
      "积极"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第6课"
  },
  {
    "char": "木",
    "pinyin": "mù",
    "grade": "G1上",
    "strokes": 4,
    "seq": 55,
    "words": [
      "木头",
      "树木"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第6课"
  },
  {
    "char": "字",
    "pinyin": "zì",
    "grade": "G1上",
    "strokes": 6,
    "seq": 56,
    "words": [
      "写字",
      "生字"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第7课"
  },
  {
    "char": "词",
    "pinyin": "cí",
    "grade": "G1上",
    "strokes": 7,
    "seq": 57,
    "words": [
      "词语",
      "名词"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第7课"
  },
  {
    "char": "句",
    "pinyin": "jù",
    "grade": "G1上",
    "strokes": 5,
    "seq": 58,
    "words": [
      "句子",
      "造句"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第7课"
  },
  {
    "char": "子",
    "pinyin": "zi",
    "grade": "G1上",
    "strokes": 3,
    "seq": 59,
    "words": [
      "儿子",
      "孩子"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第7课"
  },
  {
    "char": "桌",
    "pinyin": "zhuō",
    "grade": "G1上",
    "strokes": 10,
    "seq": 60,
    "words": [
      "桌子",
      "书桌"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第8课"
  },
  {
    "char": "纸",
    "pinyin": "zhǐ",
    "grade": "G1上",
    "strokes": 7,
    "seq": 61,
    "words": [
      "白纸",
      "报纸"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第8课"
  },
  {
    "char": "读",
    "pinyin": "dú",
    "grade": "G1上",
    "strokes": 10,
    "seq": 62,
    "words": [
      "读书",
      "朗读"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第8课"
  },
  {
    "char": "书",
    "pinyin": "shū",
    "grade": "G1上",
    "strokes": 4,
    "seq": 63,
    "words": [
      "书本",
      "看书"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第8课"
  },
  {
    "char": "鱼",
    "pinyin": "yú",
    "grade": "G1上",
    "strokes": 8,
    "seq": 64,
    "words": [
      "小鱼",
      "金鱼"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第9课"
  },
  {
    "char": "鸭",
    "pinyin": "yā",
    "grade": "G1上",
    "strokes": 10,
    "seq": 65,
    "words": [
      "小鸭",
      "鸭子"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第9课"
  },
  {
    "char": "乌",
    "pinyin": "wū",
    "grade": "G1上",
    "strokes": 4,
    "seq": 66,
    "words": [
      "乌鸦",
      "乌云"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第9课"
  },
  {
    "char": "鸦",
    "pinyin": "yā",
    "grade": "G1上",
    "strokes": 9,
    "seq": 67,
    "words": [
      "乌鸦",
      "寒鸦"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第9课"
  },
  {
    "char": "午",
    "pinyin": "wǔ",
    "grade": "G1上",
    "strokes": 4,
    "seq": 68,
    "words": [
      "中午",
      "午后"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "星",
    "pinyin": "xīng",
    "grade": "G1上",
    "strokes": 9,
    "seq": 69,
    "words": [
      "星星",
      "星空"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "期",
    "pinyin": "qī",
    "grade": "G1上",
    "strokes": 12,
    "seq": 70,
    "words": [
      "星期",
      "日期"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "语",
    "pinyin": "yǔ",
    "grade": "G1上",
    "strokes": 9,
    "seq": 71,
    "words": [
      "语文",
      "语言"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "文",
    "pinyin": "wén",
    "grade": "G1上",
    "strokes": 4,
    "seq": 72,
    "words": [
      "语文",
      "文明"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "数",
    "pinyin": "shù",
    "grade": "G1上",
    "strokes": 13,
    "seq": 73,
    "words": [
      "数学",
      "算数"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shù",
      "shǔ"
    ],
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "写",
    "pinyin": "xiě",
    "grade": "G1上",
    "strokes": 5,
    "seq": 74,
    "words": [
      "写字",
      "写作"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "会",
    "pinyin": "huì",
    "grade": "G1上",
    "strokes": 6,
    "seq": 75,
    "words": [
      "开会",
      "学会"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "语文园地三"
  },
  {
    "char": "白",
    "pinyin": "bái",
    "grade": "G1上",
    "strokes": 5,
    "seq": 76,
    "words": [
      "白色",
      "白天"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第10课"
  },
  {
    "char": "菜",
    "pinyin": "cài",
    "grade": "G1上",
    "strokes": 11,
    "seq": 77,
    "words": [
      "白菜",
      "蔬菜"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第10课"
  },
  {
    "char": "西",
    "pinyin": "xī",
    "grade": "G1上",
    "strokes": 6,
    "seq": 78,
    "words": [
      "西方",
      "西瓜"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第10课"
  },
  {
    "char": "瓜",
    "pinyin": "guā",
    "grade": "G1上",
    "strokes": 5,
    "seq": 79,
    "words": [
      "西瓜",
      "瓜子"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第10课"
  },
  {
    "char": "果",
    "pinyin": "guǒ",
    "grade": "G1上",
    "strokes": 8,
    "seq": 80,
    "words": [
      "水果",
      "结果"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第10课"
  },
  {
    "char": "小",
    "pinyin": "xiǎo",
    "grade": "G1上",
    "strokes": 3,
    "seq": 81,
    "words": [
      "大小",
      "小鸟"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第11课"
  },
  {
    "char": "桥",
    "pinyin": "qiáo",
    "grade": "G1上",
    "strokes": 10,
    "seq": 82,
    "words": [
      "大桥",
      "石桥"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第11课"
  },
  {
    "char": "流",
    "pinyin": "liú",
    "grade": "G1上",
    "strokes": 10,
    "seq": 83,
    "words": [
      "流水",
      "河流"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第11课"
  },
  {
    "char": "柳",
    "pinyin": "liǔ",
    "grade": "G1上",
    "strokes": 9,
    "seq": 84,
    "words": [
      "柳树",
      "杨柳"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第11课"
  },
  {
    "char": "开",
    "pinyin": "kāi",
    "grade": "G1上",
    "strokes": 4,
    "seq": 85,
    "words": [
      "开门",
      "开水"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第12课"
  },
  {
    "char": "雪",
    "pinyin": "xuě",
    "grade": "G1上",
    "strokes": 11,
    "seq": 86,
    "words": [
      "下雪",
      "雪人"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第12课"
  },
  {
    "char": "夜",
    "pinyin": "yè",
    "grade": "G1上",
    "strokes": 8,
    "seq": 87,
    "words": [
      "夜晚",
      "黑夜"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第12课"
  },
  {
    "char": "色",
    "pinyin": "sè",
    "grade": "G1上",
    "strokes": 6,
    "seq": 88,
    "words": [
      "颜色",
      "白色"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第12课"
  },
  {
    "char": "美",
    "pinyin": "měi",
    "grade": "G1上",
    "strokes": 9,
    "seq": 89,
    "words": [
      "美丽",
      "美好"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第12课"
  },
  {
    "char": "蓝",
    "pinyin": "lán",
    "grade": "G1上",
    "strokes": 13,
    "seq": 90,
    "words": [
      "蓝天",
      "蓝色"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第13课"
  },
  {
    "char": "云",
    "pinyin": "yún",
    "grade": "G1上",
    "strokes": 4,
    "seq": 91,
    "words": [
      "白云",
      "云朵"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第13课"
  },
  {
    "char": "草",
    "pinyin": "cǎo",
    "grade": "G1上",
    "strokes": 9,
    "seq": 92,
    "words": [
      "小草",
      "草地"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第13课"
  },
  {
    "char": "原",
    "pinyin": "yuán",
    "grade": "G1上",
    "strokes": 10,
    "seq": 93,
    "words": [
      "草原",
      "原来"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第13课"
  },
  {
    "char": "冰",
    "pinyin": "bīng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 94,
    "words": [
      "冰块",
      "结冰"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第14课"
  },
  {
    "char": "自",
    "pinyin": "zì",
    "grade": "G1上",
    "strokes": 6,
    "seq": 95,
    "words": [
      "自己",
      "自然"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第14课"
  },
  {
    "char": "行",
    "pinyin": "xíng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 96,
    "words": [
      "行走",
      "不行"
    ],
    "isDuoyinzi": true,
    "section": "汉语拼音",
    "lesson": "第14课",
    "pronunciations": [
      "xíng",
      "háng"
    ]
  },
  {
    "char": "车",
    "pinyin": "chē",
    "grade": "G1上",
    "strokes": 4,
    "seq": 97,
    "words": [
      "火车",
      "汽车"
    ],
    "isDuoyinzi": false,
    "section": "汉语拼音",
    "lesson": "第14课"
  },
  {
    "char": "晚",
    "pinyin": "wǎn",
    "grade": "G1上",
    "strokes": 11,
    "seq": 98,
    "words": [
      "晚上",
      "夜晚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "昨",
    "pinyin": "zuó",
    "grade": "G1上",
    "strokes": 9,
    "seq": 99,
    "words": [
      "昨天",
      "昨日"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "今",
    "pinyin": "jīn",
    "grade": "G1上",
    "strokes": 4,
    "seq": 100,
    "words": [
      "今天",
      "今年"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "明",
    "pinyin": "míng",
    "grade": "G1上",
    "strokes": 8,
    "seq": 101,
    "words": [
      "明天",
      "明白"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "个",
    "pinyin": "gè",
    "grade": "G1上",
    "strokes": 3,
    "seq": 102,
    "words": [
      "一个",
      "个人"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "这",
    "pinyin": "zhè",
    "grade": "G1上",
    "strokes": 7,
    "seq": 103,
    "words": [
      "这里",
      "这个"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "去",
    "pinyin": "qù",
    "grade": "G1上",
    "strokes": 5,
    "seq": 104,
    "words": [
      "去年",
      "回去"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "年",
    "pinyin": "nián",
    "grade": "G1上",
    "strokes": 6,
    "seq": 105,
    "words": [
      "今年",
      "过年"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "秋",
    "pinyin": "qiū",
    "grade": "G1上",
    "strokes": 9,
    "seq": 106,
    "words": [
      "秋天",
      "秋风"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "气",
    "pinyin": "qì",
    "grade": "G1上",
    "strokes": 4,
    "seq": 107,
    "words": [
      "天气",
      "空气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "了",
    "pinyin": "le",
    "grade": "G1上",
    "strokes": 2,
    "seq": 108,
    "words": [
      "好了",
      "走了"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第1课",
    "pronunciations": [
      "le",
      "liǎo"
    ]
  },
  {
    "char": "树",
    "pinyin": "shù",
    "grade": "G1上",
    "strokes": 9,
    "seq": 109,
    "words": [
      "大树",
      "树木"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "叶",
    "pinyin": "yè",
    "grade": "G1上",
    "strokes": 5,
    "seq": 110,
    "words": [
      "叶子",
      "树叶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "黄",
    "pinyin": "huáng",
    "grade": "G1上",
    "strokes": 11,
    "seq": 111,
    "words": [
      "黄色",
      "金黄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "片",
    "pinyin": "piàn",
    "grade": "G1上",
    "strokes": 4,
    "seq": 112,
    "words": [
      "一片",
      "卡片"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "从",
    "pinyin": "cóng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 113,
    "words": [
      "从前",
      "从此"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "来",
    "pinyin": "lái",
    "grade": "G1上",
    "strokes": 7,
    "seq": 114,
    "words": [
      "来去",
      "回来"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "飞",
    "pinyin": "fēi",
    "grade": "G1上",
    "strokes": 3,
    "seq": 115,
    "words": [
      "飞鸟",
      "飞行"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "江",
    "pinyin": "jiāng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 116,
    "words": [
      "长江",
      "江水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "南",
    "pinyin": "nán",
    "grade": "G1上",
    "strokes": 9,
    "seq": 117,
    "words": [
      "江南",
      "南方"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "可",
    "pinyin": "kě",
    "grade": "G1上",
    "strokes": 5,
    "seq": 118,
    "words": [
      "可以",
      "可是"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "采",
    "pinyin": "cǎi",
    "grade": "G1上",
    "strokes": 8,
    "seq": 119,
    "words": [
      "采花",
      "采用"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "莲",
    "pinyin": "lián",
    "grade": "G1上",
    "strokes": 10,
    "seq": 120,
    "words": [
      "莲花",
      "莲子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "戏",
    "pinyin": "xì",
    "grade": "G1上",
    "strokes": 6,
    "seq": 121,
    "words": [
      "游戏",
      "看戏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "间",
    "pinyin": "jiān",
    "grade": "G1上",
    "strokes": 7,
    "seq": 122,
    "words": [
      "中间",
      "房间"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第2课",
    "pronunciations": [
      "jiān",
      "jiàn"
    ]
  },
  {
    "char": "东",
    "pinyin": "dōng",
    "grade": "G1上",
    "strokes": 5,
    "seq": 123,
    "words": [
      "东方",
      "东西"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "北",
    "pinyin": "běi",
    "grade": "G1上",
    "strokes": 5,
    "seq": 124,
    "words": [
      "北方",
      "北京"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "的",
    "pinyin": "de",
    "grade": "G1上",
    "strokes": 8,
    "seq": 125,
    "words": [
      "好的",
      "真的"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "de",
      "dí"
    ]
  },
  {
    "char": "家",
    "pinyin": "jiā",
    "grade": "G1上",
    "strokes": 10,
    "seq": 126,
    "words": [
      "大家",
      "回家"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "鸡",
    "pinyin": "jī",
    "grade": "G1上",
    "strokes": 7,
    "seq": 127,
    "words": [
      "小鸡",
      "母鸡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "竹",
    "pinyin": "zhú",
    "grade": "G1上",
    "strokes": 6,
    "seq": 128,
    "words": [
      "竹子",
      "竹林"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "牙",
    "pinyin": "yá",
    "grade": "G1上",
    "strokes": 4,
    "seq": 129,
    "words": [
      "牙齿",
      "刷牙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "用",
    "pinyin": "yòng",
    "grade": "G1上",
    "strokes": 5,
    "seq": 130,
    "words": [
      "用心",
      "用处"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "几",
    "pinyin": "jǐ",
    "grade": "G1上",
    "strokes": 2,
    "seq": 131,
    "words": [
      "几个",
      "几天"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "jǐ",
      "jī"
    ]
  },
  {
    "char": "步",
    "pinyin": "bù",
    "grade": "G1上",
    "strokes": 7,
    "seq": 132,
    "words": [
      "跑步",
      "散步"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "没",
    "pinyin": "méi",
    "grade": "G1上",
    "strokes": 7,
    "seq": 133,
    "words": [
      "没有",
      "没人"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "méi",
      "mò"
    ]
  },
  {
    "char": "参",
    "pinyin": "cān",
    "grade": "G1上",
    "strokes": 8,
    "seq": 134,
    "words": [
      "参加",
      "参观"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "cān",
      "shēn"
    ]
  },
  {
    "char": "加",
    "pinyin": "jiā",
    "grade": "G1上",
    "strokes": 5,
    "seq": 135,
    "words": [
      "加入",
      "加上"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "鸟",
    "pinyin": "niǎo",
    "grade": "G1上",
    "strokes": 5,
    "seq": 136,
    "words": [
      "小鸟",
      "飞鸟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "说",
    "pinyin": "shuō",
    "grade": "G1上",
    "strokes": 9,
    "seq": 137,
    "words": [
      "说话",
      "说明"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "是",
    "pinyin": "shì",
    "grade": "G1上",
    "strokes": 9,
    "seq": 138,
    "words": [
      "是的",
      "不是"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "春",
    "pinyin": "chūn",
    "grade": "G1上",
    "strokes": 9,
    "seq": 139,
    "words": [
      "春天",
      "春风"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "青",
    "pinyin": "qīng",
    "grade": "G1上",
    "strokes": 8,
    "seq": 140,
    "words": [
      "青草",
      "青色"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "蛙",
    "pinyin": "wā",
    "grade": "G1上",
    "strokes": 12,
    "seq": 141,
    "words": [
      "青蛙",
      "牛蛙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "夏",
    "pinyin": "xià",
    "grade": "G1上",
    "strokes": 10,
    "seq": 142,
    "words": [
      "夏天",
      "夏季"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "着",
    "pinyin": "zhe",
    "grade": "G1上",
    "strokes": 11,
    "seq": 143,
    "words": [
      "看着",
      "走着"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhe",
      "zháo",
      "zhuó"
    ],
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "皮",
    "pinyin": "pí",
    "grade": "G1上",
    "strokes": 5,
    "seq": 144,
    "words": [
      "皮肤",
      "果皮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "地",
    "pinyin": "dì",
    "grade": "G1上",
    "strokes": 6,
    "seq": 145,
    "words": [
      "大地",
      "地面"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "de",
      "dì"
    ],
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "就",
    "pinyin": "jiù",
    "grade": "G1上",
    "strokes": 12,
    "seq": 146,
    "words": [
      "就是",
      "成就"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "冬",
    "pinyin": "dōng",
    "grade": "G1上",
    "strokes": 5,
    "seq": 147,
    "words": [
      "冬天",
      "冬季"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "男",
    "pinyin": "nán",
    "grade": "G1上",
    "strokes": 7,
    "seq": 148,
    "words": [
      "男生",
      "男孩"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "女",
    "pinyin": "nǚ",
    "grade": "G1上",
    "strokes": 3,
    "seq": 149,
    "words": [
      "女生",
      "女孩"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "关",
    "pinyin": "guān",
    "grade": "G1上",
    "strokes": 6,
    "seq": 150,
    "words": [
      "关门",
      "关心"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "正",
    "pinyin": "zhèng",
    "grade": "G1上",
    "strokes": 5,
    "seq": 151,
    "words": [
      "正好",
      "正在"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "反",
    "pinyin": "fǎn",
    "grade": "G1上",
    "strokes": 4,
    "seq": 152,
    "words": [
      "反正",
      "反面"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "先",
    "pinyin": "xiān",
    "grade": "G1上",
    "strokes": 6,
    "seq": 153,
    "words": [
      "首先",
      "先后"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "后",
    "pinyin": "hòu",
    "grade": "G1上",
    "strokes": 6,
    "seq": 154,
    "words": [
      "以后",
      "后面"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "内",
    "pinyin": "nèi",
    "grade": "G1上",
    "strokes": 4,
    "seq": 155,
    "words": [
      "内容",
      "内在"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "外",
    "pinyin": "wài",
    "grade": "G1上",
    "strokes": 5,
    "seq": 156,
    "words": [
      "外面",
      "外国"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "对",
    "pinyin": "duì",
    "grade": "G1上",
    "strokes": 5,
    "seq": 157,
    "words": [
      "不对",
      "对面"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "歌",
    "pinyin": "gē",
    "grade": "G1上",
    "strokes": 14,
    "seq": 158,
    "words": [
      "唱歌",
      "歌曲"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "雨",
    "pinyin": "yǔ",
    "grade": "G1上",
    "strokes": 8,
    "seq": 159,
    "words": [
      "下雨",
      "雨水"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "风",
    "pinyin": "fēng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 160,
    "words": [
      "大风",
      "台风"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "虫",
    "pinyin": "chóng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 161,
    "words": [
      "小虫",
      "虫子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "清",
    "pinyin": "qīng",
    "grade": "G1上",
    "strokes": 11,
    "seq": 162,
    "words": [
      "清水",
      "清楚"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "绿",
    "pinyin": "lǜ",
    "grade": "G1上",
    "strokes": 11,
    "seq": 163,
    "words": [
      "绿色",
      "绿叶"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "桃",
    "pinyin": "táo",
    "grade": "G1上",
    "strokes": 10,
    "seq": 164,
    "words": [
      "桃花",
      "桃子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "红",
    "pinyin": "hóng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 165,
    "words": [
      "红色",
      "红花"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第5课"
  },
  {
    "char": "力",
    "pinyin": "lì",
    "grade": "G1上",
    "strokes": 2,
    "seq": 166,
    "words": [
      "力量",
      "用力"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "尖",
    "pinyin": "jiān",
    "grade": "G1上",
    "strokes": 6,
    "seq": 167,
    "words": [
      "笔尖",
      "尖锐"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "尘",
    "pinyin": "chén",
    "grade": "G1上",
    "strokes": 6,
    "seq": 168,
    "words": [
      "灰尘",
      "尘土"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "众",
    "pinyin": "zhòng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 169,
    "words": [
      "群众",
      "众多"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "双",
    "pinyin": "shuāng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 170,
    "words": [
      "一双",
      "双手"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "林",
    "pinyin": "lín",
    "grade": "G1上",
    "strokes": 8,
    "seq": 171,
    "words": [
      "森林",
      "山林"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "森",
    "pinyin": "sēn",
    "grade": "G1上",
    "strokes": 12,
    "seq": 172,
    "words": [
      "森林",
      "阴森"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "不",
    "pinyin": "bù",
    "grade": "G1上",
    "strokes": 4,
    "seq": 173,
    "words": [
      "不好",
      "不要"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "条",
    "pinyin": "tiáo",
    "grade": "G1上",
    "strokes": 7,
    "seq": 174,
    "words": [
      "一条",
      "条件"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "心",
    "pinyin": "xīn",
    "grade": "G1上",
    "strokes": 4,
    "seq": 175,
    "words": [
      "开心",
      "中心"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "金",
    "pinyin": "jīn",
    "grade": "G1上",
    "strokes": 8,
    "seq": 176,
    "words": [
      "金色",
      "黄金"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第6课"
  },
  {
    "char": "包",
    "pinyin": "bāo",
    "grade": "G1上",
    "strokes": 5,
    "seq": 177,
    "words": [
      "书包",
      "包子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "尺",
    "pinyin": "chǐ",
    "grade": "G1上",
    "strokes": 4,
    "seq": 178,
    "words": [
      "尺子",
      "尺寸"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "作",
    "pinyin": "zuò",
    "grade": "G1上",
    "strokes": 7,
    "seq": 179,
    "words": [
      "作业",
      "工作"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "业",
    "pinyin": "yè",
    "grade": "G1上",
    "strokes": 5,
    "seq": 180,
    "words": [
      "作业",
      "事业"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "笔",
    "pinyin": "bǐ",
    "grade": "G1上",
    "strokes": 10,
    "seq": 181,
    "words": [
      "铅笔",
      "毛笔"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "刀",
    "pinyin": "dāo",
    "grade": "G1上",
    "strokes": 2,
    "seq": 182,
    "words": [
      "小刀",
      "刀子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "宝",
    "pinyin": "bǎo",
    "grade": "G1上",
    "strokes": 8,
    "seq": 183,
    "words": [
      "宝贝",
      "宝物"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "贝",
    "pinyin": "bèi",
    "grade": "G1上",
    "strokes": 4,
    "seq": 184,
    "words": [
      "贝壳",
      "宝贝"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "少",
    "pinyin": "shǎo",
    "grade": "G1上",
    "strokes": 4,
    "seq": 185,
    "words": [
      "多少",
      "少数"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第7课",
    "pronunciations": [
      "shǎo",
      "shào"
    ]
  },
  {
    "char": "课",
    "pinyin": "kè",
    "grade": "G1上",
    "strokes": 10,
    "seq": 186,
    "words": [
      "上课",
      "课本"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "早",
    "pinyin": "zǎo",
    "grade": "G1上",
    "strokes": 6,
    "seq": 187,
    "words": [
      "早上",
      "早晨"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第7课"
  },
  {
    "char": "升",
    "pinyin": "shēng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 188,
    "words": [
      "上升",
      "升旗"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "国",
    "pinyin": "guó",
    "grade": "G1上",
    "strokes": 8,
    "seq": 189,
    "words": [
      "国家",
      "中国"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "旗",
    "pinyin": "qí",
    "grade": "G1上",
    "strokes": 14,
    "seq": 190,
    "words": [
      "红旗",
      "国旗"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "中",
    "pinyin": "zhōng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 191,
    "words": [
      "中间",
      "中国"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第8课",
    "pronunciations": [
      "zhōng",
      "zhòng"
    ]
  },
  {
    "char": "们",
    "pinyin": "men",
    "grade": "G1上",
    "strokes": 5,
    "seq": 192,
    "words": [
      "我们",
      "他们"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "声",
    "pinyin": "shēng",
    "grade": "G1上",
    "strokes": 7,
    "seq": 193,
    "words": [
      "声音",
      "大声"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "起",
    "pinyin": "qǐ",
    "grade": "G1上",
    "strokes": 10,
    "seq": 194,
    "words": [
      "起来",
      "起床"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "多",
    "pinyin": "duō",
    "grade": "G1上",
    "strokes": 6,
    "seq": 195,
    "words": [
      "多少",
      "许多"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "么",
    "pinyin": "me",
    "grade": "G1上",
    "strokes": 3,
    "seq": 196,
    "words": [
      "什么",
      "多么"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "向",
    "pinyin": "xiàng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 197,
    "words": [
      "方向",
      "向前"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "立",
    "pinyin": "lì",
    "grade": "G1上",
    "strokes": 5,
    "seq": 198,
    "words": [
      "站立",
      "立正"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第8课"
  },
  {
    "char": "老",
    "pinyin": "lǎo",
    "grade": "G1上",
    "strokes": 6,
    "seq": 199,
    "words": [
      "老师",
      "老人"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "师",
    "pinyin": "shī",
    "grade": "G1上",
    "strokes": 6,
    "seq": 200,
    "words": [
      "老师",
      "师父"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "工",
    "pinyin": "gōng",
    "grade": "G1上",
    "strokes": 3,
    "seq": 201,
    "words": [
      "工人",
      "工作"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "厂",
    "pinyin": "chǎng",
    "grade": "G1上",
    "strokes": 2,
    "seq": 202,
    "words": [
      "工厂",
      "厂长"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "医",
    "pinyin": "yī",
    "grade": "G1上",
    "strokes": 7,
    "seq": 203,
    "words": [
      "医生",
      "医院"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "院",
    "pinyin": "yuàn",
    "grade": "G1上",
    "strokes": 9,
    "seq": 204,
    "words": [
      "医院",
      "院子"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "生",
    "pinyin": "shēng",
    "grade": "G1上",
    "strokes": 5,
    "seq": 205,
    "words": [
      "学生",
      "生活"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "门",
    "pinyin": "mén",
    "grade": "G1上",
    "strokes": 3,
    "seq": 206,
    "words": [
      "大门",
      "门口"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "卫",
    "pinyin": "wèi",
    "grade": "G1上",
    "strokes": 3,
    "seq": 207,
    "words": [
      "卫生",
      "保卫"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "船",
    "pinyin": "chuán",
    "grade": "G1上",
    "strokes": 11,
    "seq": 208,
    "words": [
      "小船",
      "船上"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "弯",
    "pinyin": "wān",
    "grade": "G1上",
    "strokes": 9,
    "seq": 209,
    "words": [
      "弯曲",
      "弯路"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "儿",
    "pinyin": "ér",
    "grade": "G1上",
    "strokes": 2,
    "seq": 210,
    "words": [
      "儿子",
      "儿童"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "两",
    "pinyin": "liǎng",
    "grade": "G1上",
    "strokes": 7,
    "seq": 211,
    "words": [
      "两个",
      "两天"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "头",
    "pinyin": "tóu",
    "grade": "G1上",
    "strokes": 5,
    "seq": 212,
    "words": [
      "头发",
      "木头"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "在",
    "pinyin": "zài",
    "grade": "G1上",
    "strokes": 6,
    "seq": 213,
    "words": [
      "在家",
      "现在"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "里",
    "pinyin": "lǐ",
    "grade": "G1上",
    "strokes": 7,
    "seq": 214,
    "words": [
      "里面",
      "家里"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "看",
    "pinyin": "kàn",
    "grade": "G1上",
    "strokes": 9,
    "seq": 215,
    "words": [
      "看书",
      "看见"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第5课",
    "pronunciations": [
      "kàn",
      "kān"
    ]
  },
  {
    "char": "见",
    "pinyin": "jiàn",
    "grade": "G1上",
    "strokes": 4,
    "seq": 216,
    "words": [
      "看见",
      "见面"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "闪",
    "pinyin": "shǎn",
    "grade": "G1上",
    "strokes": 5,
    "seq": 217,
    "words": [
      "闪光",
      "闪电"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "影",
    "pinyin": "yǐng",
    "grade": "G1上",
    "strokes": 15,
    "seq": 218,
    "words": [
      "影子",
      "电影"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "前",
    "pinyin": "qián",
    "grade": "G1上",
    "strokes": 9,
    "seq": 219,
    "words": [
      "前面",
      "以前"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "常",
    "pinyin": "cháng",
    "grade": "G1上",
    "strokes": 11,
    "seq": 220,
    "words": [
      "经常",
      "平常"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "黑",
    "pinyin": "hēi",
    "grade": "G1上",
    "strokes": 12,
    "seq": 221,
    "words": [
      "黑色",
      "天黑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "狗",
    "pinyin": "gǒu",
    "grade": "G1上",
    "strokes": 8,
    "seq": 222,
    "words": [
      "小狗",
      "热狗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "左",
    "pinyin": "zuǒ",
    "grade": "G1上",
    "strokes": 5,
    "seq": 223,
    "words": [
      "左边",
      "左手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "右",
    "pinyin": "yòu",
    "grade": "G1上",
    "strokes": 5,
    "seq": 224,
    "words": [
      "右边",
      "右手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "它",
    "pinyin": "tā",
    "grade": "G1上",
    "strokes": 5,
    "seq": 225,
    "words": [
      "它们",
      "它的"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "好",
    "pinyin": "hǎo",
    "grade": "G1上",
    "strokes": 6,
    "seq": 226,
    "words": [
      "好人",
      "好看"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第6课",
    "pronunciations": [
      "hǎo",
      "hào"
    ]
  },
  {
    "char": "朋",
    "pinyin": "péng",
    "grade": "G1上",
    "strokes": 8,
    "seq": 227,
    "words": [
      "朋友",
      "亲朋好友"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "友",
    "pinyin": "yǒu",
    "grade": "G1上",
    "strokes": 4,
    "seq": 228,
    "words": [
      "朋友",
      "友好"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "件",
    "pinyin": "jiàn",
    "grade": "G1上",
    "strokes": 6,
    "seq": 229,
    "words": [
      "一件",
      "文件"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "有",
    "pinyin": "yǒu",
    "grade": "G1上",
    "strokes": 6,
    "seq": 230,
    "words": [
      "没有",
      "有时"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "和",
    "pinyin": "hé",
    "grade": "G1上",
    "strokes": 8,
    "seq": 231,
    "words": [
      "和平",
      "和谐"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第7课",
    "pronunciations": [
      "hé",
      "hè",
      "huó"
    ]
  },
  {
    "char": "做",
    "pinyin": "zuò",
    "grade": "G1上",
    "strokes": 11,
    "seq": 232,
    "words": [
      "做事",
      "做人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "也",
    "pinyin": "yě",
    "grade": "G1上",
    "strokes": 3,
    "seq": 233,
    "words": [
      "也是",
      "也好"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "办",
    "pinyin": "bàn",
    "grade": "G1上",
    "strokes": 4,
    "seq": 234,
    "words": [
      "办事",
      "办法"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "到",
    "pinyin": "dào",
    "grade": "G1上",
    "strokes": 8,
    "seq": 235,
    "words": [
      "到达",
      "来到"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "又",
    "pinyin": "yòu",
    "grade": "G1上",
    "strokes": 2,
    "seq": 236,
    "words": [
      "又是",
      "又来"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "才",
    "pinyin": "cái",
    "grade": "G1上",
    "strokes": 3,
    "seq": 237,
    "words": [
      "才能",
      "刚才"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "能",
    "pinyin": "néng",
    "grade": "G1上",
    "strokes": 10,
    "seq": 238,
    "words": [
      "能力",
      "可能"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "爷",
    "pinyin": "yé",
    "grade": "G1上",
    "strokes": 6,
    "seq": 239,
    "words": [
      "爷爷",
      "大爷"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "奶",
    "pinyin": "nǎi",
    "grade": "G1上",
    "strokes": 5,
    "seq": 240,
    "words": [
      "牛奶",
      "奶奶"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "叔",
    "pinyin": "shū",
    "grade": "G1上",
    "strokes": 8,
    "seq": 241,
    "words": [
      "叔叔",
      "大叔"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "姐",
    "pinyin": "jiě",
    "grade": "G1上",
    "strokes": 8,
    "seq": 242,
    "words": [
      "姐姐",
      "大姐"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "妹",
    "pinyin": "mèi",
    "grade": "G1上",
    "strokes": 8,
    "seq": 243,
    "words": [
      "妹妹",
      "姐妹"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "比",
    "pinyin": "bǐ",
    "grade": "G1上",
    "strokes": 4,
    "seq": 244,
    "words": [
      "比较",
      "比赛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "尾",
    "pinyin": "wěi",
    "grade": "G1上",
    "strokes": 7,
    "seq": 245,
    "words": [
      "尾巴",
      "结尾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "巴",
    "pinyin": "bā",
    "grade": "G1上",
    "strokes": 4,
    "seq": 246,
    "words": [
      "尾巴",
      "下巴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "谁",
    "pinyin": "shuí",
    "grade": "G1上",
    "strokes": 10,
    "seq": 247,
    "words": [
      "谁人",
      "是谁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "长",
    "pinyin": "cháng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 248,
    "words": [
      "长江",
      "长短"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "cháng",
      "zhǎng"
    ],
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "短",
    "pinyin": "duǎn",
    "grade": "G1上",
    "strokes": 12,
    "seq": 249,
    "words": [
      "长短",
      "短小"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "把",
    "pinyin": "bǎ",
    "grade": "G1上",
    "strokes": 7,
    "seq": 250,
    "words": [
      "把手",
      "一把"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "伞",
    "pinyin": "sǎn",
    "grade": "G1上",
    "strokes": 6,
    "seq": 251,
    "words": [
      "雨伞",
      "打伞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "兔",
    "pinyin": "tù",
    "grade": "G1上",
    "strokes": 8,
    "seq": 252,
    "words": [
      "兔子",
      "白兔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "最",
    "pinyin": "zuì",
    "grade": "G1上",
    "strokes": 12,
    "seq": 253,
    "words": [
      "最后",
      "最好"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "公",
    "pinyin": "gōng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 254,
    "words": [
      "公鸡",
      "公园"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "喝",
    "pinyin": "hē",
    "grade": "G1上",
    "strokes": 12,
    "seq": 255,
    "words": [
      "喝水",
      "喝茶"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第9课",
    "pronunciations": [
      "hē",
      "hè"
    ]
  },
  {
    "char": "只",
    "pinyin": "zhī",
    "grade": "G1上",
    "strokes": 5,
    "seq": 256,
    "words": [
      "几只",
      "只身"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第9课",
    "pronunciations": [
      "zhī",
      "zhǐ"
    ]
  },
  {
    "char": "处",
    "pinyin": "chù",
    "grade": "G1上",
    "strokes": 5,
    "seq": 257,
    "words": [
      "到处",
      "别处"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第9课",
    "pronunciations": [
      "chù",
      "chǔ"
    ]
  },
  {
    "char": "找",
    "pinyin": "zhǎo",
    "grade": "G1上",
    "strokes": 7,
    "seq": 258,
    "words": [
      "找到",
      "找人"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "着",
    "pinyin": "zháo",
    "grade": "G1上",
    "strokes": 11,
    "seq": 259,
    "words": [
      "着急",
      "着火"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhe",
      "zháo",
      "zhuó"
    ],
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "许",
    "pinyin": "xǔ",
    "grade": "G1上",
    "strokes": 6,
    "seq": 260,
    "words": [
      "许多",
      "许可"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "石",
    "pinyin": "shí",
    "grade": "G1上",
    "strokes": 5,
    "seq": 261,
    "words": [
      "石头",
      "石子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "出",
    "pinyin": "chū",
    "grade": "G1上",
    "strokes": 5,
    "seq": 262,
    "words": [
      "出去",
      "出来"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "法",
    "pinyin": "fǎ",
    "grade": "G1上",
    "strokes": 8,
    "seq": 263,
    "words": [
      "方法",
      "办法"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "放",
    "pinyin": "fàng",
    "grade": "G1上",
    "strokes": 8,
    "seq": 264,
    "words": [
      "放心",
      "放学"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "进",
    "pinyin": "jìn",
    "grade": "G1上",
    "strokes": 7,
    "seq": 265,
    "words": [
      "进去",
      "进来"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "高",
    "pinyin": "gāo",
    "grade": "G1上",
    "strokes": 10,
    "seq": 266,
    "words": [
      "高大",
      "高兴"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第9课"
  },
  {
    "char": "点",
    "pinyin": "diǎn",
    "grade": "G1上",
    "strokes": 9,
    "seq": 267,
    "words": [
      "一点",
      "点头"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "数",
    "pinyin": "shǔ",
    "grade": "G1上",
    "strokes": 13,
    "seq": 268,
    "words": [
      "数钱",
      "数不清"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shù",
      "shǔ"
    ],
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "彩",
    "pinyin": "cǎi",
    "grade": "G1上",
    "strokes": 11,
    "seq": 269,
    "words": [
      "彩色",
      "精彩"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "半",
    "pinyin": "bàn",
    "grade": "G1上",
    "strokes": 5,
    "seq": 270,
    "words": [
      "一半",
      "半天"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "空",
    "pinyin": "kōng",
    "grade": "G1上",
    "strokes": 8,
    "seq": 271,
    "words": [
      "天空",
      "空气"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第10课",
    "pronunciations": [
      "kōng",
      "kòng"
    ]
  },
  {
    "char": "问",
    "pinyin": "wèn",
    "grade": "G1上",
    "strokes": 6,
    "seq": 272,
    "words": [
      "问题",
      "问好"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "回",
    "pinyin": "huí",
    "grade": "G1上",
    "strokes": 6,
    "seq": 273,
    "words": [
      "回来",
      "回家"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "答",
    "pinyin": "dá",
    "grade": "G1上",
    "strokes": 12,
    "seq": 274,
    "words": [
      "回答",
      "答题"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第10课",
    "pronunciations": [
      "dá",
      "dā"
    ]
  },
  {
    "char": "方",
    "pinyin": "fāng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 275,
    "words": [
      "方向",
      "地方"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "久",
    "pinyin": "jiǔ",
    "grade": "G1上",
    "strokes": 3,
    "seq": 276,
    "words": [
      "很久",
      "永久"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "更",
    "pinyin": "gēng",
    "grade": "G1上",
    "strokes": 7,
    "seq": 277,
    "words": [
      "三更",
      "更换"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "第10课",
    "pronunciations": [
      "gēng",
      "gèng"
    ]
  },
  {
    "char": "长",
    "pinyin": "zhǎng",
    "grade": "G1上",
    "strokes": 4,
    "seq": 278,
    "words": [
      "长大",
      "成长"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "cháng",
      "zhǎng"
    ],
    "section": "识字",
    "lesson": "第10课"
  },
  {
    "char": "牛",
    "pinyin": "niú",
    "grade": "G1上",
    "strokes": 4,
    "seq": 279,
    "words": [
      "水牛",
      "牛奶"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "羊",
    "pinyin": "yáng",
    "grade": "G1上",
    "strokes": 6,
    "seq": 280,
    "words": [
      "小羊",
      "山羊"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "爪",
    "pinyin": "zhǎo",
    "grade": "G1上",
    "strokes": 4,
    "seq": 281,
    "words": [
      "凤爪",
      "爪牙"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地八",
    "pronunciations": [
      "zhǎo",
      "zhuǎ"
    ]
  },
  {
    "char": "元",
    "pinyin": "yuán",
    "grade": "G1上",
    "strokes": 4,
    "seq": 282,
    "words": [
      "元旦",
      "一元"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "拼",
    "pinyin": "pīn",
    "grade": "G1上",
    "strokes": 9,
    "seq": 283,
    "words": [
      "拼音",
      "拼接"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "音",
    "pinyin": "yīn",
    "grade": "G1上",
    "strokes": 9,
    "seq": 284,
    "words": [
      "声音",
      "音乐"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "霜",
    "pinyin": "shuāng",
    "grade": "G1下",
    "strokes": 17,
    "seq": 1,
    "words": [
      "冰霜",
      "霜冻"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "吹",
    "pinyin": "chuī",
    "grade": "G1下",
    "strokes": 7,
    "seq": 2,
    "words": [
      "吹风",
      "吹牛"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "落",
    "pinyin": "luò",
    "grade": "G1下",
    "strokes": 12,
    "seq": 3,
    "words": [
      "落叶",
      "日落"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字1",
    "pronunciations": [
      "luò",
      "là"
    ]
  },
  {
    "char": "降",
    "pinyin": "jiàng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 4,
    "words": [
      "降落",
      "下降"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字1",
    "pronunciations": [
      "jiàng",
      "xiáng"
    ]
  },
  {
    "char": "飘",
    "pinyin": "piāo",
    "grade": "G1下",
    "strokes": 15,
    "seq": 5,
    "words": [
      "飘动",
      "飘浮"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "游",
    "pinyin": "yóu",
    "grade": "G1下",
    "strokes": 12,
    "seq": 6,
    "words": [
      "游泳",
      "游戏"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "池",
    "pinyin": "chí",
    "grade": "G1下",
    "strokes": 6,
    "seq": 7,
    "words": [
      "水池",
      "池塘"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "入",
    "pinyin": "rù",
    "grade": "G1下",
    "strokes": 2,
    "seq": 8,
    "words": [
      "进入",
      "入口"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "氏",
    "pinyin": "shì",
    "grade": "G1下",
    "strokes": 4,
    "seq": 9,
    "words": [
      "姓氏",
      "氏族"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "什",
    "pinyin": "shén",
    "grade": "G1下",
    "strokes": 4,
    "seq": 10,
    "words": [
      "什么",
      "什锦"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "李",
    "pinyin": "lǐ",
    "grade": "G1下",
    "strokes": 7,
    "seq": 11,
    "words": [
      "李子",
      "姓李"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "张",
    "pinyin": "zhāng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 12,
    "words": [
      "张开",
      "一张"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "弓",
    "pinyin": "gōng",
    "grade": "G1下",
    "strokes": 3,
    "seq": 13,
    "words": [
      "弓箭",
      "弯弓"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "古",
    "pinyin": "gǔ",
    "grade": "G1下",
    "strokes": 5,
    "seq": 14,
    "words": [
      "古代",
      "古诗"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "胡",
    "pinyin": "hú",
    "grade": "G1下",
    "strokes": 9,
    "seq": 15,
    "words": [
      "胡子",
      "胡须"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "吴",
    "pinyin": "wú",
    "grade": "G1下",
    "strokes": 7,
    "seq": 16,
    "words": [
      "吴国",
      "姓吴"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "言",
    "pinyin": "yán",
    "grade": "G1下",
    "strokes": 7,
    "seq": 17,
    "words": [
      "语言",
      "发言"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "孙",
    "pinyin": "sūn",
    "grade": "G1下",
    "strokes": 6,
    "seq": 18,
    "words": [
      "孙子",
      "孙女"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "河",
    "pinyin": "hé",
    "grade": "G1下",
    "strokes": 8,
    "seq": 19,
    "words": [
      "河水",
      "小河"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "晴",
    "pinyin": "qíng",
    "grade": "G1下",
    "strokes": 12,
    "seq": 20,
    "words": [
      "晴天",
      "晴朗"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "眼",
    "pinyin": "yǎn",
    "grade": "G1下",
    "strokes": 11,
    "seq": 21,
    "words": [
      "眼睛",
      "眼光"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "睛",
    "pinyin": "jīng",
    "grade": "G1下",
    "strokes": 13,
    "seq": 22,
    "words": [
      "眼睛",
      "点睛"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "保",
    "pinyin": "bǎo",
    "grade": "G1下",
    "strokes": 9,
    "seq": 23,
    "words": [
      "保护",
      "保持"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "护",
    "pinyin": "hù",
    "grade": "G1下",
    "strokes": 7,
    "seq": 24,
    "words": [
      "保护",
      "护士"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "苗",
    "pinyin": "miáo",
    "grade": "G1下",
    "strokes": 8,
    "seq": 25,
    "words": [
      "禾苗",
      "树苗"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "吃",
    "pinyin": "chī",
    "grade": "G1下",
    "strokes": 6,
    "seq": 26,
    "words": [
      "吃饭",
      "好吃"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "事",
    "pinyin": "shì",
    "grade": "G1下",
    "strokes": 8,
    "seq": 27,
    "words": [
      "事情",
      "故事"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "情",
    "pinyin": "qíng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 28,
    "words": [
      "感情",
      "心情"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "请",
    "pinyin": "qǐng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 29,
    "words": [
      "请进",
      "请问"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "让",
    "pinyin": "ràng",
    "grade": "G1下",
    "strokes": 5,
    "seq": 30,
    "words": [
      "让开",
      "让步"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "猜",
    "pinyin": "cāi",
    "grade": "G1下",
    "strokes": 11,
    "seq": 31,
    "words": [
      "猜想",
      "猜测"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "边",
    "pinyin": "biān",
    "grade": "G1下",
    "strokes": 5,
    "seq": 32,
    "words": [
      "旁边",
      "一边"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "凉",
    "pinyin": "liáng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 33,
    "words": [
      "凉快",
      "凉爽"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "喜",
    "pinyin": "xǐ",
    "grade": "G1下",
    "strokes": 12,
    "seq": 34,
    "words": [
      "喜欢",
      "欢喜"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "欢",
    "pinyin": "huān",
    "grade": "G1下",
    "strokes": 6,
    "seq": 35,
    "words": [
      "欢乐",
      "喜欢"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "时",
    "pinyin": "shí",
    "grade": "G1下",
    "strokes": 7,
    "seq": 36,
    "words": [
      "时间",
      "时候"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "怕",
    "pinyin": "pà",
    "grade": "G1下",
    "strokes": 8,
    "seq": 37,
    "words": [
      "害怕",
      "不怕"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "攻",
    "pinyin": "gōng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 38,
    "words": [
      "攻击",
      "进攻"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "令",
    "pinyin": "lìng",
    "grade": "G1下",
    "strokes": 5,
    "seq": 39,
    "words": [
      "命令",
      "令天"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "感",
    "pinyin": "gǎn",
    "grade": "G1下",
    "strokes": 13,
    "seq": 40,
    "words": [
      "感动",
      "感觉"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "动",
    "pinyin": "dòng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 41,
    "words": [
      "动物",
      "动作"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "万",
    "pinyin": "wàn",
    "grade": "G1下",
    "strokes": 3,
    "seq": 42,
    "words": [
      "一万",
      "万一"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "无",
    "pinyin": "wú",
    "grade": "G1下",
    "strokes": 4,
    "seq": 43,
    "words": [
      "无法",
      "无数"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "识",
    "pinyin": "shí",
    "grade": "G1下",
    "strokes": 7,
    "seq": 44,
    "words": [
      "认识",
      "识别"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "语文园地一",
    "pronunciations": [
      "shí",
      "zhì"
    ]
  },
  {
    "char": "组",
    "pinyin": "zǔ",
    "grade": "G1下",
    "strokes": 8,
    "seq": 45,
    "words": [
      "组成",
      "小组"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "计",
    "pinyin": "jì",
    "grade": "G1下",
    "strokes": 4,
    "seq": 46,
    "words": [
      "计算",
      "计划"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "算",
    "pinyin": "suàn",
    "grade": "G1下",
    "strokes": 14,
    "seq": 47,
    "words": [
      "计算",
      "算术"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "减",
    "pinyin": "jiǎn",
    "grade": "G1下",
    "strokes": 11,
    "seq": 48,
    "words": [
      "减少",
      "减法"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "式",
    "pinyin": "shì",
    "grade": "G1下",
    "strokes": 6,
    "seq": 49,
    "words": [
      "公式",
      "样式"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "图",
    "pinyin": "tú",
    "grade": "G1下",
    "strokes": 8,
    "seq": 50,
    "words": [
      "图画",
      "地图"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "形",
    "pinyin": "xíng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 51,
    "words": [
      "形状",
      "图形"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "卡",
    "pinyin": "kǎ",
    "grade": "G1下",
    "strokes": 5,
    "seq": 52,
    "words": [
      "卡片",
      "卡住"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "合",
    "pinyin": "hé",
    "grade": "G1下",
    "strokes": 6,
    "seq": 53,
    "words": [
      "合作",
      "合唱"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "唱",
    "pinyin": "chàng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 54,
    "words": [
      "唱歌",
      "歌唱"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "团",
    "pinyin": "tuán",
    "grade": "G1下",
    "strokes": 6,
    "seq": 55,
    "words": [
      "团结",
      "团体"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地一"
  },
  {
    "char": "热",
    "pinyin": "rè",
    "grade": "G1下",
    "strokes": 10,
    "seq": 56,
    "words": [
      "热爱",
      "热水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "爱",
    "pinyin": "ài",
    "grade": "G1下",
    "strokes": 10,
    "seq": 57,
    "words": [
      "爱心",
      "可爱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "共",
    "pinyin": "gòng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 58,
    "words": [
      "一共",
      "共同"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "产",
    "pinyin": "chǎn",
    "grade": "G1下",
    "strokes": 6,
    "seq": 59,
    "words": [
      "生产",
      "产品"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "党",
    "pinyin": "dǎng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 60,
    "words": [
      "共产党",
      "政党"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "太",
    "pinyin": "tài",
    "grade": "G1下",
    "strokes": 4,
    "seq": 61,
    "words": [
      "太阳",
      "太多"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "阳",
    "pinyin": "yáng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 62,
    "words": [
      "太阳",
      "阳光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "光",
    "pinyin": "guāng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 63,
    "words": [
      "光明",
      "阳光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "怀",
    "pinyin": "huái",
    "grade": "G1下",
    "strokes": 7,
    "seq": 64,
    "words": [
      "怀抱",
      "怀念"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "抱",
    "pinyin": "bào",
    "grade": "G1下",
    "strokes": 8,
    "seq": 65,
    "words": [
      "拥抱",
      "抱住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "幸",
    "pinyin": "xìng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 66,
    "words": [
      "幸福",
      "幸运"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "福",
    "pinyin": "fú",
    "grade": "G1下",
    "strokes": 13,
    "seq": 67,
    "words": [
      "幸福",
      "祝福"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "成",
    "pinyin": "chéng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 68,
    "words": [
      "成功",
      "完成"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读1"
  },
  {
    "char": "井",
    "pinyin": "jǐng",
    "grade": "G1下",
    "strokes": 4,
    "seq": 69,
    "words": [
      "水井",
      "井口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "城",
    "pinyin": "chéng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 70,
    "words": [
      "城市",
      "长城"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "村",
    "pinyin": "cūn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 71,
    "words": [
      "农村",
      "村子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "毛",
    "pinyin": "máo",
    "grade": "G1下",
    "strokes": 4,
    "seq": 72,
    "words": [
      "毛泽东",
      "毛笔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "主",
    "pinyin": "zhǔ",
    "grade": "G1下",
    "strokes": 5,
    "seq": 73,
    "words": [
      "主人",
      "主要"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "席",
    "pinyin": "xí",
    "grade": "G1下",
    "strokes": 10,
    "seq": 74,
    "words": [
      "主席",
      "出席"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "住",
    "pinyin": "zhù",
    "grade": "G1下",
    "strokes": 7,
    "seq": 75,
    "words": [
      "住房",
      "住在"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "乡",
    "pinyin": "xiāng",
    "grade": "G1下",
    "strokes": 3,
    "seq": 76,
    "words": [
      "家乡",
      "乡村"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "亲",
    "pinyin": "qīn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 77,
    "words": [
      "亲人",
      "亲切"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "战",
    "pinyin": "zhàn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 78,
    "words": [
      "战士",
      "战斗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "士",
    "pinyin": "shì",
    "grade": "G1下",
    "strokes": 3,
    "seq": 79,
    "words": [
      "士兵",
      "人士"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "想",
    "pinyin": "xiǎng",
    "grade": "G1下",
    "strokes": 13,
    "seq": 80,
    "words": [
      "想念",
      "想法"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "念",
    "pinyin": "niàn",
    "grade": "G1下",
    "strokes": 8,
    "seq": 81,
    "words": [
      "思念",
      "想念"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读2"
  },
  {
    "char": "告",
    "pinyin": "gào",
    "grade": "G1下",
    "strokes": 7,
    "seq": 82,
    "words": [
      "告诉",
      "告别"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "诉",
    "pinyin": "sù",
    "grade": "G1下",
    "strokes": 7,
    "seq": 83,
    "words": [
      "告诉",
      "投诉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "走",
    "pinyin": "zǒu",
    "grade": "G1下",
    "strokes": 7,
    "seq": 84,
    "words": [
      "走路",
      "走开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "京",
    "pinyin": "jīng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 85,
    "words": [
      "北京",
      "京城"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "座",
    "pinyin": "zuò",
    "grade": "G1下",
    "strokes": 10,
    "seq": 86,
    "words": [
      "座位",
      "一座"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "安",
    "pinyin": "ān",
    "grade": "G1下",
    "strokes": 6,
    "seq": 87,
    "words": [
      "安全",
      "平安"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "广",
    "pinyin": "guǎng",
    "grade": "G1下",
    "strokes": 3,
    "seq": 88,
    "words": [
      "广大",
      "广场"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "场",
    "pinyin": "chǎng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 89,
    "words": [
      "广场",
      "操场"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "阅读3",
    "pronunciations": [
      "chǎng",
      "cháng"
    ]
  },
  {
    "char": "非",
    "pinyin": "fēi",
    "grade": "G1下",
    "strokes": 8,
    "seq": 90,
    "words": [
      "非常",
      "是非"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "宽",
    "pinyin": "kuān",
    "grade": "G1下",
    "strokes": 10,
    "seq": 91,
    "words": [
      "宽广",
      "宽度"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "丽",
    "pinyin": "lì",
    "grade": "G1下",
    "strokes": 7,
    "seq": 92,
    "words": [
      "美丽",
      "华丽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "洁",
    "pinyin": "jié",
    "grade": "G1下",
    "strokes": 9,
    "seq": 93,
    "words": [
      "清洁",
      "整洁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读3"
  },
  {
    "char": "认",
    "pinyin": "rèn",
    "grade": "G1下",
    "strokes": 4,
    "seq": 94,
    "words": [
      "认识",
      "认真"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "连",
    "pinyin": "lián",
    "grade": "G1下",
    "strokes": 7,
    "seq": 95,
    "words": [
      "连接",
      "连续"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "选",
    "pinyin": "xuǎn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 96,
    "words": [
      "选择",
      "选中"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "圈",
    "pinyin": "quān",
    "grade": "G1下",
    "strokes": 11,
    "seq": 97,
    "words": [
      "圆圈",
      "圈子"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "语文园地二",
    "pronunciations": [
      "quān",
      "juàn"
    ]
  },
  {
    "char": "涂",
    "pinyin": "tú",
    "grade": "G1下",
    "strokes": 10,
    "seq": 98,
    "words": [
      "涂色",
      "涂料"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "填",
    "pinyin": "tián",
    "grade": "G1下",
    "strokes": 13,
    "seq": 99,
    "words": [
      "填写",
      "填空"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "试",
    "pinyin": "shì",
    "grade": "G1下",
    "strokes": 8,
    "seq": 100,
    "words": [
      "考试",
      "尝试"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "练",
    "pinyin": "liàn",
    "grade": "G1下",
    "strokes": 8,
    "seq": 101,
    "words": [
      "练习",
      "训练"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地二"
  },
  {
    "char": "玩",
    "pinyin": "wán",
    "grade": "G1下",
    "strokes": 8,
    "seq": 102,
    "words": [
      "好玩",
      "玩具"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "得",
    "pinyin": "dé",
    "grade": "G1下",
    "strokes": 11,
    "seq": 103,
    "words": [
      "得到",
      "得分"
    ],
    "section": "阅读",
    "lesson": "阅读4",
    "isDuoyinzi": true,
    "pronunciations": [
      "dé",
      "de",
      "děi"
    ]
  },
  {
    "char": "急",
    "pinyin": "jí",
    "grade": "G1下",
    "strokes": 9,
    "seq": 104,
    "words": [
      "着急",
      "急忙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "直",
    "pinyin": "zhí",
    "grade": "G1下",
    "strokes": 8,
    "seq": 105,
    "words": [
      "一直",
      "笔直"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "哭",
    "pinyin": "kū",
    "grade": "G1下",
    "strokes": 10,
    "seq": 106,
    "words": [
      "哭泣",
      "大哭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "跟",
    "pinyin": "gēn",
    "grade": "G1下",
    "strokes": 13,
    "seq": 107,
    "words": [
      "跟着",
      "跟从"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "忽",
    "pinyin": "hū",
    "grade": "G1下",
    "strokes": 8,
    "seq": 108,
    "words": [
      "忽然",
      "忽视"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "然",
    "pinyin": "rán",
    "grade": "G1下",
    "strokes": 12,
    "seq": 109,
    "words": [
      "然后",
      "忽然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "听",
    "pinyin": "tīng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 110,
    "words": [
      "听话",
      "听到"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "喊",
    "pinyin": "hǎn",
    "grade": "G1下",
    "strokes": 12,
    "seq": 111,
    "words": [
      "叫喊",
      "呼喊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "快",
    "pinyin": "kuài",
    "grade": "G1下",
    "strokes": 7,
    "seq": 112,
    "words": [
      "快乐",
      "快点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "已",
    "pinyin": "yǐ",
    "grade": "G1下",
    "strokes": 3,
    "seq": 113,
    "words": [
      "已经",
      "而已"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "背",
    "pinyin": "bèi",
    "grade": "G1下",
    "strokes": 9,
    "seq": 114,
    "words": [
      "背后",
      "背诵"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bèi",
      "bēi"
    ],
    "section": "阅读",
    "lesson": "阅读4"
  },
  {
    "char": "只",
    "pinyin": "zhǐ",
    "grade": "G1下",
    "strokes": 5,
    "seq": 115,
    "words": [
      "只要",
      "只是"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhī",
      "zhǐ"
    ],
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "很",
    "pinyin": "hěn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 116,
    "words": [
      "很好",
      "很多"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "孤",
    "pinyin": "gū",
    "grade": "G1下",
    "strokes": 8,
    "seq": 117,
    "words": [
      "孤独",
      "孤儿"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "单",
    "pinyin": "dān",
    "grade": "G1下",
    "strokes": 8,
    "seq": 118,
    "words": [
      "简单",
      "单独"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第5课",
    "pronunciations": [
      "dān",
      "chán"
    ]
  },
  {
    "char": "种",
    "pinyin": "zhǒng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 119,
    "words": [
      "种子",
      "种类"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第5课",
    "pronunciations": [
      "zhǒng",
      "zhòng"
    ]
  },
  {
    "char": "每",
    "pinyin": "měi",
    "grade": "G1下",
    "strokes": 7,
    "seq": 120,
    "words": [
      "每天",
      "每个"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "都",
    "pinyin": "dōu",
    "grade": "G1下",
    "strokes": 10,
    "seq": 121,
    "words": [
      "都有",
      "全都"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第5课",
    "pronunciations": [
      "dōu",
      "dū"
    ]
  },
  {
    "char": "邻",
    "pinyin": "lín",
    "grade": "G1下",
    "strokes": 7,
    "seq": 122,
    "words": [
      "邻居",
      "邻近"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "居",
    "pinyin": "jū",
    "grade": "G1下",
    "strokes": 8,
    "seq": 123,
    "words": [
      "居住",
      "居民"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "叫",
    "pinyin": "jiào",
    "grade": "G1下",
    "strokes": 5,
    "seq": 124,
    "words": [
      "叫喊",
      "叫做"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "招",
    "pinyin": "zhāo",
    "grade": "G1下",
    "strokes": 8,
    "seq": 125,
    "words": [
      "招手",
      "招呼"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "呼",
    "pinyin": "hū",
    "grade": "G1下",
    "strokes": 8,
    "seq": 126,
    "words": [
      "呼吸",
      "呼喊"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "乐",
    "pinyin": "lè",
    "grade": "G1下",
    "strokes": 5,
    "seq": 127,
    "words": [
      "快乐",
      "欢乐"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lè",
      "yuè"
    ],
    "section": "课文",
    "lesson": "第5课"
  },
  {
    "char": "怎",
    "pinyin": "zěn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 128,
    "words": [
      "怎么",
      "怎样"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "独",
    "pinyin": "dú",
    "grade": "G1下",
    "strokes": 9,
    "seq": 129,
    "words": [
      "独自",
      "独立"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "跳",
    "pinyin": "tiào",
    "grade": "G1下",
    "strokes": 13,
    "seq": 130,
    "words": [
      "跳绳",
      "跳高"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "绳",
    "pinyin": "shéng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 131,
    "words": [
      "跳绳",
      "绳子"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "当",
    "pinyin": "dāng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 132,
    "words": [
      "当时",
      "当然"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第6课",
    "pronunciations": [
      "dāng",
      "dàng"
    ]
  },
  {
    "char": "还",
    "pinyin": "hái",
    "grade": "G1下",
    "strokes": 7,
    "seq": 133,
    "words": [
      "还是",
      "还有"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hái",
      "huán"
    ],
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "乐",
    "pinyin": "yuè",
    "grade": "G1下",
    "strokes": 5,
    "seq": 134,
    "words": [
      "音乐",
      "乐器"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lè",
      "yuè"
    ],
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "得",
    "pinyin": "de",
    "grade": "G1下",
    "strokes": 11,
    "seq": 135,
    "words": [
      "觉得",
      "走得快"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dé",
      "de",
      "děi"
    ],
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "羽",
    "pinyin": "yǔ",
    "grade": "G1下",
    "strokes": 6,
    "seq": 136,
    "words": [
      "羽毛",
      "羽毛球"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "球",
    "pinyin": "qiú",
    "grade": "G1下",
    "strokes": 11,
    "seq": 137,
    "words": [
      "足球",
      "打球"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "劲",
    "pinyin": "jìn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 138,
    "words": [
      "用劲",
      "劲头"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第6课",
    "pronunciations": [
      "jìn",
      "jìng"
    ]
  },
  {
    "char": "轮",
    "pinyin": "lún",
    "grade": "G1下",
    "strokes": 8,
    "seq": 139,
    "words": [
      "轮流",
      "车轮"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "排",
    "pinyin": "pái",
    "grade": "G1下",
    "strokes": 11,
    "seq": 140,
    "words": [
      "排队",
      "排列"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第6课"
  },
  {
    "char": "母",
    "pinyin": "mǔ",
    "grade": "G1下",
    "strokes": 5,
    "seq": 141,
    "words": [
      "母亲",
      "母子"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "页",
    "pinyin": "yè",
    "grade": "G1下",
    "strokes": 6,
    "seq": 142,
    "words": [
      "一页",
      "书页"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "止",
    "pinyin": "zhǐ",
    "grade": "G1下",
    "strokes": 4,
    "seq": 143,
    "words": [
      "停止",
      "不止"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "斤",
    "pinyin": "jīn",
    "grade": "G1下",
    "strokes": 4,
    "seq": 144,
    "words": [
      "一斤",
      "公斤"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "寸",
    "pinyin": "cùn",
    "grade": "G1下",
    "strokes": 3,
    "seq": 145,
    "words": [
      "尺寸",
      "方寸"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "丁",
    "pinyin": "dīng",
    "grade": "G1下",
    "strokes": 2,
    "seq": 146,
    "words": [
      "园丁",
      "壮丁"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "千",
    "pinyin": "qiān",
    "grade": "G1下",
    "strokes": 3,
    "seq": 147,
    "words": [
      "一千",
      "千万"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "全",
    "pinyin": "quán",
    "grade": "G1下",
    "strokes": 6,
    "seq": 148,
    "words": [
      "全部",
      "安全"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地三"
  },
  {
    "char": "静",
    "pinyin": "jìng",
    "grade": "G1下",
    "strokes": 14,
    "seq": 150,
    "words": [
      "安静",
      "静止"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "思",
    "pinyin": "sī",
    "grade": "G1下",
    "strokes": 9,
    "seq": 151,
    "words": [
      "思考",
      "思想"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "床",
    "pinyin": "chuáng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 152,
    "words": [
      "起床",
      "小床"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "疑",
    "pinyin": "yí",
    "grade": "G1下",
    "strokes": 14,
    "seq": 153,
    "words": [
      "怀疑",
      "疑问"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "举",
    "pinyin": "jǔ",
    "grade": "G1下",
    "strokes": 9,
    "seq": 154,
    "words": [
      "举手",
      "举重"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "望",
    "pinyin": "wàng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 155,
    "words": [
      "希望",
      "望着"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "低",
    "pinyin": "dī",
    "grade": "G1下",
    "strokes": 7,
    "seq": 156,
    "words": [
      "低头",
      "高低"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "故",
    "pinyin": "gù",
    "grade": "G1下",
    "strokes": 9,
    "seq": 157,
    "words": [
      "故乡",
      "故事"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第7课"
  },
  {
    "char": "胆",
    "pinyin": "dǎn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 158,
    "words": [
      "大胆",
      "胆子"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "敢",
    "pinyin": "gǎn",
    "grade": "G1下",
    "strokes": 11,
    "seq": 159,
    "words": [
      "勇敢",
      "不敢"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "勇",
    "pinyin": "yǒng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 160,
    "words": [
      "勇敢",
      "勇气"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "讲",
    "pinyin": "jiǎng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 161,
    "words": [
      "讲课",
      "讲话"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "窗",
    "pinyin": "chuāng",
    "grade": "G1下",
    "strokes": 12,
    "seq": 162,
    "words": [
      "窗户",
      "窗外"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "乱",
    "pinyin": "luàn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 163,
    "words": [
      "混乱",
      "乱跑"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "拉",
    "pinyin": "lā",
    "grade": "G1下",
    "strokes": 8,
    "seq": 164,
    "words": [
      "拉手",
      "拉住"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "样",
    "pinyin": "yàng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 165,
    "words": [
      "样子",
      "一样"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "笑",
    "pinyin": "xiào",
    "grade": "G1下",
    "strokes": 10,
    "seq": 166,
    "words": [
      "微笑",
      "大笑"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "再",
    "pinyin": "zài",
    "grade": "G1下",
    "strokes": 6,
    "seq": 167,
    "words": [
      "再见",
      "再次"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "睡",
    "pinyin": "shuì",
    "grade": "G1下",
    "strokes": 13,
    "seq": 168,
    "words": [
      "睡觉",
      "午睡"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第8课"
  },
  {
    "char": "觉",
    "pinyin": "jué",
    "grade": "G1下",
    "strokes": 9,
    "seq": 169,
    "words": [
      "感觉",
      "发觉"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第8课",
    "pronunciations": [
      "jué",
      "jiào"
    ]
  },
  {
    "char": "端",
    "pinyin": "duān",
    "grade": "G1下",
    "strokes": 14,
    "seq": 170,
    "words": [
      "端正",
      "端午"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "粽",
    "pinyin": "zòng",
    "grade": "G1下",
    "strokes": 14,
    "seq": 171,
    "words": [
      "粽子",
      "粽叶"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "节",
    "pinyin": "jié",
    "grade": "G1下",
    "strokes": 5,
    "seq": 172,
    "words": [
      "节日",
      "春节"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "总",
    "pinyin": "zǒng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 173,
    "words": [
      "总是",
      "总共"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "煮",
    "pinyin": "zhǔ",
    "grade": "G1下",
    "strokes": 12,
    "seq": 174,
    "words": [
      "煮饭",
      "煮熟"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "盼",
    "pinyin": "pàn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 175,
    "words": [
      "盼望",
      "期盼"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "米",
    "pinyin": "mǐ",
    "grade": "G1下",
    "strokes": 6,
    "seq": 176,
    "words": [
      "大米",
      "米饭"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "枣",
    "pinyin": "zǎo",
    "grade": "G1下",
    "strokes": 8,
    "seq": 177,
    "words": [
      "红枣",
      "枣子"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "甜",
    "pinyin": "tián",
    "grade": "G1下",
    "strokes": 11,
    "seq": 178,
    "words": [
      "香甜",
      "甜美"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "分",
    "pinyin": "fēn",
    "grade": "G1下",
    "strokes": 4,
    "seq": 179,
    "words": [
      "分别",
      "分开"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第9课",
    "pronunciations": [
      "fēn",
      "fèn"
    ]
  },
  {
    "char": "鲜",
    "pinyin": "xiān",
    "grade": "G1下",
    "strokes": 14,
    "seq": 180,
    "words": [
      "鲜花",
      "新鲜"
    ],
    "isDuoyinzi": true,
    "section": "课文",
    "lesson": "第9课",
    "pronunciations": [
      "xiān",
      "xiǎn"
    ]
  },
  {
    "char": "肉",
    "pinyin": "ròu",
    "grade": "G1下",
    "strokes": 6,
    "seq": 181,
    "words": [
      "牛肉",
      "吃肉"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "了",
    "pinyin": "liǎo",
    "grade": "G1下",
    "strokes": 2,
    "seq": 182,
    "words": [
      "了解",
      "了却"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "le",
      "liǎo"
    ],
    "section": "课文",
    "lesson": "第9课"
  },
  {
    "char": "册",
    "pinyin": "cè",
    "grade": "G1下",
    "strokes": 5,
    "seq": 183,
    "words": [
      "画册",
      "纪念册"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "支",
    "pinyin": "zhī",
    "grade": "G1下",
    "strokes": 4,
    "seq": 184,
    "words": [
      "支持",
      "一支"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "台",
    "pinyin": "tái",
    "grade": "G1下",
    "strokes": 5,
    "seq": 185,
    "words": [
      "台湾",
      "舞台"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "电",
    "pinyin": "diàn",
    "grade": "G1下",
    "strokes": 5,
    "seq": 186,
    "words": [
      "电话",
      "电力"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "视",
    "pinyin": "shì",
    "grade": "G1下",
    "strokes": 8,
    "seq": 187,
    "words": [
      "电视",
      "视力"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "部",
    "pinyin": "bù",
    "grade": "G1下",
    "strokes": 10,
    "seq": 188,
    "words": [
      "部分",
      "部队"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "机",
    "pinyin": "jī",
    "grade": "G1下",
    "strokes": 6,
    "seq": 189,
    "words": [
      "机器",
      "机会"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "衣",
    "pinyin": "yī",
    "grade": "G1下",
    "strokes": 6,
    "seq": 190,
    "words": [
      "衣服",
      "衣领"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "裤",
    "pinyin": "kù",
    "grade": "G1下",
    "strokes": 12,
    "seq": 191,
    "words": [
      "裤子",
      "短裤"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "被",
    "pinyin": "bèi",
    "grade": "G1下",
    "strokes": 10,
    "seq": 192,
    "words": [
      "被子",
      "被动"
    ],
    "isDuoyinzi": false,
    "section": "课文",
    "lesson": "语文园地四"
  },
  {
    "char": "物",
    "pinyin": "wù",
    "grade": "G1下",
    "strokes": 8,
    "seq": 193,
    "words": [
      "动物",
      "物品"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "捉",
    "pinyin": "zhuō",
    "grade": "G1下",
    "strokes": 10,
    "seq": 194,
    "words": [
      "捉虫",
      "捉住"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "迷",
    "pinyin": "mí",
    "grade": "G1下",
    "strokes": 9,
    "seq": 195,
    "words": [
      "迷路",
      "入迷"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "藏",
    "pinyin": "cáng",
    "grade": "G1下",
    "strokes": 17,
    "seq": 196,
    "words": [
      "躲藏",
      "藏起来"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "造",
    "pinyin": "zào",
    "grade": "G1下",
    "strokes": 10,
    "seq": 197,
    "words": [
      "创造",
      "制造"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "蚂",
    "pinyin": "mǎ",
    "grade": "G1下",
    "strokes": 9,
    "seq": 198,
    "words": [
      "蚂蝗",
      "蚂蚁"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字5",
    "pronunciations": [
      "mǎ",
      "mà"
    ]
  },
  {
    "char": "蚁",
    "pinyin": "yǐ",
    "grade": "G1下",
    "strokes": 9,
    "seq": 199,
    "words": [
      "蚂蚁",
      "白蚁"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "运",
    "pinyin": "yùn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 200,
    "words": [
      "运动",
      "运气"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "食",
    "pinyin": "shí",
    "grade": "G1下",
    "strokes": 9,
    "seq": 201,
    "words": [
      "食物",
      "粮食"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "粮",
    "pinyin": "liáng",
    "grade": "G1下",
    "strokes": 13,
    "seq": 202,
    "words": [
      "粮食",
      "口粮"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "房",
    "pinyin": "fáng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 203,
    "words": [
      "房子",
      "房间"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "结",
    "pinyin": "jié",
    "grade": "G1下",
    "strokes": 9,
    "seq": 204,
    "words": [
      "结束",
      "结果"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jié",
      "jiē"
    ],
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "网",
    "pinyin": "wǎng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 205,
    "words": [
      "上网",
      "网球"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字5"
  },
  {
    "char": "圆",
    "pinyin": "yuán",
    "grade": "G1下",
    "strokes": 10,
    "seq": 206,
    "words": [
      "圆形",
      "团圆"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "严",
    "pinyin": "yán",
    "grade": "G1下",
    "strokes": 7,
    "seq": 207,
    "words": [
      "严格",
      "严重"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "寒",
    "pinyin": "hán",
    "grade": "G1下",
    "strokes": 12,
    "seq": 208,
    "words": [
      "寒冷",
      "寒风"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "酷",
    "pinyin": "kù",
    "grade": "G1下",
    "strokes": 14,
    "seq": 209,
    "words": [
      "酷爱",
      "残酷"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "暑",
    "pinyin": "shǔ",
    "grade": "G1下",
    "strokes": 12,
    "seq": 210,
    "words": [
      "暑假",
      "中暑"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "暖",
    "pinyin": "nuǎn",
    "grade": "G1下",
    "strokes": 13,
    "seq": 211,
    "words": [
      "温暖",
      "暖和"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "晨",
    "pinyin": "chén",
    "grade": "G1下",
    "strokes": 11,
    "seq": 212,
    "words": [
      "早晨",
      "清晨"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "细",
    "pinyin": "xì",
    "grade": "G1下",
    "strokes": 8,
    "seq": 213,
    "words": [
      "细心",
      "仔细"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "朝",
    "pinyin": "zhāo",
    "grade": "G1下",
    "strokes": 12,
    "seq": 214,
    "words": [
      "朝阳",
      "朝气"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字6",
    "pronunciations": [
      "zhāo",
      "cháo"
    ]
  },
  {
    "char": "霞",
    "pinyin": "xiá",
    "grade": "G1下",
    "strokes": 17,
    "seq": 215,
    "words": [
      "晚霞",
      "朝霞"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "夕",
    "pinyin": "xī",
    "grade": "G1下",
    "strokes": 3,
    "seq": 216,
    "words": [
      "夕阳",
      "七夕"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "杨",
    "pinyin": "yáng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 217,
    "words": [
      "杨树",
      "杨柳"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "香",
    "pinyin": "xiāng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 218,
    "words": [
      "香气",
      "花香"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字6"
  },
  {
    "char": "操",
    "pinyin": "cāo",
    "grade": "G1下",
    "strokes": 16,
    "seq": 219,
    "words": [
      "做操",
      "操场"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "拔",
    "pinyin": "bá",
    "grade": "G1下",
    "strokes": 8,
    "seq": 220,
    "words": [
      "拔河",
      "拔草"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "拍",
    "pinyin": "pāi",
    "grade": "G1下",
    "strokes": 8,
    "seq": 221,
    "words": [
      "拍手",
      "拍照"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "跑",
    "pinyin": "pǎo",
    "grade": "G1下",
    "strokes": 12,
    "seq": 222,
    "words": [
      "跑步",
      "赛跑"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "踢",
    "pinyin": "tī",
    "grade": "G1下",
    "strokes": 15,
    "seq": 223,
    "words": [
      "踢球",
      "踢腿"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "铃",
    "pinyin": "líng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 224,
    "words": [
      "铃声",
      "门铃"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "真",
    "pinyin": "zhēn",
    "grade": "G1下",
    "strokes": 10,
    "seq": 225,
    "words": [
      "真的",
      "认真"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "闹",
    "pinyin": "nào",
    "grade": "G1下",
    "strokes": 8,
    "seq": 226,
    "words": [
      "热闹",
      "吵闹"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "丢",
    "pinyin": "diū",
    "grade": "G1下",
    "strokes": 6,
    "seq": 227,
    "words": [
      "丢失",
      "丢掉"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "沙",
    "pinyin": "shā",
    "grade": "G1下",
    "strokes": 7,
    "seq": 228,
    "words": [
      "沙子",
      "沙滩"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "身",
    "pinyin": "shēn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 229,
    "words": [
      "身体",
      "身边"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "体",
    "pinyin": "tǐ",
    "grade": "G1下",
    "strokes": 7,
    "seq": 230,
    "words": [
      "身体",
      "体育"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字7"
  },
  {
    "char": "之",
    "pinyin": "zhī",
    "grade": "G1下",
    "strokes": 3,
    "seq": 231,
    "words": [
      "之后",
      "之前"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "初",
    "pinyin": "chū",
    "grade": "G1下",
    "strokes": 7,
    "seq": 232,
    "words": [
      "初中",
      "初次"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "相",
    "pinyin": "xiāng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 233,
    "words": [
      "相同",
      "互相"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字8",
    "pronunciations": [
      "xiāng",
      "xiàng"
    ]
  },
  {
    "char": "近",
    "pinyin": "jìn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 234,
    "words": [
      "最近",
      "附近"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "习",
    "pinyin": "xí",
    "grade": "G1下",
    "strokes": 3,
    "seq": 235,
    "words": [
      "学习",
      "习惯"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "远",
    "pinyin": "yuǎn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 236,
    "words": [
      "远方",
      "远近"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "教",
    "pinyin": "jiào",
    "grade": "G1下",
    "strokes": 11,
    "seq": 237,
    "words": [
      "教室",
      "教养"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字8",
    "pronunciations": [
      "jiào",
      "jiāo"
    ]
  },
  {
    "char": "道",
    "pinyin": "dào",
    "grade": "G1下",
    "strokes": 12,
    "seq": 238,
    "words": [
      "道路",
      "道理"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "专",
    "pinyin": "zhuān",
    "grade": "G1下",
    "strokes": 4,
    "seq": 239,
    "words": [
      "专心",
      "专业"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "幼",
    "pinyin": "yòu",
    "grade": "G1下",
    "strokes": 5,
    "seq": 240,
    "words": [
      "幼儿",
      "幼稚"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "玉",
    "pinyin": "yù",
    "grade": "G1下",
    "strokes": 5,
    "seq": 241,
    "words": [
      "玉米",
      "玉石"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "知",
    "pinyin": "zhī",
    "grade": "G1下",
    "strokes": 8,
    "seq": 242,
    "words": [
      "知道",
      "知识"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "义",
    "pinyin": "yì",
    "grade": "G1下",
    "strokes": 3,
    "seq": 243,
    "words": [
      "意义",
      "正义"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字8"
  },
  {
    "char": "饭",
    "pinyin": "fàn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 244,
    "words": [
      "吃饭",
      "米饭"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "饱",
    "pinyin": "bǎo",
    "grade": "G1下",
    "strokes": 8,
    "seq": 245,
    "words": [
      "吃饱",
      "饱满"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "茶",
    "pinyin": "chá",
    "grade": "G1下",
    "strokes": 9,
    "seq": 246,
    "words": [
      "茶叶",
      "喝茶"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "泡",
    "pinyin": "pào",
    "grade": "G1下",
    "strokes": 8,
    "seq": 247,
    "words": [
      "泡茶",
      "水泡"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "轻",
    "pinyin": "qīng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 248,
    "words": [
      "轻松",
      "轻重"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "穿",
    "pinyin": "chuān",
    "grade": "G1下",
    "strokes": 9,
    "seq": 249,
    "words": [
      "穿衣",
      "穿过"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "袍",
    "pinyin": "páo",
    "grade": "G1下",
    "strokes": 10,
    "seq": 250,
    "words": [
      "旗袍",
      "长袍"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "鞭",
    "pinyin": "biān",
    "grade": "G1下",
    "strokes": 18,
    "seq": 251,
    "words": [
      "鞭炮",
      "皮鞭"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "炮",
    "pinyin": "pào",
    "grade": "G1下",
    "strokes": 9,
    "seq": 252,
    "words": [
      "鞭炮",
      "大炮"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "语文园地五"
  },
  {
    "char": "诗",
    "pinyin": "shī",
    "grade": "G1下",
    "strokes": 8,
    "seq": 253,
    "words": [
      "古诗",
      "诗人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "首",
    "pinyin": "shǒu",
    "grade": "G1下",
    "strokes": 9,
    "seq": 254,
    "words": [
      "首先",
      "一首"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "偷",
    "pinyin": "tōu",
    "grade": "G1下",
    "strokes": 11,
    "seq": 255,
    "words": [
      "小偷",
      "偷看"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "浮",
    "pinyin": "fú",
    "grade": "G1下",
    "strokes": 10,
    "seq": 256,
    "words": [
      "浮动",
      "漂浮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "萍",
    "pinyin": "píng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 257,
    "words": [
      "浮萍",
      "萍水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "泉",
    "pinyin": "quán",
    "grade": "G1下",
    "strokes": 9,
    "seq": 258,
    "words": [
      "泉水",
      "喷泉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "惜",
    "pinyin": "xī",
    "grade": "G1下",
    "strokes": 11,
    "seq": 259,
    "words": [
      "珍惜",
      "可惜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "照",
    "pinyin": "zhào",
    "grade": "G1下",
    "strokes": 13,
    "seq": 260,
    "words": [
      "照片",
      "日照"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "柔",
    "pinyin": "róu",
    "grade": "G1下",
    "strokes": 9,
    "seq": 261,
    "words": [
      "温柔",
      "柔软"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读10"
  },
  {
    "char": "荷",
    "pinyin": "hé",
    "grade": "G1下",
    "strokes": 10,
    "seq": 262,
    "words": [
      "荷花",
      "荷叶"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "阅读10",
    "pronunciations": [
      "hé",
      "hè"
    ]
  },
  {
    "char": "露",
    "pinyin": "lù",
    "grade": "G1下",
    "strokes": 21,
    "seq": 263,
    "words": [
      "露水",
      "暴露"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "阅读10",
    "pronunciations": [
      "lù",
      "lòu"
    ]
  },
  {
    "char": "角",
    "pinyin": "jiǎo",
    "grade": "G1下",
    "strokes": 7,
    "seq": 264,
    "words": [
      "角度",
      "牛角"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "阅读10",
    "pronunciations": [
      "jiǎo",
      "jué"
    ]
  },
  {
    "char": "浪",
    "pinyin": "làng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 265,
    "words": [
      "波浪",
      "海浪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "迈",
    "pinyin": "mài",
    "grade": "G1下",
    "strokes": 6,
    "seq": 266,
    "words": [
      "迈步",
      "迈开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "悄",
    "pinyin": "qiāo",
    "grade": "G1下",
    "strokes": 10,
    "seq": 267,
    "words": [
      "悄悄话",
      "静悄悄"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "阅读11",
    "pronunciations": [
      "qiāo",
      "qiǎo"
    ]
  },
  {
    "char": "泪",
    "pinyin": "lèi",
    "grade": "G1下",
    "strokes": 8,
    "seq": 268,
    "words": [
      "眼泪",
      "泪水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "次",
    "pinyin": "cì",
    "grade": "G1下",
    "strokes": 6,
    "seq": 269,
    "words": [
      "一次",
      "下次"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "给",
    "pinyin": "gěi",
    "grade": "G1下",
    "strokes": 9,
    "seq": 270,
    "words": [
      "送给",
      "给你"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "壳",
    "pinyin": "ké",
    "grade": "G1下",
    "strokes": 7,
    "seq": 271,
    "words": [
      "贝壳",
      "外壳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "虾",
    "pinyin": "xiā",
    "grade": "G1下",
    "strokes": 9,
    "seq": 272,
    "words": [
      "大虾",
      "虾米"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "装",
    "pinyin": "zhuāng",
    "grade": "G1下",
    "strokes": 12,
    "seq": 273,
    "words": [
      "装修",
      "服装"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "像",
    "pinyin": "xiàng",
    "grade": "G1下",
    "strokes": 13,
    "seq": 274,
    "words": [
      "好像",
      "画像"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "淘",
    "pinyin": "táo",
    "grade": "G1下",
    "strokes": 11,
    "seq": 275,
    "words": [
      "淘气",
      "淘汰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "娃",
    "pinyin": "wá",
    "grade": "G1下",
    "strokes": 9,
    "seq": 276,
    "words": [
      "娃娃",
      "女娃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "阅读11"
  },
  {
    "char": "珠",
    "pinyin": "zhū",
    "grade": "G1下",
    "strokes": 10,
    "seq": 277,
    "words": [
      "珍珠",
      "珠宝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "摇",
    "pinyin": "yáo",
    "grade": "G1下",
    "strokes": 13,
    "seq": 278,
    "words": [
      "摇篮",
      "摇晃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "篮",
    "pinyin": "lán",
    "grade": "G1下",
    "strokes": 16,
    "seq": 279,
    "words": [
      "篮球",
      "花篮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "亮",
    "pinyin": "liàng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 280,
    "words": [
      "明亮",
      "亮光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "晶",
    "pinyin": "jīng",
    "grade": "G1下",
    "strokes": 12,
    "seq": 281,
    "words": [
      "水晶",
      "亮晶晶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "停",
    "pinyin": "tíng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 282,
    "words": [
      "停止",
      "停车"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "坪",
    "pinyin": "píng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 283,
    "words": [
      "草坪",
      "坪地"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "展",
    "pinyin": "zhǎn",
    "grade": "G1下",
    "strokes": 10,
    "seq": 284,
    "words": [
      "展示",
      "展开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "透",
    "pinyin": "tòu",
    "grade": "G1下",
    "strokes": 10,
    "seq": 285,
    "words": [
      "透明",
      "透过"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "翅",
    "pinyin": "chì",
    "grade": "G1下",
    "strokes": 10,
    "seq": 286,
    "words": [
      "翅膀",
      "鸡翅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "膀",
    "pinyin": "bǎng",
    "grade": "G1下",
    "strokes": 14,
    "seq": 287,
    "words": [
      "翅膀",
      "肩膀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "朵",
    "pinyin": "duǒ",
    "grade": "G1下",
    "strokes": 6,
    "seq": 288,
    "words": [
      "花朵",
      "一朵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "要",
    "pinyin": "yào",
    "grade": "G1下",
    "strokes": 9,
    "seq": 289,
    "words": [
      "重要",
      "需要"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第13课",
    "pronunciations": [
      "yào",
      "yāo"
    ]
  },
  {
    "char": "腰",
    "pinyin": "yāo",
    "grade": "G1下",
    "strokes": 13,
    "seq": 290,
    "words": [
      "弯腰",
      "腰带"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "阴",
    "pinyin": "yīn",
    "grade": "G1下",
    "strokes": 6,
    "seq": 291,
    "words": [
      "阴天",
      "阴雨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "沉",
    "pinyin": "chén",
    "grade": "G1下",
    "strokes": 7,
    "seq": 292,
    "words": [
      "沉重",
      "下沉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "呀",
    "pinyin": "ya",
    "grade": "G1下",
    "strokes": 7,
    "seq": 293,
    "words": [
      "好呀",
      "是呀"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "ya",
      "yā"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "忙",
    "pinyin": "máng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 294,
    "words": [
      "忙碌",
      "帮忙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "呢",
    "pinyin": "ne",
    "grade": "G1下",
    "strokes": 8,
    "seq": 295,
    "words": [
      "干嘛呢",
      "吃饭呢"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第13课",
    "pronunciations": [
      "ne",
      "ní"
    ]
  },
  {
    "char": "吗",
    "pinyin": "ma",
    "grade": "G1下",
    "strokes": 6,
    "seq": 296,
    "words": [
      "好吗",
      "是吗"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第13课",
    "pronunciations": [
      "ma",
      "má"
    ]
  },
  {
    "char": "面",
    "pinyin": "miàn",
    "grade": "G1下",
    "strokes": 9,
    "seq": 297,
    "words": [
      "面条",
      "上面"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "空",
    "pinyin": "kòng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 298,
    "words": [
      "空白",
      "空地"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "kōng",
      "kòng"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "闷",
    "pinyin": "mēn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 299,
    "words": [
      "闷热",
      "闷头"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第13课",
    "pronunciations": [
      "mēn",
      "mèn"
    ]
  },
  {
    "char": "吧",
    "pinyin": "ba",
    "grade": "G1下",
    "strokes": 7,
    "seq": 300,
    "words": [
      "好吧",
      "网吧"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第13课",
    "pronunciations": [
      "ba",
      "bā"
    ]
  },
  {
    "char": "消",
    "pinyin": "xiāo",
    "grade": "G1下",
    "strokes": 10,
    "seq": 301,
    "words": [
      "消息",
      "消失"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "息",
    "pinyin": "xī",
    "grade": "G1下",
    "strokes": 10,
    "seq": 302,
    "words": [
      "休息",
      "气息"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "棍",
    "pinyin": "gùn",
    "grade": "G1下",
    "strokes": 12,
    "seq": 303,
    "words": [
      "棍子",
      "木棍"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "豆",
    "pinyin": "dòu",
    "grade": "G1下",
    "strokes": 7,
    "seq": 304,
    "words": [
      "大豆",
      "豆子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "汤",
    "pinyin": "tāng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 305,
    "words": [
      "汤水",
      "鸡汤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "蚊",
    "pinyin": "wén",
    "grade": "G1下",
    "strokes": 10,
    "seq": 306,
    "words": [
      "蚊子",
      "蚊虫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "扇",
    "pinyin": "shàn",
    "grade": "G1下",
    "strokes": 10,
    "seq": 307,
    "words": [
      "扇子",
      "电扇"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "语文园地六",
    "pronunciations": [
      "shàn",
      "shān"
    ]
  },
  {
    "char": "椅",
    "pinyin": "yǐ",
    "grade": "G1下",
    "strokes": 12,
    "seq": 308,
    "words": [
      "椅子",
      "桌椅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "牵",
    "pinyin": "qiān",
    "grade": "G1下",
    "strokes": 9,
    "seq": 309,
    "words": [
      "牵手",
      "牵挂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "织",
    "pinyin": "zhī",
    "grade": "G1下",
    "strokes": 8,
    "seq": 310,
    "words": [
      "编织",
      "织布"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地六"
  },
  {
    "char": "斗",
    "pinyin": "dǒu",
    "grade": "G1下",
    "strokes": 4,
    "seq": 311,
    "words": [
      "一斗米",
      "斗笠"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "语文园地六",
    "pronunciations": [
      "dǒu",
      "dòu"
    ]
  },
  {
    "char": "具",
    "pinyin": "jù",
    "grade": "G1下",
    "strokes": 8,
    "seq": 312,
    "words": [
      "工具",
      "文具"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "铅",
    "pinyin": "qiān",
    "grade": "G1下",
    "strokes": 10,
    "seq": 313,
    "words": [
      "铅笔",
      "铅球"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "新",
    "pinyin": "xīn",
    "grade": "G1下",
    "strokes": 13,
    "seq": 314,
    "words": [
      "新鲜",
      "新年"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "平",
    "pinyin": "píng",
    "grade": "G1下",
    "strokes": 5,
    "seq": 315,
    "words": [
      "平安",
      "平时"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "盒",
    "pinyin": "hé",
    "grade": "G1下",
    "strokes": 11,
    "seq": 316,
    "words": [
      "盒子",
      "饭盒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "些",
    "pinyin": "xiē",
    "grade": "G1下",
    "strokes": 8,
    "seq": 317,
    "words": [
      "一些",
      "那些"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "此",
    "pinyin": "cǐ",
    "grade": "G1下",
    "strokes": 6,
    "seq": 318,
    "words": [
      "此时",
      "因此"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "仔",
    "pinyin": "zǎi",
    "grade": "G1下",
    "strokes": 5,
    "seq": 319,
    "words": [
      "仔细",
      "仔鸡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "检",
    "pinyin": "jiǎn",
    "grade": "G1下",
    "strokes": 11,
    "seq": 320,
    "words": [
      "检查",
      "检讨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "查",
    "pinyin": "chá",
    "grade": "G1下",
    "strokes": 9,
    "seq": 321,
    "words": [
      "检查",
      "查看"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "所",
    "pinyin": "suǒ",
    "grade": "G1下",
    "strokes": 8,
    "seq": 322,
    "words": [
      "所以",
      "场所"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "伙",
    "pinyin": "huǒ",
    "grade": "G1下",
    "strokes": 6,
    "seq": 323,
    "words": [
      "伙伴",
      "小伙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "伴",
    "pinyin": "bàn",
    "grade": "G1下",
    "strokes": 7,
    "seq": 324,
    "words": [
      "伙伴",
      "同伴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "钟",
    "pinyin": "zhōng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 325,
    "words": [
      "时钟",
      "闹钟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "迟",
    "pinyin": "chí",
    "grade": "G1下",
    "strokes": 7,
    "seq": 326,
    "words": [
      "迟到",
      "迟了"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "背",
    "pinyin": "bēi",
    "grade": "G1下",
    "strokes": 9,
    "seq": 327,
    "words": [
      "背包",
      "背负"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bèi",
      "bēi"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "灯",
    "pinyin": "dēng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 328,
    "words": [
      "电灯",
      "灯光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "等",
    "pinyin": "děng",
    "grade": "G1下",
    "strokes": 12,
    "seq": 329,
    "words": [
      "等待",
      "等于"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "啊",
    "pinyin": "a",
    "grade": "G1下",
    "strokes": 10,
    "seq": 330,
    "words": [
      "好啊",
      "是啊"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第15课",
    "pronunciations": [
      "a",
      "á",
      "ǎ"
    ]
  },
  {
    "char": "决",
    "pinyin": "jué",
    "grade": "G1下",
    "strokes": 6,
    "seq": 331,
    "words": [
      "决定",
      "决心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "定",
    "pinyin": "dìng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 332,
    "words": [
      "决定",
      "固定"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "经",
    "pinyin": "jīng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 334,
    "words": [
      "已经",
      "经过"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "位",
    "pinyin": "wèi",
    "grade": "G1下",
    "strokes": 7,
    "seq": 335,
    "words": [
      "座位",
      "一位"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "表",
    "pinyin": "biǎo",
    "grade": "G1下",
    "strokes": 8,
    "seq": 336,
    "words": [
      "手表",
      "表示"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "虎",
    "pinyin": "hǔ",
    "grade": "G1下",
    "strokes": 8,
    "seq": 337,
    "words": [
      "老虎",
      "虎口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "熊",
    "pinyin": "xióng",
    "grade": "G1下",
    "strokes": 14,
    "seq": 338,
    "words": [
      "熊猫",
      "白熊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "通",
    "pinyin": "tōng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 339,
    "words": [
      "通过",
      "通知"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "注",
    "pinyin": "zhù",
    "grade": "G1下",
    "strokes": 8,
    "seq": 340,
    "words": [
      "注意",
      "注明"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "意",
    "pinyin": "yì",
    "grade": "G1下",
    "strokes": 13,
    "seq": 341,
    "words": [
      "意思",
      "注意"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "遍",
    "pinyin": "biàn",
    "grade": "G1下",
    "strokes": 12,
    "seq": 342,
    "words": [
      "一遍",
      "遍地"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "百",
    "pinyin": "bǎi",
    "grade": "G1下",
    "strokes": 6,
    "seq": 343,
    "words": [
      "一百",
      "百姓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "为",
    "pinyin": "wèi",
    "grade": "G1下",
    "strokes": 4,
    "seq": 344,
    "words": [
      "因为",
      "为了"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "因",
    "pinyin": "yīn",
    "grade": "G1下",
    "strokes": 6,
    "seq": 345,
    "words": [
      "因为",
      "原因"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "舌",
    "pinyin": "shé",
    "grade": "G1下",
    "strokes": 6,
    "seq": 346,
    "words": [
      "舌头",
      "口舌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "理",
    "pinyin": "lǐ",
    "grade": "G1下",
    "strokes": 11,
    "seq": 347,
    "words": [
      "道理",
      "理由"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "呀",
    "pinyin": "yā",
    "grade": "G1下",
    "strokes": 7,
    "seq": 348,
    "words": [
      "哎呀",
      "吱呀"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "ya",
      "yā"
    ],
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "忘",
    "pinyin": "wàng",
    "grade": "G1下",
    "strokes": 7,
    "seq": 349,
    "words": [
      "忘记",
      "难忘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "第",
    "pinyin": "dì",
    "grade": "G1下",
    "strokes": 11,
    "seq": 350,
    "words": [
      "第一",
      "第二"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "猴",
    "pinyin": "hóu",
    "grade": "G1下",
    "strokes": 12,
    "seq": 351,
    "words": [
      "猴子",
      "猴王"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "块",
    "pinyin": "kuài",
    "grade": "G1下",
    "strokes": 7,
    "seq": 352,
    "words": [
      "一块",
      "石块"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "结",
    "pinyin": "jiē",
    "grade": "G1下",
    "strokes": 9,
    "seq": 353,
    "words": [
      "结实",
      "结巴"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jié",
      "jiē"
    ],
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "兴",
    "pinyin": "xìng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 354,
    "words": [
      "高兴",
      "兴趣"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第17课",
    "pronunciations": [
      "xìng",
      "xīng"
    ]
  },
  {
    "char": "掰",
    "pinyin": "bāi",
    "grade": "G1下",
    "strokes": 12,
    "seq": 355,
    "words": [
      "掰开",
      "掰手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "扛",
    "pinyin": "káng",
    "grade": "G1下",
    "strokes": 6,
    "seq": 356,
    "words": [
      "扛住",
      "扛东西"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "往",
    "pinyin": "wǎng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 357,
    "words": [
      "来往",
      "往前"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "棵",
    "pinyin": "kē",
    "grade": "G1下",
    "strokes": 12,
    "seq": 358,
    "words": [
      "一棵",
      "棵树"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "满",
    "pinyin": "mǎn",
    "grade": "G1下",
    "strokes": 13,
    "seq": 359,
    "words": [
      "满意",
      "满足"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "扔",
    "pinyin": "rēng",
    "grade": "G1下",
    "strokes": 5,
    "seq": 360,
    "words": [
      "扔掉",
      "扔球"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "摘",
    "pinyin": "zhāi",
    "grade": "G1下",
    "strokes": 14,
    "seq": 361,
    "words": [
      "摘花",
      "采摘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "捧",
    "pinyin": "pěng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 362,
    "words": [
      "捧着",
      "捧起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "追",
    "pinyin": "zhuī",
    "grade": "G1下",
    "strokes": 9,
    "seq": 363,
    "words": [
      "追赶",
      "追求"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "刷",
    "pinyin": "shuā",
    "grade": "G1下",
    "strokes": 8,
    "seq": 364,
    "words": [
      "刷牙",
      "刷子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "梳",
    "pinyin": "shū",
    "grade": "G1下",
    "strokes": 11,
    "seq": 365,
    "words": [
      "梳头",
      "梳子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "巾",
    "pinyin": "jīn",
    "grade": "G1下",
    "strokes": 3,
    "seq": 366,
    "words": [
      "毛巾",
      "围巾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "皂",
    "pinyin": "zào",
    "grade": "G1下",
    "strokes": 7,
    "seq": 367,
    "words": [
      "肥皂",
      "香皂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "洗",
    "pinyin": "xǐ",
    "grade": "G1下",
    "strokes": 9,
    "seq": 368,
    "words": [
      "洗手",
      "洗澡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "澡",
    "pinyin": "zǎo",
    "grade": "G1下",
    "strokes": 16,
    "seq": 369,
    "words": [
      "洗澡",
      "澡堂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "脸",
    "pinyin": "liǎn",
    "grade": "G1下",
    "strokes": 11,
    "seq": 370,
    "words": [
      "洗脸",
      "笑脸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "盆",
    "pinyin": "pén",
    "grade": "G1下",
    "strokes": 9,
    "seq": 371,
    "words": [
      "花盆",
      "脸盆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地七"
  },
  {
    "char": "棉",
    "pinyin": "mián",
    "grade": "G1下",
    "strokes": 12,
    "seq": 372,
    "words": [
      "棉花",
      "棉衣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "姑",
    "pinyin": "gū",
    "grade": "G1下",
    "strokes": 8,
    "seq": 373,
    "words": [
      "姑娘",
      "姑妈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "娘",
    "pinyin": "niáng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 374,
    "words": [
      "姑娘",
      "大娘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "病",
    "pinyin": "bìng",
    "grade": "G1下",
    "strokes": 10,
    "seq": 375,
    "words": [
      "生病",
      "病人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "她",
    "pinyin": "tā",
    "grade": "G1下",
    "strokes": 6,
    "seq": 376,
    "words": [
      "她们",
      "她的"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "治",
    "pinyin": "zhì",
    "grade": "G1下",
    "strokes": 8,
    "seq": 377,
    "words": [
      "治疗",
      "治病"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "燕",
    "pinyin": "yàn",
    "grade": "G1下",
    "strokes": 16,
    "seq": 378,
    "words": [
      "燕子",
      "燕麦"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第18课",
    "pronunciations": [
      "yàn",
      "yān"
    ]
  },
  {
    "char": "帮",
    "pinyin": "bāng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 379,
    "words": [
      "帮忙",
      "帮助"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "害",
    "pinyin": "hài",
    "grade": "G1下",
    "strokes": 10,
    "seq": 380,
    "words": [
      "害怕",
      "害虫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "别",
    "pinyin": "bié",
    "grade": "G1下",
    "strokes": 7,
    "seq": 381,
    "words": [
      "别人",
      "别的"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "干",
    "pinyin": "gān",
    "grade": "G1下",
    "strokes": 3,
    "seq": 382,
    "words": [
      "干净",
      "干爽"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第18课",
    "pronunciations": [
      "gān",
      "gàn"
    ]
  },
  {
    "char": "惊",
    "pinyin": "jīng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 383,
    "words": [
      "惊奇",
      "惊喜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "奇",
    "pinyin": "qí",
    "grade": "G1下",
    "strokes": 8,
    "seq": 384,
    "words": [
      "奇怪",
      "奇妙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "咕",
    "pinyin": "gū",
    "grade": "G1下",
    "strokes": 8,
    "seq": 385,
    "words": [
      "咕咚",
      "咕咕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "咚",
    "pinyin": "dōng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 386,
    "words": [
      "咕咚",
      "咚咚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "熟",
    "pinyin": "shú",
    "grade": "G1下",
    "strokes": 15,
    "seq": 387,
    "words": [
      "熟悉",
      "煮熟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "掉",
    "pinyin": "diào",
    "grade": "G1下",
    "strokes": 11,
    "seq": 388,
    "words": [
      "掉下",
      "丢掉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "湖",
    "pinyin": "hú",
    "grade": "G1下",
    "strokes": 12,
    "seq": 389,
    "words": [
      "湖水",
      "西湖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "吓",
    "pinyin": "xià",
    "grade": "G1下",
    "strokes": 6,
    "seq": 390,
    "words": [
      "吓人",
      "吓唬"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第19课",
    "pronunciations": [
      "xià",
      "hè"
    ]
  },
  {
    "char": "啦",
    "pinyin": "la",
    "grade": "G1下",
    "strokes": 11,
    "seq": 391,
    "words": [
      "来啦",
      "好啦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "鹿",
    "pinyin": "lù",
    "grade": "G1下",
    "strokes": 11,
    "seq": 392,
    "words": [
      "小鹿",
      "梅花鹿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "象",
    "pinyin": "xiàng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 393,
    "words": [
      "大象",
      "印象"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "野",
    "pinyin": "yě",
    "grade": "G1下",
    "strokes": 11,
    "seq": 394,
    "words": [
      "野花",
      "野外"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "拦",
    "pinyin": "lán",
    "grade": "G1下",
    "strokes": 8,
    "seq": 395,
    "words": [
      "拦住",
      "阻拦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "哪",
    "pinyin": "nǎ",
    "grade": "G1下",
    "strokes": 9,
    "seq": 396,
    "words": [
      "哪个",
      "哪边"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "nǎ",
      "na"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "那",
    "pinyin": "nà",
    "grade": "G1下",
    "strokes": 6,
    "seq": 397,
    "words": [
      "那个",
      "那里"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "领",
    "pinyin": "lǐng",
    "grade": "G1下",
    "strokes": 11,
    "seq": 398,
    "words": [
      "带领",
      "领子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "壁",
    "pinyin": "bì",
    "grade": "G1下",
    "strokes": 16,
    "seq": 399,
    "words": [
      "墙壁",
      "壁画"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "借",
    "pinyin": "jiè",
    "grade": "G1下",
    "strokes": 10,
    "seq": 400,
    "words": [
      "借书",
      "借用"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "咬",
    "pinyin": "yǎo",
    "grade": "G1下",
    "strokes": 9,
    "seq": 401,
    "words": [
      "咬住",
      "咬人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "难",
    "pinyin": "nán",
    "grade": "G1下",
    "strokes": 10,
    "seq": 402,
    "words": [
      "困难",
      "难题"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第20课",
    "pronunciations": [
      "nán",
      "nàn"
    ]
  },
  {
    "char": "哪",
    "pinyin": "na",
    "grade": "G1下",
    "strokes": 9,
    "seq": 403,
    "words": [
      "嗯哪",
      "好好干哪"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "nǎ",
      "na"
    ],
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "爬",
    "pinyin": "pá",
    "grade": "G1下",
    "strokes": 8,
    "seq": 404,
    "words": [
      "爬山",
      "爬行"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "您",
    "pinyin": "nín",
    "grade": "G1下",
    "strokes": 11,
    "seq": 405,
    "words": [
      "您好",
      "您们"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "拨",
    "pinyin": "bō",
    "grade": "G1下",
    "strokes": 8,
    "seq": 406,
    "words": [
      "拨动",
      "拨打"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "赶",
    "pinyin": "gǎn",
    "grade": "G1下",
    "strokes": 10,
    "seq": 407,
    "words": [
      "赶紧",
      "赶路"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "摆",
    "pinyin": "bǎi",
    "grade": "G1下",
    "strokes": 13,
    "seq": 408,
    "words": [
      "摆手",
      "摆放"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "过",
    "pinyin": "guò",
    "grade": "G1下",
    "strokes": 6,
    "seq": 409,
    "words": [
      "过去",
      "经过"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "孩",
    "pinyin": "hái",
    "grade": "G1下",
    "strokes": 9,
    "seq": 410,
    "words": [
      "孩子",
      "女孩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "转",
    "pinyin": "zhuǎn",
    "grade": "G1下",
    "strokes": 8,
    "seq": 411,
    "words": [
      "转变",
      "转身"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第20课",
    "pronunciations": [
      "zhuǎn",
      "zhuàn"
    ]
  },
  {
    "char": "吵",
    "pinyin": "chǎo",
    "grade": "G1下",
    "strokes": 7,
    "seq": 412,
    "words": [
      "吵闹",
      "吵架"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "现",
    "pinyin": "xiàn",
    "grade": "G1下",
    "strokes": 8,
    "seq": 413,
    "words": [
      "现在",
      "出现"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "顶",
    "pinyin": "dǐng",
    "grade": "G1下",
    "strokes": 8,
    "seq": 414,
    "words": [
      "头顶",
      "山顶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "胖",
    "pinyin": "pàng",
    "grade": "G1下",
    "strokes": 9,
    "seq": 415,
    "words": [
      "胖子",
      "肥胖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "票",
    "pinyin": "piào",
    "grade": "G1下",
    "strokes": 11,
    "seq": 416,
    "words": [
      "车票",
      "门票"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "户",
    "pinyin": "hù",
    "grade": "G1下",
    "strokes": 4,
    "seq": 417,
    "words": [
      "户口",
      "窗户"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "交",
    "pinyin": "jiāo",
    "grade": "G1下",
    "strokes": 6,
    "seq": 418,
    "words": [
      "交通",
      "交朋友"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "父",
    "pinyin": "fù",
    "grade": "G1下",
    "strokes": 4,
    "seq": 419,
    "words": [
      "父亲",
      "父母"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "语文园地八"
  },
  {
    "char": "蝌",
    "pinyin": "kē",
    "grade": "G2上",
    "strokes": 15,
    "seq": 1,
    "words": [
      "蝌蚪",
      "小蝌蚪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "蚪",
    "pinyin": "dǒu",
    "grade": "G2上",
    "strokes": 10,
    "seq": 2,
    "words": [
      "蝌蚪",
      "小蝌蚪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "脑",
    "pinyin": "nǎo",
    "grade": "G2上",
    "strokes": 10,
    "seq": 3,
    "words": [
      "脑袋",
      "电脑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "袋",
    "pinyin": "dài",
    "grade": "G2上",
    "strokes": 11,
    "seq": 4,
    "words": [
      "口袋",
      "脑袋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "灰",
    "pinyin": "huī",
    "grade": "G2上",
    "strokes": 6,
    "seq": 5,
    "words": [
      "灰色",
      "灰心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "甩",
    "pinyin": "shuǎi",
    "grade": "G2上",
    "strokes": 5,
    "seq": 6,
    "words": [
      "甩开",
      "甩手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "活",
    "pinyin": "huó",
    "grade": "G2上",
    "strokes": 9,
    "seq": 7,
    "words": [
      "生活",
      "活动"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "腿",
    "pinyin": "tuǐ",
    "grade": "G2上",
    "strokes": 13,
    "seq": 8,
    "words": [
      "大腿",
      "双腿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "教",
    "pinyin": "jiāo",
    "grade": "G2上",
    "strokes": 11,
    "seq": 9,
    "words": [
      "教书",
      "教课"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiào",
      "jiāo"
    ],
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "迎",
    "pinyin": "yíng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 10,
    "words": [
      "欢迎",
      "迎接"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "嘴",
    "pinyin": "zuǐ",
    "grade": "G2上",
    "strokes": 16,
    "seq": 11,
    "words": [
      "嘴巴",
      "嘴唇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "龟",
    "pinyin": "guī",
    "grade": "G2上",
    "strokes": 7,
    "seq": 12,
    "words": [
      "乌龟",
      "海龟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "披",
    "pinyin": "pī",
    "grade": "G2上",
    "strokes": 8,
    "seq": 13,
    "words": [
      "披上",
      "披风"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "蹲",
    "pinyin": "dūn",
    "grade": "G2上",
    "strokes": 19,
    "seq": 14,
    "words": [
      "蹲下",
      "蹲着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "肚",
    "pinyin": "dù",
    "grade": "G2上",
    "strokes": 7,
    "seq": 15,
    "words": [
      "肚子",
      "肚皮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "鼓",
    "pinyin": "gǔ",
    "grade": "G2上",
    "strokes": 13,
    "seq": 16,
    "words": [
      "打鼓",
      "鼓掌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "汽",
    "pinyin": "qì",
    "grade": "G2上",
    "strokes": 7,
    "seq": 17,
    "words": [
      "汽车",
      "汽水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "越",
    "pinyin": "yuè",
    "grade": "G2上",
    "strokes": 12,
    "seq": 18,
    "words": [
      "越来越",
      "越过"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "温",
    "pinyin": "wēn",
    "grade": "G2上",
    "strokes": 12,
    "seq": 19,
    "words": [
      "温暖",
      "温度"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "滴",
    "pinyin": "dī",
    "grade": "G2上",
    "strokes": 14,
    "seq": 20,
    "words": [
      "水滴",
      "雨滴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "奔",
    "pinyin": "bēn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 21,
    "words": [
      "奔跑",
      "奔波"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第2课",
    "pronunciations": [
      "bēn",
      "bèn"
    ]
  },
  {
    "char": "海",
    "pinyin": "hǎi",
    "grade": "G2上",
    "strokes": 10,
    "seq": 22,
    "words": [
      "大海",
      "海洋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "洋",
    "pinyin": "yáng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 23,
    "words": [
      "海洋",
      "大洋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "发",
    "pinyin": "fā",
    "grade": "G2上",
    "strokes": 5,
    "seq": 24,
    "words": [
      "发现",
      "出发"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第2课",
    "pronunciations": [
      "fā",
      "fà"
    ]
  },
  {
    "char": "坏",
    "pinyin": "huài",
    "grade": "G2上",
    "strokes": 7,
    "seq": 25,
    "words": [
      "坏人",
      "坏掉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "没",
    "pinyin": "mò",
    "grade": "G2上",
    "strokes": 7,
    "seq": 26,
    "words": [
      "淹没",
      "没收"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "méi",
      "mò"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "庄",
    "pinyin": "zhuāng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 27,
    "words": [
      "村庄",
      "庄稼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "稼",
    "pinyin": "jià",
    "grade": "G2上",
    "strokes": 15,
    "seq": 28,
    "words": [
      "庄稼",
      "稼穑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "屋",
    "pinyin": "wū",
    "grade": "G2上",
    "strokes": 9,
    "seq": 29,
    "words": [
      "房屋",
      "屋里"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "带",
    "pinyin": "dài",
    "grade": "G2上",
    "strokes": 9,
    "seq": 30,
    "words": [
      "带头",
      "带路"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "灾",
    "pinyin": "zāi",
    "grade": "G2上",
    "strokes": 7,
    "seq": 31,
    "words": [
      "灾害",
      "灾难"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "种",
    "pinyin": "zhòng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 32,
    "words": [
      "种树",
      "种地"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhǒng",
      "zhòng"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "管",
    "pinyin": "guǎn",
    "grade": "G2上",
    "strokes": 14,
    "seq": 33,
    "words": [
      "管理",
      "水管"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "植",
    "pinyin": "zhí",
    "grade": "G2上",
    "strokes": 12,
    "seq": 34,
    "words": [
      "植物",
      "种植"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "如",
    "pinyin": "rú",
    "grade": "G2上",
    "strokes": 6,
    "seq": 35,
    "words": [
      "如果",
      "如意"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "脚",
    "pinyin": "jiǎo",
    "grade": "G2上",
    "strokes": 11,
    "seq": 36,
    "words": [
      "脚丫",
      "双脚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "旅",
    "pinyin": "lǚ",
    "grade": "G2上",
    "strokes": 10,
    "seq": 37,
    "words": [
      "旅行",
      "旅游"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "准",
    "pinyin": "zhǔn",
    "grade": "G2上",
    "strokes": 10,
    "seq": 38,
    "words": [
      "准备",
      "准确"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "备",
    "pinyin": "bèi",
    "grade": "G2上",
    "strokes": 8,
    "seq": 39,
    "words": [
      "准备",
      "设备"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "送",
    "pinyin": "sòng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 40,
    "words": [
      "送给",
      "送走"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "纷",
    "pinyin": "fēn",
    "grade": "G2上",
    "strokes": 7,
    "seq": 41,
    "words": [
      "纷纷",
      "纷飞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "挂",
    "pinyin": "guà",
    "grade": "G2上",
    "strokes": 9,
    "seq": 42,
    "words": [
      "挂住",
      "挂着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "挺",
    "pinyin": "tǐng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 43,
    "words": [
      "挺好",
      "挺直"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "钻",
    "pinyin": "zuān",
    "grade": "G2上",
    "strokes": 10,
    "seq": 44,
    "words": [
      "钻研",
      "钻石"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "底",
    "pinyin": "dǐ",
    "grade": "G2上",
    "strokes": 8,
    "seq": 45,
    "words": [
      "到底",
      "底部"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "炸",
    "pinyin": "zhà",
    "grade": "G2上",
    "strokes": 9,
    "seq": 46,
    "words": [
      "爆炸",
      "炸开"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "zhà",
      "zhá"
    ]
  },
  {
    "char": "离",
    "pinyin": "lí",
    "grade": "G2上",
    "strokes": 10,
    "seq": 47,
    "words": [
      "离开",
      "距离"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "粗",
    "pinyin": "cū",
    "grade": "G2上",
    "strokes": 11,
    "seq": 48,
    "words": [
      "粗心",
      "粗大"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "得",
    "pinyin": "děi",
    "grade": "G2上",
    "strokes": 11,
    "seq": 49,
    "words": [
      "总得",
      "非得"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dé",
      "de",
      "děi"
    ],
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "朗",
    "pinyin": "lǎng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 50,
    "words": [
      "朗读",
      "晴朗"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "雾",
    "pinyin": "wù",
    "grade": "G2上",
    "strokes": 13,
    "seq": 51,
    "words": [
      "大雾",
      "雾气"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "暴",
    "pinyin": "bào",
    "grade": "G2上",
    "strokes": 15,
    "seq": 52,
    "words": [
      "暴雨",
      "暴风"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "雷",
    "pinyin": "léi",
    "grade": "G2上",
    "strokes": 13,
    "seq": 53,
    "words": [
      "打雷",
      "雷声"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "阵",
    "pinyin": "zhèn",
    "grade": "G2上",
    "strokes": 6,
    "seq": 54,
    "words": [
      "一阵",
      "阵地"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "冻",
    "pinyin": "dòng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 55,
    "words": [
      "冰冻",
      "冻住"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "夹",
    "pinyin": "jiā",
    "grade": "G2上",
    "strokes": 6,
    "seq": 56,
    "words": [
      "夹子",
      "夹住"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地一",
    "pronunciations": [
      "jiā",
      "jiá"
    ]
  },
  {
    "char": "帆",
    "pinyin": "fān",
    "grade": "G2上",
    "strokes": 6,
    "seq": 57,
    "words": [
      "帆船",
      "帆布"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "港",
    "pinyin": "gǎng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 58,
    "words": [
      "港口",
      "香港"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "湾",
    "pinyin": "wān",
    "grade": "G2上",
    "strokes": 12,
    "seq": 59,
    "words": [
      "海湾",
      "台湾"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "塘",
    "pinyin": "táng",
    "grade": "G2上",
    "strokes": 13,
    "seq": 60,
    "words": [
      "池塘",
      "鱼塘"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "稻",
    "pinyin": "dào",
    "grade": "G2上",
    "strokes": 15,
    "seq": 61,
    "words": [
      "水稻",
      "稻田"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "行",
    "pinyin": "háng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 62,
    "words": [
      "银行",
      "行家"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xíng",
      "háng"
    ],
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "垂",
    "pinyin": "chuí",
    "grade": "G2上",
    "strokes": 8,
    "seq": 63,
    "words": [
      "垂直",
      "垂下"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "园",
    "pinyin": "yuán",
    "grade": "G2上",
    "strokes": 7,
    "seq": 64,
    "words": [
      "公园",
      "花园"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "溪",
    "pinyin": "xī",
    "grade": "G2上",
    "strokes": 13,
    "seq": 65,
    "words": [
      "小溪",
      "溪水"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "丛",
    "pinyin": "cóng",
    "grade": "G2上",
    "strokes": 5,
    "seq": 66,
    "words": [
      "草丛",
      "花丛"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "翠",
    "pinyin": "cuì",
    "grade": "G2上",
    "strokes": 14,
    "seq": 67,
    "words": [
      "翠绿",
      "翠竹"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "群",
    "pinyin": "qún",
    "grade": "G2上",
    "strokes": 13,
    "seq": 68,
    "words": [
      "群众",
      "一群"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "队",
    "pinyin": "duì",
    "grade": "G2上",
    "strokes": 4,
    "seq": 69,
    "words": [
      "队伍",
      "队长"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "铜",
    "pinyin": "tóng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 70,
    "words": [
      "铜色",
      "铜钱"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "号",
    "pinyin": "hào",
    "grade": "G2上",
    "strokes": 5,
    "seq": 71,
    "words": [
      "号码",
      "口号"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hào",
      "háo"
    ],
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "榕",
    "pinyin": "róng",
    "grade": "G2上",
    "strokes": 14,
    "seq": 72,
    "words": [
      "榕树",
      "大榕树"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "壮",
    "pinyin": "zhuàng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 73,
    "words": [
      "壮大",
      "壮丽"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "梧",
    "pinyin": "wú",
    "grade": "G2上",
    "strokes": 11,
    "seq": 74,
    "words": [
      "梧桐",
      "梧桐树"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "桐",
    "pinyin": "tóng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 75,
    "words": [
      "梧桐",
      "油桐"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "掌",
    "pinyin": "zhǎng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 76,
    "words": [
      "手掌",
      "掌声"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "枫",
    "pinyin": "fēng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 77,
    "words": [
      "枫叶",
      "枫树"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "松",
    "pinyin": "sōng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 78,
    "words": [
      "松树",
      "放松"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "柏",
    "pinyin": "bǎi",
    "grade": "G2上",
    "strokes": 9,
    "seq": 79,
    "words": [
      "柏树",
      "柏油"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "桦",
    "pinyin": "huà",
    "grade": "G2上",
    "strokes": 10,
    "seq": 80,
    "words": [
      "白桦",
      "桦树"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "守",
    "pinyin": "shǒu",
    "grade": "G2上",
    "strokes": 6,
    "seq": 81,
    "words": [
      "守卫",
      "看守"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "银",
    "pinyin": "yín",
    "grade": "G2上",
    "strokes": 11,
    "seq": 82,
    "words": [
      "银行",
      "银色"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "杏",
    "pinyin": "xìng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 83,
    "words": [
      "杏子",
      "杏花"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "杉",
    "pinyin": "shān",
    "grade": "G2上",
    "strokes": 7,
    "seq": 84,
    "words": [
      "杉树",
      "水杉"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "化",
    "pinyin": "huà",
    "grade": "G2上",
    "strokes": 4,
    "seq": 85,
    "words": [
      "变化",
      "文化"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "桂",
    "pinyin": "guì",
    "grade": "G2上",
    "strokes": 10,
    "seq": 86,
    "words": [
      "桂花",
      "桂树"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "世",
    "pinyin": "shì",
    "grade": "G2上",
    "strokes": 5,
    "seq": 87,
    "words": [
      "世界",
      "世纪"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "界",
    "pinyin": "jiè",
    "grade": "G2上",
    "strokes": 9,
    "seq": 88,
    "words": [
      "世界",
      "边界"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "孔",
    "pinyin": "kǒng",
    "grade": "G2上",
    "strokes": 4,
    "seq": 89,
    "words": [
      "孔雀",
      "小孔"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "雀",
    "pinyin": "què",
    "grade": "G2上",
    "strokes": 11,
    "seq": 90,
    "words": [
      "麻雀",
      "孔雀"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字3",
    "pronunciations": [
      "què",
      "qiǎo"
    ]
  },
  {
    "char": "锦",
    "pinyin": "jǐn",
    "grade": "G2上",
    "strokes": 13,
    "seq": 91,
    "words": [
      "锦鸡",
      "锦绣"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "雄",
    "pinyin": "xióng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 92,
    "words": [
      "英雄",
      "雄伟"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "鹰",
    "pinyin": "yīng",
    "grade": "G2上",
    "strokes": 18,
    "seq": 93,
    "words": [
      "老鹰",
      "雄鹰"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "翔",
    "pinyin": "xiáng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 94,
    "words": [
      "飞翔",
      "滑翔"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "雁",
    "pinyin": "yàn",
    "grade": "G2上",
    "strokes": 12,
    "seq": 95,
    "words": [
      "大雁",
      "雁群"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "深",
    "pinyin": "shēn",
    "grade": "G2上",
    "strokes": 11,
    "seq": 96,
    "words": [
      "深处",
      "深山"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "猛",
    "pinyin": "měng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 97,
    "words": [
      "猛烈",
      "勇猛"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "灵",
    "pinyin": "líng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 98,
    "words": [
      "灵活",
      "心灵"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "休",
    "pinyin": "xiū",
    "grade": "G2上",
    "strokes": 6,
    "seq": 99,
    "words": [
      "休息",
      "休学"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "猫",
    "pinyin": "māo",
    "grade": "G2上",
    "strokes": 11,
    "seq": 100,
    "words": [
      "小猫",
      "花猫"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "季",
    "pinyin": "jì",
    "grade": "G2上",
    "strokes": 8,
    "seq": 101,
    "words": [
      "季节",
      "四季"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "蝴",
    "pinyin": "hú",
    "grade": "G2上",
    "strokes": 15,
    "seq": 102,
    "words": [
      "蝴蝶",
      "花蝴蝶"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "蝶",
    "pinyin": "dié",
    "grade": "G2上",
    "strokes": 15,
    "seq": 103,
    "words": [
      "蝴蝶",
      "彩蝶"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "麦",
    "pinyin": "mài",
    "grade": "G2上",
    "strokes": 7,
    "seq": 104,
    "words": [
      "小麦",
      "麦子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "嫩",
    "pinyin": "nèn",
    "grade": "G2上",
    "strokes": 14,
    "seq": 105,
    "words": [
      "嫩绿",
      "嫩芽"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "肥",
    "pinyin": "féi",
    "grade": "G2上",
    "strokes": 8,
    "seq": 106,
    "words": [
      "肥料",
      "肥胖"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "农",
    "pinyin": "nóng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 107,
    "words": [
      "农民",
      "农田"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "勤",
    "pinyin": "qín",
    "grade": "G2上",
    "strokes": 13,
    "seq": 108,
    "words": [
      "勤劳",
      "勤奋"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "归",
    "pinyin": "guī",
    "grade": "G2上",
    "strokes": 5,
    "seq": 109,
    "words": [
      "归来",
      "回归"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "戴",
    "pinyin": "dài",
    "grade": "G2上",
    "strokes": 17,
    "seq": 110,
    "words": [
      "穿戴",
      "戴帽"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "场",
    "pinyin": "cháng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 111,
    "words": [
      "打场",
      "赶场"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chǎng",
      "cháng"
    ],
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "谷",
    "pinyin": "gǔ",
    "grade": "G2上",
    "strokes": 7,
    "seq": 112,
    "words": [
      "山谷",
      "谷物"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "虽",
    "pinyin": "suī",
    "grade": "G2上",
    "strokes": 9,
    "seq": 113,
    "words": [
      "虽然",
      "虽说"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "辛",
    "pinyin": "xīn",
    "grade": "G2上",
    "strokes": 7,
    "seq": 114,
    "words": [
      "辛苦",
      "辛劳"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "苦",
    "pinyin": "kǔ",
    "grade": "G2上",
    "strokes": 8,
    "seq": 115,
    "words": [
      "辛苦",
      "苦瓜"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "制",
    "pinyin": "zhì",
    "grade": "G2上",
    "strokes": 8,
    "seq": 116,
    "words": [
      "制作",
      "制造"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "丑",
    "pinyin": "chǒu",
    "grade": "G2上",
    "strokes": 4,
    "seq": 117,
    "words": [
      "丑陋",
      "小丑"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "恨",
    "pinyin": "hèn",
    "grade": "G2上",
    "strokes": 9,
    "seq": 118,
    "words": [
      "仇恨",
      "悔恨"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "诚",
    "pinyin": "chéng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 119,
    "words": [
      "诚实",
      "真诚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "虚",
    "pinyin": "xū",
    "grade": "G2上",
    "strokes": 11,
    "seq": 120,
    "words": [
      "虚心",
      "虚弱"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "假",
    "pinyin": "jiǎ",
    "grade": "G2上",
    "strokes": 11,
    "seq": 121,
    "words": [
      "真假",
      "假冒"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地二",
    "pronunciations": [
      "jiǎ",
      "jià"
    ]
  },
  {
    "char": "漠",
    "pinyin": "mò",
    "grade": "G2上",
    "strokes": 13,
    "seq": 122,
    "words": [
      "沙漠",
      "冷漠"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "助",
    "pinyin": "zhù",
    "grade": "G2上",
    "strokes": 7,
    "seq": 123,
    "words": [
      "帮助",
      "助手"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "贫",
    "pinyin": "pín",
    "grade": "G2上",
    "strokes": 8,
    "seq": 124,
    "words": [
      "贫困",
      "贫苦"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "富",
    "pinyin": "fù",
    "grade": "G2上",
    "strokes": 12,
    "seq": 125,
    "words": [
      "富裕",
      "丰富"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "饥",
    "pinyin": "jī",
    "grade": "G2上",
    "strokes": 5,
    "seq": 126,
    "words": [
      "饥饿",
      "饥荒"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "虹",
    "pinyin": "hóng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 127,
    "words": [
      "彩虹",
      "虹霓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "浇",
    "pinyin": "jiāo",
    "grade": "G2上",
    "strokes": 9,
    "seq": 128,
    "words": [
      "浇水",
      "浇花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "壶",
    "pinyin": "hú",
    "grade": "G2上",
    "strokes": 10,
    "seq": 129,
    "words": [
      "水壶",
      "茶壶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "提",
    "pinyin": "tí",
    "grade": "G2上",
    "strokes": 12,
    "seq": 130,
    "words": [
      "提问",
      "提前"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "洒",
    "pinyin": "sǎ",
    "grade": "G2上",
    "strokes": 9,
    "seq": 131,
    "words": [
      "洒水",
      "洒落"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "挑",
    "pinyin": "tiāo",
    "grade": "G2上",
    "strokes": 9,
    "seq": 132,
    "words": [
      "挑选",
      "挑水"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第4课",
    "pronunciations": [
      "tiāo",
      "tiǎo"
    ]
  },
  {
    "char": "镜",
    "pinyin": "jìng",
    "grade": "G2上",
    "strokes": 16,
    "seq": 133,
    "words": [
      "镜子",
      "眼镜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "拿",
    "pinyin": "ná",
    "grade": "G2上",
    "strokes": 10,
    "seq": 134,
    "words": [
      "拿走",
      "拿手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "系",
    "pinyin": "xì",
    "grade": "G2上",
    "strokes": 7,
    "seq": 135,
    "words": [
      "关系",
      "联系"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第4课",
    "pronunciations": [
      "xì",
      "jì"
    ]
  },
  {
    "char": "荡",
    "pinyin": "dàng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 136,
    "words": [
      "荡漾",
      "飘荡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "裙",
    "pinyin": "qún",
    "grade": "G2上",
    "strokes": 12,
    "seq": 137,
    "words": [
      "裙子",
      "短裙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "婆",
    "pinyin": "pó",
    "grade": "G2上",
    "strokes": 11,
    "seq": 138,
    "words": [
      "婆婆",
      "老太婆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "候",
    "pinyin": "hòu",
    "grade": "G2上",
    "strokes": 10,
    "seq": 139,
    "words": [
      "时候",
      "等候"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "趣",
    "pinyin": "qù",
    "grade": "G2上",
    "strokes": 15,
    "seq": 140,
    "words": [
      "有趣",
      "兴趣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "舅",
    "pinyin": "jiù",
    "grade": "G2上",
    "strokes": 13,
    "seq": 141,
    "words": [
      "舅舅",
      "舅妈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "或",
    "pinyin": "huò",
    "grade": "G2上",
    "strokes": 8,
    "seq": 142,
    "words": [
      "或者",
      "或许"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "留",
    "pinyin": "liú",
    "grade": "G2上",
    "strokes": 10,
    "seq": 143,
    "words": [
      "留下",
      "保留"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "份",
    "pinyin": "fèn",
    "grade": "G2上",
    "strokes": 6,
    "seq": 144,
    "words": [
      "一份",
      "份额"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "喂",
    "pinyin": "wèi",
    "grade": "G2上",
    "strokes": 12,
    "seq": 145,
    "words": [
      "喂食",
      "喂养"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "逃",
    "pinyin": "táo",
    "grade": "G2上",
    "strokes": 9,
    "seq": 146,
    "words": [
      "逃跑",
      "逃走"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "曲",
    "pinyin": "qǔ",
    "grade": "G2上",
    "strokes": 6,
    "seq": 147,
    "words": [
      "歌曲",
      "曲子"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第5课",
    "pronunciations": [
      "qǔ",
      "qū"
    ]
  },
  {
    "char": "者",
    "pinyin": "zhě",
    "grade": "G2上",
    "strokes": 8,
    "seq": 148,
    "words": [
      "作者",
      "读者"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "服",
    "pinyin": "fú",
    "grade": "G2上",
    "strokes": 8,
    "seq": 149,
    "words": [
      "衣服",
      "服从"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "扑",
    "pinyin": "pū",
    "grade": "G2上",
    "strokes": 5,
    "seq": 150,
    "words": [
      "扑灭",
      "扑向"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "鼻",
    "pinyin": "bí",
    "grade": "G2上",
    "strokes": 14,
    "seq": 151,
    "words": [
      "鼻子",
      "鼻孔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "珍",
    "pinyin": "zhēn",
    "grade": "G2上",
    "strokes": 9,
    "seq": 152,
    "words": [
      "珍贵",
      "珍惜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "撒",
    "pinyin": "sā",
    "grade": "G2上",
    "strokes": 15,
    "seq": 153,
    "words": [
      "撒手",
      "撒网"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第6课",
    "pronunciations": [
      "sā",
      "sǎ"
    ]
  },
  {
    "char": "碧",
    "pinyin": "bì",
    "grade": "G2上",
    "strokes": 14,
    "seq": 154,
    "words": [
      "碧绿",
      "碧蓝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "靠",
    "pinyin": "kào",
    "grade": "G2上",
    "strokes": 15,
    "seq": 155,
    "words": [
      "靠近",
      "依靠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "仰",
    "pinyin": "yǎng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 156,
    "words": [
      "仰头",
      "仰望"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "颗",
    "pinyin": "kē",
    "grade": "G2上",
    "strokes": 14,
    "seq": 157,
    "words": [
      "一颗",
      "颗粒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "距",
    "pinyin": "jù",
    "grade": "G2上",
    "strokes": 11,
    "seq": 158,
    "words": [
      "距离",
      "间距"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "变",
    "pinyin": "biàn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 159,
    "words": [
      "变化",
      "改变"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "祖",
    "pinyin": "zǔ",
    "grade": "G2上",
    "strokes": 9,
    "seq": 160,
    "words": [
      "祖国",
      "祖先"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "勺",
    "pinyin": "sháo",
    "grade": "G2上",
    "strokes": 3,
    "seq": 161,
    "words": [
      "勺子",
      "汤勺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "绕",
    "pinyin": "rào",
    "grade": "G2上",
    "strokes": 9,
    "seq": 162,
    "words": [
      "围绕",
      "绕圈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "转",
    "pinyin": "zhuàn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 163,
    "words": [
      "公转",
      "转圈"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhuǎn",
      "zhuàn"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "楚",
    "pinyin": "chǔ",
    "grade": "G2上",
    "strokes": 13,
    "seq": 164,
    "words": [
      "清楚",
      "楚国"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "汉",
    "pinyin": "hàn",
    "grade": "G2上",
    "strokes": 5,
    "seq": 165,
    "words": [
      "汉字",
      "汉语"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "刻",
    "pinyin": "kè",
    "grade": "G2上",
    "strokes": 8,
    "seq": 166,
    "words": [
      "刻苦",
      "刻字"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "研",
    "pinyin": "yán",
    "grade": "G2上",
    "strokes": 9,
    "seq": 167,
    "words": [
      "研究",
      "钻研"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "弹",
    "pinyin": "dàn",
    "grade": "G2上",
    "strokes": 11,
    "seq": 168,
    "words": [
      "子弹",
      "炸弹"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地三",
    "pronunciations": [
      "dàn",
      "tán"
    ]
  },
  {
    "char": "钢",
    "pinyin": "gāng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 169,
    "words": [
      "钢琴",
      "钢铁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "琴",
    "pinyin": "qín",
    "grade": "G2上",
    "strokes": 12,
    "seq": 170,
    "words": [
      "钢琴",
      "弹琴"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "捏",
    "pinyin": "niē",
    "grade": "G2上",
    "strokes": 10,
    "seq": 171,
    "words": [
      "捏住",
      "捏泥"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "泥",
    "pinyin": "ní",
    "grade": "G2上",
    "strokes": 8,
    "seq": 172,
    "words": [
      "泥土",
      "泥巴"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "围",
    "pinyin": "wéi",
    "grade": "G2上",
    "strokes": 7,
    "seq": 173,
    "words": [
      "包围",
      "围巾"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "滚",
    "pinyin": "gǔn",
    "grade": "G2上",
    "strokes": 13,
    "seq": 174,
    "words": [
      "滚动",
      "翻滚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "铁",
    "pinyin": "tiě",
    "grade": "G2上",
    "strokes": 10,
    "seq": 175,
    "words": [
      "铁人",
      "铁路"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "环",
    "pinyin": "huán",
    "grade": "G2上",
    "strokes": 8,
    "seq": 176,
    "words": [
      "环境",
      "花环"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "滑",
    "pinyin": "huá",
    "grade": "G2上",
    "strokes": 12,
    "seq": 177,
    "words": [
      "滑冰",
      "滑倒"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "梯",
    "pinyin": "tī",
    "grade": "G2上",
    "strokes": 11,
    "seq": 178,
    "words": [
      "楼梯",
      "梯子"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "登",
    "pinyin": "dēng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 179,
    "words": [
      "登山",
      "攀登"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "唐",
    "pinyin": "táng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 180,
    "words": [
      "唐朝",
      "唐宋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "依",
    "pinyin": "yī",
    "grade": "G2上",
    "strokes": 8,
    "seq": 181,
    "words": [
      "依靠",
      "依旧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "尽",
    "pinyin": "jìn",
    "grade": "G2上",
    "strokes": 6,
    "seq": 182,
    "words": [
      "尽力",
      "尽头"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第7课",
    "pronunciations": [
      "jìn",
      "jǐn"
    ]
  },
  {
    "char": "欲",
    "pinyin": "yù",
    "grade": "G2上",
    "strokes": 11,
    "seq": 183,
    "words": [
      "欲望",
      "食欲"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "穷",
    "pinyin": "qióng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 184,
    "words": [
      "穷人",
      "穷苦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "层",
    "pinyin": "céng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 185,
    "words": [
      "一层",
      "楼层"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "瀑",
    "pinyin": "pù",
    "grade": "G2上",
    "strokes": 18,
    "seq": 186,
    "words": [
      "瀑布",
      "飞瀑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "布",
    "pinyin": "bù",
    "grade": "G2上",
    "strokes": 5,
    "seq": 187,
    "words": [
      "布料",
      "布匹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "炉",
    "pinyin": "lú",
    "grade": "G2上",
    "strokes": 8,
    "seq": 188,
    "words": [
      "火炉",
      "炉子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "紫",
    "pinyin": "zǐ",
    "grade": "G2上",
    "strokes": 12,
    "seq": 189,
    "words": [
      "紫色",
      "紫红"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "烟",
    "pinyin": "yān",
    "grade": "G2上",
    "strokes": 10,
    "seq": 190,
    "words": [
      "烟火",
      "吸烟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "遥",
    "pinyin": "yáo",
    "grade": "G2上",
    "strokes": 13,
    "seq": 191,
    "words": [
      "遥远",
      "遥望"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "闻",
    "pinyin": "wén",
    "grade": "G2上",
    "strokes": 9,
    "seq": 192,
    "words": [
      "新闻",
      "闻名"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "景",
    "pinyin": "jǐng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 193,
    "words": [
      "风景",
      "景色"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "区",
    "pinyin": "qū",
    "grade": "G2上",
    "strokes": 4,
    "seq": 194,
    "words": [
      "地区",
      "区域"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "省",
    "pinyin": "shěng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 195,
    "words": [
      "省份",
      "节省"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "秀",
    "pinyin": "xiù",
    "grade": "G2上",
    "strokes": 7,
    "seq": 196,
    "words": [
      "优秀",
      "秀气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "神",
    "pinyin": "shén",
    "grade": "G2上",
    "strokes": 9,
    "seq": 197,
    "words": [
      "神奇",
      "精神"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "仙",
    "pinyin": "xiān",
    "grade": "G2上",
    "strokes": 5,
    "seq": 198,
    "words": [
      "神仙",
      "仙女"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "盘",
    "pinyin": "pán",
    "grade": "G2上",
    "strokes": 11,
    "seq": 199,
    "words": [
      "盘子",
      "盘旋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "指",
    "pinyin": "zhǐ",
    "grade": "G2上",
    "strokes": 9,
    "seq": 200,
    "words": [
      "手指",
      "指向"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "巨",
    "pinyin": "jù",
    "grade": "G2上",
    "strokes": 4,
    "seq": 201,
    "words": [
      "巨大",
      "巨人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "伸",
    "pinyin": "shēn",
    "grade": "G2上",
    "strokes": 7,
    "seq": 202,
    "words": [
      "伸手",
      "伸展"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "都",
    "pinyin": "dū",
    "grade": "G2上",
    "strokes": 10,
    "seq": 203,
    "words": [
      "首都",
      "都市"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dōu",
      "dū"
    ],
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "著",
    "pinyin": "zhù",
    "grade": "G2上",
    "strokes": 11,
    "seq": 204,
    "words": [
      "著名",
      "著作"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "抢",
    "pinyin": "qiǎng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 205,
    "words": [
      "抢夺",
      "抢先"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "状",
    "pinyin": "zhuàng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 206,
    "words": [
      "形状",
      "状态"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "岩",
    "pinyin": "yán",
    "grade": "G2上",
    "strokes": 8,
    "seq": 207,
    "words": [
      "岩石",
      "山岩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "潭",
    "pinyin": "tán",
    "grade": "G2上",
    "strokes": 15,
    "seq": 208,
    "words": [
      "水潭",
      "深潭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "茂",
    "pinyin": "mào",
    "grade": "G2上",
    "strokes": 8,
    "seq": 209,
    "words": [
      "茂盛",
      "茂密"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "盛",
    "pinyin": "shèng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 210,
    "words": [
      "盛开",
      "茂盛"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shèng",
      "chéng"
    ],
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "胜",
    "pinyin": "shèng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 211,
    "words": [
      "胜利",
      "胜败"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "央",
    "pinyin": "yāng",
    "grade": "G2上",
    "strokes": 5,
    "seq": 212,
    "words": [
      "中央",
      "央行"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "岛",
    "pinyin": "dǎo",
    "grade": "G2上",
    "strokes": 7,
    "seq": 213,
    "words": [
      "小岛",
      "海岛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "隐",
    "pinyin": "yǐn",
    "grade": "G2上",
    "strokes": 11,
    "seq": 214,
    "words": [
      "隐藏",
      "隐约"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "约",
    "pinyin": "yuē",
    "grade": "G2上",
    "strokes": 6,
    "seq": 215,
    "words": [
      "大约",
      "约定"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "倒",
    "pinyin": "dǎo",
    "grade": "G2上",
    "strokes": 10,
    "seq": 216,
    "words": [
      "倒下",
      "打倒"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第9课",
    "pronunciations": [
      "dǎo",
      "dào"
    ]
  },
  {
    "char": "映",
    "pinyin": "yìng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 217,
    "words": [
      "映照",
      "反映"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "整",
    "pinyin": "zhěng",
    "grade": "G2上",
    "strokes": 16,
    "seq": 218,
    "words": [
      "整齐",
      "整个"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "童",
    "pinyin": "tóng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 219,
    "words": [
      "儿童",
      "童话"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "吸",
    "pinyin": "xī",
    "grade": "G2上",
    "strokes": 6,
    "seq": 220,
    "words": [
      "吸收",
      "吸气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "引",
    "pinyin": "yǐn",
    "grade": "G2上",
    "strokes": 4,
    "seq": 221,
    "words": [
      "吸引",
      "引导"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "客",
    "pinyin": "kè",
    "grade": "G2上",
    "strokes": 9,
    "seq": 222,
    "words": [
      "客人",
      "请客"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "葡",
    "pinyin": "pú",
    "grade": "G2上",
    "strokes": 12,
    "seq": 223,
    "words": [
      "葡萄",
      "葡萄干"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "萄",
    "pinyin": "táo",
    "grade": "G2上",
    "strokes": 11,
    "seq": 224,
    "words": [
      "葡萄",
      "葡萄酒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "沟",
    "pinyin": "gōu",
    "grade": "G2上",
    "strokes": 7,
    "seq": 225,
    "words": [
      "水沟",
      "山沟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "坡",
    "pinyin": "pō",
    "grade": "G2上",
    "strokes": 8,
    "seq": 226,
    "words": [
      "山坡",
      "上坡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "密",
    "pinyin": "mì",
    "grade": "G2上",
    "strokes": 11,
    "seq": 227,
    "words": [
      "秘密",
      "密集"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "枝",
    "pinyin": "zhī",
    "grade": "G2上",
    "strokes": 8,
    "seq": 228,
    "words": [
      "树枝",
      "枝叶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "淡",
    "pinyin": "dàn",
    "grade": "G2上",
    "strokes": 11,
    "seq": 229,
    "words": [
      "淡水",
      "清淡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "好",
    "pinyin": "hào",
    "grade": "G2上",
    "strokes": 6,
    "seq": 230,
    "words": [
      "爱好",
      "好奇"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hǎo",
      "hào"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "族",
    "pinyin": "zú",
    "grade": "G2上",
    "strokes": 11,
    "seq": 231,
    "words": [
      "民族",
      "汉族"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "够",
    "pinyin": "gòu",
    "grade": "G2上",
    "strokes": 11,
    "seq": 232,
    "words": [
      "足够",
      "能够"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "收",
    "pinyin": "shōu",
    "grade": "G2上",
    "strokes": 6,
    "seq": 233,
    "words": [
      "收入",
      "丰收"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "市",
    "pinyin": "shì",
    "grade": "G2上",
    "strokes": 5,
    "seq": 234,
    "words": [
      "市场",
      "城市"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "干",
    "pinyin": "gàn",
    "grade": "G2上",
    "strokes": 3,
    "seq": 235,
    "words": [
      "干活",
      "树干"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "gān",
      "gàn"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "钉",
    "pinyin": "dīng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 236,
    "words": [
      "钉子",
      "铁钉"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第10课",
    "pronunciations": [
      "dīng",
      "dìng"
    ]
  },
  {
    "char": "分",
    "pinyin": "fèn",
    "grade": "G2上",
    "strokes": 4,
    "seq": 237,
    "words": [
      "水分",
      "本分"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "fēn",
      "fèn"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "颜",
    "pinyin": "yán",
    "grade": "G2上",
    "strokes": 15,
    "seq": 238,
    "words": [
      "颜色",
      "颜容"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "味",
    "pinyin": "wèi",
    "grade": "G2上",
    "strokes": 8,
    "seq": 239,
    "words": [
      "味道",
      "香味"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "订",
    "pinyin": "dìng",
    "grade": "G2上",
    "strokes": 4,
    "seq": 240,
    "words": [
      "订阅",
      "订正"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "丰",
    "pinyin": "fēng",
    "grade": "G2上",
    "strokes": 4,
    "seq": 242,
    "words": [
      "丰收",
      "丰富"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "昌",
    "pinyin": "chāng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 243,
    "words": [
      "昌盛",
      "昌隆"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "付",
    "pinyin": "fù",
    "grade": "G2上",
    "strokes": 5,
    "seq": 244,
    "words": [
      "付出",
      "付款"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "卧",
    "pinyin": "wò",
    "grade": "G2上",
    "strokes": 8,
    "seq": 245,
    "words": [
      "卧室",
      "卧倒"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "铺",
    "pinyin": "pū",
    "grade": "G2上",
    "strokes": 12,
    "seq": 246,
    "words": [
      "铺路",
      "铺床"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "pū",
      "pù"
    ],
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "改",
    "pinyin": "gǎi",
    "grade": "G2上",
    "strokes": 7,
    "seq": 247,
    "words": [
      "改变",
      "改正"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "签",
    "pinyin": "qiān",
    "grade": "G2上",
    "strokes": 13,
    "seq": 248,
    "words": [
      "签约",
      "签名"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "退",
    "pinyin": "tuì",
    "grade": "G2上",
    "strokes": 9,
    "seq": 249,
    "words": [
      "后退",
      "退休"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "更",
    "pinyin": "gèng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 250,
    "words": [
      "更加",
      "更好"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "gēng",
      "gèng"
    ],
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "维",
    "pinyin": "wéi",
    "grade": "G2上",
    "strokes": 11,
    "seq": 251,
    "words": [
      "维持",
      "维修"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "码",
    "pinyin": "mǎ",
    "grade": "G2上",
    "strokes": 8,
    "seq": 252,
    "words": [
      "码头",
      "密码"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "观",
    "pinyin": "guān",
    "grade": "G2上",
    "strokes": 6,
    "seq": 253,
    "words": [
      "观察",
      "观看"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "沿",
    "pinyin": "yán",
    "grade": "G2上",
    "strokes": 8,
    "seq": 254,
    "words": [
      "沿着",
      "沿岸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "渴",
    "pinyin": "kě",
    "grade": "G2上",
    "strokes": 12,
    "seq": 255,
    "words": [
      "口渴",
      "渴望"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "话",
    "pinyin": "huà",
    "grade": "G2上",
    "strokes": 8,
    "seq": 256,
    "words": [
      "说话",
      "电话"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "弄",
    "pinyin": "nòng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 257,
    "words": [
      "弄好",
      "玩弄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "错",
    "pinyin": "cuò",
    "grade": "G2上",
    "strokes": 13,
    "seq": 258,
    "words": [
      "错误",
      "没错"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "际",
    "pinyin": "jì",
    "grade": "G2上",
    "strokes": 7,
    "seq": 259,
    "words": [
      "国际",
      "实际"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "抬",
    "pinyin": "tái",
    "grade": "G2上",
    "strokes": 8,
    "seq": 260,
    "words": [
      "抬头",
      "抬手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "信",
    "pinyin": "xìn",
    "grade": "G2上",
    "strokes": 9,
    "seq": 261,
    "words": [
      "相信",
      "信心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "号",
    "pinyin": "háo",
    "grade": "G2上",
    "strokes": 5,
    "seq": 262,
    "words": [
      "号叫",
      "怒号"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hào",
      "háo"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "当",
    "pinyin": "dàng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 263,
    "words": [
      "上当",
      "适当"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dāng",
      "dàng"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "鹊",
    "pinyin": "què",
    "grade": "G2上",
    "strokes": 13,
    "seq": 264,
    "words": [
      "喜鹊",
      "鹊桥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "寻",
    "pinyin": "xún",
    "grade": "G2上",
    "strokes": 6,
    "seq": 265,
    "words": [
      "寻找",
      "寻人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "枯",
    "pinyin": "kū",
    "grade": "G2上",
    "strokes": 9,
    "seq": 266,
    "words": [
      "枯萎",
      "枯黄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "却",
    "pinyin": "què",
    "grade": "G2上",
    "strokes": 7,
    "seq": 267,
    "words": [
      "退却",
      "冷却"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "劝",
    "pinyin": "quàn",
    "grade": "G2上",
    "strokes": 4,
    "seq": 268,
    "words": [
      "劝说",
      "劝告"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "刮",
    "pinyin": "guā",
    "grade": "G2上",
    "strokes": 8,
    "seq": 269,
    "words": [
      "刮风",
      "刮走"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "死",
    "pinyin": "sǐ",
    "grade": "G2上",
    "strokes": 6,
    "seq": 270,
    "words": [
      "死亡",
      "生死"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "将",
    "pinyin": "jiāng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 271,
    "words": [
      "将来",
      "将军"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第12课",
    "pronunciations": [
      "jiāng",
      "jiàng"
    ]
  },
  {
    "char": "且",
    "pinyin": "qiě",
    "grade": "G2上",
    "strokes": 5,
    "seq": 272,
    "words": [
      "而且",
      "并且"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "狂",
    "pinyin": "kuáng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 273,
    "words": [
      "疯狂",
      "狂风"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "冷",
    "pinyin": "lěng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 274,
    "words": [
      "寒冷",
      "冰冷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "重",
    "pinyin": "zhòng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 275,
    "words": [
      "重要",
      "重量"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第12课",
    "pronunciations": [
      "zhòng",
      "chóng"
    ]
  },
  {
    "char": "复",
    "pinyin": "fù",
    "grade": "G2上",
    "strokes": 9,
    "seq": 276,
    "words": [
      "重复",
      "复习"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "哀",
    "pinyin": "āi",
    "grade": "G2上",
    "strokes": 9,
    "seq": 277,
    "words": [
      "悲哀",
      "哀伤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "唤",
    "pinyin": "huàn",
    "grade": "G2上",
    "strokes": 10,
    "seq": 278,
    "words": [
      "呼唤",
      "唤醒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "葫",
    "pinyin": "hú",
    "grade": "G2上",
    "strokes": 12,
    "seq": 279,
    "words": [
      "葫芦",
      "葫芦丝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "芦",
    "pinyin": "lú",
    "grade": "G2上",
    "strokes": 7,
    "seq": 280,
    "words": [
      "芦苇",
      "葫芦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "谢",
    "pinyin": "xiè",
    "grade": "G2上",
    "strokes": 12,
    "seq": 281,
    "words": [
      "感谢",
      "谢谢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "以",
    "pinyin": "yǐ",
    "grade": "G2上",
    "strokes": 4,
    "seq": 282,
    "words": [
      "以为",
      "可以"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "盯",
    "pinyin": "dīng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 283,
    "words": [
      "盯着",
      "盯住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "赛",
    "pinyin": "sài",
    "grade": "G2上",
    "strokes": 14,
    "seq": 284,
    "words": [
      "比赛",
      "竞赛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "怪",
    "pinyin": "guài",
    "grade": "G2上",
    "strokes": 8,
    "seq": 285,
    "words": [
      "奇怪",
      "怪物"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "慢",
    "pinyin": "màn",
    "grade": "G2上",
    "strokes": 14,
    "seq": 286,
    "words": [
      "慢慢",
      "快慢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "轿",
    "pinyin": "jiào",
    "grade": "G2上",
    "strokes": 10,
    "seq": 287,
    "words": [
      "轿车",
      "轿子"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "救",
    "pinyin": "jiù",
    "grade": "G2上",
    "strokes": 11,
    "seq": 288,
    "words": [
      "救命",
      "救助"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "摩",
    "pinyin": "mó",
    "grade": "G2上",
    "strokes": 15,
    "seq": 289,
    "words": [
      "摩擦",
      "摩天轮"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "托",
    "pinyin": "tuō",
    "grade": "G2上",
    "strokes": 6,
    "seq": 290,
    "words": [
      "托住",
      "拜托"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "防",
    "pinyin": "fáng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 291,
    "words": [
      "防止",
      "防守"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "渔",
    "pinyin": "yú",
    "grade": "G2上",
    "strokes": 11,
    "seq": 292,
    "words": [
      "渔民",
      "渔业"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "货",
    "pinyin": "huò",
    "grade": "G2上",
    "strokes": 8,
    "seq": 293,
    "words": [
      "货物",
      "送货"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "科",
    "pinyin": "kē",
    "grade": "G2上",
    "strokes": 9,
    "seq": 294,
    "words": [
      "科学",
      "科目"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "考",
    "pinyin": "kǎo",
    "grade": "G2上",
    "strokes": 6,
    "seq": 295,
    "words": [
      "考试",
      "考虑"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "察",
    "pinyin": "chá",
    "grade": "G2上",
    "strokes": 14,
    "seq": 296,
    "words": [
      "观察",
      "警察"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "楼",
    "pinyin": "lóu",
    "grade": "G2上",
    "strokes": 13,
    "seq": 297,
    "words": [
      "楼房",
      "高楼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "艰",
    "pinyin": "jiān",
    "grade": "G2上",
    "strokes": 8,
    "seq": 298,
    "words": [
      "艰难",
      "艰苦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "斗",
    "pinyin": "dòu",
    "grade": "G2上",
    "strokes": 4,
    "seq": 299,
    "words": [
      "斗牛",
      "斗争"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dǒu",
      "dòu"
    ],
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "代",
    "pinyin": "dài",
    "grade": "G2上",
    "strokes": 5,
    "seq": 300,
    "words": [
      "代表",
      "代替"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "临",
    "pinyin": "lín",
    "grade": "G2上",
    "strokes": 9,
    "seq": 301,
    "words": [
      "来临",
      "临时"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "腊",
    "pinyin": "là",
    "grade": "G2上",
    "strokes": 12,
    "seq": 302,
    "words": [
      "腊月",
      "腊肉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "军",
    "pinyin": "jūn",
    "grade": "G2上",
    "strokes": 6,
    "seq": 303,
    "words": [
      "军队",
      "军人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "薄",
    "pinyin": "bó",
    "grade": "G2上",
    "strokes": 16,
    "seq": 304,
    "words": [
      "薄弱",
      "薄利"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第14课",
    "pronunciations": [
      "bó",
      "báo"
    ]
  },
  {
    "char": "章",
    "pinyin": "zhāng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 305,
    "words": [
      "文章",
      "公章"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "握",
    "pinyin": "wò",
    "grade": "G2上",
    "strokes": 12,
    "seq": 306,
    "words": [
      "握手",
      "掌握"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "凝",
    "pinyin": "níng",
    "grade": "G2上",
    "strokes": 16,
    "seq": 307,
    "words": [
      "凝视",
      "凝固"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "觉",
    "pinyin": "jiào",
    "grade": "G2上",
    "strokes": 9,
    "seq": 308,
    "words": [
      "睡觉",
      "午觉"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jué",
      "jiào"
    ],
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "油",
    "pinyin": "yóu",
    "grade": "G2上",
    "strokes": 8,
    "seq": 309,
    "words": [
      "石油",
      "汽油"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "辉",
    "pinyin": "huī",
    "grade": "G2上",
    "strokes": 12,
    "seq": 310,
    "words": [
      "辉煌",
      "光辉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "革",
    "pinyin": "gé",
    "grade": "G2上",
    "strokes": 9,
    "seq": 311,
    "words": [
      "革命",
      "改革"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "命",
    "pinyin": "mìng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 312,
    "words": [
      "生命",
      "命令"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "利",
    "pinyin": "lì",
    "grade": "G2上",
    "strokes": 7,
    "seq": 313,
    "words": [
      "利益",
      "利用"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "朱",
    "pinyin": "zhū",
    "grade": "G2上",
    "strokes": 6,
    "seq": 314,
    "words": [
      "朱红",
      "姓朱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "德",
    "pinyin": "dé",
    "grade": "G2上",
    "strokes": 15,
    "seq": 315,
    "words": [
      "道德",
      "品德"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "扁",
    "pinyin": "biǎn",
    "grade": "G2上",
    "strokes": 9,
    "seq": 316,
    "words": [
      "扁担",
      "扁豆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "担",
    "pinyin": "dān",
    "grade": "G2上",
    "strokes": 8,
    "seq": 317,
    "words": [
      "担当",
      "负担"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第15课",
    "pronunciations": [
      "dān",
      "dàn"
    ]
  },
  {
    "char": "同",
    "pinyin": "tóng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 318,
    "words": [
      "同学",
      "相同"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "志",
    "pinyin": "zhì",
    "grade": "G2上",
    "strokes": 7,
    "seq": 319,
    "words": [
      "志向",
      "同志"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "伍",
    "pinyin": "wǔ",
    "grade": "G2上",
    "strokes": 6,
    "seq": 320,
    "words": [
      "队伍",
      "入伍"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "敌",
    "pinyin": "dí",
    "grade": "G2上",
    "strokes": 10,
    "seq": 321,
    "words": [
      "敌人",
      "敌军"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "根",
    "pinyin": "gēn",
    "grade": "G2上",
    "strokes": 10,
    "seq": 322,
    "words": [
      "树根",
      "根本"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "据",
    "pinyin": "jù",
    "grade": "G2上",
    "strokes": 11,
    "seq": 323,
    "words": [
      "根据",
      "据说"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "抽",
    "pinyin": "chōu",
    "grade": "G2上",
    "strokes": 8,
    "seq": 324,
    "words": [
      "抽水",
      "抽查"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "陡",
    "pinyin": "dǒu",
    "grade": "G2上",
    "strokes": 9,
    "seq": 325,
    "words": [
      "陡峭",
      "陡坡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "鞋",
    "pinyin": "xié",
    "grade": "G2上",
    "strokes": 15,
    "seq": 326,
    "words": [
      "鞋子",
      "皮鞋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "疼",
    "pinyin": "téng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 327,
    "words": [
      "头疼",
      "疼痛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "敬",
    "pinyin": "jìng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 328,
    "words": [
      "尊敬",
      "敬礼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "泼",
    "pinyin": "pō",
    "grade": "G2上",
    "strokes": 8,
    "seq": 329,
    "words": [
      "泼水",
      "活泼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "民",
    "pinyin": "mín",
    "grade": "G2上",
    "strokes": 5,
    "seq": 330,
    "words": [
      "人民",
      "农民"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "度",
    "pinyin": "dù",
    "grade": "G2上",
    "strokes": 9,
    "seq": 331,
    "words": [
      "温度",
      "态度"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "特",
    "pinyin": "tè",
    "grade": "G2上",
    "strokes": 10,
    "seq": 332,
    "words": [
      "特别",
      "特点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "周",
    "pinyin": "zhōu",
    "grade": "G2上",
    "strokes": 8,
    "seq": 333,
    "words": [
      "周围",
      "周期"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "恩",
    "pinyin": "ēn",
    "grade": "G2上",
    "strokes": 10,
    "seq": 334,
    "words": [
      "感恩",
      "恩情"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "敲",
    "pinyin": "qiāo",
    "grade": "G2上",
    "strokes": 14,
    "seq": 335,
    "words": [
      "敲门",
      "敲打"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "铺",
    "pinyin": "pù",
    "grade": "G2上",
    "strokes": 12,
    "seq": 336,
    "words": [
      "店铺",
      "当铺"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "pū",
      "pù"
    ],
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "龙",
    "pinyin": "lóng",
    "grade": "G2上",
    "strokes": 5,
    "seq": 337,
    "words": [
      "龙船",
      "恐龙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "串",
    "pinyin": "chuàn",
    "grade": "G2上",
    "strokes": 7,
    "seq": 338,
    "words": [
      "一串",
      "串起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "容",
    "pinyin": "róng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 339,
    "words": [
      "容易",
      "容貌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "踩",
    "pinyin": "cǎi",
    "grade": "G2上",
    "strokes": 15,
    "seq": 340,
    "words": [
      "踩住",
      "踩踏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "始",
    "pinyin": "shǐ",
    "grade": "G2上",
    "strokes": 8,
    "seq": 341,
    "words": [
      "开始",
      "始终"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "盛",
    "pinyin": "chéng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 342,
    "words": [
      "盛饭",
      "盛水"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shèng",
      "chéng"
    ],
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "碗",
    "pinyin": "wǎn",
    "grade": "G2上",
    "strokes": 13,
    "seq": 343,
    "words": [
      "饭碗",
      "花碗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "祝",
    "pinyin": "zhù",
    "grade": "G2上",
    "strokes": 9,
    "seq": 344,
    "words": [
      "祝福",
      "庆祝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "寿",
    "pinyin": "shòu",
    "grade": "G2上",
    "strokes": 7,
    "seq": 345,
    "words": [
      "长寿",
      "寿命"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "刘",
    "pinyin": "liú",
    "grade": "G2上",
    "strokes": 6,
    "seq": 346,
    "words": [
      "姓刘",
      "刘备"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "兰",
    "pinyin": "lán",
    "grade": "G2上",
    "strokes": 5,
    "seq": 347,
    "words": [
      "兰花",
      "兰草"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "派",
    "pinyin": "pài",
    "grade": "G2上",
    "strokes": 9,
    "seq": 348,
    "words": [
      "派人",
      "派对"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "由",
    "pinyin": "yóu",
    "grade": "G2上",
    "strokes": 5,
    "seq": 349,
    "words": [
      "由于",
      "自由"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "于",
    "pinyin": "yú",
    "grade": "G2上",
    "strokes": 3,
    "seq": 350,
    "words": [
      "由于",
      "于是"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "卖",
    "pinyin": "mài",
    "grade": "G2上",
    "strokes": 8,
    "seq": 351,
    "words": [
      "买卖",
      "卖菜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "员",
    "pinyin": "yuán",
    "grade": "G2上",
    "strokes": 7,
    "seq": 352,
    "words": [
      "员工",
      "队员"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "捕",
    "pinyin": "bǔ",
    "grade": "G2上",
    "strokes": 10,
    "seq": 353,
    "words": [
      "捕鱼",
      "捕捉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "买",
    "pinyin": "mǎi",
    "grade": "G2上",
    "strokes": 6,
    "seq": 354,
    "words": [
      "买卖",
      "买菜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "似",
    "pinyin": "sì",
    "grade": "G2上",
    "strokes": 6,
    "seq": 355,
    "words": [
      "似乎",
      "相似"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sì",
      "shì"
    ],
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "踏",
    "pinyin": "tà",
    "grade": "G2上",
    "strokes": 15,
    "seq": 356,
    "words": [
      "踏步",
      "踏青"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "烈",
    "pinyin": "liè",
    "grade": "G2上",
    "strokes": 10,
    "seq": 357,
    "words": [
      "热烈",
      "烈火"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "荣",
    "pinyin": "róng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 358,
    "words": [
      "光荣",
      "荣誉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "岁",
    "pinyin": "suì",
    "grade": "G2上",
    "strokes": 6,
    "seq": 359,
    "words": [
      "岁月",
      "几岁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "题",
    "pinyin": "tí",
    "grade": "G2上",
    "strokes": 15,
    "seq": 360,
    "words": [
      "题目",
      "问题"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "锋",
    "pinyin": "fēng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 361,
    "words": [
      "锋利",
      "先锋"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "蜜",
    "pinyin": "mì",
    "grade": "G2上",
    "strokes": 14,
    "seq": 362,
    "words": [
      "甜蜜",
      "蜜蜂"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "峰",
    "pinyin": "fēng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 363,
    "words": [
      "山峰",
      "高峰"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "蜂",
    "pinyin": "fēng",
    "grade": "G2上",
    "strokes": 13,
    "seq": 364,
    "words": [
      "蜜蜂",
      "蜂王"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "爆",
    "pinyin": "bào",
    "grade": "G2上",
    "strokes": 19,
    "seq": 365,
    "words": [
      "爆炸",
      "火爆"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "争",
    "pinyin": "zhēng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 366,
    "words": [
      "争气",
      "争论"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "抄",
    "pinyin": "chāo",
    "grade": "G2上",
    "strokes": 7,
    "seq": 367,
    "words": [
      "抄写",
      "抄袭"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "炒",
    "pinyin": "chǎo",
    "grade": "G2上",
    "strokes": 8,
    "seq": 368,
    "words": [
      "炒菜",
      "炒饭"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "幕",
    "pinyin": "mù",
    "grade": "G2上",
    "strokes": 13,
    "seq": 369,
    "words": [
      "开幕",
      "幕布"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "墓",
    "pinyin": "mù",
    "grade": "G2上",
    "strokes": 13,
    "seq": 370,
    "words": [
      "坟墓",
      "墓地"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "慕",
    "pinyin": "mù",
    "grade": "G2上",
    "strokes": 14,
    "seq": 371,
    "words": [
      "羡慕",
      "仰慕"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "绝",
    "pinyin": "jué",
    "grade": "G2上",
    "strokes": 9,
    "seq": 372,
    "words": [
      "绝对",
      "绝句"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "径",
    "pinyin": "jìng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 373,
    "words": [
      "小径",
      "直径"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "踪",
    "pinyin": "zōng",
    "grade": "G2上",
    "strokes": 15,
    "seq": 374,
    "words": [
      "踪迹",
      "踪影"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "灭",
    "pinyin": "miè",
    "grade": "G2上",
    "strokes": 5,
    "seq": 375,
    "words": [
      "消灭",
      "灭火"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "舟",
    "pinyin": "zhōu",
    "grade": "G2上",
    "strokes": 6,
    "seq": 376,
    "words": [
      "小舟",
      "舟船"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "钓",
    "pinyin": "diào",
    "grade": "G2上",
    "strokes": 8,
    "seq": 377,
    "words": [
      "钓鱼",
      "垂钓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "似",
    "pinyin": "shì",
    "grade": "G2上",
    "strokes": 6,
    "seq": 378,
    "words": [
      "似的",
      "似的"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sì",
      "shì"
    ],
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "庐",
    "pinyin": "lú",
    "grade": "G2上",
    "strokes": 7,
    "seq": 379,
    "words": [
      "庐山",
      "庐江"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "笼",
    "pinyin": "lóng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 380,
    "words": [
      "灯笼",
      "鸟笼"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第18课",
    "pronunciations": [
      "lóng",
      "lǒng"
    ]
  },
  {
    "char": "盖",
    "pinyin": "gài",
    "grade": "G2上",
    "strokes": 11,
    "seq": 381,
    "words": [
      "盖子",
      "掩盖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "苍",
    "pinyin": "cāng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 382,
    "words": [
      "苍茫",
      "苍天"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "茫",
    "pinyin": "máng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 383,
    "words": [
      "苍茫",
      "茫然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "论",
    "pinyin": "lùn",
    "grade": "G2上",
    "strokes": 6,
    "seq": 384,
    "words": [
      "讨论",
      "论文"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "暗",
    "pinyin": "àn",
    "grade": "G2上",
    "strokes": 13,
    "seq": 385,
    "words": [
      "黑暗",
      "暗处"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "岸",
    "pinyin": "àn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 386,
    "words": [
      "河岸",
      "海岸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "街",
    "pinyin": "jiē",
    "grade": "G2上",
    "strokes": 12,
    "seq": 387,
    "words": [
      "街道",
      "大街"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "梁",
    "pinyin": "liáng",
    "grade": "G2上",
    "strokes": 11,
    "seq": 388,
    "words": [
      "桥梁",
      "房梁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "甚",
    "pinyin": "shèn",
    "grade": "G2上",
    "strokes": 9,
    "seq": 389,
    "words": [
      "甚至",
      "甚好"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "至",
    "pinyin": "zhì",
    "grade": "G2上",
    "strokes": 6,
    "seq": 390,
    "words": [
      "至少",
      "至今"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "切",
    "pinyin": "qiè",
    "grade": "G2上",
    "strokes": 4,
    "seq": 391,
    "words": [
      "一切",
      "亲切"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第19课",
    "pronunciations": [
      "qiè",
      "qiē"
    ]
  },
  {
    "char": "躲",
    "pinyin": "duǒ",
    "grade": "G2上",
    "strokes": 13,
    "seq": 392,
    "words": [
      "躲藏",
      "躲避"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "该",
    "pinyin": "gāi",
    "grade": "G2上",
    "strokes": 8,
    "seq": 393,
    "words": [
      "应该",
      "该当"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "悠",
    "pinyin": "yōu",
    "grade": "G2上",
    "strokes": 11,
    "seq": 394,
    "words": [
      "悠闲",
      "悠久"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "闲",
    "pinyin": "xián",
    "grade": "G2上",
    "strokes": 7,
    "seq": 395,
    "words": [
      "悠闲",
      "空闲"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "散",
    "pinyin": "sàn",
    "grade": "G2上",
    "strokes": 12,
    "seq": 396,
    "words": [
      "散步",
      "解散"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第19课",
    "pronunciations": [
      "sàn",
      "sǎn"
    ]
  },
  {
    "char": "失",
    "pinyin": "shī",
    "grade": "G2上",
    "strokes": 5,
    "seq": 397,
    "words": [
      "失去",
      "失败"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "漱",
    "pinyin": "shù",
    "grade": "G2上",
    "strokes": 14,
    "seq": 398,
    "words": [
      "漱口",
      "漱洗"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "饿",
    "pinyin": "è",
    "grade": "G2上",
    "strokes": 10,
    "seq": 399,
    "words": [
      "饥饿",
      "挨饿"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "沼",
    "pinyin": "zhǎo",
    "grade": "G2上",
    "strokes": 8,
    "seq": 400,
    "words": [
      "沼泽",
      "沼气"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "泽",
    "pinyin": "zé",
    "grade": "G2上",
    "strokes": 8,
    "seq": 401,
    "words": [
      "沼泽",
      "光泽"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "宁",
    "pinyin": "níng",
    "grade": "G2上",
    "strokes": 5,
    "seq": 402,
    "words": [
      "安宁",
      "宁静"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地七",
    "pronunciations": [
      "níng",
      "nìng"
    ]
  },
  {
    "char": "杠",
    "pinyin": "gāng",
    "grade": "G2上",
    "strokes": 7,
    "seq": 403,
    "words": [
      "杠杆",
      "单杠"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "杆",
    "pinyin": "gǎn",
    "grade": "G2上",
    "strokes": 7,
    "seq": 404,
    "words": [
      "笔杆子",
      "杆秤"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地七",
    "pronunciations": [
      "gǎn",
      "gān"
    ]
  },
  {
    "char": "栋",
    "pinyin": "dòng",
    "grade": "G2上",
    "strokes": 9,
    "seq": 405,
    "words": [
      "一栋",
      "栋梁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "库",
    "pinyin": "kù",
    "grade": "G2上",
    "strokes": 7,
    "seq": 406,
    "words": [
      "仓库",
      "水库"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "闸",
    "pinyin": "zhá",
    "grade": "G2上",
    "strokes": 8,
    "seq": 407,
    "words": [
      "闸门",
      "水闸"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "羔",
    "pinyin": "gāo",
    "grade": "G2上",
    "strokes": 10,
    "seq": 408,
    "words": [
      "羊羔",
      "羔羊"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "蝗",
    "pinyin": "huáng",
    "grade": "G2上",
    "strokes": 15,
    "seq": 409,
    "words": [
      "蝗虫",
      "蝗灾"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "堆",
    "pinyin": "duī",
    "grade": "G2上",
    "strokes": 11,
    "seq": 410,
    "words": [
      "堆积",
      "一堆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "累",
    "pinyin": "lèi",
    "grade": "G2上",
    "strokes": 11,
    "seq": 411,
    "words": [
      "劳累",
      "累人"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第20课",
    "pronunciations": [
      "lèi",
      "lěi",
      "léi"
    ]
  },
  {
    "char": "添",
    "pinyin": "tiān",
    "grade": "G2上",
    "strokes": 11,
    "seq": 412,
    "words": [
      "添加",
      "增添"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "柴",
    "pinyin": "chái",
    "grade": "G2上",
    "strokes": 10,
    "seq": 413,
    "words": [
      "木柴",
      "柴火"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "烧",
    "pinyin": "shāo",
    "grade": "G2上",
    "strokes": 10,
    "seq": 414,
    "words": [
      "烧火",
      "发烧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "旺",
    "pinyin": "wàng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 415,
    "words": [
      "旺盛",
      "兴旺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "闭",
    "pinyin": "bì",
    "grade": "G2上",
    "strokes": 6,
    "seq": 416,
    "words": [
      "关闭",
      "闭眼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "哎",
    "pinyin": "āi",
    "grade": "G2上",
    "strokes": 8,
    "seq": 417,
    "words": [
      "哎呀",
      "哎哟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "旁",
    "pinyin": "páng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 418,
    "words": [
      "旁边",
      "身旁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "冲",
    "pinyin": "chōng",
    "grade": "G2上",
    "strokes": 6,
    "seq": 419,
    "words": [
      "冲洗",
      "冲走"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第20课",
    "pronunciations": [
      "chōng",
      "chòng"
    ]
  },
  {
    "char": "哇",
    "pinyin": "wa",
    "grade": "G2上",
    "strokes": 9,
    "seq": 420,
    "words": [
      "好哇",
      "哇哇"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第20课",
    "pronunciations": [
      "wa",
      "wā"
    ]
  },
  {
    "char": "终",
    "pinyin": "zhōng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 421,
    "words": [
      "终于",
      "终点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "浑",
    "pinyin": "hún",
    "grade": "G2上",
    "strokes": 9,
    "seq": 422,
    "words": [
      "浑水",
      "浑身"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "淋",
    "pinyin": "lín",
    "grade": "G2上",
    "strokes": 11,
    "seq": 423,
    "words": [
      "淋雨",
      "淋湿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "晒",
    "pinyin": "shài",
    "grade": "G2上",
    "strokes": 10,
    "seq": 424,
    "words": [
      "晒太阳",
      "晾晒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "称",
    "pinyin": "chēng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 425,
    "words": [
      "称呼",
      "称赞"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第21课",
    "pronunciations": [
      "chēng",
      "chèn"
    ]
  },
  {
    "char": "赞",
    "pinyin": "zàn",
    "grade": "G2上",
    "strokes": 16,
    "seq": 426,
    "words": [
      "赞美",
      "赞成"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "刺",
    "pinyin": "cì",
    "grade": "G2上",
    "strokes": 8,
    "seq": 427,
    "words": [
      "刺猬",
      "刺客"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "猬",
    "pinyin": "wèi",
    "grade": "G2上",
    "strokes": 12,
    "seq": 428,
    "words": [
      "刺猬",
      "小刺猬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "板",
    "pinyin": "bǎn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 429,
    "words": [
      "黑板",
      "木板"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "凳",
    "pinyin": "dèng",
    "grade": "G2上",
    "strokes": 14,
    "seq": 430,
    "words": [
      "凳子",
      "板凳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "但",
    "pinyin": "dàn",
    "grade": "G2上",
    "strokes": 7,
    "seq": 431,
    "words": [
      "但是",
      "不但"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "极",
    "pinyin": "jí",
    "grade": "G2上",
    "strokes": 7,
    "seq": 432,
    "words": [
      "极好",
      "积极"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "傍",
    "pinyin": "bàng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 433,
    "words": [
      "傍晚",
      "傍午"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "苹",
    "pinyin": "píng",
    "grade": "G2上",
    "strokes": 8,
    "seq": 434,
    "words": [
      "苹果",
      "苹果树"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "泄",
    "pinyin": "xiè",
    "grade": "G2上",
    "strokes": 8,
    "seq": 435,
    "words": [
      "泄气",
      "泄露"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "接",
    "pinyin": "jiē",
    "grade": "G2上",
    "strokes": 11,
    "seq": 436,
    "words": [
      "接受",
      "连接"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "除",
    "pinyin": "chú",
    "grade": "G2上",
    "strokes": 9,
    "seq": 437,
    "words": [
      "除了",
      "消除"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "疲",
    "pinyin": "pí",
    "grade": "G2上",
    "strokes": 10,
    "seq": 438,
    "words": [
      "疲劳",
      "疲惫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "劳",
    "pinyin": "láo",
    "grade": "G2上",
    "strokes": 7,
    "seq": 439,
    "words": [
      "劳动",
      "劳力"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "筝",
    "pinyin": "zhēng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 440,
    "words": [
      "风筝",
      "放风筝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "鼠",
    "pinyin": "shǔ",
    "grade": "G2上",
    "strokes": 13,
    "seq": 441,
    "words": [
      "老鼠",
      "鼠目"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "折",
    "pinyin": "zhé",
    "grade": "G2上",
    "strokes": 7,
    "seq": 442,
    "words": [
      "折纸",
      "打折"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第22课",
    "pronunciations": [
      "zhé",
      "shé",
      "zhē"
    ]
  },
  {
    "char": "漂",
    "pinyin": "piào",
    "grade": "G2上",
    "strokes": 14,
    "seq": 443,
    "words": [
      "漂亮",
      "漂帐"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第22课",
    "pronunciations": [
      "piào",
      "piāo"
    ]
  },
  {
    "char": "扎",
    "pinyin": "zhā",
    "grade": "G2上",
    "strokes": 4,
    "seq": 444,
    "words": [
      "扎花",
      "扎营"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第22课",
    "pronunciations": [
      "zhā",
      "zā",
      "zhá"
    ]
  },
  {
    "char": "乘",
    "pinyin": "chéng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 445,
    "words": [
      "乘车",
      "乘法"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第22课",
    "pronunciations": [
      "chéng",
      "shèng"
    ]
  },
  {
    "char": "抓",
    "pinyin": "zhuā",
    "grade": "G2上",
    "strokes": 7,
    "seq": 446,
    "words": [
      "抓住",
      "抓人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "线",
    "pinyin": "xiàn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 447,
    "words": [
      "线条",
      "直线"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "莓",
    "pinyin": "méi",
    "grade": "G2上",
    "strokes": 10,
    "seq": 448,
    "words": [
      "草莓",
      "蓝莓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "俩",
    "pinyin": "liǎ",
    "grade": "G2上",
    "strokes": 9,
    "seq": 449,
    "words": [
      "俩人",
      "他俩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "架",
    "pinyin": "jià",
    "grade": "G2上",
    "strokes": 9,
    "seq": 450,
    "words": [
      "一架",
      "打架"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "受",
    "pinyin": "shòu",
    "grade": "G2上",
    "strokes": 8,
    "seq": 451,
    "words": [
      "接受",
      "受害"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "愿",
    "pinyin": "yuàn",
    "grade": "G2上",
    "strokes": 14,
    "seq": 452,
    "words": [
      "愿意",
      "愿望"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "朝",
    "pinyin": "cháo",
    "grade": "G2上",
    "strokes": 12,
    "seq": 453,
    "words": [
      "朝代",
      "朝向"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhāo",
      "cháo"
    ],
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "取",
    "pinyin": "qǔ",
    "grade": "G2上",
    "strokes": 8,
    "seq": 454,
    "words": [
      "取得",
      "取出"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "撞",
    "pinyin": "zhuàng",
    "grade": "G2上",
    "strokes": 15,
    "seq": 455,
    "words": [
      "撞击",
      "撞到"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "怨",
    "pinyin": "yuàn",
    "grade": "G2上",
    "strokes": 9,
    "seq": 456,
    "words": [
      "抱怨",
      "埋怨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "软",
    "pinyin": "ruǎn",
    "grade": "G2上",
    "strokes": 8,
    "seq": 457,
    "words": [
      "柔软",
      "软件"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "呜",
    "pinyin": "wū",
    "grade": "G2上",
    "strokes": 7,
    "seq": 458,
    "words": [
      "呜呜",
      "呜咽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "慈",
    "pinyin": "cí",
    "grade": "G2上",
    "strokes": 13,
    "seq": 459,
    "words": [
      "慈祥",
      "慈爱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "祥",
    "pinyin": "xiáng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 460,
    "words": [
      "吉祥",
      "祥和"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "量",
    "pinyin": "liàng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 461,
    "words": [
      "力量",
      "数量"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第23课",
    "pronunciations": [
      "liàng",
      "liáng"
    ]
  },
  {
    "char": "跌",
    "pinyin": "diē",
    "grade": "G2上",
    "strokes": 12,
    "seq": 462,
    "words": [
      "跌倒",
      "跌落"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "摔",
    "pinyin": "shuāi",
    "grade": "G2上",
    "strokes": 14,
    "seq": 463,
    "words": [
      "摔倒",
      "摔跤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "擦",
    "pinyin": "cā",
    "grade": "G2上",
    "strokes": 17,
    "seq": 464,
    "words": [
      "擦掉",
      "擦洗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "咱",
    "pinyin": "zán",
    "grade": "G2上",
    "strokes": 9,
    "seq": 465,
    "words": [
      "咱们",
      "咱家"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "推",
    "pinyin": "tuī",
    "grade": "G2上",
    "strokes": 11,
    "seq": 466,
    "words": [
      "推动",
      "推车"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "驶",
    "pinyin": "shǐ",
    "grade": "G2上",
    "strokes": 8,
    "seq": 467,
    "words": [
      "驾驶",
      "行驶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "坚",
    "pinyin": "jiān",
    "grade": "G2上",
    "strokes": 7,
    "seq": 468,
    "words": [
      "坚强",
      "坚定"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "硬",
    "pinyin": "yìng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 469,
    "words": [
      "坚硬",
      "硬币"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "狼",
    "pinyin": "láng",
    "grade": "G2上",
    "strokes": 10,
    "seq": 470,
    "words": [
      "狼狗",
      "灰狼"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "猩",
    "pinyin": "xīng",
    "grade": "G2上",
    "strokes": 12,
    "seq": 471,
    "words": [
      "猩猩",
      "猩红"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "鹤",
    "pinyin": "hè",
    "grade": "G2上",
    "strokes": 15,
    "seq": 472,
    "words": [
      "白鹤",
      "仙鹤"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "蛇",
    "pinyin": "shé",
    "grade": "G2上",
    "strokes": 11,
    "seq": 473,
    "words": [
      "毒蛇",
      "蛇皮"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "鸽",
    "pinyin": "gē",
    "grade": "G2上",
    "strokes": 11,
    "seq": 474,
    "words": [
      "鸽子",
      "和平鸽"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "蚕",
    "pinyin": "cán",
    "grade": "G2上",
    "strokes": 10,
    "seq": 475,
    "words": [
      "蚕丝",
      "蚕宝宝"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "蚯",
    "pinyin": "qiū",
    "grade": "G2上",
    "strokes": 11,
    "seq": 476,
    "words": [
      "蚯蚓",
      "小蚯蚓"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "蚓",
    "pinyin": "yǐn",
    "grade": "G2上",
    "strokes": 10,
    "seq": 477,
    "words": [
      "蚯蚓",
      "小蚯蚓"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "骆",
    "pinyin": "luò",
    "grade": "G2上",
    "strokes": 9,
    "seq": 478,
    "words": [
      "骆驼",
      "骆驼队"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "驼",
    "pinyin": "tuó",
    "grade": "G2上",
    "strokes": 8,
    "seq": 479,
    "words": [
      "骆驼",
      "驼背"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "狮",
    "pinyin": "shī",
    "grade": "G2上",
    "strokes": 9,
    "seq": 480,
    "words": [
      "狮子",
      "雄狮"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "咏",
    "pinyin": "yǒng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 1,
    "words": [
      "咏唱",
      "吟咏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "贺",
    "pinyin": "hè",
    "grade": "G2下",
    "strokes": 9,
    "seq": 2,
    "words": [
      "祝贺",
      "贺礼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "妆",
    "pinyin": "zhuāng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 3,
    "words": [
      "化妆",
      "妆扮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "丝",
    "pinyin": "sī",
    "grade": "G2下",
    "strokes": 5,
    "seq": 4,
    "words": [
      "丝绸",
      "丝瓜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "裁",
    "pinyin": "cái",
    "grade": "G2下",
    "strokes": 12,
    "seq": 5,
    "words": [
      "裁剪",
      "裁判"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "剪",
    "pinyin": "jiǎn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 6,
    "words": [
      "剪刀",
      "剪彩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "莺",
    "pinyin": "yīng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 7,
    "words": [
      "黄莺",
      "莺歌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "拂",
    "pinyin": "fú",
    "grade": "G2下",
    "strokes": 8,
    "seq": 8,
    "words": [
      "拂过",
      "吹拂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "堤",
    "pinyin": "dī",
    "grade": "G2下",
    "strokes": 12,
    "seq": 9,
    "words": [
      "堤坝",
      "河堤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "醉",
    "pinyin": "zuì",
    "grade": "G2下",
    "strokes": 15,
    "seq": 10,
    "words": [
      "喝醉",
      "陶醉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "趁",
    "pinyin": "chèn",
    "grade": "G2下",
    "strokes": 12,
    "seq": 11,
    "words": [
      "趁机",
      "趁早"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "脱",
    "pinyin": "tuō",
    "grade": "G2下",
    "strokes": 11,
    "seq": 12,
    "words": [
      "脱下",
      "摆脱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "袄",
    "pinyin": "ǎo",
    "grade": "G2下",
    "strokes": 9,
    "seq": 13,
    "words": [
      "棉袄",
      "夹袄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "遮",
    "pinyin": "zhē",
    "grade": "G2下",
    "strokes": 14,
    "seq": 14,
    "words": [
      "遮住",
      "遮挡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "掩",
    "pinyin": "yǎn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 15,
    "words": [
      "掩护",
      "掩盖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "探",
    "pinyin": "tàn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 16,
    "words": [
      "探索",
      "探望"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "眉",
    "pinyin": "méi",
    "grade": "G2下",
    "strokes": 9,
    "seq": 17,
    "words": [
      "眉毛",
      "眉目"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "吐",
    "pinyin": "tǔ",
    "grade": "G2下",
    "strokes": 6,
    "seq": 18,
    "words": [
      "吐出",
      "吐痰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "芽",
    "pinyin": "yá",
    "grade": "G2下",
    "strokes": 7,
    "seq": 19,
    "words": [
      "发芽",
      "嫩芽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "符",
    "pinyin": "fú",
    "grade": "G2下",
    "strokes": 11,
    "seq": 20,
    "words": [
      "符号",
      "符合"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "解",
    "pinyin": "jiě",
    "grade": "G2下",
    "strokes": 13,
    "seq": 21,
    "words": [
      "解决",
      "理解"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "触",
    "pinyin": "chù",
    "grade": "G2下",
    "strokes": 13,
    "seq": 22,
    "words": [
      "接触",
      "触摸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "杜",
    "pinyin": "dù",
    "grade": "G2下",
    "strokes": 7,
    "seq": 23,
    "words": [
      "杜绝",
      "杜鹃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "鹃",
    "pinyin": "juān",
    "grade": "G2下",
    "strokes": 12,
    "seq": 24,
    "words": [
      "杜鹃",
      "杜鹃花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "裹",
    "pinyin": "guǒ",
    "grade": "G2下",
    "strokes": 14,
    "seq": 25,
    "words": [
      "包裹",
      "裹住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "颈",
    "pinyin": "jǐng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 26,
    "words": [
      "颈椎",
      "脖颈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "寄",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 11,
    "seq": 27,
    "words": [
      "寄信",
      "寄托"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "粒",
    "pinyin": "lì",
    "grade": "G2下",
    "strokes": 11,
    "seq": 28,
    "words": [
      "颗粒",
      "米粒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "破",
    "pinyin": "pò",
    "grade": "G2下",
    "strokes": 10,
    "seq": 29,
    "words": [
      "破坏",
      "打破"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "漏",
    "pinyin": "lòu",
    "grade": "G2下",
    "strokes": 14,
    "seq": 30,
    "words": [
      "漏水",
      "遗漏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "懊",
    "pinyin": "ào",
    "grade": "G2下",
    "strokes": 15,
    "seq": 31,
    "words": [
      "懊悔",
      "懊恼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "丧",
    "pinyin": "sàng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 32,
    "words": [
      "丧气",
      "丧失"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "啊",
    "pinyin": "á",
    "grade": "G2下",
    "strokes": 10,
    "seq": 33,
    "words": [
      "啊，说啥？",
      "啊，你不去？"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "a",
      "á",
      "ǎ"
    ],
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "巧",
    "pinyin": "qiǎo",
    "grade": "G2下",
    "strokes": 5,
    "seq": 34,
    "words": [
      "巧妙",
      "巧合"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "绚",
    "pinyin": "xuàn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 35,
    "words": [
      "绚丽",
      "绚烂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "狐",
    "pinyin": "hú",
    "grade": "G2下",
    "strokes": 8,
    "seq": 36,
    "words": [
      "狐狸",
      "狐疑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "狸",
    "pinyin": "lí",
    "grade": "G2下",
    "strokes": 10,
    "seq": 37,
    "words": [
      "狐狸",
      "海狸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "籽",
    "pinyin": "zǐ",
    "grade": "G2下",
    "strokes": 9,
    "seq": 38,
    "words": [
      "草籽",
      "菜籽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "礼",
    "pinyin": "lǐ",
    "grade": "G2下",
    "strokes": 5,
    "seq": 39,
    "words": [
      "礼貌",
      "礼物"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "邓",
    "pinyin": "dèng",
    "grade": "G2下",
    "strokes": 4,
    "seq": 40,
    "words": [
      "姓邓",
      "邓小平"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "坛",
    "pinyin": "tán",
    "grade": "G2下",
    "strokes": 7,
    "seq": 41,
    "words": [
      "花坛",
      "论坛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "龄",
    "pinyin": "líng",
    "grade": "G2下",
    "strokes": 13,
    "seq": 42,
    "words": [
      "年龄",
      "高龄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "格",
    "pinyin": "gé",
    "grade": "G2下",
    "strokes": 10,
    "seq": 43,
    "words": [
      "格子",
      "风格"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "致",
    "pinyin": "zhì",
    "grade": "G2下",
    "strokes": 10,
    "seq": 44,
    "words": [
      "致敬",
      "导致"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "勃",
    "pinyin": "bó",
    "grade": "G2下",
    "strokes": 9,
    "seq": 45,
    "words": [
      "蓬勃",
      "勃发"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "挖",
    "pinyin": "wā",
    "grade": "G2下",
    "strokes": 9,
    "seq": 46,
    "words": [
      "挖土",
      "挖掘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "额",
    "pinyin": "é",
    "grade": "G2下",
    "strokes": 15,
    "seq": 47,
    "words": [
      "额头",
      "额角"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "汗",
    "pinyin": "hàn",
    "grade": "G2下",
    "strokes": 6,
    "seq": 48,
    "words": [
      "汗水",
      "流汗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "仍",
    "pinyin": "réng",
    "grade": "G2下",
    "strokes": 4,
    "seq": 49,
    "words": [
      "仍然",
      "仍旧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "肯",
    "pinyin": "kěn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 50,
    "words": [
      "肯定",
      "不肯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "茁",
    "pinyin": "zhuó",
    "grade": "G2下",
    "strokes": 8,
    "seq": 51,
    "words": [
      "茁壮",
      "茁壮成长"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "移",
    "pinyin": "yí",
    "grade": "G2下",
    "strokes": 11,
    "seq": 52,
    "words": [
      "移动",
      "转移"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "挥",
    "pinyin": "huī",
    "grade": "G2下",
    "strokes": 9,
    "seq": 53,
    "words": [
      "挥手",
      "指挥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "扶",
    "pinyin": "fú",
    "grade": "G2下",
    "strokes": 7,
    "seq": 54,
    "words": [
      "扶手",
      "搀扶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "亭",
    "pinyin": "tíng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 55,
    "words": [
      "亭子",
      "凉亭"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "咨",
    "pinyin": "zī",
    "grade": "G2下",
    "strokes": 9,
    "seq": 56,
    "words": [
      "咨询",
      "咨文"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "询",
    "pinyin": "xún",
    "grade": "G2下",
    "strokes": 8,
    "seq": 57,
    "words": [
      "询问",
      "咨询"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "剧",
    "pinyin": "jù",
    "grade": "G2下",
    "strokes": 10,
    "seq": 58,
    "words": [
      "戏剧",
      "剧烈"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "塔",
    "pinyin": "tǎ",
    "grade": "G2下",
    "strokes": 12,
    "seq": 59,
    "words": [
      "宝塔",
      "灯塔"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "餐",
    "pinyin": "cān",
    "grade": "G2下",
    "strokes": 16,
    "seq": 60,
    "words": [
      "餐桌",
      "用餐"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "厅",
    "pinyin": "tīng",
    "grade": "G2下",
    "strokes": 4,
    "seq": 61,
    "words": [
      "大厅",
      "客厅"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "厕",
    "pinyin": "cè",
    "grade": "G2下",
    "strokes": 8,
    "seq": 62,
    "words": [
      "厕所",
      "公厕"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "迹",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 63,
    "words": [
      "痕迹",
      "足迹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "曾",
    "pinyin": "céng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 64,
    "words": [
      "曾经",
      "未曾"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第5课",
    "pronunciations": [
      "céng",
      "zēng"
    ]
  },
  {
    "char": "冒",
    "pinyin": "mào",
    "grade": "G2下",
    "strokes": 9,
    "seq": 65,
    "words": [
      "冒险",
      "冒雨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "蒙",
    "pinyin": "méng",
    "grade": "G2下",
    "strokes": 13,
    "seq": 66,
    "words": [
      "蒙蒙",
      "蒙蔽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "瞧",
    "pinyin": "qiáo",
    "grade": "G2下",
    "strokes": 17,
    "seq": 67,
    "words": [
      "瞧见",
      "瞧一瞧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "泞",
    "pinyin": "nìng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 68,
    "words": [
      "泥泞",
      "泞泥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "窝",
    "pinyin": "wō",
    "grade": "G2下",
    "strokes": 12,
    "seq": 69,
    "words": [
      "鸟窝",
      "鸡窝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "顺",
    "pinyin": "shùn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 70,
    "words": [
      "顺利",
      "顺路"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "荆",
    "pinyin": "jīng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 71,
    "words": [
      "荆棘",
      "荆条"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "棘",
    "pinyin": "jí",
    "grade": "G2下",
    "strokes": 12,
    "seq": 72,
    "words": [
      "荆棘",
      "棘手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "瓣",
    "pinyin": "bàn",
    "grade": "G2下",
    "strokes": 19,
    "seq": 73,
    "words": [
      "花瓣",
      "豆瓣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "莹",
    "pinyin": "yíng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 74,
    "words": [
      "晶莹",
      "莹白"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "觅",
    "pinyin": "mì",
    "grade": "G2下",
    "strokes": 8,
    "seq": 75,
    "words": [
      "觅食",
      "寻觅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "需",
    "pinyin": "xū",
    "grade": "G2下",
    "strokes": 14,
    "seq": 76,
    "words": [
      "需要",
      "需求"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "献",
    "pinyin": "xiàn",
    "grade": "G2下",
    "strokes": 13,
    "seq": 77,
    "words": [
      "奉献",
      "贡献"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "糕",
    "pinyin": "gāo",
    "grade": "G2下",
    "strokes": 16,
    "seq": 78,
    "words": [
      "蛋糕",
      "糕点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "尝",
    "pinyin": "cháng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 79,
    "words": [
      "品尝",
      "尝试"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "嘛",
    "pinyin": "ma",
    "grade": "G2下",
    "strokes": 14,
    "seq": 80,
    "words": [
      "干嘛",
      "嘛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "磨",
    "pinyin": "mó",
    "grade": "G2下",
    "strokes": 16,
    "seq": 81,
    "words": [
      "磨刀",
      "折磨"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第6课",
    "pronunciations": [
      "mó",
      "mò"
    ]
  },
  {
    "char": "粉",
    "pinyin": "fěn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 82,
    "words": [
      "粉红",
      "面粉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "糖",
    "pinyin": "táng",
    "grade": "G2下",
    "strokes": 16,
    "seq": 83,
    "words": [
      "糖果",
      "白糖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "料",
    "pinyin": "liào",
    "grade": "G2下",
    "strokes": 10,
    "seq": 84,
    "words": [
      "材料",
      "预料"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "甘",
    "pinyin": "gān",
    "grade": "G2下",
    "strokes": 5,
    "seq": 85,
    "words": [
      "甘甜",
      "甘心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "蔗",
    "pinyin": "zhè",
    "grade": "G2下",
    "strokes": 14,
    "seq": 86,
    "words": [
      "甘蔗",
      "蔗糖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "汁",
    "pinyin": "zhī",
    "grade": "G2下",
    "strokes": 5,
    "seq": 87,
    "words": [
      "果汁",
      "汁水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "熬",
    "pinyin": "áo",
    "grade": "G2下",
    "strokes": 14,
    "seq": 88,
    "words": [
      "熬夜",
      "熬汤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "销",
    "pinyin": "xiāo",
    "grade": "G2下",
    "strokes": 12,
    "seq": 89,
    "words": [
      "销售",
      "销毁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "售",
    "pinyin": "shòu",
    "grade": "G2下",
    "strokes": 11,
    "seq": 90,
    "words": [
      "销售",
      "售卖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "的",
    "pinyin": "dí",
    "grade": "G2下",
    "strokes": 8,
    "seq": 91,
    "words": [
      "的确",
      "的当"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "de",
      "dí"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "确",
    "pinyin": "què",
    "grade": "G2下",
    "strokes": 12,
    "seq": 92,
    "words": [
      "确实",
      "正确"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "应",
    "pinyin": "yīng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 93,
    "words": [
      "应该",
      "应当"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第6课",
    "pronunciations": [
      "yīng",
      "yìng"
    ]
  },
  {
    "char": "弱",
    "pinyin": "ruò",
    "grade": "G2下",
    "strokes": 10,
    "seq": 94,
    "words": [
      "弱小",
      "软弱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "末",
    "pinyin": "mò",
    "grade": "G2下",
    "strokes": 5,
    "seq": 95,
    "words": [
      "末尾",
      "周末"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "亚",
    "pinyin": "yà",
    "grade": "G2下",
    "strokes": 6,
    "seq": 96,
    "words": [
      "亚洲",
      "亚军"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "簇",
    "pinyin": "cù",
    "grade": "G2下",
    "strokes": 17,
    "seq": 97,
    "words": [
      "一簇",
      "花簇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "拥",
    "pinyin": "yōng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 98,
    "words": [
      "拥有",
      "拥抱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "随",
    "pinyin": "suí",
    "grade": "G2下",
    "strokes": 11,
    "seq": 99,
    "words": [
      "跟随",
      "随便"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "芬",
    "pinyin": "fēn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 100,
    "words": [
      "芬芳",
      "芬香"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "芳",
    "pinyin": "fāng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 101,
    "words": [
      "芳香",
      "芳草"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "突",
    "pinyin": "tū",
    "grade": "G2下",
    "strokes": 9,
    "seq": 102,
    "words": [
      "突然",
      "突破"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "紧",
    "pinyin": "jǐn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 103,
    "words": [
      "紧张",
      "抓紧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "递",
    "pinyin": "dì",
    "grade": "G2下",
    "strokes": 10,
    "seq": 104,
    "words": [
      "传递",
      "快递"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "摸",
    "pinyin": "mō",
    "grade": "G2下",
    "strokes": 13,
    "seq": 105,
    "words": [
      "摸一摸",
      "触摸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "显",
    "pinyin": "xiǎn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 106,
    "words": [
      "明显",
      "显示"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "骄",
    "pinyin": "jiāo",
    "grade": "G2下",
    "strokes": 9,
    "seq": 107,
    "words": [
      "骄傲",
      "骄阳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "掀",
    "pinyin": "xiān",
    "grade": "G2下",
    "strokes": 11,
    "seq": 108,
    "words": [
      "掀开",
      "掀起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "程",
    "pinyin": "chéng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 109,
    "words": [
      "过程",
      "程序"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "魔",
    "pinyin": "mó",
    "grade": "G2下",
    "strokes": 20,
    "seq": 110,
    "words": [
      "魔法",
      "魔鬼"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "术",
    "pinyin": "shù",
    "grade": "G2下",
    "strokes": 5,
    "seq": 111,
    "words": [
      "技术",
      "美术"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "建",
    "pinyin": "jiàn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 112,
    "words": [
      "建设",
      "建筑"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "筑",
    "pinyin": "zhù",
    "grade": "G2下",
    "strokes": 12,
    "seq": 113,
    "words": [
      "建筑",
      "筑路"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "发",
    "pinyin": "fà",
    "grade": "G2下",
    "strokes": 5,
    "seq": 114,
    "words": [
      "头发",
      "理发"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "fā",
      "fà"
    ],
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "演",
    "pinyin": "yǎn",
    "grade": "G2下",
    "strokes": 14,
    "seq": 115,
    "words": [
      "表演",
      "演出"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "营",
    "pinyin": "yíng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 116,
    "words": [
      "营业",
      "营地"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "误",
    "pinyin": "wù",
    "grade": "G2下",
    "strokes": 9,
    "seq": 117,
    "words": [
      "错误",
      "误会"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "判",
    "pinyin": "pàn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 118,
    "words": [
      "判断",
      "判决"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "饲",
    "pinyin": "sì",
    "grade": "G2下",
    "strokes": 8,
    "seq": 119,
    "words": [
      "饲养",
      "饲料"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "养",
    "pinyin": "yǎng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 120,
    "words": [
      "养育",
      "养成"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "州",
    "pinyin": "zhōu",
    "grade": "G2下",
    "strokes": 6,
    "seq": 121,
    "words": [
      "广州",
      "神州"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "谣",
    "pinyin": "yáo",
    "grade": "G2下",
    "strokes": 12,
    "seq": 122,
    "words": [
      "歌谣",
      "谣言"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "华",
    "pinyin": "huá",
    "grade": "G2下",
    "strokes": 6,
    "seq": 123,
    "words": [
      "中华",
      "华丽"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "涌",
    "pinyin": "yǒng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 124,
    "words": [
      "涌出",
      "汹涌"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "耸",
    "pinyin": "sǒng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 125,
    "words": [
      "高耸",
      "耸立"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "隔",
    "pinyin": "gé",
    "grade": "G2下",
    "strokes": 12,
    "seq": 126,
    "words": [
      "隔离",
      "隔开"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "峡",
    "pinyin": "xiá",
    "grade": "G2下",
    "strokes": 9,
    "seq": 127,
    "words": [
      "峡谷",
      "三峡"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "与",
    "pinyin": "yǔ",
    "grade": "G2下",
    "strokes": 3,
    "seq": 128,
    "words": [
      "参与",
      "与其"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "陆",
    "pinyin": "lù",
    "grade": "G2下",
    "strokes": 7,
    "seq": 129,
    "words": [
      "陆地",
      "大陆"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "各",
    "pinyin": "gè",
    "grade": "G2下",
    "strokes": 6,
    "seq": 130,
    "words": [
      "各个",
      "各种"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "谊",
    "pinyin": "yì",
    "grade": "G2下",
    "strokes": 10,
    "seq": 131,
    "words": [
      "友谊",
      "情谊"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "浓",
    "pinyin": "nóng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 132,
    "words": [
      "浓厚",
      "浓度"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "齐",
    "pinyin": "qí",
    "grade": "G2下",
    "strokes": 6,
    "seq": 133,
    "words": [
      "整齐",
      "整齐划一"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "奋",
    "pinyin": "fèn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 134,
    "words": [
      "奋斗",
      "兴奋"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "繁",
    "pinyin": "fán",
    "grade": "G2下",
    "strokes": 17,
    "seq": 135,
    "words": [
      "繁华",
      "繁忙"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字1"
  },
  {
    "char": "传",
    "pinyin": "chuán",
    "grade": "G2下",
    "strokes": 6,
    "seq": 136,
    "words": [
      "传说",
      "传达"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字2",
    "pronunciations": [
      "chuán",
      "zhuàn"
    ]
  },
  {
    "char": "统",
    "pinyin": "tǒng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 137,
    "words": [
      "统一",
      "传统"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "贴",
    "pinyin": "tiē",
    "grade": "G2下",
    "strokes": 9,
    "seq": 138,
    "words": [
      "贴纸",
      "贴上"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "宵",
    "pinyin": "xiāo",
    "grade": "G2下",
    "strokes": 10,
    "seq": 139,
    "words": [
      "元宵",
      "通宵"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "巷",
    "pinyin": "xiàng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 140,
    "words": [
      "小巷",
      "巷子"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "潮",
    "pinyin": "cháo",
    "grade": "G2下",
    "strokes": 15,
    "seq": 141,
    "words": [
      "潮水",
      "潮流"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "祭",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 11,
    "seq": 142,
    "words": [
      "祭祀",
      "祭拜"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "扫",
    "pinyin": "sǎo",
    "grade": "G2下",
    "strokes": 6,
    "seq": 143,
    "words": [
      "扫地",
      "打扫"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sǎo",
      "sào"
    ],
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "艾",
    "pinyin": "ài",
    "grade": "G2下",
    "strokes": 5,
    "seq": 144,
    "words": [
      "艾草",
      "艾灸"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "堂",
    "pinyin": "táng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 145,
    "words": [
      "课堂",
      "堂堂"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "乞",
    "pinyin": "qǐ",
    "grade": "G2下",
    "strokes": 3,
    "seq": 146,
    "words": [
      "乞求",
      "乞讨"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "郎",
    "pinyin": "láng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 147,
    "words": [
      "新郎",
      "郎中"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "饼",
    "pinyin": "bǐng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 148,
    "words": [
      "饼干",
      "月饼"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "赏",
    "pinyin": "shǎng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 149,
    "words": [
      "欣赏",
      "奖赏"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "菊",
    "pinyin": "jú",
    "grade": "G2下",
    "strokes": 11,
    "seq": 150,
    "words": [
      "菊花",
      "秋菊"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字2"
  },
  {
    "char": "甲",
    "pinyin": "jiǎ",
    "grade": "G2下",
    "strokes": 5,
    "seq": 151,
    "words": [
      "甲骨",
      "指甲"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "骨",
    "pinyin": "gǔ",
    "grade": "G2下",
    "strokes": 10,
    "seq": 152,
    "words": [
      "骨头",
      "骨气"
    ],
    "isDuoyinzi": true,
    "section": "识字",
    "lesson": "识字3",
    "pronunciations": [
      "gǔ",
      "gū"
    ]
  },
  {
    "char": "漂",
    "pinyin": "piāo",
    "grade": "G2下",
    "strokes": 14,
    "seq": 153,
    "words": [
      "漂浮",
      "漂流"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "piào",
      "piāo"
    ],
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "贵",
    "pinyin": "guì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 154,
    "words": [
      "昂贵",
      "宝贵"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "饰",
    "pinyin": "shì",
    "grade": "G2下",
    "strokes": 8,
    "seq": 155,
    "words": [
      "装饰",
      "首饰"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "品",
    "pinyin": "pǐn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 156,
    "words": [
      "品质",
      "品尝"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "携",
    "pinyin": "xié",
    "grade": "G2下",
    "strokes": 13,
    "seq": 157,
    "words": [
      "携带",
      "携手"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "易",
    "pinyin": "yì",
    "grade": "G2下",
    "strokes": 8,
    "seq": 158,
    "words": [
      "容易",
      "交易"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "损",
    "pinyin": "sǔn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 159,
    "words": [
      "损失",
      "损坏"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "钱",
    "pinyin": "qián",
    "grade": "G2下",
    "strokes": 10,
    "seq": 160,
    "words": [
      "金钱",
      "花钱"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "币",
    "pinyin": "bì",
    "grade": "G2下",
    "strokes": 4,
    "seq": 161,
    "words": [
      "货币",
      "纸币"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "财",
    "pinyin": "cái",
    "grade": "G2下",
    "strokes": 7,
    "seq": 162,
    "words": [
      "财富",
      "财政"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "赚",
    "pinyin": "zhuàn",
    "grade": "G2下",
    "strokes": 14,
    "seq": 163,
    "words": [
      "赚钱",
      "赚取"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "赔",
    "pinyin": "péi",
    "grade": "G2下",
    "strokes": 12,
    "seq": 164,
    "words": [
      "赔偿",
      "赔钱"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "购",
    "pinyin": "gòu",
    "grade": "G2下",
    "strokes": 8,
    "seq": 165,
    "words": [
      "购买",
      "采购"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字3"
  },
  {
    "char": "拌",
    "pinyin": "bàn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 166,
    "words": [
      "搅拌",
      "拌嘴"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "菠",
    "pinyin": "bō",
    "grade": "G2下",
    "strokes": 11,
    "seq": 167,
    "words": [
      "菠菜",
      "菠萝"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "煎",
    "pinyin": "jiān",
    "grade": "G2下",
    "strokes": 13,
    "seq": 168,
    "words": [
      "煎药",
      "煎饼"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "腐",
    "pinyin": "fǔ",
    "grade": "G2下",
    "strokes": 14,
    "seq": 169,
    "words": [
      "腐烂",
      "腐败"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "茄",
    "pinyin": "jiā",
    "grade": "G2下",
    "strokes": 8,
    "seq": 170,
    "words": [
      "茄子",
      "番茄"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "烤",
    "pinyin": "kǎo",
    "grade": "G2下",
    "strokes": 10,
    "seq": 171,
    "words": [
      "烤肉",
      "烧烤"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "葱",
    "pinyin": "cōng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 172,
    "words": [
      "大葱",
      "葱绿"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "炖",
    "pinyin": "dùn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 173,
    "words": [
      "炖汤",
      "炖肉"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "蘑",
    "pinyin": "mó",
    "grade": "G2下",
    "strokes": 19,
    "seq": 174,
    "words": [
      "蘑菇",
      "口蘑"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "菇",
    "pinyin": "gū",
    "grade": "G2下",
    "strokes": 11,
    "seq": 175,
    "words": [
      "蘑菇",
      "香菇"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "蒸",
    "pinyin": "zhēng",
    "grade": "G2下",
    "strokes": 13,
    "seq": 176,
    "words": [
      "蒸笼",
      "蒸发"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "饺",
    "pinyin": "jiǎo",
    "grade": "G2下",
    "strokes": 9,
    "seq": 177,
    "words": [
      "饺子",
      "水饺"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "炸",
    "pinyin": "zhá",
    "grade": "G2下",
    "strokes": 9,
    "seq": 178,
    "words": [
      "炸鱼",
      "炸酱"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhà",
      "zhá"
    ],
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "酱",
    "pinyin": "jiàng",
    "grade": "G2下",
    "strokes": 13,
    "seq": 179,
    "words": [
      "酱油",
      "酱料"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "粥",
    "pinyin": "zhōu",
    "grade": "G2下",
    "strokes": 12,
    "seq": 180,
    "words": [
      "稀粥",
      "喝粥"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "蛋",
    "pinyin": "dàn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 181,
    "words": [
      "鸡蛋",
      "蛋壳"
    ],
    "isDuoyinzi": false,
    "section": "识字",
    "lesson": "识字4"
  },
  {
    "char": "津",
    "pinyin": "jīn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 182,
    "words": [
      "天津",
      "津液"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "酸",
    "pinyin": "suān",
    "grade": "G2下",
    "strokes": 14,
    "seq": 183,
    "words": [
      "酸味",
      "心酸"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "溜",
    "pinyin": "liū",
    "grade": "G2下",
    "strokes": 13,
    "seq": 184,
    "words": [
      "溜冰",
      "溜走"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "辣",
    "pinyin": "là",
    "grade": "G2下",
    "strokes": 14,
    "seq": 185,
    "words": [
      "辣椒",
      "辣味"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "乎",
    "pinyin": "hū",
    "grade": "G2下",
    "strokes": 5,
    "seq": 186,
    "words": [
      "在乎",
      "似乎"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "喷",
    "pinyin": "pēn",
    "grade": "G2下",
    "strokes": 12,
    "seq": 187,
    "words": [
      "喷水",
      "喷泉"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "腻",
    "pinyin": "nì",
    "grade": "G2下",
    "strokes": 13,
    "seq": 188,
    "words": [
      "油腻",
      "细腻"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "绵",
    "pinyin": "mián",
    "grade": "G2下",
    "strokes": 11,
    "seq": 189,
    "words": [
      "绵羊",
      "绵延"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "脆",
    "pinyin": "cuì",
    "grade": "G2下",
    "strokes": 10,
    "seq": 190,
    "words": [
      "清脆",
      "脆弱"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "邦",
    "pinyin": "bāng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 191,
    "words": [
      "邻邦",
      "联邦"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "梦",
    "pinyin": "mèng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 192,
    "words": [
      "梦想",
      "做梦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "躺",
    "pinyin": "tǎng",
    "grade": "G2下",
    "strokes": 15,
    "seq": 193,
    "words": [
      "躺下",
      "躺椅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "聊",
    "pinyin": "liáo",
    "grade": "G2下",
    "strokes": 11,
    "seq": 194,
    "words": [
      "聊天",
      "无聊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "蹦",
    "pinyin": "bèng",
    "grade": "G2下",
    "strokes": 18,
    "seq": 195,
    "words": [
      "蹦跳",
      "蹦蹦跳跳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "郁",
    "pinyin": "yù",
    "grade": "G2下",
    "strokes": 8,
    "seq": 196,
    "words": [
      "郁闷",
      "郁郁葱葱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "囱",
    "pinyin": "cōng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 197,
    "words": [
      "烟囱",
      "大烟囱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "般",
    "pinyin": "bān",
    "grade": "G2下",
    "strokes": 10,
    "seq": 198,
    "words": [
      "一般",
      "般配"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "精",
    "pinyin": "jīng",
    "grade": "G2下",
    "strokes": 14,
    "seq": 199,
    "words": [
      "精神",
      "精彩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "境",
    "pinyin": "jìng",
    "grade": "G2下",
    "strokes": 14,
    "seq": 200,
    "words": [
      "环境",
      "边境"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "叮",
    "pinyin": "dīng",
    "grade": "G2下",
    "strokes": 5,
    "seq": 201,
    "words": [
      "叮咛",
      "叮当"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "咛",
    "pinyin": "níng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 202,
    "words": [
      "叮咛",
      "咛嘱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "匹",
    "pinyin": "pǐ",
    "grade": "G2下",
    "strokes": 4,
    "seq": 203,
    "words": [
      "一匹",
      "马匹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "郊",
    "pinyin": "jiāo",
    "grade": "G2下",
    "strokes": 8,
    "seq": 204,
    "words": [
      "郊外",
      "郊区"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "微",
    "pinyin": "wēi",
    "grade": "G2下",
    "strokes": 13,
    "seq": 205,
    "words": [
      "微笑",
      "微小"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "泛",
    "pinyin": "fàn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 206,
    "words": [
      "泛舟",
      "广泛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "波",
    "pinyin": "bō",
    "grade": "G2下",
    "strokes": 8,
    "seq": 207,
    "words": [
      "波浪",
      "水波"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "纹",
    "pinyin": "wén",
    "grade": "G2下",
    "strokes": 7,
    "seq": 208,
    "words": [
      "花纹",
      "纹理"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "异",
    "pinyin": "yì",
    "grade": "G2下",
    "strokes": 6,
    "seq": 209,
    "words": [
      "异常",
      "差异"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "恋",
    "pinyin": "liàn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 210,
    "words": [
      "恋爱",
      "留恋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "舍",
    "pinyin": "shě",
    "grade": "G2下",
    "strokes": 8,
    "seq": 211,
    "words": [
      "舍得",
      "舍弃"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第9课",
    "pronunciations": [
      "shě",
      "shè"
    ]
  },
  {
    "char": "求",
    "pinyin": "qiú",
    "grade": "G2下",
    "strokes": 7,
    "seq": 212,
    "words": [
      "请求",
      "要求"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "株",
    "pinyin": "zhū",
    "grade": "G2下",
    "strokes": 10,
    "seq": 213,
    "words": [
      "一株",
      "植株"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "拾",
    "pinyin": "shí",
    "grade": "G2下",
    "strokes": 9,
    "seq": 214,
    "words": [
      "收拾",
      "拾起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "骑",
    "pinyin": "qí",
    "grade": "G2下",
    "strokes": 11,
    "seq": 215,
    "words": [
      "骑马",
      "骑车"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "傲",
    "pinyin": "ào",
    "grade": "G2下",
    "strokes": 12,
    "seq": 217,
    "words": [
      "骄傲",
      "傲慢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "渡",
    "pinyin": "dù",
    "grade": "G2下",
    "strokes": 12,
    "seq": 218,
    "words": [
      "渡河",
      "渡船"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "荫",
    "pinyin": "yīn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 219,
    "words": [
      "树荫",
      "荫凉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "蔽",
    "pinyin": "bì",
    "grade": "G2下",
    "strokes": 14,
    "seq": 220,
    "words": [
      "遮蔽",
      "隐蔽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "阿",
    "pinyin": "ā",
    "grade": "G2下",
    "strokes": 7,
    "seq": 221,
    "words": [
      "阿姨",
      "阿胶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "姨",
    "pinyin": "yí",
    "grade": "G2下",
    "strokes": 9,
    "seq": 222,
    "words": [
      "阿姨",
      "姨妈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "撑",
    "pinyin": "chēng",
    "grade": "G2下",
    "strokes": 15,
    "seq": 223,
    "words": [
      "撑住",
      "支撑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "便",
    "pinyin": "biàn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 224,
    "words": [
      "方便",
      "便利"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第10课",
    "pronunciations": [
      "biàn",
      "pián"
    ]
  },
  {
    "char": "冈",
    "pinyin": "gāng",
    "grade": "G2下",
    "strokes": 4,
    "seq": 225,
    "words": [
      "山冈",
      "井冈山"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "懂",
    "pinyin": "dǒng",
    "grade": "G2下",
    "strokes": 15,
    "seq": 226,
    "words": [
      "懂得",
      "懂事"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "案",
    "pinyin": "àn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 227,
    "words": [
      "答案",
      "方案"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "倒",
    "pinyin": "dào",
    "grade": "G2下",
    "strokes": 10,
    "seq": 228,
    "words": [
      "倒车",
      "倒退"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dǎo",
      "dào"
    ],
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "翁",
    "pinyin": "wēng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 229,
    "words": [
      "老翁",
      "富翁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "橡",
    "pinyin": "xiàng",
    "grade": "G2下",
    "strokes": 15,
    "seq": 230,
    "words": [
      "橡皮",
      "橡树"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "枪",
    "pinyin": "qiāng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 231,
    "words": [
      "手枪",
      "枪支"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "控",
    "pinyin": "kòng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 232,
    "words": [
      "控制",
      "失控"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "坦",
    "pinyin": "tǎn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 233,
    "words": [
      "平坦",
      "坦然"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "克",
    "pinyin": "kè",
    "grade": "G2下",
    "strokes": 7,
    "seq": 234,
    "words": [
      "克服",
      "克制"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "航",
    "pinyin": "háng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 235,
    "words": [
      "航空",
      "航行"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "模",
    "pinyin": "mó",
    "grade": "G2下",
    "strokes": 14,
    "seq": 236,
    "words": [
      "模范",
      "模仿"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地四",
    "pronunciations": [
      "mó",
      "mú"
    ]
  },
  {
    "char": "型",
    "pinyin": "xíng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 237,
    "words": [
      "模型",
      "类型"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "寓",
    "pinyin": "yù",
    "grade": "G2下",
    "strokes": 12,
    "seq": 238,
    "words": [
      "寓言",
      "公寓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "则",
    "pinyin": "zé",
    "grade": "G2下",
    "strokes": 6,
    "seq": 239,
    "words": [
      "规则",
      "否则"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "亡",
    "pinyin": "wáng",
    "grade": "G2下",
    "strokes": 3,
    "seq": 240,
    "words": [
      "死亡",
      "灭亡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "补",
    "pinyin": "bǔ",
    "grade": "G2下",
    "strokes": 7,
    "seq": 241,
    "words": [
      "补丁",
      "补习"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "牢",
    "pinyin": "láo",
    "grade": "G2下",
    "strokes": 7,
    "seq": 242,
    "words": [
      "牢固",
      "牢房"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "圈",
    "pinyin": "juàn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 243,
    "words": [
      "羊圈",
      "圈养"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "quān",
      "juàn"
    ],
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "叼",
    "pinyin": "diāo",
    "grade": "G2下",
    "strokes": 5,
    "seq": 244,
    "words": [
      "叼走",
      "叼着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "修",
    "pinyin": "xiū",
    "grade": "G2下",
    "strokes": 9,
    "seq": 245,
    "words": [
      "修理",
      "修改"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "堵",
    "pinyin": "dǔ",
    "grade": "G2下",
    "strokes": 11,
    "seq": 246,
    "words": [
      "堵住",
      "堵塞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "悔",
    "pinyin": "huǐ",
    "grade": "G2下",
    "strokes": 10,
    "seq": 247,
    "words": [
      "后悔",
      "悔恨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "实",
    "pinyin": "shí",
    "grade": "G2下",
    "strokes": 8,
    "seq": 248,
    "words": [
      "实际",
      "诚实"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "焦",
    "pinyin": "jiāo",
    "grade": "G2下",
    "strokes": 12,
    "seq": 249,
    "words": [
      "焦急",
      "焦点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "筋",
    "pinyin": "jīn",
    "grade": "G2下",
    "strokes": 12,
    "seq": 250,
    "words": [
      "筋骨",
      "钢筋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "喘",
    "pinyin": "chuǎn",
    "grade": "G2下",
    "strokes": 12,
    "seq": 251,
    "words": [
      "喘气",
      "气喘吁吁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "费",
    "pinyin": "fèi",
    "grade": "G2下",
    "strokes": 9,
    "seq": 252,
    "words": [
      "费用",
      "浪费"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "截",
    "pinyin": "jié",
    "grade": "G2下",
    "strokes": 14,
    "seq": 253,
    "words": [
      "截断",
      "拦截"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "室",
    "pinyin": "shì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 254,
    "words": [
      "教室",
      "卧室"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "而",
    "pinyin": "ér",
    "grade": "G2下",
    "strokes": 6,
    "seq": 255,
    "words": [
      "而且",
      "然而"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "幅",
    "pinyin": "fú",
    "grade": "G2下",
    "strokes": 12,
    "seq": 256,
    "words": [
      "一幅",
      "幅度"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "哈",
    "pinyin": "hā",
    "grade": "G2下",
    "strokes": 9,
    "seq": 257,
    "words": [
      "哈哈",
      "哈欠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "审",
    "pinyin": "shěn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 258,
    "words": [
      "审查",
      "审问"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "肃",
    "pinyin": "sù",
    "grade": "G2下",
    "strokes": 8,
    "seq": 259,
    "words": [
      "严肃",
      "肃静"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "晌",
    "pinyin": "shǎng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 260,
    "words": [
      "半晌",
      "晌午"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "嘻",
    "pinyin": "xī",
    "grade": "G2下",
    "strokes": 15,
    "seq": 261,
    "words": [
      "嘻嘻",
      "嘻笑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "悦",
    "pinyin": "yuè",
    "grade": "G2下",
    "strokes": 10,
    "seq": 262,
    "words": [
      "喜悦",
      "愉悦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "诲",
    "pinyin": "huì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 263,
    "words": [
      "教诲",
      "诲人不倦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "棚",
    "pinyin": "péng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 264,
    "words": [
      "棚子",
      "凉棚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "驮",
    "pinyin": "tuó",
    "grade": "G2下",
    "strokes": 6,
    "seq": 265,
    "words": [
      "驮着",
      "驮运"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "坊",
    "pinyin": "fāng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 266,
    "words": [
      "作坊",
      "坊间"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "挡",
    "pinyin": "dǎng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 267,
    "words": [
      "挡住",
      "阻挡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "伯",
    "pinyin": "bó",
    "grade": "G2下",
    "strokes": 7,
    "seq": 268,
    "words": [
      "伯伯",
      "大伯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "浅",
    "pinyin": "qiǎn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 269,
    "words": [
      "浅水",
      "深浅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "刚",
    "pinyin": "gāng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 270,
    "words": [
      "刚才",
      "刚好"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "淹",
    "pinyin": "yān",
    "grade": "G2下",
    "strokes": 11,
    "seq": 271,
    "words": [
      "淹没",
      "淹死"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "哩",
    "pinyin": "lī",
    "grade": "G2下",
    "strokes": 10,
    "seq": 272,
    "words": [
      "哩哩啦啦",
      "哩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "叹",
    "pinyin": "tàn",
    "grade": "G2下",
    "strokes": 5,
    "seq": 273,
    "words": [
      "叹息",
      "叹气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "唉",
    "pinyin": "āi",
    "grade": "G2下",
    "strokes": 10,
    "seq": 274,
    "words": [
      "唉声叹气",
      "唉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "蹄",
    "pinyin": "tí",
    "grade": "G2下",
    "strokes": 16,
    "seq": 275,
    "words": [
      "马蹄",
      "蹄子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "既",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 276,
    "words": [
      "既然",
      "既而"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "厨",
    "pinyin": "chú",
    "grade": "G2下",
    "strokes": 12,
    "seq": 277,
    "words": [
      "厨房",
      "厨师"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "柜",
    "pinyin": "guì",
    "grade": "G2下",
    "strokes": 8,
    "seq": 278,
    "words": [
      "柜子",
      "书柜"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "厢",
    "pinyin": "xiāng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 279,
    "words": [
      "车厢",
      "厢房"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "商",
    "pinyin": "shāng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 280,
    "words": [
      "商人",
      "商业"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "厦",
    "pinyin": "shà",
    "grade": "G2下",
    "strokes": 12,
    "seq": 281,
    "words": [
      "大厦",
      "高楼大厦"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "洞",
    "pinyin": "dòng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 282,
    "words": [
      "山洞",
      "洞口"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "穴",
    "pinyin": "xué",
    "grade": "G2下",
    "strokes": 5,
    "seq": 283,
    "words": [
      "洞穴",
      "穴位"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "窟",
    "pinyin": "kū",
    "grade": "G2下",
    "strokes": 13,
    "seq": 284,
    "words": [
      "石窟",
      "窟窿"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "窿",
    "pinyin": "lóng",
    "grade": "G2下",
    "strokes": 16,
    "seq": 285,
    "words": [
      "窟窿",
      "窿穹"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "窖",
    "pinyin": "jiào",
    "grade": "G2下",
    "strokes": 12,
    "seq": 286,
    "words": [
      "地窖",
      "窖藏"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "窄",
    "pinyin": "zhǎi",
    "grade": "G2下",
    "strokes": 10,
    "seq": 287,
    "words": [
      "狭窄",
      "窄小"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地五"
  },
  {
    "char": "甫",
    "pinyin": "fǔ",
    "grade": "G2下",
    "strokes": 7,
    "seq": 288,
    "words": [
      "杜甫",
      "甫一"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "鸣",
    "pinyin": "míng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 289,
    "words": [
      "鸣叫",
      "鸣谢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "含",
    "pinyin": "hán",
    "grade": "G2下",
    "strokes": 7,
    "seq": 290,
    "words": [
      "含着",
      "包含"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "岭",
    "pinyin": "lǐng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 291,
    "words": [
      "山岭",
      "岭南"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "泊",
    "pinyin": "bó",
    "grade": "G2下",
    "strokes": 8,
    "seq": 292,
    "words": [
      "停泊",
      "淡泊"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第14课",
    "pronunciations": [
      "bó",
      "pō"
    ]
  },
  {
    "char": "晓",
    "pinyin": "xiǎo",
    "grade": "G2下",
    "strokes": 10,
    "seq": 293,
    "words": [
      "拂晓",
      "知晓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "净",
    "pinyin": "jìng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 294,
    "words": [
      "干净",
      "净化"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "寺",
    "pinyin": "sì",
    "grade": "G2下",
    "strokes": 6,
    "seq": 295,
    "words": [
      "寺庙",
      "少林寺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "宋",
    "pinyin": "sòng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 296,
    "words": [
      "宋朝",
      "宋体"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "毕",
    "pinyin": "bì",
    "grade": "G2下",
    "strokes": 6,
    "seq": 297,
    "words": [
      "毕业",
      "完毕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "竟",
    "pinyin": "jìng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 298,
    "words": [
      "竟然",
      "究竟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "压",
    "pinyin": "yā",
    "grade": "G2下",
    "strokes": 6,
    "seq": 299,
    "words": [
      "压力",
      "压迫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "蝉",
    "pinyin": "chán",
    "grade": "G2下",
    "strokes": 14,
    "seq": 300,
    "words": [
      "蝉鸣",
      "金蝉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "蜘",
    "pinyin": "zhī",
    "grade": "G2下",
    "strokes": 14,
    "seq": 301,
    "words": [
      "蜘蛛",
      "蜘蛛网"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "蛛",
    "pinyin": "zhū",
    "grade": "G2下",
    "strokes": 12,
    "seq": 302,
    "words": [
      "蜘蛛",
      "蛛网"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "响",
    "pinyin": "xiǎng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 303,
    "words": [
      "响亮",
      "影响"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "哗",
    "pinyin": "huá",
    "grade": "G2下",
    "strokes": 9,
    "seq": 304,
    "words": [
      "哗变",
      "喧哗"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第15课",
    "pronunciations": [
      "huá",
      "huā"
    ]
  },
  {
    "char": "渐",
    "pinyin": "jiàn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 305,
    "words": [
      "渐渐",
      "逐渐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "慌",
    "pinyin": "huāng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 306,
    "words": [
      "慌张",
      "心慌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "针",
    "pinyin": "zhēn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 307,
    "words": [
      "针线",
      "打针"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "辨",
    "pinyin": "biàn",
    "grade": "G2下",
    "strokes": 16,
    "seq": 308,
    "words": [
      "分辨",
      "辨认"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "忠",
    "pinyin": "zhōng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 309,
    "words": [
      "忠诚",
      "忠实"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "导",
    "pinyin": "dǎo",
    "grade": "G2下",
    "strokes": 6,
    "seq": 310,
    "words": [
      "导游",
      "向导"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "盏",
    "pinyin": "zhǎn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 311,
    "words": [
      "灯盏",
      "一盏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "永",
    "pinyin": "yǒng",
    "grade": "G2下",
    "strokes": 5,
    "seq": 312,
    "words": [
      "永远",
      "永恒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "闯",
    "pinyin": "chuǎng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 313,
    "words": [
      "闯入",
      "闯关"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "碰",
    "pinyin": "pèng",
    "grade": "G2下",
    "strokes": 13,
    "seq": 314,
    "words": [
      "碰撞",
      "碰见"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "稠",
    "pinyin": "chóu",
    "grade": "G2下",
    "strokes": 13,
    "seq": 315,
    "words": [
      "稠密",
      "浓稠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "稀",
    "pinyin": "xī",
    "grade": "G2下",
    "strokes": 12,
    "seq": 316,
    "words": [
      "稀少",
      "稀疏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "渠",
    "pinyin": "qú",
    "grade": "G2下",
    "strokes": 11,
    "seq": 317,
    "words": [
      "水渠",
      "渠道"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "宇",
    "pinyin": "yǔ",
    "grade": "G2下",
    "strokes": 6,
    "seq": 318,
    "words": [
      "宇宙",
      "宇航"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "宙",
    "pinyin": "zhòu",
    "grade": "G2下",
    "strokes": 8,
    "seq": 319,
    "words": [
      "宇宙",
      "宙斯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "稳",
    "pinyin": "wěn",
    "grade": "G2下",
    "strokes": 14,
    "seq": 320,
    "words": [
      "稳定",
      "平稳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "必",
    "pinyin": "bì",
    "grade": "G2下",
    "strokes": 5,
    "seq": 321,
    "words": [
      "必须",
      "必要"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "须",
    "pinyin": "xū",
    "grade": "G2下",
    "strokes": 9,
    "seq": 322,
    "words": [
      "必须",
      "胡须"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "固",
    "pinyin": "gù",
    "grade": "G2下",
    "strokes": 8,
    "seq": 323,
    "words": [
      "固定",
      "牢固"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "杯",
    "pinyin": "bēi",
    "grade": "G2下",
    "strokes": 8,
    "seq": 324,
    "words": [
      "杯子",
      "干杯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "重",
    "pinyin": "chóng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 325,
    "words": [
      "重复",
      "重新"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhòng",
      "chóng"
    ],
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "态",
    "pinyin": "tài",
    "grade": "G2下",
    "strokes": 8,
    "seq": 326,
    "words": [
      "态度",
      "形态"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "即",
    "pinyin": "jí",
    "grade": "G2下",
    "strokes": 7,
    "seq": 327,
    "words": [
      "即使",
      "立即"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "使",
    "pinyin": "shǐ",
    "grade": "G2下",
    "strokes": 8,
    "seq": 328,
    "words": [
      "使用",
      "使得"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "饮",
    "pinyin": "yǐn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 329,
    "words": [
      "饮料",
      "饮水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "挤",
    "pinyin": "jǐ",
    "grade": "G2下",
    "strokes": 9,
    "seq": 330,
    "words": [
      "拥挤",
      "挤满"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "浴",
    "pinyin": "yù",
    "grade": "G2下",
    "strokes": 10,
    "seq": 331,
    "words": [
      "浴室",
      "洗浴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "桶",
    "pinyin": "tǒng",
    "grade": "G2下",
    "strokes": 11,
    "seq": 332,
    "words": [
      "水桶",
      "木桶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "简",
    "pinyin": "jiǎn",
    "grade": "G2下",
    "strokes": 13,
    "seq": 333,
    "words": [
      "简单",
      "简短"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "博",
    "pinyin": "bó",
    "grade": "G2下",
    "strokes": 12,
    "seq": 334,
    "words": [
      "博士",
      "博大"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "馆",
    "pinyin": "guǎn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 335,
    "words": [
      "图书馆",
      "饭馆"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "览",
    "pinyin": "lǎn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 336,
    "words": [
      "阅览",
      "浏览"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "技",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 7,
    "seq": 337,
    "words": [
      "技术",
      "技能"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "育",
    "pinyin": "yù",
    "grade": "G2下",
    "strokes": 8,
    "seq": 338,
    "words": [
      "教育",
      "培育"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "究",
    "pinyin": "jiū",
    "grade": "G2下",
    "strokes": 7,
    "seq": 339,
    "words": [
      "研究",
      "追究"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "哨",
    "pinyin": "shào",
    "grade": "G2下",
    "strokes": 10,
    "seq": 340,
    "words": [
      "口哨",
      "哨子"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "诊",
    "pinyin": "zhěn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 341,
    "words": [
      "诊断",
      "诊所"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "律",
    "pinyin": "lǜ",
    "grade": "G2下",
    "strokes": 9,
    "seq": 342,
    "words": [
      "律师",
      "纪律"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地六"
  },
  {
    "char": "耷",
    "pinyin": "dā",
    "grade": "G2下",
    "strokes": 9,
    "seq": 343,
    "words": [
      "耷拉",
      "耷拉着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "遇",
    "pinyin": "yù",
    "grade": "G2下",
    "strokes": 12,
    "seq": 344,
    "words": [
      "遇见",
      "遇到"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "咦",
    "pinyin": "yí",
    "grade": "G2下",
    "strokes": 9,
    "seq": 345,
    "words": [
      "咦",
      "咦呀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "竖",
    "pinyin": "shù",
    "grade": "G2下",
    "strokes": 9,
    "seq": 346,
    "words": [
      "竖立",
      "横竖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "竿",
    "pinyin": "gān",
    "grade": "G2下",
    "strokes": 9,
    "seq": 347,
    "words": [
      "竹竿",
      "鱼竿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "舞",
    "pinyin": "wǔ",
    "grade": "G2下",
    "strokes": 14,
    "seq": 348,
    "words": [
      "跳舞",
      "舞蹈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "痛",
    "pinyin": "tòng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 349,
    "words": [
      "头痛",
      "疼痛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "烦",
    "pinyin": "fán",
    "grade": "G2下",
    "strokes": 10,
    "seq": 350,
    "words": [
      "烦恼",
      "烦人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "扇",
    "pinyin": "shān",
    "grade": "G2下",
    "strokes": 10,
    "seq": 351,
    "words": [
      "扇风",
      "扇动"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shàn",
      "shān"
    ],
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "店",
    "pinyin": "diàn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 352,
    "words": [
      "商店",
      "书店"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "寂",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 11,
    "seq": 353,
    "words": [
      "寂寞",
      "寂静"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "寞",
    "pinyin": "mò",
    "grade": "G2下",
    "strokes": 13,
    "seq": 354,
    "words": [
      "寂寞",
      "落寞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "罩",
    "pinyin": "zhào",
    "grade": "G2下",
    "strokes": 13,
    "seq": 355,
    "words": [
      "笼罩",
      "灯罩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "牌",
    "pinyin": "pái",
    "grade": "G2下",
    "strokes": 12,
    "seq": 356,
    "words": [
      "牌子",
      "扑克牌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "编",
    "pinyin": "biān",
    "grade": "G2下",
    "strokes": 12,
    "seq": 357,
    "words": [
      "编织",
      "编辑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "顾",
    "pinyin": "gù",
    "grade": "G2下",
    "strokes": 10,
    "seq": 358,
    "words": [
      "照顾",
      "顾虑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "夫",
    "pinyin": "fū",
    "grade": "G2下",
    "strokes": 4,
    "seq": 359,
    "words": [
      "丈夫",
      "农夫"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第19课",
    "pronunciations": [
      "fū",
      "fú"
    ]
  },
  {
    "char": "完",
    "pinyin": "wán",
    "grade": "G2下",
    "strokes": 7,
    "seq": 360,
    "words": [
      "完成",
      "完美"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "脖",
    "pinyin": "bó",
    "grade": "G2下",
    "strokes": 11,
    "seq": 361,
    "words": [
      "脖子",
      "围脖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "趴",
    "pinyin": "pā",
    "grade": "G2下",
    "strokes": 9,
    "seq": 362,
    "words": [
      "趴下",
      "趴着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "袜",
    "pinyin": "wà",
    "grade": "G2下",
    "strokes": 10,
    "seq": 363,
    "words": [
      "袜子",
      "丝袜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "匆",
    "pinyin": "cōng",
    "grade": "G2下",
    "strokes": 5,
    "seq": 364,
    "words": [
      "匆忙",
      "匆促"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "蜈",
    "pinyin": "wú",
    "grade": "G2下",
    "strokes": 13,
    "seq": 365,
    "words": [
      "蜈蚣",
      "小蜈蚣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "蚣",
    "pinyin": "gōng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 366,
    "words": [
      "蜈蚣",
      "蚣蝣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "扫",
    "pinyin": "sào",
    "grade": "G2下",
    "strokes": 6,
    "seq": 367,
    "words": [
      "扫帚",
      "扫把"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sǎo",
      "sào"
    ],
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "帚",
    "pinyin": "zhǒu",
    "grade": "G2下",
    "strokes": 8,
    "seq": 368,
    "words": [
      "扫帚",
      "笤帚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "抹",
    "pinyin": "mǒ",
    "grade": "G2下",
    "strokes": 8,
    "seq": 369,
    "words": [
      "抹去",
      "涂抹"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地七",
    "pronunciations": [
      "mǒ",
      "mā"
    ]
  },
  {
    "char": "拖",
    "pinyin": "tuō",
    "grade": "G2下",
    "strokes": 8,
    "seq": 370,
    "words": [
      "拖地",
      "拖延"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "簸",
    "pinyin": "bǒ",
    "grade": "G2下",
    "strokes": 19,
    "seq": 371,
    "words": [
      "簸箕",
      "颠簸"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "箕",
    "pinyin": "jī",
    "grade": "G2下",
    "strokes": 14,
    "seq": 372,
    "words": [
      "簸箕",
      "箕斗"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "玻",
    "pinyin": "bō",
    "grade": "G2下",
    "strokes": 9,
    "seq": 373,
    "words": [
      "玻璃",
      "玻窗"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "璃",
    "pinyin": "lí",
    "grade": "G2下",
    "strokes": 14,
    "seq": 374,
    "words": [
      "玻璃",
      "琉璃"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "垃",
    "pinyin": "lā",
    "grade": "G2下",
    "strokes": 8,
    "seq": 375,
    "words": [
      "垃圾",
      "垃圾桶"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "圾",
    "pinyin": "jī",
    "grade": "G2下",
    "strokes": 6,
    "seq": 376,
    "words": [
      "垃圾",
      "圾堆"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地七"
  },
  {
    "char": "烂",
    "pinyin": "làn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 377,
    "words": [
      "灿烂",
      "破烂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "换",
    "pinyin": "huàn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 378,
    "words": [
      "交换",
      "更换"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "搬",
    "pinyin": "bān",
    "grade": "G2下",
    "strokes": 13,
    "seq": 379,
    "words": [
      "搬家",
      "搬运"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "喝",
    "pinyin": "hè",
    "grade": "G2下",
    "strokes": 12,
    "seq": 380,
    "words": [
      "喝彩",
      "喝令"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hē",
      "hè"
    ],
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "坑",
    "pinyin": "kēng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 381,
    "words": [
      "泥坑",
      "坑洼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "舒",
    "pinyin": "shū",
    "grade": "G2下",
    "strokes": 12,
    "seq": 382,
    "words": [
      "舒服",
      "舒适"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "集",
    "pinyin": "jí",
    "grade": "G2下",
    "strokes": 12,
    "seq": 383,
    "words": [
      "集合",
      "集中"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "播",
    "pinyin": "bō",
    "grade": "G2下",
    "strokes": 15,
    "seq": 384,
    "words": [
      "广播",
      "播放"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "茵",
    "pinyin": "yīn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 385,
    "words": [
      "绿茵",
      "茵草"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "砍",
    "pinyin": "kǎn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 386,
    "words": [
      "砍树",
      "砍柴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "灌",
    "pinyin": "guàn",
    "grade": "G2下",
    "strokes": 20,
    "seq": 387,
    "words": [
      "灌溉",
      "灌水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "缺",
    "pinyin": "quē",
    "grade": "G2下",
    "strokes": 10,
    "seq": 388,
    "words": [
      "缺少",
      "缺点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "栽",
    "pinyin": "zāi",
    "grade": "G2下",
    "strokes": 10,
    "seq": 389,
    "words": [
      "栽树",
      "栽花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "泳",
    "pinyin": "yǒng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 390,
    "words": [
      "游泳",
      "泳衣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "愣",
    "pinyin": "lèng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 391,
    "words": [
      "发愣",
      "愣住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "量",
    "pinyin": "liáng",
    "grade": "G2下",
    "strokes": 12,
    "seq": 392,
    "words": [
      "测量",
      "量身高"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "liàng",
      "liáng"
    ],
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "昆",
    "pinyin": "kūn",
    "grade": "G2下",
    "strokes": 8,
    "seq": 393,
    "words": [
      "昆明",
      "昆仑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "怜",
    "pinyin": "lián",
    "grade": "G2下",
    "strokes": 8,
    "seq": 394,
    "words": [
      "可怜",
      "怜悯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "另",
    "pinyin": "lìng",
    "grade": "G2下",
    "strokes": 5,
    "seq": 395,
    "words": [
      "另外",
      "另类"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "仿",
    "pinyin": "fǎng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 396,
    "words": [
      "模仿",
      "仿造"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "佛",
    "pinyin": "fú",
    "grade": "G2下",
    "strokes": 7,
    "seq": 397,
    "words": [
      "佛像",
      "佛教"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "尽",
    "pinyin": "jǐn",
    "grade": "G2下",
    "strokes": 6,
    "seq": 398,
    "words": [
      "尽快",
      "尽管"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jìn",
      "jǐn"
    ],
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "并",
    "pinyin": "bìng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 399,
    "words": [
      "并且",
      "合并"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "任",
    "pinyin": "rèn",
    "grade": "G2下",
    "strokes": 6,
    "seq": 400,
    "words": [
      "任何",
      "任务"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第21课",
    "pronunciations": [
      "rèn",
      "rén"
    ]
  },
  {
    "char": "何",
    "pinyin": "hé",
    "grade": "G2下",
    "strokes": 7,
    "seq": 401,
    "words": [
      "如何",
      "何必"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "纺",
    "pinyin": "fǎng",
    "grade": "G2下",
    "strokes": 7,
    "seq": 402,
    "words": [
      "纺织",
      "纺纱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "竭",
    "pinyin": "jié",
    "grade": "G2下",
    "strokes": 14,
    "seq": 403,
    "words": [
      "竭力",
      "枯竭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "规",
    "pinyin": "guī",
    "grade": "G2下",
    "strokes": 8,
    "seq": 404,
    "words": [
      "规定",
      "规则"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "待",
    "pinyin": "dài",
    "grade": "G2下",
    "strokes": 9,
    "seq": 405,
    "words": [
      "等待",
      "招待"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dài",
      "dāi"
    ],
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "醒",
    "pinyin": "xǐng",
    "grade": "G2下",
    "strokes": 16,
    "seq": 406,
    "words": [
      "醒来",
      "提醒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "挣",
    "pinyin": "zhēng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 407,
    "words": [
      "挣钱",
      "挣扎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "愉",
    "pinyin": "yú",
    "grade": "G2下",
    "strokes": 12,
    "seq": 408,
    "words": [
      "愉快",
      "愉悦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "射",
    "pinyin": "shè",
    "grade": "G2下",
    "strokes": 10,
    "seq": 409,
    "words": [
      "射击",
      "发射"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "桑",
    "pinyin": "sāng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 410,
    "words": [
      "桑树",
      "桑叶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "值",
    "pinyin": "zhí",
    "grade": "G2下",
    "strokes": 10,
    "seq": 411,
    "words": [
      "值得",
      "值班"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "熔",
    "pinyin": "róng",
    "grade": "G2下",
    "strokes": 14,
    "seq": 412,
    "words": [
      "熔化",
      "熔岩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "类",
    "pinyin": "lèi",
    "grade": "G2下",
    "strokes": 9,
    "seq": 413,
    "words": [
      "种类",
      "类似"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "箭",
    "pinyin": "jiàn",
    "grade": "G2下",
    "strokes": 15,
    "seq": 414,
    "words": [
      "弓箭",
      "射箭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "翻",
    "pinyin": "fān",
    "grade": "G2下",
    "strokes": 18,
    "seq": 415,
    "words": [
      "翻书",
      "翻身"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "跨",
    "pinyin": "kuà",
    "grade": "G2下",
    "strokes": 13,
    "seq": 416,
    "words": [
      "跨步",
      "跨越"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "搭",
    "pinyin": "dā",
    "grade": "G2下",
    "strokes": 12,
    "seq": 417,
    "words": [
      "搭车",
      "搭配"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "裂",
    "pinyin": "liè",
    "grade": "G2下",
    "strokes": 12,
    "seq": 418,
    "words": [
      "裂开",
      "裂缝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "窜",
    "pinyin": "cuàn",
    "grade": "G2下",
    "strokes": 12,
    "seq": 419,
    "words": [
      "逃窜",
      "流窜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "炎",
    "pinyin": "yán",
    "grade": "G2下",
    "strokes": 8,
    "seq": 420,
    "words": [
      "炎热",
      "发炎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "滋",
    "pinyin": "zī",
    "grade": "G2下",
    "strokes": 12,
    "seq": 421,
    "words": [
      "滋味",
      "滋润"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "润",
    "pinyin": "rùn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 422,
    "words": [
      "湿润",
      "润色"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "腾",
    "pinyin": "téng",
    "grade": "G2下",
    "strokes": 13,
    "seq": 423,
    "words": [
      "奔腾",
      "腾飞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "帝",
    "pinyin": "dì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 424,
    "words": [
      "皇帝",
      "帝国"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "创",
    "pinyin": "chuàng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 425,
    "words": [
      "创造",
      "创新"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "帽",
    "pinyin": "mào",
    "grade": "G2下",
    "strokes": 12,
    "seq": 426,
    "words": [
      "帽子",
      "草帽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "启",
    "pinyin": "qǐ",
    "grade": "G2下",
    "strokes": 7,
    "seq": 427,
    "words": [
      "启发",
      "启动"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "召",
    "pinyin": "zhào",
    "grade": "G2下",
    "strokes": 5,
    "seq": 428,
    "words": [
      "召集",
      "号召"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "按",
    "pinyin": "àn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 429,
    "words": [
      "按时",
      "按照"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "设",
    "pinyin": "shè",
    "grade": "G2下",
    "strokes": 6,
    "seq": 430,
    "words": [
      "设计",
      "设立"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "材",
    "pinyin": "cái",
    "grade": "G2下",
    "strokes": 7,
    "seq": 431,
    "words": [
      "木材",
      "教材"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "断",
    "pinyin": "duàn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 432,
    "words": [
      "断开",
      "判断"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "替",
    "pinyin": "tì",
    "grade": "G2下",
    "strokes": 12,
    "seq": 433,
    "words": [
      "代替",
      "替换"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "其",
    "pinyin": "qí",
    "grade": "G2下",
    "strokes": 8,
    "seq": 434,
    "words": [
      "其实",
      "其中"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "待",
    "pinyin": "dāi",
    "grade": "G2下",
    "strokes": 9,
    "seq": 435,
    "words": [
      "待着",
      "待会儿"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dài",
      "dāi"
    ],
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "段",
    "pinyin": "duàn",
    "grade": "G2下",
    "strokes": 9,
    "seq": 436,
    "words": [
      "段落",
      "一段"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "互",
    "pinyin": "hù",
    "grade": "G2下",
    "strokes": 4,
    "seq": 437,
    "words": [
      "互相",
      "互助"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "供",
    "pinyin": "gōng",
    "grade": "G2下",
    "strokes": 8,
    "seq": 438,
    "words": [
      "供应",
      "提供"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第23课",
    "pronunciations": [
      "gōng",
      "gòng"
    ]
  },
  {
    "char": "善",
    "pinyin": "shàn",
    "grade": "G2下",
    "strokes": 12,
    "seq": 439,
    "words": [
      "善良",
      "善于"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "洪",
    "pinyin": "hóng",
    "grade": "G2下",
    "strokes": 9,
    "seq": 440,
    "words": [
      "洪水",
      "洪灾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "滥",
    "pinyin": "làn",
    "grade": "G2下",
    "strokes": 13,
    "seq": 441,
    "words": [
      "泛滥",
      "滥用"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "毁",
    "pinyin": "huǐ",
    "grade": "G2下",
    "strokes": 13,
    "seq": 442,
    "words": [
      "毁灭",
      "毁坏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "毒",
    "pinyin": "dú",
    "grade": "G2下",
    "strokes": 9,
    "seq": 443,
    "words": [
      "毒药",
      "中毒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "伤",
    "pinyin": "shāng",
    "grade": "G2下",
    "strokes": 6,
    "seq": 444,
    "words": [
      "伤害",
      "伤心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "难",
    "pinyin": "nàn",
    "grade": "G2下",
    "strokes": 10,
    "seq": 445,
    "words": [
      "灾难",
      "难民"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "nán",
      "nàn"
    ],
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "继",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 10,
    "seq": 446,
    "words": [
      "继续",
      "继父"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "续",
    "pinyin": "xù",
    "grade": "G2下",
    "strokes": 11,
    "seq": 447,
    "words": [
      "继续",
      "陆续"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "败",
    "pinyin": "bài",
    "grade": "G2下",
    "strokes": 8,
    "seq": 448,
    "words": [
      "失败",
      "打败"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "训",
    "pinyin": "xùn",
    "grade": "G2下",
    "strokes": 5,
    "seq": 449,
    "words": [
      "训练",
      "教训"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "疏",
    "pinyin": "shū",
    "grade": "G2下",
    "strokes": 12,
    "seq": 450,
    "words": [
      "稀疏",
      "疏导"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "努",
    "pinyin": "nǔ",
    "grade": "G2下",
    "strokes": 7,
    "seq": 451,
    "words": [
      "努力",
      "努嘴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "驱",
    "pinyin": "qū",
    "grade": "G2下",
    "strokes": 7,
    "seq": 452,
    "words": [
      "驱动",
      "驱赶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "恢",
    "pinyin": "huī",
    "grade": "G2下",
    "strokes": 9,
    "seq": 453,
    "words": [
      "恢复",
      "天网恢恢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "功",
    "pinyin": "gōng",
    "grade": "G2下",
    "strokes": 5,
    "seq": 454,
    "words": [
      "功劳",
      "成功"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "绩",
    "pinyin": "jì",
    "grade": "G2下",
    "strokes": 11,
    "seq": 455,
    "words": [
      "成绩",
      "业绩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "钩",
    "pinyin": "gōu",
    "grade": "G2下",
    "strokes": 9,
    "seq": 456,
    "words": [
      "鱼钩",
      "挂钩"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "铲",
    "pinyin": "chǎn",
    "grade": "G2下",
    "strokes": 11,
    "seq": 457,
    "words": [
      "铲子",
      "铲除"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "橙",
    "pinyin": "chéng",
    "grade": "G2下",
    "strokes": 16,
    "seq": 458,
    "words": [
      "橙色",
      "橙子"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "柿",
    "pinyin": "shì",
    "grade": "G2下",
    "strokes": 9,
    "seq": 459,
    "words": [
      "柿子",
      "西红柿"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "源",
    "pinyin": "yuán",
    "grade": "G2下",
    "strokes": 13,
    "seq": 460,
    "words": [
      "水源",
      "源头"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "涨",
    "pinyin": "zhǎng",
    "grade": "G2下",
    "strokes": 10,
    "seq": 461,
    "words": [
      "涨价",
      "涨潮"
    ],
    "isDuoyinzi": true,
    "section": "语文园地",
    "lesson": "语文园地八",
    "pronunciations": [
      "zhǎng",
      "zhàng"
    ]
  },
  {
    "char": "炬",
    "pinyin": "jù",
    "grade": "G2下",
    "strokes": 8,
    "seq": 462,
    "words": [
      "火炬",
      "炬火"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "灿",
    "pinyin": "càn",
    "grade": "G2下",
    "strokes": 7,
    "seq": 463,
    "words": [
      "灿烂",
      "金灿灿"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "垮",
    "pinyin": "kuǎ",
    "grade": "G2下",
    "strokes": 9,
    "seq": 464,
    "words": [
      "垮台",
      "垮掉"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "坟",
    "pinyin": "fén",
    "grade": "G2下",
    "strokes": 7,
    "seq": 465,
    "words": [
      "坟墓",
      "坟地"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地八"
  },
  {
    "char": "绒",
    "pinyin": "róng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 1,
    "words": [
      "绒毛",
      "绒线"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "昂",
    "pinyin": "áng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 2,
    "words": [
      "昂首",
      "昂贵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "扬",
    "pinyin": "yáng",
    "grade": "G3上",
    "strokes": 6,
    "seq": 3,
    "words": [
      "表扬",
      "飞扬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "凤",
    "pinyin": "fèng",
    "grade": "G3上",
    "strokes": 4,
    "seq": 4,
    "words": [
      "凤凰",
      "龙凤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "墙",
    "pinyin": "qiáng",
    "grade": "G3上",
    "strokes": 14,
    "seq": 5,
    "words": [
      "墙壁",
      "城墙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "晃",
    "pinyin": "huǎng",
    "grade": "G3上",
    "strokes": 10,
    "seq": 6,
    "words": [
      "摇晃",
      "晃眼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "轰",
    "pinyin": "hōng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 7,
    "words": [
      "轰隆",
      "轰炸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "湿",
    "pinyin": "shī",
    "grade": "G3上",
    "strokes": 12,
    "seq": 8,
    "words": [
      "湿润",
      "湿透"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "荒",
    "pinyin": "huāng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 9,
    "words": [
      "荒凉",
      "荒地"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "笛",
    "pinyin": "dí",
    "grade": "G3上",
    "strokes": 11,
    "seq": 10,
    "words": [
      "笛子",
      "口笛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "罚",
    "pinyin": "fá",
    "grade": "G3上",
    "strokes": 9,
    "seq": 11,
    "words": [
      "惩罚",
      "罚款"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "假",
    "pinyin": "jià",
    "grade": "G3上",
    "strokes": 11,
    "seq": 12,
    "words": [
      "放假",
      "假期"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiǎ",
      "jià"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "臂",
    "pinyin": "bì",
    "grade": "G3上",
    "strokes": 17,
    "seq": 13,
    "words": [
      "手臂",
      "双臂"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bì",
      "bei"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "诵",
    "pinyin": "sòng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 14,
    "words": [
      "朗诵",
      "背诵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "例",
    "pinyin": "lì",
    "grade": "G3上",
    "strokes": 8,
    "seq": 15,
    "words": [
      "例子",
      "举例"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "糊",
    "pinyin": "hú",
    "grade": "G3上",
    "strokes": 15,
    "seq": 16,
    "words": [
      "糊涂",
      "糊口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "戒",
    "pinyin": "jiè",
    "grade": "G3上",
    "strokes": 7,
    "seq": 17,
    "words": [
      "戒备",
      "警戒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "厉",
    "pinyin": "lì",
    "grade": "G3上",
    "strokes": 5,
    "seq": 18,
    "words": [
      "严厉",
      "厉害"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "详",
    "pinyin": "xiáng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 19,
    "words": [
      "详细",
      "详情"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "挨",
    "pinyin": "āi",
    "grade": "G3上",
    "strokes": 10,
    "seq": 20,
    "words": [
      "挨着",
      "挨个"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "āi",
      "ái"
    ]
  },
  {
    "char": "庭",
    "pinyin": "tíng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 21,
    "words": [
      "庭院",
      "家庭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "未",
    "pinyin": "wèi",
    "grade": "G3上",
    "strokes": 5,
    "seq": 22,
    "words": [
      "未来",
      "未必"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "磨",
    "pinyin": "mò",
    "grade": "G3上",
    "strokes": 16,
    "seq": 23,
    "words": [
      "石磨",
      "磨坊"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "mó",
      "mò"
    ],
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "斜",
    "pinyin": "xié",
    "grade": "G3上",
    "strokes": 11,
    "seq": 24,
    "words": [
      "斜坡",
      "倾斜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "萧",
    "pinyin": "xiāo",
    "grade": "G3上",
    "strokes": 11,
    "seq": 25,
    "words": [
      "萧条",
      "萧萧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "挑",
    "pinyin": "tiǎo",
    "grade": "G3上",
    "strokes": 9,
    "seq": 26,
    "words": [
      "挑逗",
      "挑战"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "tiāo",
      "tiǎo"
    ],
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "促",
    "pinyin": "cù",
    "grade": "G3上",
    "strokes": 9,
    "seq": 27,
    "words": [
      "促进",
      "促使"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "粘",
    "pinyin": "zhān",
    "grade": "G3上",
    "strokes": 11,
    "seq": 28,
    "words": [
      "粘住",
      "粘贴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "印",
    "pinyin": "yìn",
    "grade": "G3上",
    "strokes": 5,
    "seq": 29,
    "words": [
      "印刷",
      "印象"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "列",
    "pinyin": "liè",
    "grade": "G3上",
    "strokes": 6,
    "seq": 30,
    "words": [
      "列车",
      "列队"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "凌",
    "pinyin": "líng",
    "grade": "G3上",
    "strokes": 10,
    "seq": 31,
    "words": [
      "凌空",
      "凌云"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "增",
    "pinyin": "zēng",
    "grade": "G3上",
    "strokes": 15,
    "seq": 32,
    "words": [
      "增加",
      "增多"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "棕",
    "pinyin": "zōng",
    "grade": "G3上",
    "strokes": 12,
    "seq": 33,
    "words": [
      "棕色",
      "棕树"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "钥",
    "pinyin": "yào",
    "grade": "G3上",
    "strokes": 9,
    "seq": 34,
    "words": [
      "钥匙",
      "锁钥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "匙",
    "pinyin": "shi",
    "grade": "G3上",
    "strokes": 11,
    "seq": 35,
    "words": [
      "钥匙",
      "汤匙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "缤",
    "pinyin": "bīn",
    "grade": "G3上",
    "strokes": 13,
    "seq": 36,
    "words": [
      "缤纷",
      "五彩缤纷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "枚",
    "pinyin": "méi",
    "grade": "G3上",
    "strokes": 8,
    "seq": 37,
    "words": [
      "一枚",
      "枚举"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "邮",
    "pinyin": "yóu",
    "grade": "G3上",
    "strokes": 7,
    "seq": 38,
    "words": [
      "邮局",
      "邮件"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "爽",
    "pinyin": "shuǎng",
    "grade": "G3上",
    "strokes": 11,
    "seq": 39,
    "words": [
      "凉爽",
      "清爽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "橘",
    "pinyin": "jú",
    "grade": "G3上",
    "strokes": 16,
    "seq": 40,
    "words": [
      "橘子",
      "橘色"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "频",
    "pinyin": "pín",
    "grade": "G3上",
    "strokes": 13,
    "seq": 41,
    "words": [
      "频繁",
      "频率"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "梨",
    "pinyin": "lí",
    "grade": "G3上",
    "strokes": 11,
    "seq": 42,
    "words": [
      "梨子",
      "雪梨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "勾",
    "pinyin": "gōu",
    "grade": "G3上",
    "strokes": 4,
    "seq": 43,
    "words": [
      "勾画",
      "勾住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "喇",
    "pinyin": "lǎ",
    "grade": "G3上",
    "strokes": 12,
    "seq": 44,
    "words": [
      "喇叭",
      "喇嘛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "叭",
    "pinyin": "bā",
    "grade": "G3上",
    "strokes": 5,
    "seq": 45,
    "words": [
      "喇叭",
      "小喇叭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "抖",
    "pinyin": "dǒu",
    "grade": "G3上",
    "strokes": 7,
    "seq": 46,
    "words": [
      "发抖",
      "抖动"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "振",
    "pinyin": "zhèn",
    "grade": "G3上",
    "strokes": 10,
    "seq": 47,
    "words": [
      "振动",
      "振奋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "韵",
    "pinyin": "yùn",
    "grade": "G3上",
    "strokes": 13,
    "seq": 48,
    "words": [
      "韵律",
      "韵味"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "掠",
    "pinyin": "lüè",
    "grade": "G3上",
    "strokes": 11,
    "seq": 49,
    "words": [
      "掠过",
      "掠夺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "吟",
    "pinyin": "yín",
    "grade": "G3上",
    "strokes": 7,
    "seq": 50,
    "words": [
      "吟诗",
      "呻吟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "辽",
    "pinyin": "liáo",
    "grade": "G3上",
    "strokes": 5,
    "seq": 51,
    "words": [
      "辽阔",
      "辽远"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "阔",
    "pinyin": "kuò",
    "grade": "G3上",
    "strokes": 12,
    "seq": 52,
    "words": [
      "宽阔",
      "广阔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "眯",
    "pinyin": "mī",
    "grade": "G3上",
    "strokes": 11,
    "seq": 53,
    "words": [
      "眯眼",
      "眯缝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "哦",
    "pinyin": "ó",
    "grade": "G3上",
    "strokes": 10,
    "seq": 54,
    "words": [
      "哦哦",
      "哦噢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "喵",
    "pinyin": "miāo",
    "grade": "G3上",
    "strokes": 11,
    "seq": 55,
    "words": [
      "喵喵",
      "喵喵叫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "孵",
    "pinyin": "fū",
    "grade": "G3上",
    "strokes": 14,
    "seq": 56,
    "words": [
      "孵化",
      "孵蛋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "叽",
    "pinyin": "jī",
    "grade": "G3上",
    "strokes": 5,
    "seq": 57,
    "words": [
      "叽叽",
      "叽喳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "缝",
    "pinyin": "féng",
    "grade": "G3上",
    "strokes": 13,
    "seq": 58,
    "words": [
      "缝补",
      "裂缝"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第8课",
    "pronunciations": [
      "féng",
      "fèng"
    ]
  },
  {
    "char": "偶",
    "pinyin": "ǒu",
    "grade": "G3上",
    "strokes": 11,
    "seq": 59,
    "words": [
      "偶尔",
      "偶然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "尔",
    "pinyin": "ěr",
    "grade": "G3上",
    "strokes": 5,
    "seq": 60,
    "words": [
      "偶尔",
      "尔后"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "陶",
    "pinyin": "táo",
    "grade": "G3上",
    "strokes": 10,
    "seq": 61,
    "words": [
      "陶器",
      "陶醉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "适",
    "pinyin": "shì",
    "grade": "G3上",
    "strokes": 9,
    "seq": 62,
    "words": [
      "适合",
      "舒适"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "谈",
    "pinyin": "tán",
    "grade": "G3上",
    "strokes": 10,
    "seq": 63,
    "words": [
      "谈话",
      "交谈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "婚",
    "pinyin": "hūn",
    "grade": "G3上",
    "strokes": 11,
    "seq": 64,
    "words": [
      "结婚",
      "婚礼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "庆",
    "pinyin": "qìng",
    "grade": "G3上",
    "strokes": 6,
    "seq": 65,
    "words": [
      "庆祝",
      "欢庆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "典",
    "pinyin": "diǎn",
    "grade": "G3上",
    "strokes": 8,
    "seq": 66,
    "words": [
      "字典",
      "典礼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "途",
    "pinyin": "tú",
    "grade": "G3上",
    "strokes": 10,
    "seq": 67,
    "words": [
      "路途",
      "途中"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "括",
    "pinyin": "kuò",
    "grade": "G3上",
    "strokes": 9,
    "seq": 68,
    "words": [
      "包括",
      "括号"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "史",
    "pinyin": "shǐ",
    "grade": "G3上",
    "strokes": 5,
    "seq": 69,
    "words": [
      "历史",
      "史书"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "倍",
    "pinyin": "bèi",
    "grade": "G3上",
    "strokes": 10,
    "seq": 70,
    "words": [
      "加倍",
      "倍数"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "几",
    "pinyin": "jī",
    "grade": "G3上",
    "strokes": 2,
    "seq": 71,
    "words": [
      "茶几",
      "几乎"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jǐ",
      "jī"
    ],
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "持",
    "pinyin": "chí",
    "grade": "G3上",
    "strokes": 9,
    "seq": 72,
    "words": [
      "坚持",
      "持有"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "官",
    "pinyin": "guān",
    "grade": "G3上",
    "strokes": 8,
    "seq": 73,
    "words": [
      "官员",
      "长官"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "陌",
    "pinyin": "mò",
    "grade": "G3上",
    "strokes": 8,
    "seq": 74,
    "words": [
      "陌生",
      "陌路"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "吗",
    "pinyin": "má",
    "grade": "G3上",
    "strokes": 6,
    "seq": 75,
    "words": [
      "干吗",
      "干吗"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "ma",
      "má"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "讨",
    "pinyin": "tǎo",
    "grade": "G3上",
    "strokes": 5,
    "seq": 76,
    "words": [
      "讨论",
      "讨厌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "厌",
    "pinyin": "yàn",
    "grade": "G3上",
    "strokes": 6,
    "seq": 77,
    "words": [
      "讨厌",
      "厌烦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "访",
    "pinyin": "fǎng",
    "grade": "G3上",
    "strokes": 6,
    "seq": 78,
    "words": [
      "访问",
      "采访"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "记",
    "pinyin": "jì",
    "grade": "G3上",
    "strokes": 5,
    "seq": 79,
    "words": [
      "记住",
      "日记"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "忍",
    "pinyin": "rěn",
    "grade": "G3上",
    "strokes": 7,
    "seq": 80,
    "words": [
      "忍耐",
      "忍受"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "委",
    "pinyin": "wěi",
    "grade": "G3上",
    "strokes": 8,
    "seq": 81,
    "words": [
      "委屈",
      "委员"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "屈",
    "pinyin": "qū",
    "grade": "G3上",
    "strokes": 8,
    "seq": 82,
    "words": [
      "屈服",
      "委屈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "中",
    "pinyin": "zhòng",
    "grade": "G3上",
    "strokes": 4,
    "seq": 83,
    "words": [
      "打中",
      "中奖"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhōng",
      "zhòng"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "弹",
    "pinyin": "tán",
    "grade": "G3上",
    "strokes": 11,
    "seq": 84,
    "words": [
      "弹琴",
      "弹奏"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dàn",
      "tán"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "疯",
    "pinyin": "fēng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 85,
    "words": [
      "疯狂",
      "发疯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "局",
    "pinyin": "jú",
    "grade": "G3上",
    "strokes": 7,
    "seq": 86,
    "words": [
      "局面",
      "局长"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "汪",
    "pinyin": "wāng",
    "grade": "G3上",
    "strokes": 7,
    "seq": 87,
    "words": [
      "汪汪",
      "汪洋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "搞",
    "pinyin": "gǎo",
    "grade": "G3上",
    "strokes": 13,
    "seq": 88,
    "words": [
      "搞好",
      "搞笑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "恒",
    "pinyin": "héng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 89,
    "words": [
      "永恒",
      "恒心"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "圣",
    "pinyin": "shèng",
    "grade": "G3上",
    "strokes": 5,
    "seq": 90,
    "words": [
      "圣人",
      "神圣"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "萌",
    "pinyin": "méng",
    "grade": "G3上",
    "strokes": 11,
    "seq": 91,
    "words": [
      "萌芽",
      "萌发"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "妥",
    "pinyin": "tuǒ",
    "grade": "G3上",
    "strokes": 7,
    "seq": 92,
    "words": [
      "妥善",
      "妥当"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "轴",
    "pinyin": "zhóu",
    "grade": "G3上",
    "strokes": 9,
    "seq": 93,
    "words": [
      "轴承",
      "画轴"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "阁",
    "pinyin": "gé",
    "grade": "G3上",
    "strokes": 9,
    "seq": 94,
    "words": [
      "阁楼",
      "内阁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "培",
    "pinyin": "péi",
    "grade": "G3上",
    "strokes": 11,
    "seq": 95,
    "words": [
      "培养",
      "培训"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "厘",
    "pinyin": "lí",
    "grade": "G3上",
    "strokes": 9,
    "seq": 96,
    "words": [
      "厘米",
      "厘清"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "普",
    "pinyin": "pǔ",
    "grade": "G3上",
    "strokes": 12,
    "seq": 97,
    "words": [
      "普通",
      "普及"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "少",
    "pinyin": "shào",
    "grade": "G3上",
    "strokes": 4,
    "seq": 98,
    "words": [
      "少年",
      "少女"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shǎo",
      "shào"
    ],
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "矩",
    "pinyin": "jǔ",
    "grade": "G3上",
    "strokes": 9,
    "seq": 99,
    "words": [
      "规矩",
      "矩形"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "丫",
    "pinyin": "yā",
    "grade": "G3上",
    "strokes": 3,
    "seq": 100,
    "words": [
      "丫头",
      "脚丫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "宫",
    "pinyin": "gōng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 101,
    "words": [
      "宫殿",
      "故宫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "掘",
    "pinyin": "jué",
    "grade": "G3上",
    "strokes": 11,
    "seq": 102,
    "words": [
      "挖掘",
      "发掘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "希",
    "pinyin": "xī",
    "grade": "G3上",
    "strokes": 7,
    "seq": 103,
    "words": [
      "希望",
      "希冀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "冲",
    "pinyin": "chòng",
    "grade": "G3上",
    "strokes": 6,
    "seq": 104,
    "words": [
      "冲着",
      "冲劲"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chōng",
      "chòng"
    ],
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "联",
    "pinyin": "lián",
    "grade": "G3上",
    "strokes": 12,
    "seq": 105,
    "words": [
      "联系",
      "联合"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "系",
    "pinyin": "jì",
    "grade": "G3上",
    "strokes": 7,
    "seq": 106,
    "words": [
      "系鞋带",
      "系扣子"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xì",
      "jì"
    ],
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "葵",
    "pinyin": "kuí",
    "grade": "G3上",
    "strokes": 12,
    "seq": 107,
    "words": [
      "向日葵",
      "葵花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "瘦",
    "pinyin": "shòu",
    "grade": "G3上",
    "strokes": 14,
    "seq": 108,
    "words": [
      "瘦小",
      "瘦弱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "罢",
    "pinyin": "bà",
    "grade": "G3上",
    "strokes": 10,
    "seq": 109,
    "words": [
      "罢了",
      "罢工"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "答",
    "pinyin": "dā",
    "grade": "G3上",
    "strokes": 12,
    "seq": 110,
    "words": [
      "答应",
      "滴答"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dá",
      "dā"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "应",
    "pinyin": "yìng",
    "grade": "G3上",
    "strokes": 7,
    "seq": 111,
    "words": [
      "答应",
      "反应"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "yīng",
      "yìng"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "及",
    "pinyin": "jí",
    "grade": "G3上",
    "strokes": 3,
    "seq": 112,
    "words": [
      "及时",
      "以及"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "卷",
    "pinyin": "juàn",
    "grade": "G3上",
    "strokes": 8,
    "seq": 113,
    "words": [
      "试卷",
      "画卷"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第12课",
    "pronunciations": [
      "juàn",
      "juǎn"
    ]
  },
  {
    "char": "骨",
    "pinyin": "gū",
    "grade": "G3上",
    "strokes": 10,
    "seq": 114,
    "words": [
      "花骨朵",
      "骨碌"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "gǔ",
      "gū"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "碌",
    "pinyin": "lù",
    "grade": "G3上",
    "strokes": 13,
    "seq": 115,
    "words": [
      "忙碌",
      "碌碌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "齿",
    "pinyin": "chǐ",
    "grade": "G3上",
    "strokes": 8,
    "seq": 116,
    "words": [
      "牙齿",
      "齿轮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "嚼",
    "pinyin": "jué",
    "grade": "G3上",
    "strokes": 20,
    "seq": 117,
    "words": [
      "咀嚼",
      "嚼碎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "吞",
    "pinyin": "tūn",
    "grade": "G3上",
    "strokes": 7,
    "seq": 118,
    "words": [
      "吞下",
      "吞咽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "胃",
    "pinyin": "wèi",
    "grade": "G3上",
    "strokes": 9,
    "seq": 119,
    "words": [
      "胃口",
      "胃病"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "咽",
    "pinyin": "yàn",
    "grade": "G3上",
    "strokes": 9,
    "seq": 120,
    "words": [
      "咽喉",
      "咽下"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "宣",
    "pinyin": "xuān",
    "grade": "G3上",
    "strokes": 9,
    "seq": 121,
    "words": [
      "宣布",
      "宣传"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "处",
    "pinyin": "chǔ",
    "grade": "G3上",
    "strokes": 5,
    "seq": 122,
    "words": [
      "处理",
      "相处"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chù",
      "chǔ"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "恐",
    "pinyin": "kǒng",
    "grade": "G3上",
    "strokes": 10,
    "seq": 123,
    "words": [
      "恐惧",
      "恐怕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "诱",
    "pinyin": "yòu",
    "grade": "G3上",
    "strokes": 9,
    "seq": 124,
    "words": [
      "诱惑",
      "诱导"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "毅",
    "pinyin": "yì",
    "grade": "G3上",
    "strokes": 15,
    "seq": 125,
    "words": [
      "毅力",
      "坚毅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "强",
    "pinyin": "qiáng",
    "grade": "G3上",
    "strokes": 12,
    "seq": 126,
    "words": [
      "坚强",
      "强大"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "纪",
    "pinyin": "jì",
    "grade": "G3上",
    "strokes": 6,
    "seq": 127,
    "words": [
      "纪律",
      "纪念"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第13课",
    "pronunciations": [
      "jì",
      "jǐ"
    ]
  },
  {
    "char": "性",
    "pinyin": "xìng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 128,
    "words": [
      "性格",
      "性别"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "渣",
    "pinyin": "zhā",
    "grade": "G3上",
    "strokes": 12,
    "seq": 129,
    "words": [
      "渣子",
      "残渣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "犯",
    "pinyin": "fàn",
    "grade": "G3上",
    "strokes": 5,
    "seq": 130,
    "words": [
      "犯罪",
      "犯人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "禁",
    "pinyin": "jìn",
    "grade": "G3上",
    "strokes": 13,
    "seq": 131,
    "words": [
      "禁止",
      "禁区"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jìn",
      "jīn"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "旧",
    "pinyin": "jiù",
    "grade": "G3上",
    "strokes": 5,
    "seq": 132,
    "words": [
      "旧的",
      "陈旧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "聚",
    "pinyin": "jù",
    "grade": "G3上",
    "strokes": 14,
    "seq": 133,
    "words": [
      "聚集",
      "聚会"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "申",
    "pinyin": "shēn",
    "grade": "G3上",
    "strokes": 5,
    "seq": 134,
    "words": [
      "申请",
      "申明"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "介",
    "pinyin": "jiè",
    "grade": "G3上",
    "strokes": 4,
    "seq": 135,
    "words": [
      "介绍",
      "中介"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "绍",
    "pinyin": "shào",
    "grade": "G3上",
    "strokes": 8,
    "seq": 136,
    "words": [
      "介绍",
      "绍兴"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "宗",
    "pinyin": "zōng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 137,
    "words": [
      "宗旨",
      "宗教"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "旨",
    "pinyin": "zhǐ",
    "grade": "G3上",
    "strokes": 6,
    "seq": 138,
    "words": [
      "宗旨",
      "旨意"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "占",
    "pinyin": "zhàn",
    "grade": "G3上",
    "strokes": 5,
    "seq": 139,
    "words": [
      "占有",
      "占领"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "乏",
    "pinyin": "fá",
    "grade": "G3上",
    "strokes": 4,
    "seq": 140,
    "words": [
      "缺乏",
      "乏味"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "舱",
    "pinyin": "cāng",
    "grade": "G3上",
    "strokes": 10,
    "seq": 141,
    "words": [
      "船舱",
      "机舱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "鹦",
    "pinyin": "yīng",
    "grade": "G3上",
    "strokes": 16,
    "seq": 143,
    "words": [
      "鹦鹉",
      "鹦鹉螺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "鹉",
    "pinyin": "wǔ",
    "grade": "G3上",
    "strokes": 13,
    "seq": 144,
    "words": [
      "鹦鹉",
      "鹦鹉学舌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "衔",
    "pinyin": "xián",
    "grade": "G3上",
    "strokes": 11,
    "seq": 145,
    "words": [
      "衔接",
      "衔着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "蒲",
    "pinyin": "pú",
    "grade": "G3上",
    "strokes": 13,
    "seq": 146,
    "words": [
      "蒲公英",
      "蒲扇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "英",
    "pinyin": "yīng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 147,
    "words": [
      "英语",
      "英雄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "耍",
    "pinyin": "shuǎ",
    "grade": "G3上",
    "strokes": 9,
    "seq": 148,
    "words": [
      "玩耍",
      "耍闹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "茸",
    "pinyin": "rōng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 149,
    "words": [
      "毛茸茸",
      "鹿茸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "欠",
    "pinyin": "qiàn",
    "grade": "G3上",
    "strokes": 4,
    "seq": 150,
    "words": [
      "欠条",
      "欠缺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "拢",
    "pinyin": "lǒng",
    "grade": "G3上",
    "strokes": 8,
    "seq": 151,
    "words": [
      "聚拢",
      "靠拢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "饶",
    "pinyin": "ráo",
    "grade": "G3上",
    "strokes": 9,
    "seq": 152,
    "words": [
      "富饶",
      "饶恕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "优",
    "pinyin": "yōu",
    "grade": "G3上",
    "strokes": 6,
    "seq": 153,
    "words": [
      "优秀",
      "优美"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "崖",
    "pinyin": "yá",
    "grade": "G3上",
    "strokes": 11,
    "seq": 154,
    "words": [
      "悬崖",
      "山崖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "参",
    "pinyin": "shēn",
    "grade": "G3上",
    "strokes": 8,
    "seq": 155,
    "words": [
      "人参",
      "海参"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "cān",
      "shēn"
    ],
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "懒",
    "pinyin": "lǎn",
    "grade": "G3上",
    "strokes": 16,
    "seq": 156,
    "words": [
      "懒惰",
      "偷懒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "划",
    "pinyin": "huà",
    "grade": "G3上",
    "strokes": 6,
    "seq": 157,
    "words": [
      "计划",
      "划分"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "威",
    "pinyin": "wēi",
    "grade": "G3上",
    "strokes": 9,
    "seq": 158,
    "words": [
      "威力",
      "威风"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "武",
    "pinyin": "wǔ",
    "grade": "G3上",
    "strokes": 8,
    "seq": 159,
    "words": [
      "武术",
      "威武"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "插",
    "pinyin": "chā",
    "grade": "G3上",
    "strokes": 12,
    "seq": 160,
    "words": [
      "插入",
      "插花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "栖",
    "pinyin": "qī",
    "grade": "G3上",
    "strokes": 10,
    "seq": 161,
    "words": [
      "栖息",
      "栖身"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "厚",
    "pinyin": "hòu",
    "grade": "G3上",
    "strokes": 9,
    "seq": 162,
    "words": [
      "厚实",
      "深厚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "粪",
    "pinyin": "fèn",
    "grade": "G3上",
    "strokes": 12,
    "seq": 163,
    "words": [
      "粪便",
      "粪土"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "辈",
    "pinyin": "bèi",
    "grade": "G3上",
    "strokes": 12,
    "seq": 164,
    "words": [
      "前辈",
      "辈分"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "滨",
    "pinyin": "bīn",
    "grade": "G3上",
    "strokes": 13,
    "seq": 165,
    "words": [
      "海滨",
      "滨江"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "胳",
    "pinyin": "gē",
    "grade": "G3上",
    "strokes": 10,
    "seq": 166,
    "words": [
      "胳膊",
      "胳肢窝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "臂",
    "pinyin": "bei",
    "grade": "G3上",
    "strokes": 17,
    "seq": 167,
    "words": [
      "胳臂",
      "膀臂"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bì",
      "bei"
    ],
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "滩",
    "pinyin": "tān",
    "grade": "G3上",
    "strokes": 13,
    "seq": 168,
    "words": [
      "沙滩",
      "海滩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "睬",
    "pinyin": "cǎi",
    "grade": "G3上",
    "strokes": 13,
    "seq": 169,
    "words": [
      "理睬",
      "不理睬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "载",
    "pinyin": "zài",
    "grade": "G3上",
    "strokes": 10,
    "seq": 170,
    "words": [
      "承载",
      "载重"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "逢",
    "pinyin": "féng",
    "grade": "G3上",
    "strokes": 10,
    "seq": 171,
    "words": [
      "相逢",
      "重逢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "兴",
    "pinyin": "xīng",
    "grade": "G3上",
    "strokes": 6,
    "seq": 172,
    "words": [
      "兴旺",
      "兴奋"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xìng",
      "xīng"
    ],
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "融",
    "pinyin": "róng",
    "grade": "G3上",
    "strokes": 16,
    "seq": 173,
    "words": [
      "融合",
      "融化"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "侧",
    "pinyin": "cè",
    "grade": "G3上",
    "strokes": 8,
    "seq": 174,
    "words": [
      "侧面",
      "两侧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "欣",
    "pinyin": "xīn",
    "grade": "G3上",
    "strokes": 8,
    "seq": 175,
    "words": [
      "欣喜",
      "欣赏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "封",
    "pinyin": "fēng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 176,
    "words": [
      "信封",
      "封面"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "浸",
    "pinyin": "jìn",
    "grade": "G3上",
    "strokes": 10,
    "seq": 177,
    "words": [
      "浸泡",
      "浸湿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "乳",
    "pinyin": "rǔ",
    "grade": "G3上",
    "strokes": 8,
    "seq": 178,
    "words": [
      "母乳",
      "乳白"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "梢",
    "pinyin": "shāo",
    "grade": "G3上",
    "strokes": 11,
    "seq": 179,
    "words": [
      "树梢",
      "末梢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "宿",
    "pinyin": "sù",
    "grade": "G3上",
    "strokes": 11,
    "seq": 180,
    "words": [
      "住宿",
      "宿舍"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "舍",
    "pinyin": "shè",
    "grade": "G3上",
    "strokes": 8,
    "seq": 181,
    "words": [
      "宿舍",
      "校舍"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shě",
      "shè"
    ],
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "药",
    "pinyin": "yào",
    "grade": "G3上",
    "strokes": 9,
    "seq": 182,
    "words": [
      "药品",
      "吃药"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "眠",
    "pinyin": "mián",
    "grade": "G3上",
    "strokes": 10,
    "seq": 183,
    "words": [
      "睡眠",
      "失眠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "贸",
    "pinyin": "mào",
    "grade": "G3上",
    "strokes": 9,
    "seq": 184,
    "words": [
      "贸易",
      "贸然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "愧",
    "pinyin": "kuì",
    "grade": "G3上",
    "strokes": 12,
    "seq": 185,
    "words": [
      "惭愧",
      "愧疚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "仅",
    "pinyin": "jǐn",
    "grade": "G3上",
    "strokes": 4,
    "seq": 186,
    "words": [
      "仅仅",
      "仅有"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "议",
    "pinyin": "yì",
    "grade": "G3上",
    "strokes": 5,
    "seq": 187,
    "words": [
      "议论",
      "建议"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "政",
    "pinyin": "zhèng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 188,
    "words": [
      "政府",
      "政治"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "府",
    "pinyin": "fǔ",
    "grade": "G3上",
    "strokes": 8,
    "seq": 189,
    "words": [
      "政府",
      "王府"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "赠",
    "pinyin": "zèng",
    "grade": "G3上",
    "strokes": 16,
    "seq": 190,
    "words": [
      "赠送",
      "赠品"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "幻",
    "pinyin": "huàn",
    "grade": "G3上",
    "strokes": 4,
    "seq": 191,
    "words": [
      "幻想",
      "梦幻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "焰",
    "pinyin": "yàn",
    "grade": "G3上",
    "strokes": 12,
    "seq": 192,
    "words": [
      "火焰",
      "焰火"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "澳",
    "pinyin": "ào",
    "grade": "G3上",
    "strokes": 15,
    "seq": 193,
    "words": [
      "澳门",
      "澳洲"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "扮",
    "pinyin": "bàn",
    "grade": "G3上",
    "strokes": 7,
    "seq": 194,
    "words": [
      "打扮",
      "装扮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "角",
    "pinyin": "jué",
    "grade": "G3上",
    "strokes": 7,
    "seq": 195,
    "words": [
      "角色",
      "主角"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiǎo",
      "jué"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "返",
    "pinyin": "fǎn",
    "grade": "G3上",
    "strokes": 7,
    "seq": 196,
    "words": [
      "返回",
      "往返"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "苔",
    "pinyin": "tái",
    "grade": "G3上",
    "strokes": 8,
    "seq": 197,
    "words": [
      "青苔",
      "苔藓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "亦",
    "pinyin": "yì",
    "grade": "G3上",
    "strokes": 6,
    "seq": 198,
    "words": [
      "亦然",
      "人云亦云"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "抹",
    "pinyin": "mā",
    "grade": "G3上",
    "strokes": 8,
    "seq": 199,
    "words": [
      "抹桌子",
      "抹布"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "mǒ",
      "mā"
    ],
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "宜",
    "pinyin": "yí",
    "grade": "G3上",
    "strokes": 8,
    "seq": 200,
    "words": [
      "适宜",
      "不宜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "妙",
    "pinyin": "miào",
    "grade": "G3上",
    "strokes": 7,
    "seq": 201,
    "words": [
      "奇妙",
      "美妙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "奏",
    "pinyin": "zòu",
    "grade": "G3上",
    "strokes": 9,
    "seq": 202,
    "words": [
      "演奏",
      "奏乐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "呢",
    "pinyin": "ní",
    "grade": "G3上",
    "strokes": 8,
    "seq": 203,
    "words": [
      "呢子",
      "呢绒"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "ne",
      "ní"
    ],
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "喃",
    "pinyin": "nán",
    "grade": "G3上",
    "strokes": 12,
    "seq": 204,
    "words": [
      "呢喃",
      "喃喃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "激",
    "pinyin": "jī",
    "grade": "G3上",
    "strokes": 16,
    "seq": 205,
    "words": [
      "激动",
      "激烈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "伟",
    "pinyin": "wěi",
    "grade": "G3上",
    "strokes": 6,
    "seq": 206,
    "words": [
      "伟大",
      "雄伟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "充",
    "pinyin": "chōng",
    "grade": "G3上",
    "strokes": 6,
    "seq": 207,
    "words": [
      "充分",
      "充足"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "击",
    "pinyin": "jī",
    "grade": "G3上",
    "strokes": 5,
    "seq": 208,
    "words": [
      "攻击",
      "打击"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "器",
    "pinyin": "qì",
    "grade": "G3上",
    "strokes": 16,
    "seq": 209,
    "words": [
      "机器",
      "器具"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "汇",
    "pinyin": "huì",
    "grade": "G3上",
    "strokes": 5,
    "seq": 210,
    "words": [
      "汇合",
      "汇报"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "麻",
    "pinyin": "má",
    "grade": "G3上",
    "strokes": 11,
    "seq": 211,
    "words": [
      "麻烦",
      "芝麻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "旋",
    "pinyin": "xuán",
    "grade": "G3上",
    "strokes": 11,
    "seq": 212,
    "words": [
      "旋转",
      "旋风"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第22课",
    "pronunciations": [
      "xuán",
      "xuàn"
    ]
  },
  {
    "char": "序",
    "pinyin": "xù",
    "grade": "G3上",
    "strokes": 7,
    "seq": 213,
    "words": [
      "顺序",
      "序号"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "贞",
    "pinyin": "zhēn",
    "grade": "G3上",
    "strokes": 6,
    "seq": 214,
    "words": [
      "忠贞",
      "贞洁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "姿",
    "pinyin": "zī",
    "grade": "G3上",
    "strokes": 9,
    "seq": 215,
    "words": [
      "姿态",
      "姿势"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "笋",
    "pinyin": "sǔn",
    "grade": "G3上",
    "strokes": 10,
    "seq": 216,
    "words": [
      "竹笋",
      "春笋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "超",
    "pinyin": "chāo",
    "grade": "G3上",
    "strokes": 12,
    "seq": 217,
    "words": [
      "超过",
      "超常"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "凡",
    "pinyin": "fán",
    "grade": "G3上",
    "strokes": 3,
    "seq": 218,
    "words": [
      "平凡",
      "凡人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "俗",
    "pinyin": "sú",
    "grade": "G3上",
    "strokes": 9,
    "seq": 219,
    "words": [
      "风俗",
      "俗语"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "奥",
    "pinyin": "ào",
    "grade": "G3上",
    "strokes": 12,
    "seq": 220,
    "words": [
      "奥秘",
      "深奥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "秘",
    "pinyin": "mì",
    "grade": "G3上",
    "strokes": 10,
    "seq": 221,
    "words": [
      "秘密",
      "秘诀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "螺",
    "pinyin": "luó",
    "grade": "G3上",
    "strokes": 17,
    "seq": 222,
    "words": [
      "海螺",
      "螺丝"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "螃",
    "pinyin": "páng",
    "grade": "G3上",
    "strokes": 16,
    "seq": 223,
    "words": [
      "螃蟹",
      "河螃蟹"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "蟹",
    "pinyin": "xiè",
    "grade": "G3上",
    "strokes": 19,
    "seq": 224,
    "words": [
      "螃蟹",
      "蟹黄"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "鲤",
    "pinyin": "lǐ",
    "grade": "G3上",
    "strokes": 15,
    "seq": 225,
    "words": [
      "鲤鱼",
      "锦鲤"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "鲫",
    "pinyin": "jì",
    "grade": "G3上",
    "strokes": 15,
    "seq": 226,
    "words": [
      "鲫鱼",
      "鲫鱼汤"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "鲨",
    "pinyin": "shā",
    "grade": "G3上",
    "strokes": 15,
    "seq": 227,
    "words": [
      "鲨鱼",
      "大白鲨"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "司",
    "pinyin": "sī",
    "grade": "G3上",
    "strokes": 5,
    "seq": 228,
    "words": [
      "司机",
      "公司"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "皆",
    "pinyin": "jiē",
    "grade": "G3上",
    "strokes": 9,
    "seq": 229,
    "words": [
      "皆大欢喜",
      "人人皆知"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "弃",
    "pinyin": "qì",
    "grade": "G3上",
    "strokes": 7,
    "seq": 230,
    "words": [
      "放弃",
      "抛弃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "裕",
    "pinyin": "yù",
    "grade": "G3上",
    "strokes": 12,
    "seq": 231,
    "words": [
      "富裕",
      "宽裕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "差",
    "pinyin": "chā",
    "grade": "G3上",
    "strokes": 9,
    "seq": 232,
    "words": [
      "差别",
      "差错"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第24课",
    "pronunciations": [
      "chā",
      "chà",
      "chāi"
    ]
  },
  {
    "char": "均",
    "pinyin": "jūn",
    "grade": "G3上",
    "strokes": 7,
    "seq": 233,
    "words": [
      "平均",
      "均匀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "资",
    "pinyin": "zī",
    "grade": "G3上",
    "strokes": 10,
    "seq": 234,
    "words": [
      "资本",
      "资料"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "欧",
    "pinyin": "ōu",
    "grade": "G3上",
    "strokes": 8,
    "seq": 235,
    "words": [
      "欧洲",
      "欧美"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "洲",
    "pinyin": "zhōu",
    "grade": "G3上",
    "strokes": 9,
    "seq": 236,
    "words": [
      "亚洲",
      "欧洲"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "授",
    "pinyin": "shòu",
    "grade": "G3上",
    "strokes": 11,
    "seq": 237,
    "words": [
      "教授",
      "传授"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "项",
    "pinyin": "xiàng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 238,
    "words": [
      "项目",
      "颈项"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "验",
    "pinyin": "yàn",
    "grade": "G3上",
    "strokes": 10,
    "seq": 239,
    "words": [
      "实验",
      "经验"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "构",
    "pinyin": "gòu",
    "grade": "G3上",
    "strokes": 8,
    "seq": 240,
    "words": [
      "构成",
      "结构"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "耐",
    "pinyin": "nài",
    "grade": "G3上",
    "strokes": 9,
    "seq": 241,
    "words": [
      "耐心",
      "忍耐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "励",
    "pinyin": "lì",
    "grade": "G3上",
    "strokes": 7,
    "seq": 242,
    "words": [
      "鼓励",
      "奖励"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "棒",
    "pinyin": "bàng",
    "grade": "G3上",
    "strokes": 12,
    "seq": 243,
    "words": [
      "棍棒",
      "真棒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "大",
    "pinyin": "dài",
    "grade": "G3上",
    "strokes": 3,
    "seq": 244,
    "words": [
      "大夫",
      "山大王"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dà",
      "dài"
    ],
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "血",
    "pinyin": "xuè",
    "grade": "G3上",
    "strokes": 6,
    "seq": 245,
    "words": [
      "鲜血",
      "血液"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "硝",
    "pinyin": "xiāo",
    "grade": "G3上",
    "strokes": 12,
    "seq": 246,
    "words": [
      "硝烟",
      "硝酸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "危",
    "pinyin": "wēi",
    "grade": "G3上",
    "strokes": 6,
    "seq": 247,
    "words": [
      "危险",
      "危急"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "险",
    "pinyin": "xiǎn",
    "grade": "G3上",
    "strokes": 9,
    "seq": 248,
    "words": [
      "危险",
      "险峻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "势",
    "pinyin": "shì",
    "grade": "G3上",
    "strokes": 8,
    "seq": 249,
    "words": [
      "势力",
      "气势"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "瓦",
    "pinyin": "wǎ",
    "grade": "G3上",
    "strokes": 4,
    "seq": 250,
    "words": [
      "瓦片",
      "瓦解"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "帘",
    "pinyin": "lián",
    "grade": "G3上",
    "strokes": 8,
    "seq": 251,
    "words": [
      "窗帘",
      "门帘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "担",
    "pinyin": "dàn",
    "grade": "G3上",
    "strokes": 8,
    "seq": 252,
    "words": [
      "扁担",
      "重担"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dān",
      "dàn"
    ],
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "迅",
    "pinyin": "xùn",
    "grade": "G3上",
    "strokes": 6,
    "seq": 253,
    "words": [
      "迅速",
      "迅猛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "速",
    "pinyin": "sù",
    "grade": "G3上",
    "strokes": 10,
    "seq": 254,
    "words": [
      "速度",
      "迅速"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "夺",
    "pinyin": "duó",
    "grade": "G3上",
    "strokes": 6,
    "seq": 255,
    "words": [
      "夺取",
      "争夺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "秒",
    "pinyin": "miǎo",
    "grade": "G3上",
    "strokes": 9,
    "seq": 256,
    "words": [
      "秒针",
      "分秒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "瓷",
    "pinyin": "cí",
    "grade": "G3上",
    "strokes": 10,
    "seq": 257,
    "words": [
      "瓷器",
      "瓷砖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "赵",
    "pinyin": "zhào",
    "grade": "G3上",
    "strokes": 9,
    "seq": 258,
    "words": [
      "姓赵",
      "赵国"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "抗",
    "pinyin": "kàng",
    "grade": "G3上",
    "strokes": 7,
    "seq": 259,
    "words": [
      "反抗",
      "抗日"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "束",
    "pinyin": "shù",
    "grade": "G3上",
    "strokes": 7,
    "seq": 260,
    "words": [
      "结束",
      "束缚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "缸",
    "pinyin": "gāng",
    "grade": "G3上",
    "strokes": 9,
    "seq": 261,
    "words": [
      "水缸",
      "鱼缸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "还",
    "pinyin": "huán",
    "grade": "G3上",
    "strokes": 7,
    "seq": 262,
    "words": [
      "还书",
      "归还"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hái",
      "huán"
    ],
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "顿",
    "pinyin": "dùn",
    "grade": "G3上",
    "strokes": 10,
    "seq": 263,
    "words": [
      "顿时",
      "停顿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "灶",
    "pinyin": "zào",
    "grade": "G3上",
    "strokes": 7,
    "seq": 264,
    "words": [
      "炉灶",
      "灶台"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "沾",
    "pinyin": "zhān",
    "grade": "G3上",
    "strokes": 8,
    "seq": 265,
    "words": [
      "沾水",
      "沾满"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "禁",
    "pinyin": "jīn",
    "grade": "G3上",
    "strokes": 13,
    "seq": 266,
    "words": [
      "不禁",
      "禁受"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jìn",
      "jīn"
    ],
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "锅",
    "pinyin": "guō",
    "grade": "G3上",
    "strokes": 12,
    "seq": 267,
    "words": [
      "铁锅",
      "锅巴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "侦",
    "pinyin": "zhēn",
    "grade": "G3上",
    "strokes": 8,
    "seq": 268,
    "words": [
      "侦察",
      "侦探"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "睁",
    "pinyin": "zhēng",
    "grade": "G3上",
    "strokes": 11,
    "seq": 269,
    "words": [
      "睁眼",
      "睁开"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "眨",
    "pinyin": "zhǎ",
    "grade": "G3上",
    "strokes": 9,
    "seq": 270,
    "words": [
      "眨眼",
      "眨巴"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "瞪",
    "pinyin": "dèng",
    "grade": "G3上",
    "strokes": 17,
    "seq": 271,
    "words": [
      "瞪眼",
      "瞪着"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "瞅",
    "pinyin": "chǒu",
    "grade": "G3上",
    "strokes": 14,
    "seq": 272,
    "words": [
      "瞅见",
      "瞅一眼"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "怒",
    "pinyin": "nù",
    "grade": "G3上",
    "strokes": 9,
    "seq": 273,
    "words": [
      "愤怒",
      "发怒"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "眶",
    "pinyin": "kuàng",
    "grade": "G3上",
    "strokes": 11,
    "seq": 274,
    "words": [
      "眼眶",
      "热泪盈眶"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "呆",
    "pinyin": "dāi",
    "grade": "G3上",
    "strokes": 7,
    "seq": 275,
    "words": [
      "发呆",
      "呆住"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "睹",
    "pinyin": "dǔ",
    "grade": "G3上",
    "strokes": 13,
    "seq": 276,
    "words": [
      "目睹",
      "睹物思人"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "鸳",
    "pinyin": "yuān",
    "grade": "G3下",
    "strokes": 10,
    "seq": 1,
    "words": [
      "鸳鸯",
      "鸳鸯戏水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "鸯",
    "pinyin": "yāng",
    "grade": "G3下",
    "strokes": 10,
    "seq": 2,
    "words": [
      "鸳鸯",
      "鸳鸯锅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "惠",
    "pinyin": "huì",
    "grade": "G3下",
    "strokes": 12,
    "seq": 3,
    "words": [
      "恩惠",
      "优惠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "崇",
    "pinyin": "chóng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 4,
    "words": [
      "崇高",
      "崇敬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "豚",
    "pinyin": "tún",
    "grade": "G3下",
    "strokes": 11,
    "seq": 5,
    "words": [
      "河豚",
      "海豚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "曾",
    "pinyin": "zēng",
    "grade": "G3下",
    "strokes": 12,
    "seq": 6,
    "words": [
      "曾祖",
      "曾孙"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "céng",
      "zēng"
    ],
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "梅",
    "pinyin": "méi",
    "grade": "G3下",
    "strokes": 11,
    "seq": 7,
    "words": [
      "梅花",
      "腊梅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "凑",
    "pinyin": "còu",
    "grade": "G3下",
    "strokes": 11,
    "seq": 8,
    "words": [
      "凑近",
      "拼凑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "伶",
    "pinyin": "líng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 9,
    "words": [
      "伶俐",
      "名伶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "俐",
    "pinyin": "lì",
    "grade": "G3下",
    "strokes": 9,
    "seq": 10,
    "words": [
      "伶俐",
      "聪明伶俐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "旷",
    "pinyin": "kuàng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 11,
    "words": [
      "旷课",
      "旷野"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "横",
    "pinyin": "héng",
    "grade": "G3下",
    "strokes": 15,
    "seq": 12,
    "words": [
      "横竖",
      "横跨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "翼",
    "pinyin": "yì",
    "grade": "G3下",
    "strokes": 17,
    "seq": 13,
    "words": [
      "双翼",
      "羽翼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "漾",
    "pinyin": "yàng",
    "grade": "G3下",
    "strokes": 14,
    "seq": 14,
    "words": [
      "荡漾",
      "漾起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "倦",
    "pinyin": "juàn",
    "grade": "G3下",
    "strokes": 10,
    "seq": 15,
    "words": [
      "疲倦",
      "厌倦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "散",
    "pinyin": "sǎn",
    "grade": "G3下",
    "strokes": 12,
    "seq": 16,
    "words": [
      "散文",
      "松散"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sàn",
      "sǎn"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "纤",
    "pinyin": "xiān",
    "grade": "G3下",
    "strokes": 6,
    "seq": 17,
    "words": [
      "纤维",
      "纤细"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "杆",
    "pinyin": "gān",
    "grade": "G3下",
    "strokes": 7,
    "seq": 18,
    "words": [
      "旗杆",
      "标杆"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "gǎn",
      "gān"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "痕",
    "pinyin": "hén",
    "grade": "G3下",
    "strokes": 11,
    "seq": 19,
    "words": [
      "痕迹",
      "伤痕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "挨",
    "pinyin": "ái",
    "grade": "G3下",
    "strokes": 10,
    "seq": 20,
    "words": [
      "挨打",
      "挨骂"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "āi",
      "ái"
    ],
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "蓬",
    "pinyin": "péng",
    "grade": "G3下",
    "strokes": 13,
    "seq": 21,
    "words": [
      "蓬松",
      "莲蓬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "胀",
    "pinyin": "zhàng",
    "grade": "G3下",
    "strokes": 8,
    "seq": 22,
    "words": [
      "膨胀",
      "胀大"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "裳",
    "pinyin": "cháng",
    "grade": "G3下",
    "strokes": 14,
    "seq": 23,
    "words": [
      "裳衣",
      "霓裳"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第3课",
    "pronunciations": [
      "cháng",
      "shang"
    ]
  },
  {
    "char": "翩",
    "pinyin": "piān",
    "grade": "G3下",
    "strokes": 15,
    "seq": 24,
    "words": [
      "翩翩",
      "翩翩起舞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "蜻",
    "pinyin": "qīng",
    "grade": "G3下",
    "strokes": 14,
    "seq": 25,
    "words": [
      "蜻蜓",
      "小蜻蜓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "蜓",
    "pinyin": "tíng",
    "grade": "G3下",
    "strokes": 12,
    "seq": 26,
    "words": [
      "蜻蜓",
      "蜻蜓点水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "录",
    "pinyin": "lù",
    "grade": "G3下",
    "strokes": 8,
    "seq": 27,
    "words": [
      "记录",
      "录音"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "琢",
    "pinyin": "zuó",
    "grade": "G3下",
    "strokes": 12,
    "seq": 28,
    "words": [
      "琢磨",
      "雕琢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "敏",
    "pinyin": "mǐn",
    "grade": "G3下",
    "strokes": 11,
    "seq": 29,
    "words": [
      "敏感",
      "敏捷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "款",
    "pinyin": "kuǎn",
    "grade": "G3下",
    "strokes": 12,
    "seq": 30,
    "words": [
      "款式",
      "款项"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "膜",
    "pinyin": "mó",
    "grade": "G3下",
    "strokes": 14,
    "seq": 31,
    "words": [
      "薄膜",
      "面膜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "瞎",
    "pinyin": "xiā",
    "grade": "G3下",
    "strokes": 15,
    "seq": 32,
    "words": [
      "瞎子",
      "瞎说"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "益",
    "pinyin": "yì",
    "grade": "G3下",
    "strokes": 10,
    "seq": 33,
    "words": [
      "利益",
      "益处"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "辆",
    "pinyin": "liàng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 34,
    "words": [
      "一辆",
      "车辆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "蚂",
    "pinyin": "mà",
    "grade": "G3下",
    "strokes": 9,
    "seq": 35,
    "words": [
      "蚂蚱",
      "蚂蚱"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "mǎ",
      "mà"
    ],
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "斑",
    "pinyin": "bān",
    "grade": "G3下",
    "strokes": 12,
    "seq": 36,
    "words": [
      "斑点",
      "斑马"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "褐",
    "pinyin": "hè",
    "grade": "G3下",
    "strokes": 14,
    "seq": 37,
    "words": [
      "褐色",
      "褐衣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "匕",
    "pinyin": "bǐ",
    "grade": "G3下",
    "strokes": 2,
    "seq": 38,
    "words": [
      "匕首",
      "匕鬯"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "忆",
    "pinyin": "yì",
    "grade": "G3下",
    "strokes": 4,
    "seq": 39,
    "words": [
      "回忆",
      "记忆"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "艺",
    "pinyin": "yì",
    "grade": "G3下",
    "strokes": 4,
    "seq": 40,
    "words": [
      "艺术",
      "才艺"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "乙",
    "pinyin": "yǐ",
    "grade": "G3下",
    "strokes": 1,
    "seq": 41,
    "words": [
      "甲乙",
      "乙等"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "冗",
    "pinyin": "rǒng",
    "grade": "G3下",
    "strokes": 4,
    "seq": 42,
    "words": [
      "冗长",
      "冗余"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "犬",
    "pinyin": "quǎn",
    "grade": "G3下",
    "strokes": 4,
    "seq": 43,
    "words": [
      "猎犬",
      "警犬"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "税",
    "pinyin": "shuì",
    "grade": "G3下",
    "strokes": 12,
    "seq": 44,
    "words": [
      "税收",
      "税务"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "兑",
    "pinyin": "duì",
    "grade": "G3下",
    "strokes": 7,
    "seq": 45,
    "words": [
      "兑换",
      "兑现"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "执",
    "pinyin": "zhí",
    "grade": "G3下",
    "strokes": 6,
    "seq": 46,
    "words": [
      "执行",
      "执着"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "耕",
    "pinyin": "gēng",
    "grade": "G3下",
    "strokes": 10,
    "seq": 47,
    "words": [
      "耕地",
      "耕种"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "释",
    "pinyin": "shì",
    "grade": "G3下",
    "strokes": 12,
    "seq": 48,
    "words": [
      "解释",
      "释放"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "冀",
    "pinyin": "jì",
    "grade": "G3下",
    "strokes": 16,
    "seq": 49,
    "words": [
      "希冀",
      "冀州"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "模",
    "pinyin": "mú",
    "grade": "G3下",
    "strokes": 14,
    "seq": 50,
    "words": [
      "模样",
      "模具"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "mó",
      "mú"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "驯",
    "pinyin": "xùn",
    "grade": "G3下",
    "strokes": 6,
    "seq": 51,
    "words": [
      "驯服",
      "驯养"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "良",
    "pinyin": "liáng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 52,
    "words": [
      "良好",
      "善良"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "毫",
    "pinyin": "háo",
    "grade": "G3下",
    "strokes": 11,
    "seq": 53,
    "words": [
      "毫米",
      "丝毫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "犹",
    "pinyin": "yóu",
    "grade": "G3下",
    "strokes": 7,
    "seq": 54,
    "words": [
      "犹豫",
      "犹如"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "豫",
    "pinyin": "yù",
    "grade": "G3下",
    "strokes": 15,
    "seq": 55,
    "words": [
      "犹豫",
      "豫剧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "狡",
    "pinyin": "jiǎo",
    "grade": "G3下",
    "strokes": 9,
    "seq": 56,
    "words": [
      "狡猾",
      "狡兔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "猾",
    "pinyin": "huá",
    "grade": "G3下",
    "strokes": 12,
    "seq": 57,
    "words": [
      "狡猾",
      "滑猾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "凶",
    "pinyin": "xiōng",
    "grade": "G3下",
    "strokes": 4,
    "seq": 58,
    "words": [
      "凶猛",
      "凶恶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "恶",
    "pinyin": "è",
    "grade": "G3下",
    "strokes": 10,
    "seq": 59,
    "words": [
      "凶恶",
      "恶劣"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第6课",
    "pronunciations": [
      "è",
      "wù",
      "ě"
    ]
  },
  {
    "char": "相",
    "pinyin": "xiàng",
    "grade": "G3下",
    "strokes": 9,
    "seq": 60,
    "words": [
      "相貌",
      "相片"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xiāng",
      "xiàng"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "狠",
    "pinyin": "hěn",
    "grade": "G3下",
    "strokes": 9,
    "seq": 61,
    "words": [
      "凶狠",
      "狠心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "猎",
    "pinyin": "liè",
    "grade": "G3下",
    "strokes": 11,
    "seq": 62,
    "words": [
      "猎人",
      "打猎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "匀",
    "pinyin": "yún",
    "grade": "G3下",
    "strokes": 4,
    "seq": 63,
    "words": [
      "均匀",
      "匀称"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "称",
    "pinyin": "chèn",
    "grade": "G3下",
    "strokes": 10,
    "seq": 64,
    "words": [
      "称心",
      "对称"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chēng",
      "chèn"
    ],
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "皱",
    "pinyin": "zhòu",
    "grade": "G3下",
    "strokes": 10,
    "seq": 65,
    "words": [
      "皱纹",
      "皱眉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "配",
    "pinyin": "pèi",
    "grade": "G3下",
    "strokes": 10,
    "seq": 66,
    "words": [
      "配合",
      "配方"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "撒",
    "pinyin": "sǎ",
    "grade": "G3下",
    "strokes": 15,
    "seq": 67,
    "words": [
      "撒种",
      "撒化肥"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sā",
      "sǎ"
    ],
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "扯",
    "pinyin": "chě",
    "grade": "G3下",
    "strokes": 7,
    "seq": 68,
    "words": [
      "拉扯",
      "扯开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "滔",
    "pinyin": "tāo",
    "grade": "G3下",
    "strokes": 13,
    "seq": 69,
    "words": [
      "滔滔",
      "滔滔不绝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "贯",
    "pinyin": "guàn",
    "grade": "G3下",
    "strokes": 8,
    "seq": 70,
    "words": [
      "贯穿",
      "连贯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "妇",
    "pinyin": "fù",
    "grade": "G3下",
    "strokes": 6,
    "seq": 71,
    "words": [
      "妇女",
      "夫妇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "垫",
    "pinyin": "diàn",
    "grade": "G3下",
    "strokes": 9,
    "seq": 72,
    "words": [
      "垫子",
      "靠垫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "忧",
    "pinyin": "yōu",
    "grade": "G3下",
    "strokes": 7,
    "seq": 73,
    "words": [
      "忧虑",
      "忧伤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "虑",
    "pinyin": "lǜ",
    "grade": "G3下",
    "strokes": 10,
    "seq": 74,
    "words": [
      "考虑",
      "忧虑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "凭",
    "pinyin": "píng",
    "grade": "G3下",
    "strokes": 8,
    "seq": 75,
    "words": [
      "凭借",
      "任凭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "哲",
    "pinyin": "zhé",
    "grade": "G3下",
    "strokes": 10,
    "seq": 76,
    "words": [
      "哲学",
      "哲理"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "遵",
    "pinyin": "zūn",
    "grade": "G3下",
    "strokes": 15,
    "seq": 77,
    "words": [
      "遵守",
      "遵循"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "循",
    "pinyin": "xún",
    "grade": "G3下",
    "strokes": 12,
    "seq": 78,
    "words": [
      "遵循",
      "循环"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "逸",
    "pinyin": "yì",
    "grade": "G3下",
    "strokes": 11,
    "seq": 79,
    "words": [
      "安逸",
      "飘逸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "尊",
    "pinyin": "zūn",
    "grade": "G3下",
    "strokes": 12,
    "seq": 80,
    "words": [
      "尊敬",
      "尊师"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "衰",
    "pinyin": "shuāi",
    "grade": "G3下",
    "strokes": 10,
    "seq": 81,
    "words": [
      "衰老",
      "衰弱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "否",
    "pinyin": "fǒu",
    "grade": "G3下",
    "strokes": 7,
    "seq": 82,
    "words": [
      "否定",
      "是否"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "窃",
    "pinyin": "qiè",
    "grade": "G3下",
    "strokes": 9,
    "seq": 83,
    "words": [
      "窃取",
      "窃窃私语"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "私",
    "pinyin": "sī",
    "grade": "G3下",
    "strokes": 7,
    "seq": 84,
    "words": [
      "自私",
      "私下"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "肌",
    "pinyin": "jī",
    "grade": "G3下",
    "strokes": 6,
    "seq": 85,
    "words": [
      "肌肉",
      "肌肤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "缩",
    "pinyin": "suō",
    "grade": "G3下",
    "strokes": 14,
    "seq": 86,
    "words": [
      "缩小",
      "萎缩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "免",
    "pinyin": "miǎn",
    "grade": "G3下",
    "strokes": 7,
    "seq": 87,
    "words": [
      "免费",
      "避免"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "差",
    "pinyin": "chà",
    "grade": "G3下",
    "strokes": 9,
    "seq": 88,
    "words": [
      "差不多",
      "差劲"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chā",
      "chà",
      "chāi"
    ],
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "藻",
    "pinyin": "zǎo",
    "grade": "G3下",
    "strokes": 19,
    "seq": 89,
    "words": [
      "水藻",
      "海藻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "达",
    "pinyin": "dá",
    "grade": "G3下",
    "strokes": 6,
    "seq": 90,
    "words": [
      "到达",
      "表达"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "胞",
    "pinyin": "bāo",
    "grade": "G3下",
    "strokes": 9,
    "seq": 91,
    "words": [
      "同胞",
      "细胞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "煤",
    "pinyin": "méi",
    "grade": "G3下",
    "strokes": 13,
    "seq": 92,
    "words": [
      "煤炭",
      "煤油"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "储",
    "pinyin": "chǔ",
    "grade": "G3下",
    "strokes": 12,
    "seq": 93,
    "words": [
      "储蓄",
      "储藏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "属",
    "pinyin": "shǔ",
    "grade": "G3下",
    "strokes": 12,
    "seq": 94,
    "words": [
      "属于",
      "家属"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "证",
    "pinyin": "zhèng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 95,
    "words": [
      "证明",
      "证据"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "概",
    "pinyin": "gài",
    "grade": "G3下",
    "strokes": 13,
    "seq": 96,
    "words": [
      "大概",
      "概念"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "阻",
    "pinyin": "zǔ",
    "grade": "G3下",
    "strokes": 7,
    "seq": 97,
    "words": [
      "阻力",
      "阻挡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "逆",
    "pinyin": "nì",
    "grade": "G3下",
    "strokes": 9,
    "seq": 99,
    "words": [
      "逆转",
      "逆风"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "殊",
    "pinyin": "shū",
    "grade": "G3下",
    "strokes": 10,
    "seq": 100,
    "words": [
      "特殊",
      "悬殊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "隙",
    "pinyin": "xì",
    "grade": "G3下",
    "strokes": 12,
    "seq": 101,
    "words": [
      "缝隙",
      "空隙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "稍",
    "pinyin": "shāo",
    "grade": "G3下",
    "strokes": 12,
    "seq": 102,
    "words": [
      "稍微",
      "稍等"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "逐",
    "pinyin": "zhú",
    "grade": "G3下",
    "strokes": 10,
    "seq": 103,
    "words": [
      "逐渐",
      "追逐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "副",
    "pinyin": "fù",
    "grade": "G3下",
    "strokes": 11,
    "seq": 104,
    "words": [
      "副手",
      "副本"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "钳",
    "pinyin": "qián",
    "grade": "G3下",
    "strokes": 10,
    "seq": 105,
    "words": [
      "钳子",
      "老虎钳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "翘",
    "pinyin": "qiào",
    "grade": "G3下",
    "strokes": 12,
    "seq": 106,
    "words": [
      "翘起",
      "翘尾巴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "搏",
    "pinyin": "bó",
    "grade": "G3下",
    "strokes": 13,
    "seq": 107,
    "words": [
      "搏斗",
      "拼搏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "捡",
    "pinyin": "jiǎn",
    "grade": "G3下",
    "strokes": 10,
    "seq": 108,
    "words": [
      "捡起",
      "捡到"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "较",
    "pinyin": "jiào",
    "grade": "G3下",
    "strokes": 10,
    "seq": 109,
    "words": [
      "比较",
      "较好"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "腹",
    "pinyin": "fù",
    "grade": "G3下",
    "strokes": 13,
    "seq": 110,
    "words": [
      "腹部",
      "腹腔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "卵",
    "pinyin": "luǎn",
    "grade": "G3下",
    "strokes": 7,
    "seq": 111,
    "words": [
      "卵石",
      "产卵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "牧",
    "pinyin": "mù",
    "grade": "G3下",
    "strokes": 8,
    "seq": 112,
    "words": [
      "牧民",
      "牧场"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "魂",
    "pinyin": "hún",
    "grade": "G3下",
    "strokes": 13,
    "seq": 113,
    "words": [
      "灵魂",
      "魂魄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "酒",
    "pinyin": "jiǔ",
    "grade": "G3下",
    "strokes": 10,
    "seq": 114,
    "words": [
      "白酒",
      "喝酒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "兄",
    "pinyin": "xiōng",
    "grade": "G3下",
    "strokes": 5,
    "seq": 115,
    "words": [
      "兄弟",
      "兄长"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "佳",
    "pinyin": "jiā",
    "grade": "G3下",
    "strokes": 8,
    "seq": 116,
    "words": [
      "佳人",
      "佳作"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "贡",
    "pinyin": "gòng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 117,
    "words": [
      "贡献",
      "贡品"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "尤",
    "pinyin": "yóu",
    "grade": "G3下",
    "strokes": 4,
    "seq": 118,
    "words": [
      "尤其",
      "尤为"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "笨",
    "pinyin": "bèn",
    "grade": "G3下",
    "strokes": 11,
    "seq": 119,
    "words": [
      "笨重",
      "愚笨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "阅",
    "pinyin": "yuè",
    "grade": "G3下",
    "strokes": 10,
    "seq": 120,
    "words": [
      "阅读",
      "阅览"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "存",
    "pinyin": "cún",
    "grade": "G3下",
    "strokes": 6,
    "seq": 121,
    "words": [
      "存在",
      "保存"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "蔡",
    "pinyin": "cài",
    "grade": "G3下",
    "strokes": 14,
    "seq": 122,
    "words": [
      "姓蔡",
      "蔡伦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "伦",
    "pinyin": "lún",
    "grade": "G3下",
    "strokes": 6,
    "seq": 123,
    "words": [
      "伦理",
      "天伦之乐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "累",
    "pinyin": "lěi",
    "grade": "G3下",
    "strokes": 11,
    "seq": 124,
    "words": [
      "积累",
      "日积月累"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lèi",
      "lěi",
      "léi"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "切",
    "pinyin": "qiē",
    "grade": "G3下",
    "strokes": 4,
    "seq": 125,
    "words": [
      "切菜",
      "切开"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "qiè",
      "qiē"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "价",
    "pinyin": "jià",
    "grade": "G3下",
    "strokes": 6,
    "seq": 126,
    "words": [
      "价格",
      "价值"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "便",
    "pinyin": "pián",
    "grade": "G3下",
    "strokes": 9,
    "seq": 127,
    "words": [
      "便宜",
      "大腹便便"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "biàn",
      "pián"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "鲜",
    "pinyin": "xiǎn",
    "grade": "G3下",
    "strokes": 14,
    "seq": 128,
    "words": [
      "鲜见",
      "鲜为人知"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xiān",
      "xiǎn"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "社",
    "pinyin": "shè",
    "grade": "G3下",
    "strokes": 7,
    "seq": 129,
    "words": [
      "社会",
      "社区"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "县",
    "pinyin": "xiàn",
    "grade": "G3下",
    "strokes": 7,
    "seq": 130,
    "words": [
      "县城",
      "县里"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "拱",
    "pinyin": "gǒng",
    "grade": "G3下",
    "strokes": 9,
    "seq": 131,
    "words": [
      "拱桥",
      "拱手"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "济",
    "pinyin": "jì",
    "grade": "G3下",
    "strokes": 9,
    "seq": 132,
    "words": [
      "经济",
      "救济"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "匠",
    "pinyin": "jiàng",
    "grade": "G3下",
    "strokes": 6,
    "seq": 133,
    "words": [
      "工匠",
      "匠人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "砌",
    "pinyin": "qì",
    "grade": "G3下",
    "strokes": 9,
    "seq": 134,
    "words": [
      "砌墙",
      "堆砌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "栏",
    "pinyin": "lán",
    "grade": "G3下",
    "strokes": 9,
    "seq": 135,
    "words": [
      "栏杆",
      "栏目"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "爪",
    "pinyin": "zhuǎ",
    "grade": "G3下",
    "strokes": 4,
    "seq": 136,
    "words": [
      "鸡爪子",
      "铁爪子"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhǎo",
      "zhuǎ"
    ],
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "抵",
    "pinyin": "dǐ",
    "grade": "G3下",
    "strokes": 8,
    "seq": 137,
    "words": [
      "抵抗",
      "抵达"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "智",
    "pinyin": "zhì",
    "grade": "G3下",
    "strokes": 12,
    "seq": 138,
    "words": [
      "智慧",
      "智力"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "慧",
    "pinyin": "huì",
    "grade": "G3下",
    "strokes": 15,
    "seq": 139,
    "words": [
      "智慧",
      "聪慧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "历",
    "pinyin": "lì",
    "grade": "G3下",
    "strokes": 4,
    "seq": 140,
    "words": [
      "历史",
      "日历"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "遗",
    "pinyin": "yí",
    "grade": "G3下",
    "strokes": 12,
    "seq": 141,
    "words": [
      "遗留",
      "遗憾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "择",
    "pinyin": "zé",
    "grade": "G3下",
    "strokes": 8,
    "seq": 142,
    "words": [
      "选择",
      "择日"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "摊",
    "pinyin": "tān",
    "grade": "G3下",
    "strokes": 13,
    "seq": 143,
    "words": [
      "摊位",
      "摆摊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "贩",
    "pinyin": "fàn",
    "grade": "G3下",
    "strokes": 8,
    "seq": 144,
    "words": [
      "商贩",
      "摊贩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "吏",
    "pinyin": "lì",
    "grade": "G3下",
    "strokes": 6,
    "seq": 145,
    "words": [
      "官吏",
      "贪吏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "驴",
    "pinyin": "lǘ",
    "grade": "G3下",
    "strokes": 7,
    "seq": 146,
    "words": [
      "毛驴",
      "驴子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "乘",
    "pinyin": "shèng",
    "grade": "G3下",
    "strokes": 10,
    "seq": 147,
    "words": [
      "千乘之国",
      "万乘之尊"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chéng",
      "shèng"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "笼",
    "pinyin": "lǒng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 148,
    "words": [
      "笼络",
      "笼罩"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lóng",
      "lǒng"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "拽",
    "pinyin": "zhuāi",
    "grade": "G3下",
    "strokes": 9,
    "seq": 149,
    "words": [
      "拉拽",
      "拽住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "扰",
    "pinyin": "rǎo",
    "grade": "G3下",
    "strokes": 7,
    "seq": 150,
    "words": [
      "打扰",
      "干扰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "貌",
    "pinyin": "mào",
    "grade": "G3下",
    "strokes": 14,
    "seq": 151,
    "words": [
      "相貌",
      "容貌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "援",
    "pinyin": "yuán",
    "grade": "G3下",
    "strokes": 12,
    "seq": 152,
    "words": [
      "援助",
      "支援"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "掷",
    "pinyin": "zhì",
    "grade": "G3下",
    "strokes": 11,
    "seq": 153,
    "words": [
      "投掷",
      "掷出"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "投",
    "pinyin": "tóu",
    "grade": "G3下",
    "strokes": 7,
    "seq": 154,
    "words": [
      "投入",
      "投篮"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "捞",
    "pinyin": "lāo",
    "grade": "G3下",
    "strokes": 10,
    "seq": 155,
    "words": [
      "捞鱼",
      "打捞"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "拆",
    "pinyin": "chāi",
    "grade": "G3下",
    "strokes": 8,
    "seq": 156,
    "words": [
      "拆除",
      "拆开"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "搅",
    "pinyin": "jiǎo",
    "grade": "G3下",
    "strokes": 12,
    "seq": 157,
    "words": [
      "搅拌",
      "搅动"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "拓",
    "pinyin": "tuò",
    "grade": "G3下",
    "strokes": 8,
    "seq": 158,
    "words": [
      "开拓",
      "拓片"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "萝",
    "pinyin": "luó",
    "grade": "G3下",
    "strokes": 11,
    "seq": 159,
    "words": [
      "萝卜",
      "胡萝卜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "卜",
    "pinyin": "bo",
    "grade": "G3下",
    "strokes": 2,
    "seq": 160,
    "words": [
      "萝卜",
      "拔萝卜"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第16课",
    "pronunciations": [
      "bo",
      "bǔ"
    ]
  },
  {
    "char": "愁",
    "pinyin": "chóu",
    "grade": "G3下",
    "strokes": 13,
    "seq": 161,
    "words": [
      "发愁",
      "忧愁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "晾",
    "pinyin": "liàng",
    "grade": "G3下",
    "strokes": 12,
    "seq": 162,
    "words": [
      "晾干",
      "晾晒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "尿",
    "pinyin": "niào",
    "grade": "G3下",
    "strokes": 7,
    "seq": 163,
    "words": [
      "尿液",
      "尿布"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "肩",
    "pinyin": "jiān",
    "grade": "G3下",
    "strokes": 8,
    "seq": 164,
    "words": [
      "肩膀",
      "双肩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "掏",
    "pinyin": "tāo",
    "grade": "G3下",
    "strokes": 11,
    "seq": 165,
    "words": [
      "掏出",
      "掏空"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "嗓",
    "pinyin": "sǎng",
    "grade": "G3下",
    "strokes": 13,
    "seq": 166,
    "words": [
      "嗓子",
      "嗓门"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "痒",
    "pinyin": "yǎng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 167,
    "words": [
      "发痒",
      "抓痒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "椭",
    "pinyin": "tuǒ",
    "grade": "G3下",
    "strokes": 12,
    "seq": 168,
    "words": [
      "椭圆",
      "椭圆形"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "菱",
    "pinyin": "líng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 169,
    "words": [
      "菱角",
      "菱形"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "鳄",
    "pinyin": "è",
    "grade": "G3下",
    "strokes": 17,
    "seq": 170,
    "words": [
      "鳄鱼",
      "鳄鱼皮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "震",
    "pinyin": "zhèn",
    "grade": "G3下",
    "strokes": 15,
    "seq": 171,
    "words": [
      "地震",
      "震动"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "零",
    "pinyin": "líng",
    "grade": "G3下",
    "strokes": 13,
    "seq": 172,
    "words": [
      "零碎",
      "零点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "肠",
    "pinyin": "cháng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 173,
    "words": [
      "肠子",
      "香肠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "啃",
    "pinyin": "kěn",
    "grade": "G3下",
    "strokes": 11,
    "seq": 174,
    "words": [
      "啃咬",
      "啃骨头"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "醋",
    "pinyin": "cù",
    "grade": "G3下",
    "strokes": 15,
    "seq": 175,
    "words": [
      "吃醋",
      "醋意"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "馋",
    "pinyin": "chán",
    "grade": "G3下",
    "strokes": 12,
    "seq": 176,
    "words": [
      "嘴馋",
      "馋嘴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "墨",
    "pinyin": "mò",
    "grade": "G3下",
    "strokes": 15,
    "seq": 177,
    "words": [
      "墨水",
      "墨汁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "染",
    "pinyin": "rǎn",
    "grade": "G3下",
    "strokes": 9,
    "seq": 178,
    "words": [
      "染色",
      "感染"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "碎",
    "pinyin": "suì",
    "grade": "G3下",
    "strokes": 13,
    "seq": 179,
    "words": [
      "碎片",
      "粉碎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "溅",
    "pinyin": "jiàn",
    "grade": "G3下",
    "strokes": 12,
    "seq": 180,
    "words": [
      "飞溅",
      "溅起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "剩",
    "pinyin": "shèng",
    "grade": "G3下",
    "strokes": 12,
    "seq": 181,
    "words": [
      "剩下",
      "剩余"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "和",
    "pinyin": "hè",
    "grade": "G3下",
    "strokes": 8,
    "seq": 182,
    "words": [
      "附和",
      "和诗"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hé",
      "hè",
      "huó"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "溶",
    "pinyin": "róng",
    "grade": "G3下",
    "strokes": 13,
    "seq": 183,
    "words": [
      "溶化",
      "溶液"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "套",
    "pinyin": "tào",
    "grade": "G3下",
    "strokes": 10,
    "seq": 184,
    "words": [
      "一套",
      "套路"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "若",
    "pinyin": "ruò",
    "grade": "G3下",
    "strokes": 8,
    "seq": 185,
    "words": [
      "若是",
      "假若"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "悬",
    "pinyin": "xuán",
    "grade": "G3下",
    "strokes": 11,
    "seq": 186,
    "words": [
      "悬挂",
      "悬崖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "屏",
    "pinyin": "píng",
    "grade": "G3下",
    "strokes": 9,
    "seq": 187,
    "words": [
      "屏幕",
      "屏风"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第19课",
    "pronunciations": [
      "píng",
      "bǐng"
    ]
  },
  {
    "char": "巅",
    "pinyin": "diān",
    "grade": "G3下",
    "strokes": 19,
    "seq": 188,
    "words": [
      "巅峰",
      "山巅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "婴",
    "pinyin": "yīng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 189,
    "words": [
      "婴儿",
      "婴孩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "胸",
    "pinyin": "xiōng",
    "grade": "G3下",
    "strokes": 10,
    "seq": 190,
    "words": [
      "胸膛",
      "胸口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "脯",
    "pinyin": "pú",
    "grade": "G3下",
    "strokes": 11,
    "seq": 191,
    "words": [
      "胸脯",
      "杏脯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "婉",
    "pinyin": "wǎn",
    "grade": "G3下",
    "strokes": 11,
    "seq": 192,
    "words": [
      "婉转",
      "婉约"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "惹",
    "pinyin": "rě",
    "grade": "G3下",
    "strokes": 12,
    "seq": 193,
    "words": [
      "惹事",
      "惹人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "耀",
    "pinyin": "yào",
    "grade": "G3下",
    "strokes": 20,
    "seq": 194,
    "words": [
      "耀眼",
      "闪耀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "示",
    "pinyin": "shì",
    "grade": "G3下",
    "strokes": 5,
    "seq": 195,
    "words": [
      "表示",
      "示范"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "歉",
    "pinyin": "qiàn",
    "grade": "G3下",
    "strokes": 14,
    "seq": 196,
    "words": [
      "道歉",
      "歉意"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "诺",
    "pinyin": "nuò",
    "grade": "G3下",
    "strokes": 10,
    "seq": 197,
    "words": [
      "承诺",
      "诺言"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "旭",
    "pinyin": "xù",
    "grade": "G3下",
    "strokes": 6,
    "seq": 198,
    "words": [
      "旭日",
      "旭东"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "屿",
    "pinyin": "yǔ",
    "grade": "G3下",
    "strokes": 6,
    "seq": 199,
    "words": [
      "岛屿",
      "小屿"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "舰",
    "pinyin": "jiàn",
    "grade": "G3下",
    "strokes": 10,
    "seq": 200,
    "words": [
      "军舰",
      "舰队"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "锚",
    "pinyin": "máo",
    "grade": "G3下",
    "strokes": 13,
    "seq": 201,
    "words": [
      "铁锚",
      "抛锚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "瞭",
    "pinyin": "liǎo",
    "grade": "G3下",
    "strokes": 17,
    "seq": 202,
    "words": [
      "瞭望",
      "瞭望台"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "巡",
    "pinyin": "xún",
    "grade": "G3下",
    "strokes": 6,
    "seq": 203,
    "words": [
      "巡逻",
      "巡视"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "檀",
    "pinyin": "tán",
    "grade": "G3下",
    "strokes": 17,
    "seq": 204,
    "words": [
      "檀香",
      "檀木"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "猪",
    "pinyin": "zhū",
    "grade": "G3下",
    "strokes": 11,
    "seq": 205,
    "words": [
      "猪肉",
      "小猪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "盈",
    "pinyin": "yíng",
    "grade": "G3下",
    "strokes": 9,
    "seq": 206,
    "words": [
      "盈利",
      "充盈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "彤",
    "pinyin": "tóng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 207,
    "words": [
      "红彤彤",
      "彤云"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "跪",
    "pinyin": "guì",
    "grade": "G3下",
    "strokes": 13,
    "seq": 208,
    "words": [
      "下跪",
      "跪下"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "庙",
    "pinyin": "miào",
    "grade": "G3下",
    "strokes": 8,
    "seq": 209,
    "words": [
      "寺庙",
      "庙会"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "镇",
    "pinyin": "zhèn",
    "grade": "G3下",
    "strokes": 15,
    "seq": 210,
    "words": [
      "城镇",
      "镇压"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "揉",
    "pinyin": "róu",
    "grade": "G3下",
    "strokes": 12,
    "seq": 211,
    "words": [
      "揉搓",
      "揉面"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "偏",
    "pinyin": "piān",
    "grade": "G3下",
    "strokes": 11,
    "seq": 212,
    "words": [
      "偏旁",
      "偏向"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "闷",
    "pinyin": "mèn",
    "grade": "G3下",
    "strokes": 7,
    "seq": 213,
    "words": [
      "沉闷",
      "郁闷"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "mēn",
      "mèn"
    ],
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "蔓",
    "pinyin": "màn",
    "grade": "G3下",
    "strokes": 14,
    "seq": 214,
    "words": [
      "藤蔓",
      "蔓延"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "延",
    "pinyin": "yán",
    "grade": "G3下",
    "strokes": 6,
    "seq": 215,
    "words": [
      "蔓延",
      "延长"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "昏",
    "pinyin": "hūn",
    "grade": "G3下",
    "strokes": 8,
    "seq": 216,
    "words": [
      "昏暗",
      "黄昏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "汹",
    "pinyin": "xiōng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 217,
    "words": [
      "汹涌",
      "气势汹汹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "况",
    "pinyin": "kuàng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 218,
    "words": [
      "情况",
      "况且"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "报",
    "pinyin": "bào",
    "grade": "G3下",
    "strokes": 7,
    "seq": 219,
    "words": [
      "报纸",
      "报告"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "隆",
    "pinyin": "lóng",
    "grade": "G3下",
    "strokes": 11,
    "seq": 220,
    "words": [
      "隆重",
      "兴隆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "呈",
    "pinyin": "chéng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 221,
    "words": [
      "呈现",
      "呈交"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "蔚",
    "pinyin": "wèi",
    "grade": "G3下",
    "strokes": 14,
    "seq": 222,
    "words": [
      "蔚蓝",
      "蔚然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "雕",
    "pinyin": "diāo",
    "grade": "G3下",
    "strokes": 16,
    "seq": 223,
    "words": [
      "雕刻",
      "雕塑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "洼",
    "pinyin": "wā",
    "grade": "G3下",
    "strokes": 9,
    "seq": 224,
    "words": [
      "低洼",
      "洼地"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "烁",
    "pinyin": "shuò",
    "grade": "G3下",
    "strokes": 9,
    "seq": 225,
    "words": [
      "闪烁",
      "烁光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "蜡",
    "pinyin": "là",
    "grade": "G3下",
    "strokes": 14,
    "seq": 226,
    "words": [
      "蜡烛",
      "蜡笔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "烛",
    "pinyin": "zhú",
    "grade": "G3下",
    "strokes": 10,
    "seq": 227,
    "words": [
      "蜡烛",
      "烛光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "芒",
    "pinyin": "máng",
    "grade": "G3下",
    "strokes": 6,
    "seq": 228,
    "words": [
      "光芒",
      "锋芒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "略",
    "pinyin": "lüè",
    "grade": "G3下",
    "strokes": 11,
    "seq": 229,
    "words": [
      "策略",
      "忽略"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "劲",
    "pinyin": "jìng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 230,
    "words": [
      "刚劲",
      "劲敌"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jìn",
      "jìng"
    ],
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "柱",
    "pinyin": "zhù",
    "grade": "G3下",
    "strokes": 9,
    "seq": 231,
    "words": [
      "柱子",
      "圆柱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "剑",
    "pinyin": "jiàn",
    "grade": "G3下",
    "strokes": 9,
    "seq": 232,
    "words": [
      "宝剑",
      "刀剑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "缝",
    "pinyin": "fèng",
    "grade": "G3下",
    "strokes": 13,
    "seq": 233,
    "words": [
      "裂缝",
      "门缝"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "féng",
      "fèng"
    ],
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "箱",
    "pinyin": "xiāng",
    "grade": "G3下",
    "strokes": 15,
    "seq": 234,
    "words": [
      "箱子",
      "木箱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "夸",
    "pinyin": "kuā",
    "grade": "G3下",
    "strokes": 6,
    "seq": 235,
    "words": [
      "夸奖",
      "夸大"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "奖",
    "pinyin": "jiǎng",
    "grade": "G3下",
    "strokes": 9,
    "seq": 236,
    "words": [
      "奖励",
      "奖金"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "承",
    "pinyin": "chéng",
    "grade": "G3下",
    "strokes": 8,
    "seq": 237,
    "words": [
      "承担",
      "承认"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "夹",
    "pinyin": "jiá",
    "grade": "G3下",
    "strokes": 6,
    "seq": 238,
    "words": [
      "夹袄",
      "夹衣"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiā",
      "jiá"
    ],
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "袖",
    "pinyin": "xiù",
    "grade": "G3下",
    "strokes": 10,
    "seq": 239,
    "words": [
      "袖子",
      "衣袖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "衬",
    "pinyin": "chèn",
    "grade": "G3下",
    "strokes": 8,
    "seq": 240,
    "words": [
      "衬衫",
      "衬托"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "衫",
    "pinyin": "shān",
    "grade": "G3下",
    "strokes": 8,
    "seq": 241,
    "words": [
      "衬衫",
      "汗衫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "负",
    "pinyin": "fù",
    "grade": "G3下",
    "strokes": 6,
    "seq": 242,
    "words": [
      "负责",
      "负担"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "责",
    "pinyin": "zé",
    "grade": "G3下",
    "strokes": 8,
    "seq": 243,
    "words": [
      "责任",
      "负责"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "讶",
    "pinyin": "yà",
    "grade": "G3下",
    "strokes": 6,
    "seq": 244,
    "words": [
      "惊讶",
      "讶然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "恼",
    "pinyin": "nǎo",
    "grade": "G3下",
    "strokes": 9,
    "seq": 245,
    "words": [
      "烦恼",
      "恼怒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "脊",
    "pinyin": "jí",
    "grade": "G3下",
    "strokes": 10,
    "seq": 246,
    "words": [
      "脊背",
      "脊椎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "贼",
    "pinyin": "zéi",
    "grade": "G3下",
    "strokes": 10,
    "seq": 247,
    "words": [
      "贼人",
      "大贼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "莫",
    "pinyin": "mò",
    "grade": "G3下",
    "strokes": 10,
    "seq": 248,
    "words": [
      "莫非",
      "莫名其妙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "晕",
    "pinyin": "yūn",
    "grade": "G3下",
    "strokes": 10,
    "seq": 249,
    "words": [
      "头晕",
      "晕倒"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第26课",
    "pronunciations": [
      "yūn",
      "yùn"
    ]
  },
  {
    "char": "颠",
    "pinyin": "diān",
    "grade": "G3下",
    "strokes": 16,
    "seq": 250,
    "words": [
      "颠簸",
      "颠倒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "歪",
    "pinyin": "wāi",
    "grade": "G3下",
    "strokes": 9,
    "seq": 251,
    "words": [
      "歪斜",
      "歪曲"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "胶",
    "pinyin": "jiāo",
    "grade": "G3下",
    "strokes": 10,
    "seq": 252,
    "words": [
      "胶水",
      "乳胶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "旋",
    "pinyin": "xuàn",
    "grade": "G3下",
    "strokes": 11,
    "seq": 253,
    "words": [
      "旋风",
      "旋涡"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xuán",
      "xuàn"
    ],
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "纵",
    "pinyin": "zòng",
    "grade": "G3下",
    "strokes": 7,
    "seq": 254,
    "words": [
      "放纵",
      "纵然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "嫌",
    "pinyin": "xián",
    "grade": "G3下",
    "strokes": 13,
    "seq": 255,
    "words": [
      "嫌弃",
      "嫌疑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "核",
    "pinyin": "hé",
    "grade": "G3下",
    "strokes": 10,
    "seq": 256,
    "words": [
      "核桃",
      "核心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "妻",
    "pinyin": "qī",
    "grade": "G3下",
    "strokes": 8,
    "seq": 257,
    "words": [
      "妻子",
      "夫妻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "爹",
    "pinyin": "diē",
    "grade": "G3下",
    "strokes": 10,
    "seq": 258,
    "words": [
      "爹娘",
      "爹妈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "犁",
    "pinyin": "lí",
    "grade": "G3下",
    "strokes": 11,
    "seq": 259,
    "words": [
      "犁地",
      "犁田"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "聪",
    "pinyin": "cōng",
    "grade": "G3下",
    "strokes": 15,
    "seq": 260,
    "words": [
      "聪明",
      "聪慧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "旱",
    "pinyin": "hàn",
    "grade": "G3下",
    "strokes": 7,
    "seq": 261,
    "words": [
      "干旱",
      "旱灾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "纳",
    "pinyin": "nà",
    "grade": "G3下",
    "strokes": 7,
    "seq": 262,
    "words": [
      "接纳",
      "容纳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "搜",
    "pinyin": "sōu",
    "grade": "G3下",
    "strokes": 12,
    "seq": 263,
    "words": [
      "搜索",
      "搜查"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "折",
    "pinyin": "shé",
    "grade": "G3下",
    "strokes": 7,
    "seq": 264,
    "words": [
      "折本",
      "棍子折了"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhé",
      "shé",
      "zhē"
    ],
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "困",
    "pinyin": "kùn",
    "grade": "G3下",
    "strokes": 7,
    "seq": 265,
    "words": [
      "困难",
      "困住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "岂",
    "pinyin": "qǐ",
    "grade": "G3下",
    "strokes": 6,
    "seq": 266,
    "words": [
      "岂不",
      "岂有此理"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "涨",
    "pinyin": "zhàng",
    "grade": "G3下",
    "strokes": 10,
    "seq": 267,
    "words": [
      "头昏脑涨",
      "涨红脸"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhǎng",
      "zhàng"
    ],
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "咳",
    "pinyin": "ké",
    "grade": "G3下",
    "strokes": 9,
    "seq": 268,
    "words": [
      "咳嗽",
      "咳喘"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "嗽",
    "pinyin": "sòu",
    "grade": "G3下",
    "strokes": 14,
    "seq": 269,
    "words": [
      "咳嗽",
      "嗽口"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "唠",
    "pinyin": "láo",
    "grade": "G3下",
    "strokes": 10,
    "seq": 270,
    "words": [
      "唠叨",
      "唠嗑"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "叨",
    "pinyin": "dāo",
    "grade": "G3下",
    "strokes": 5,
    "seq": 271,
    "words": [
      "唠叨",
      "叨扰"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "吆",
    "pinyin": "yāo",
    "grade": "G3下",
    "strokes": 6,
    "seq": 272,
    "words": [
      "吆喝",
      "吆声"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "讽",
    "pinyin": "fěng",
    "grade": "G3下",
    "strokes": 6,
    "seq": 273,
    "words": [
      "讽刺",
      "嘲讽"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "诫",
    "pinyin": "jiè",
    "grade": "G3下",
    "strokes": 9,
    "seq": 274,
    "words": [
      "告诫",
      "劝诫"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "辩",
    "pinyin": "biàn",
    "grade": "G3下",
    "strokes": 16,
    "seq": 275,
    "words": [
      "辩论",
      "辩解"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "盐",
    "pinyin": "yán",
    "grade": "G4上",
    "strokes": 10,
    "seq": 1,
    "words": [
      "食盐",
      "盐水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "薄",
    "pinyin": "báo",
    "grade": "G4上",
    "strokes": 16,
    "seq": 2,
    "words": [
      "薄饼",
      "薄片"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bó",
      "báo"
    ],
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "屹",
    "pinyin": "yì",
    "grade": "G4上",
    "strokes": 6,
    "seq": 3,
    "words": [
      "屹立",
      "屹然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "鼎",
    "pinyin": "dǐng",
    "grade": "G4上",
    "strokes": 12,
    "seq": 5,
    "words": [
      "鼎力",
      "鼎盛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "沸",
    "pinyin": "fèi",
    "grade": "G4上",
    "strokes": 8,
    "seq": 6,
    "words": [
      "沸腾",
      "沸水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "浩",
    "pinyin": "hào",
    "grade": "G4上",
    "strokes": 10,
    "seq": 8,
    "words": [
      "浩大",
      "浩瀚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "崩",
    "pinyin": "bēng",
    "grade": "G4上",
    "strokes": 11,
    "seq": 9,
    "words": [
      "崩溃",
      "崩塌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "霎",
    "pinyin": "shà",
    "grade": "G4上",
    "strokes": 16,
    "seq": 11,
    "words": [
      "霎时",
      "一霎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "余",
    "pinyin": "yú",
    "grade": "G4上",
    "strokes": 7,
    "seq": 12,
    "words": [
      "多余",
      "其余"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "鹅",
    "pinyin": "é",
    "grade": "G4上",
    "strokes": 12,
    "seq": 14,
    "words": [
      "鹅毛",
      "天鹅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "跃",
    "pinyin": "yuè",
    "grade": "G4上",
    "strokes": 11,
    "seq": 17,
    "words": [
      "跳跃",
      "飞跃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "穗",
    "pinyin": "suì",
    "grade": "G4上",
    "strokes": 17,
    "seq": 18,
    "words": [
      "稻穗",
      "麦穗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "镀",
    "pinyin": "dù",
    "grade": "G4上",
    "strokes": 14,
    "seq": 19,
    "words": [
      "镀金",
      "电镀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "埂",
    "pinyin": "gěng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 20,
    "words": [
      "田埂",
      "土埂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "巢",
    "pinyin": "cháo",
    "grade": "G4上",
    "strokes": 11,
    "seq": 22,
    "words": [
      "鸟巢",
      "巢穴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "苇",
    "pinyin": "wěi",
    "grade": "G4上",
    "strokes": 7,
    "seq": 23,
    "words": [
      "芦苇",
      "苇叶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "罗",
    "pinyin": "luó",
    "grade": "G4上",
    "strokes": 8,
    "seq": 24,
    "words": [
      "罗网",
      "天罗地网"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "霸",
    "pinyin": "bà",
    "grade": "G4上",
    "strokes": 21,
    "seq": 25,
    "words": [
      "霸占",
      "霸道"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "昧",
    "pinyin": "mèi",
    "grade": "G4上",
    "strokes": 9,
    "seq": 27,
    "words": [
      "暧昧",
      "愚昧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "坠",
    "pinyin": "zhuì",
    "grade": "G4上",
    "strokes": 7,
    "seq": 28,
    "words": [
      "坠落",
      "下坠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "豌",
    "pinyin": "wān",
    "grade": "G4上",
    "strokes": 15,
    "seq": 30,
    "words": [
      "豌豆",
      "豌豆苗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "僵",
    "pinyin": "jiāng",
    "grade": "G4上",
    "strokes": 15,
    "seq": 31,
    "words": [
      "僵硬",
      "僵尸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "预",
    "pinyin": "yù",
    "grade": "G4上",
    "strokes": 10,
    "seq": 32,
    "words": [
      "预习",
      "预备"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "揭",
    "pinyin": "jiē",
    "grade": "G4上",
    "strokes": 12,
    "seq": 33,
    "words": [
      "揭开",
      "揭示"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "囚",
    "pinyin": "qiú",
    "grade": "G4上",
    "strokes": 5,
    "seq": 35,
    "words": [
      "囚犯",
      "囚禁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "框",
    "pinyin": "kuāng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 36,
    "words": [
      "框架",
      "画框"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "溢",
    "pinyin": "yì",
    "grade": "G4上",
    "strokes": 13,
    "seq": 37,
    "words": [
      "溢出",
      "洋溢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "蝙",
    "pinyin": "biān",
    "grade": "G4上",
    "strokes": 15,
    "seq": 38,
    "words": [
      "蝙蝠",
      "蝙蝠侠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "蝠",
    "pinyin": "fú",
    "grade": "G4上",
    "strokes": 15,
    "seq": 39,
    "words": [
      "蝙蝠",
      "蝙蝠洞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "锐",
    "pinyin": "ruì",
    "grade": "G4上",
    "strokes": 12,
    "seq": 41,
    "words": [
      "尖锐",
      "锐利"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "铛",
    "pinyin": "dāng",
    "grade": "G4上",
    "strokes": 11,
    "seq": 43,
    "words": [
      "铃铛",
      "饼铛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "蝇",
    "pinyin": "yíng",
    "grade": "G4上",
    "strokes": 14,
    "seq": 44,
    "words": [
      "苍蝇",
      "牛蝇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "障",
    "pinyin": "zhàng",
    "grade": "G4上",
    "strokes": 13,
    "seq": 46,
    "words": [
      "障碍",
      "保障"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "碍",
    "pinyin": "ài",
    "grade": "G4上",
    "strokes": 13,
    "seq": 47,
    "words": [
      "妨碍",
      "阻碍"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "荧",
    "pinyin": "yíng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 48,
    "words": [
      "荧光",
      "荧幕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "屏",
    "pinyin": "bǐng",
    "grade": "G4上",
    "strokes": 9,
    "seq": 49,
    "words": [
      "屏息",
      "屏气"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第6课",
    "pronunciations": [
      "píng",
      "bǐng"
    ]
  },
  {
    "char": "纪",
    "pinyin": "jǐ",
    "grade": "G4上",
    "strokes": 6,
    "seq": 51,
    "words": [
      "姓纪",
      "纪昌"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jì",
      "jǐ"
    ],
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "获",
    "pinyin": "huò",
    "grade": "G4上",
    "strokes": 10,
    "seq": 52,
    "words": [
      "获得",
      "收获"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "赖",
    "pinyin": "lài",
    "grade": "G4上",
    "strokes": 13,
    "seq": 53,
    "words": [
      "依赖",
      "无赖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "潜",
    "pinyin": "qián",
    "grade": "G4上",
    "strokes": 15,
    "seq": 54,
    "words": [
      "潜水",
      "潜力"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "亿",
    "pinyin": "yì",
    "grade": "G4上",
    "strokes": 3,
    "seq": 55,
    "words": [
      "亿万",
      "亿万元"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "索",
    "pinyin": "suǒ",
    "grade": "G4上",
    "strokes": 10,
    "seq": 56,
    "words": [
      "搜索",
      "探索"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "舶",
    "pinyin": "bó",
    "grade": "G4上",
    "strokes": 11,
    "seq": 58,
    "words": [
      "船舶",
      "舶来品"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "质",
    "pinyin": "zhì",
    "grade": "G4上",
    "strokes": 8,
    "seq": 59,
    "words": [
      "质量",
      "品质"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "避",
    "pinyin": "bì",
    "grade": "G4上",
    "strokes": 16,
    "seq": 61,
    "words": [
      "躲避",
      "避开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "撼",
    "pinyin": "hàn",
    "grade": "G4上",
    "strokes": 16,
    "seq": 62,
    "words": [
      "震撼",
      "撼动"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "喧",
    "pinyin": "xuān",
    "grade": "G4上",
    "strokes": 12,
    "seq": 63,
    "words": [
      "喧闹",
      "喧哗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "雀",
    "pinyin": "qiǎo",
    "grade": "G4上",
    "strokes": 11,
    "seq": 64,
    "words": [
      "家雀儿",
      "雀盲眼"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "què",
      "qiǎo"
    ],
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "檐",
    "pinyin": "yán",
    "grade": "G4上",
    "strokes": 17,
    "seq": 65,
    "words": [
      "屋檐",
      "房檐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "驻",
    "pinyin": "zhù",
    "grade": "G4上",
    "strokes": 8,
    "seq": 66,
    "words": [
      "驻扎",
      "驻守"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "钞",
    "pinyin": "chāo",
    "grade": "G4上",
    "strokes": 9,
    "seq": 67,
    "words": [
      "钞票",
      "现钞"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "赌",
    "pinyin": "dǔ",
    "grade": "G4上",
    "strokes": 12,
    "seq": 69,
    "words": [
      "赌博",
      "赌气"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "媒",
    "pinyin": "méi",
    "grade": "G4上",
    "strokes": 12,
    "seq": 70,
    "words": [
      "媒体",
      "媒人"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "氛",
    "pinyin": "fēn",
    "grade": "G4上",
    "strokes": 8,
    "seq": 71,
    "words": [
      "气氛",
      "氛围"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "账",
    "pinyin": "zhàng",
    "grade": "G4上",
    "strokes": 8,
    "seq": 72,
    "words": [
      "账本",
      "算账"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "樟",
    "pinyin": "zhāng",
    "grade": "G4上",
    "strokes": 15,
    "seq": 74,
    "words": [
      "樟树",
      "香樟"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "暮",
    "pinyin": "mù",
    "grade": "G4上",
    "strokes": 14,
    "seq": 78,
    "words": [
      "暮色",
      "日暮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "瑟",
    "pinyin": "sè",
    "grade": "G4上",
    "strokes": 13,
    "seq": 79,
    "words": [
      "瑟瑟",
      "萧瑟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "缘",
    "pinyin": "yuán",
    "grade": "G4上",
    "strokes": 12,
    "seq": 80,
    "words": [
      "缘分",
      "缘故"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "降",
    "pinyin": "xiáng",
    "grade": "G4上",
    "strokes": 8,
    "seq": 81,
    "words": [
      "投降",
      "降服"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiàng",
      "xiáng"
    ],
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "骚",
    "pinyin": "sāo",
    "grade": "G4上",
    "strokes": 12,
    "seq": 82,
    "words": [
      "骚动",
      "风骚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "逊",
    "pinyin": "xùn",
    "grade": "G4上",
    "strokes": 9,
    "seq": 83,
    "words": [
      "逊色",
      "谦逊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "输",
    "pinyin": "shū",
    "grade": "G4上",
    "strokes": 13,
    "seq": 84,
    "words": [
      "输赢",
      "输出"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "柄",
    "pinyin": "bǐng",
    "grade": "G4上",
    "strokes": 9,
    "seq": 86,
    "words": [
      "叶柄",
      "把柄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "蜗",
    "pinyin": "wō",
    "grade": "G4上",
    "strokes": 13,
    "seq": 87,
    "words": [
      "蜗牛",
      "蜗居"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "曲",
    "pinyin": "qū",
    "grade": "G4上",
    "strokes": 6,
    "seq": 88,
    "words": [
      "弯曲",
      "曲折"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "qǔ",
      "qū"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "萎",
    "pinyin": "wēi",
    "grade": "G4上",
    "strokes": 11,
    "seq": 89,
    "words": [
      "萎缩",
      "枯萎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "宅",
    "pinyin": "zhái",
    "grade": "G4上",
    "strokes": 6,
    "seq": 90,
    "words": [
      "住宅",
      "宅子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "慎",
    "pinyin": "shèn",
    "grade": "G4上",
    "strokes": 13,
    "seq": 93,
    "words": [
      "慎重",
      "谨慎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "址",
    "pinyin": "zhǐ",
    "grade": "G4上",
    "strokes": 7,
    "seq": 94,
    "words": [
      "地址",
      "遗址"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "倾",
    "pinyin": "qīng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 98,
    "words": [
      "倾斜",
      "倾倒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "骤",
    "pinyin": "zhòu",
    "grade": "G4上",
    "strokes": 17,
    "seq": 99,
    "words": [
      "骤然",
      "急骤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "置",
    "pinyin": "zhì",
    "grade": "G4上",
    "strokes": 13,
    "seq": 100,
    "words": [
      "放置",
      "位置"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "抛",
    "pinyin": "pāo",
    "grade": "G4上",
    "strokes": 7,
    "seq": 101,
    "words": [
      "抛弃",
      "抛球"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "劈",
    "pinyin": "pī",
    "grade": "G4上",
    "strokes": 15,
    "seq": 102,
    "words": [
      "劈开",
      "劈柴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "缓",
    "pinyin": "huǎn",
    "grade": "G4上",
    "strokes": 12,
    "seq": 103,
    "words": [
      "缓慢",
      "缓和"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "浊",
    "pinyin": "zhuó",
    "grade": "G4上",
    "strokes": 9,
    "seq": 104,
    "words": [
      "浑浊",
      "浊水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "丈",
    "pinyin": "zhàng",
    "grade": "G4上",
    "strokes": 3,
    "seq": 105,
    "words": [
      "丈夫",
      "一丈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "肢",
    "pinyin": "zhī",
    "grade": "G4上",
    "strokes": 8,
    "seq": 107,
    "words": [
      "四肢",
      "肢体"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "躯",
    "pinyin": "qū",
    "grade": "G4上",
    "strokes": 11,
    "seq": 108,
    "words": [
      "躯体",
      "身躯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "液",
    "pinyin": "yè",
    "grade": "G4上",
    "strokes": 11,
    "seq": 109,
    "words": [
      "液体",
      "血液"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "曰",
    "pinyin": "yuē",
    "grade": "G4上",
    "strokes": 4,
    "seq": 111,
    "words": [
      "子曰",
      "名曰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "溺",
    "pinyin": "nì",
    "grade": "G4上",
    "strokes": 13,
    "seq": 112,
    "words": [
      "溺水",
      "沉溺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "斯",
    "pinyin": "sī",
    "grade": "G4上",
    "strokes": 12,
    "seq": 114,
    "words": [
      "斯文",
      "拉斯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "惨",
    "pinyin": "cǎn",
    "grade": "G4上",
    "strokes": 11,
    "seq": 115,
    "words": [
      "悲惨",
      "惨痛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "盗",
    "pinyin": "dào",
    "grade": "G4上",
    "strokes": 11,
    "seq": 116,
    "words": [
      "盗贼",
      "盗窃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "驰",
    "pinyin": "chí",
    "grade": "G4上",
    "strokes": 6,
    "seq": 117,
    "words": [
      "奔驰",
      "驰骋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "恕",
    "pinyin": "shù",
    "grade": "G4上",
    "strokes": 10,
    "seq": 118,
    "words": [
      "宽恕",
      "恕罪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "押",
    "pinyin": "yā",
    "grade": "G4上",
    "strokes": 8,
    "seq": 119,
    "words": [
      "押金",
      "押送"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "锁",
    "pinyin": "suǒ",
    "grade": "G4上",
    "strokes": 12,
    "seq": 120,
    "words": [
      "锁住",
      "上锁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "遭",
    "pinyin": "zāo",
    "grade": "G4上",
    "strokes": 14,
    "seq": 121,
    "words": [
      "遭遇",
      "遭受"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "恶",
    "pinyin": "wù",
    "grade": "G4上",
    "strokes": 10,
    "seq": 122,
    "words": [
      "厌恶",
      "可恶"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第14课",
    "pronunciations": [
      "è",
      "wù",
      "ě"
    ]
  },
  {
    "char": "脏",
    "pinyin": "zāng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 123,
    "words": [
      "肮脏",
      "脏东西"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zàng",
      "zāng"
    ],
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "愤",
    "pinyin": "fèn",
    "grade": "G4上",
    "strokes": 12,
    "seq": 124,
    "words": [
      "愤怒",
      "气愤"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "砸",
    "pinyin": "zá",
    "grade": "G4上",
    "strokes": 10,
    "seq": 125,
    "words": [
      "砸碎",
      "砸坏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "措",
    "pinyin": "cuò",
    "grade": "G4上",
    "strokes": 11,
    "seq": 127,
    "words": [
      "措施",
      "措辞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "混",
    "pinyin": "hùn",
    "grade": "G4上",
    "strokes": 11,
    "seq": 128,
    "words": [
      "混乱",
      "混浊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "熄",
    "pinyin": "xī",
    "grade": "G4上",
    "strokes": 14,
    "seq": 130,
    "words": [
      "熄灭",
      "熄火"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "浆",
    "pinyin": "jiāng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 131,
    "words": [
      "豆浆",
      "泥浆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "塌",
    "pinyin": "tā",
    "grade": "G4上",
    "strokes": 13,
    "seq": 132,
    "words": [
      "倒塌",
      "塌方"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "颂",
    "pinyin": "sòng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 134,
    "words": [
      "颂扬",
      "歌颂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "圃",
    "pinyin": "pǔ",
    "grade": "G4上",
    "strokes": 10,
    "seq": 136,
    "words": [
      "苗圃",
      "花圃"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "卉",
    "pinyin": "huì",
    "grade": "G4上",
    "strokes": 5,
    "seq": 137,
    "words": [
      "花卉",
      "奇花异卉"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "蕾",
    "pinyin": "lěi",
    "grade": "G4上",
    "strokes": 16,
    "seq": 138,
    "words": [
      "花蕾",
      "蓓蕾"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "蕊",
    "pinyin": "ruǐ",
    "grade": "G4上",
    "strokes": 15,
    "seq": 139,
    "words": [
      "花蕊",
      "雄蕊"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "玫",
    "pinyin": "méi",
    "grade": "G4上",
    "strokes": 8,
    "seq": 140,
    "words": [
      "玫瑰",
      "玫瑰花"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "茉",
    "pinyin": "mò",
    "grade": "G4上",
    "strokes": 8,
    "seq": 141,
    "words": [
      "茉莉",
      "茉莉花"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "莉",
    "pinyin": "lì",
    "grade": "G4上",
    "strokes": 10,
    "seq": 142,
    "words": [
      "茉莉",
      "莉花"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "牡",
    "pinyin": "mǔ",
    "grade": "G4上",
    "strokes": 7,
    "seq": 143,
    "words": [
      "牡丹",
      "牡丹花"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "丹",
    "pinyin": "dān",
    "grade": "G4上",
    "strokes": 4,
    "seq": 144,
    "words": [
      "牡丹",
      "丹心"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "棠",
    "pinyin": "táng",
    "grade": "G4上",
    "strokes": 12,
    "seq": 145,
    "words": [
      "海棠",
      "棠梨"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "嗅",
    "pinyin": "xiù",
    "grade": "G4上",
    "strokes": 13,
    "seq": 146,
    "words": [
      "嗅觉",
      "嗅到"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "奈",
    "pinyin": "nài",
    "grade": "G4上",
    "strokes": 8,
    "seq": 147,
    "words": [
      "无奈",
      "奈何"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "拯",
    "pinyin": "zhěng",
    "grade": "G4上",
    "strokes": 9,
    "seq": 148,
    "words": [
      "拯救",
      "拯民"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "嘶",
    "pinyin": "sī",
    "grade": "G4上",
    "strokes": 15,
    "seq": 149,
    "words": [
      "嘶哑",
      "马嘶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "哑",
    "pinyin": "yǎ",
    "grade": "G4上",
    "strokes": 9,
    "seq": 150,
    "words": [
      "哑巴",
      "沙哑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "庞",
    "pinyin": "páng",
    "grade": "G4上",
    "strokes": 8,
    "seq": 151,
    "words": [
      "庞大",
      "庞然大物"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "链",
    "pinyin": "liàn",
    "grade": "G4上",
    "strokes": 12,
    "seq": 153,
    "words": [
      "链条",
      "铁链"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "攀",
    "pinyin": "pān",
    "grade": "G4上",
    "strokes": 19,
    "seq": 154,
    "words": [
      "攀登",
      "攀爬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "辫",
    "pinyin": "biàn",
    "grade": "G4上",
    "strokes": 17,
    "seq": 156,
    "words": [
      "辫子",
      "小辫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "呵",
    "pinyin": "hē",
    "grade": "G4上",
    "strokes": 8,
    "seq": 157,
    "words": [
      "呵斥",
      "呵气"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第17课",
    "pronunciations": [
      "hē",
      "a"
    ]
  },
  {
    "char": "谓",
    "pinyin": "wèi",
    "grade": "G4上",
    "strokes": 11,
    "seq": 158,
    "words": [
      "所谓",
      "称谓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "拳",
    "pinyin": "quán",
    "grade": "G4上",
    "strokes": 10,
    "seq": 159,
    "words": [
      "拳头",
      "拳打"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "捶",
    "pinyin": "chuí",
    "grade": "G4上",
    "strokes": 11,
    "seq": 160,
    "words": [
      "捶打",
      "捶背"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "顽",
    "pinyin": "wán",
    "grade": "G4上",
    "strokes": 10,
    "seq": 161,
    "words": [
      "顽皮",
      "顽固"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "吁",
    "pinyin": "yù",
    "grade": "G4上",
    "strokes": 6,
    "seq": 162,
    "words": [
      "呼吁",
      "吁请"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xū",
      "yū",
      "yù"
    ],
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "襟",
    "pinyin": "jīn",
    "grade": "G4上",
    "strokes": 18,
    "seq": 163,
    "words": [
      "衣襟",
      "胸襟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "膊",
    "pinyin": "bó",
    "grade": "G4上",
    "strokes": 14,
    "seq": 164,
    "words": [
      "胳膊",
      "赤膊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "瓶",
    "pinyin": "píng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 165,
    "words": [
      "瓶子",
      "花瓶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "怖",
    "pinyin": "bù",
    "grade": "G4上",
    "strokes": 8,
    "seq": 166,
    "words": [
      "恐怖",
      "可怖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "欺",
    "pinyin": "qī",
    "grade": "G4上",
    "strokes": 12,
    "seq": 168,
    "words": [
      "欺负",
      "欺骗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "掐",
    "pinyin": "qiā",
    "grade": "G4上",
    "strokes": 11,
    "seq": 169,
    "words": [
      "掐住",
      "掐算"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "囊",
    "pinyin": "náng",
    "grade": "G4上",
    "strokes": 22,
    "seq": 170,
    "words": [
      "皮囊",
      "囊肿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "露",
    "pinyin": "lòu",
    "grade": "G4上",
    "strokes": 21,
    "seq": 171,
    "words": [
      "露面",
      "露头"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lù",
      "lòu"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "羡",
    "pinyin": "xiàn",
    "grade": "G4上",
    "strokes": 12,
    "seq": 172,
    "words": [
      "羡慕",
      "羡煞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "殷",
    "pinyin": "yīn",
    "grade": "G4上",
    "strokes": 10,
    "seq": 174,
    "words": [
      "殷勤",
      "殷实"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "盔",
    "pinyin": "kuī",
    "grade": "G4上",
    "strokes": 11,
    "seq": 175,
    "words": [
      "头盔",
      "钢盔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "撇",
    "pinyin": "piē",
    "grade": "G4上",
    "strokes": 14,
    "seq": 176,
    "words": [
      "撇开",
      "撇嘴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "啊",
    "pinyin": "ǎ",
    "grade": "G4上",
    "strokes": 10,
    "seq": 177,
    "words": [
      "啊？怎么回事儿",
      "啊？真的吗"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "a",
      "á",
      "ǎ"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "霉",
    "pinyin": "méi",
    "grade": "G4上",
    "strokes": 15,
    "seq": 178,
    "words": [
      "发霉",
      "倒霉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "亏",
    "pinyin": "kuī",
    "grade": "G4上",
    "strokes": 3,
    "seq": 179,
    "words": [
      "吃亏",
      "亏本"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "哄",
    "pinyin": "hǒng",
    "grade": "G4上",
    "strokes": 9,
    "seq": 180,
    "words": [
      "哄骗",
      "哄孩子"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hǒng",
      "hōng",
      "hòng"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "拙",
    "pinyin": "zhuō",
    "grade": "G4上",
    "strokes": 8,
    "seq": 181,
    "words": [
      "笨拙",
      "拙劣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "钉",
    "pinyin": "dìng",
    "grade": "G4上",
    "strokes": 7,
    "seq": 183,
    "words": [
      "钉住",
      "钉马掌"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dīng",
      "dìng"
    ],
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "兵",
    "pinyin": "bīng",
    "grade": "G4上",
    "strokes": 7,
    "seq": 185,
    "words": [
      "士兵",
      "兵器"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "帅",
    "pinyin": "shuài",
    "grade": "G4上",
    "strokes": 5,
    "seq": 188,
    "words": [
      "元帅",
      "帅气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "彻",
    "pinyin": "chè",
    "grade": "G4上",
    "strokes": 7,
    "seq": 189,
    "words": [
      "彻底",
      "贯彻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "溃",
    "pinyin": "kuì",
    "grade": "G4上",
    "strokes": 12,
    "seq": 190,
    "words": [
      "崩溃",
      "溃败"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "誉",
    "pinyin": "yù",
    "grade": "G4上",
    "strokes": 13,
    "seq": 191,
    "words": [
      "荣誉",
      "名誉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "豪",
    "pinyin": "háo",
    "grade": "G4上",
    "strokes": 14,
    "seq": 193,
    "words": [
      "豪爽",
      "豪华"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "韭",
    "pinyin": "jiǔ",
    "grade": "G4上",
    "strokes": 9,
    "seq": 194,
    "words": [
      "韭菜",
      "韭黄"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "芹",
    "pinyin": "qín",
    "grade": "G4上",
    "strokes": 7,
    "seq": 195,
    "words": [
      "芹菜",
      "水芹"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "蒜",
    "pinyin": "suàn",
    "grade": "G4上",
    "strokes": 13,
    "seq": 196,
    "words": [
      "大蒜",
      "蒜头"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "椒",
    "pinyin": "jiāo",
    "grade": "G4上",
    "strokes": 12,
    "seq": 197,
    "words": [
      "辣椒",
      "花椒"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "藕",
    "pinyin": "ǒu",
    "grade": "G4上",
    "strokes": 18,
    "seq": 198,
    "words": [
      "莲藕",
      "藕粉"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "薯",
    "pinyin": "shǔ",
    "grade": "G4上",
    "strokes": 16,
    "seq": 199,
    "words": [
      "红薯",
      "薯条"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "芋",
    "pinyin": "yù",
    "grade": "G4上",
    "strokes": 6,
    "seq": 200,
    "words": [
      "芋头",
      "芋艿"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "塞",
    "pinyin": "sāi",
    "grade": "G4上",
    "strokes": 13,
    "seq": 201,
    "words": [
      "塞住",
      "瓶塞"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第21课",
    "pronunciations": [
      "sāi",
      "sài"
    ]
  },
  {
    "char": "秦",
    "pinyin": "qín",
    "grade": "G4上",
    "strokes": 10,
    "seq": 202,
    "words": [
      "秦朝",
      "秦始皇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "征",
    "pinyin": "zhēng",
    "grade": "G4上",
    "strokes": 8,
    "seq": 203,
    "words": [
      "征兵",
      "长征"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "将",
    "pinyin": "jiàng",
    "grade": "G4上",
    "strokes": 9,
    "seq": 204,
    "words": [
      "将领",
      "大将"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiāng",
      "jiàng"
    ],
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "杰",
    "pinyin": "jié",
    "grade": "G4上",
    "strokes": 8,
    "seq": 205,
    "words": [
      "杰出",
      "豪杰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "崛",
    "pinyin": "jué",
    "grade": "G4上",
    "strokes": 11,
    "seq": 206,
    "words": [
      "崛起",
      "崛立"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "范",
    "pinyin": "fàn",
    "grade": "G4上",
    "strokes": 9,
    "seq": 207,
    "words": [
      "模范",
      "示范"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "魏",
    "pinyin": "wèi",
    "grade": "G4上",
    "strokes": 17,
    "seq": 208,
    "words": [
      "魏国",
      "魏晋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "晰",
    "pinyin": "xī",
    "grade": "G4上",
    "strokes": 12,
    "seq": 209,
    "words": [
      "清晰",
      "明晰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "效",
    "pinyin": "xiào",
    "grade": "G4上",
    "strokes": 10,
    "seq": 210,
    "words": [
      "效果",
      "效率"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "淮",
    "pinyin": "huái",
    "grade": "G4上",
    "strokes": 11,
    "seq": 211,
    "words": [
      "淮河",
      "淮南"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "惑",
    "pinyin": "huò",
    "grade": "G4上",
    "strokes": 12,
    "seq": 212,
    "words": [
      "迷惑",
      "疑惑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "惩",
    "pinyin": "chéng",
    "grade": "G4上",
    "strokes": 12,
    "seq": 213,
    "words": [
      "惩罚",
      "惩治"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "斥",
    "pinyin": "chì",
    "grade": "G4上",
    "strokes": 5,
    "seq": 215,
    "words": [
      "斥责",
      "排斥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "蓄",
    "pinyin": "xù",
    "grade": "G4上",
    "strokes": 13,
    "seq": 217,
    "words": [
      "储蓄",
      "蓄水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "迫",
    "pinyin": "pò",
    "grade": "G4上",
    "strokes": 8,
    "seq": 218,
    "words": [
      "强迫",
      "迫不得已"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "租",
    "pinyin": "zū",
    "grade": "G4上",
    "strokes": 10,
    "seq": 219,
    "words": [
      "租房",
      "租金"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "纠",
    "pinyin": "jiū",
    "grade": "G4上",
    "strokes": 5,
    "seq": 220,
    "words": [
      "纠正",
      "纠纷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "缠",
    "pinyin": "chán",
    "grade": "G4上",
    "strokes": 13,
    "seq": 221,
    "words": [
      "纠缠",
      "缠绵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "邀",
    "pinyin": "yāo",
    "grade": "G4上",
    "strokes": 16,
    "seq": 222,
    "words": [
      "邀请",
      "受邀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "拒",
    "pinyin": "jù",
    "grade": "G4上",
    "strokes": 7,
    "seq": 225,
    "words": [
      "拒绝",
      "抗拒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "宁",
    "pinyin": "nìng",
    "grade": "G4上",
    "strokes": 5,
    "seq": 228,
    "words": [
      "宁可",
      "宁死不屈"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "níng",
      "nìng"
    ],
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "要",
    "pinyin": "yāo",
    "grade": "G4上",
    "strokes": 9,
    "seq": 229,
    "words": [
      "要求",
      "要挟"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "yào",
      "yāo"
    ],
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "妄",
    "pinyin": "wàng",
    "grade": "G4上",
    "strokes": 6,
    "seq": 230,
    "words": [
      "妄想",
      "狂妄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "昔",
    "pinyin": "xī",
    "grade": "G4上",
    "strokes": 8,
    "seq": 232,
    "words": [
      "昔日",
      "今昔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "茅",
    "pinyin": "máo",
    "grade": "G4上",
    "strokes": 8,
    "seq": 233,
    "words": [
      "茅草",
      "茅屋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "炕",
    "pinyin": "kàng",
    "grade": "G4上",
    "strokes": 8,
    "seq": 234,
    "words": [
      "火炕",
      "炕头"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "旦",
    "pinyin": "dàn",
    "grade": "G4上",
    "strokes": 5,
    "seq": 235,
    "words": [
      "元旦",
      "花旦"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "媚",
    "pinyin": "mèi",
    "grade": "G4上",
    "strokes": 12,
    "seq": 236,
    "words": [
      "明媚",
      "妩媚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "戎",
    "pinyin": "róng",
    "grade": "G4上",
    "strokes": 6,
    "seq": 237,
    "words": [
      "戎马",
      "戎装"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "诸",
    "pinyin": "zhū",
    "grade": "G4上",
    "strokes": 10,
    "seq": 238,
    "words": [
      "诸位",
      "诸侯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "竞",
    "pinyin": "jìng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 239,
    "words": [
      "竞争",
      "竞赛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "唯",
    "pinyin": "wéi",
    "grade": "G4上",
    "strokes": 11,
    "seq": 240,
    "words": [
      "唯一",
      "唯独"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "豹",
    "pinyin": "bào",
    "grade": "G4上",
    "strokes": 10,
    "seq": 241,
    "words": [
      "猎豹",
      "金钱豹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "娶",
    "pinyin": "qǔ",
    "grade": "G4上",
    "strokes": 11,
    "seq": 242,
    "words": [
      "娶妻",
      "迎娶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "媳",
    "pinyin": "xí",
    "grade": "G4上",
    "strokes": 13,
    "seq": 243,
    "words": [
      "媳妇",
      "儿媳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "巫",
    "pinyin": "wū",
    "grade": "G4上",
    "strokes": 7,
    "seq": 244,
    "words": [
      "巫师",
      "巫婆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "绅",
    "pinyin": "shēn",
    "grade": "G4上",
    "strokes": 8,
    "seq": 245,
    "words": [
      "绅士",
      "乡绅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "徒",
    "pinyin": "tú",
    "grade": "G4上",
    "strokes": 10,
    "seq": 247,
    "words": [
      "徒弟",
      "师徒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "吊",
    "pinyin": "diào",
    "grade": "G4上",
    "strokes": 6,
    "seq": 248,
    "words": [
      "吊灯",
      "吊车"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "磕",
    "pinyin": "kē",
    "grade": "G4上",
    "strokes": 15,
    "seq": 249,
    "words": [
      "磕头",
      "磕碰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "凿",
    "pinyin": "záo",
    "grade": "G4上",
    "strokes": 12,
    "seq": 250,
    "words": [
      "凿子",
      "开凿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "溉",
    "pinyin": "gài",
    "grade": "G4上",
    "strokes": 12,
    "seq": 251,
    "words": [
      "灌溉",
      "浇溉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "拜",
    "pinyin": "bài",
    "grade": "G4上",
    "strokes": 9,
    "seq": 252,
    "words": [
      "拜访",
      "拜年"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "侯",
    "pinyin": "hóu",
    "grade": "G4上",
    "strokes": 9,
    "seq": 253,
    "words": [
      "王侯",
      "侯爵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "肤",
    "pinyin": "fū",
    "grade": "G4上",
    "strokes": 8,
    "seq": 254,
    "words": [
      "皮肤",
      "肤色"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "扎",
    "pinyin": "zhā",
    "grade": "G4上",
    "strokes": 4,
    "seq": 255,
    "words": [
      "扎辫子",
      "扎紧"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhā",
      "zā",
      "zhá"
    ],
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "剂",
    "pinyin": "jì",
    "grade": "G4上",
    "strokes": 8,
    "seq": 256,
    "words": [
      "药剂",
      "剂量"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "髓",
    "pinyin": "suǐ",
    "grade": "G4上",
    "strokes": 21,
    "seq": 257,
    "words": [
      "骨髓",
      "精髓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "标",
    "pinyin": "biāo",
    "grade": "G4上",
    "strokes": 9,
    "seq": 259,
    "words": [
      "标准",
      "标志"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "纲",
    "pinyin": "gāng",
    "grade": "G4上",
    "strokes": 7,
    "seq": 260,
    "words": [
      "纲领",
      "大纲"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "揍",
    "pinyin": "zòu",
    "grade": "G4上",
    "strokes": 12,
    "seq": 262,
    "words": [
      "挨揍",
      "揍人"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "键",
    "pinyin": "jiàn",
    "grade": "G4上",
    "strokes": 13,
    "seq": 263,
    "words": [
      "键盘",
      "关键"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "谱",
    "pinyin": "pǔ",
    "grade": "G4上",
    "strokes": 14,
    "seq": 264,
    "words": [
      "曲谱",
      "谱曲"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "锈",
    "pinyin": "xiù",
    "grade": "G4上",
    "strokes": 12,
    "seq": 265,
    "words": [
      "生锈",
      "铁锈"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "沫",
    "pinyin": "mò",
    "grade": "G4上",
    "strokes": 8,
    "seq": 266,
    "words": [
      "泡沫",
      "沫子"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "砖",
    "pinyin": "zhuān",
    "grade": "G4上",
    "strokes": 9,
    "seq": 267,
    "words": [
      "砖头",
      "红砖"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "矿",
    "pinyin": "kuàng",
    "grade": "G4上",
    "strokes": 8,
    "seq": 268,
    "words": [
      "矿石",
      "矿山"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "综",
    "pinyin": "zōng",
    "grade": "G4上",
    "strokes": 11,
    "seq": 269,
    "words": [
      "综合",
      "综艺"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "氧",
    "pinyin": "yǎng",
    "grade": "G4上",
    "strokes": 10,
    "seq": 270,
    "words": [
      "氧气",
      "氧化"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "俱",
    "pinyin": "jù",
    "grade": "G4上",
    "strokes": 10,
    "seq": 271,
    "words": [
      "俱全",
      "俱乐部"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "杂",
    "pinyin": "zá",
    "grade": "G4下",
    "strokes": 6,
    "seq": 1,
    "words": [
      "复杂",
      "杂物"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "篱",
    "pinyin": "lí",
    "grade": "G4下",
    "strokes": 16,
    "seq": 2,
    "words": [
      "篱笆",
      "竹篱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "徐",
    "pinyin": "xú",
    "grade": "G4下",
    "strokes": 10,
    "seq": 3,
    "words": [
      "徐徐",
      "清风徐来"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "锄",
    "pinyin": "chú",
    "grade": "G4下",
    "strokes": 12,
    "seq": 5,
    "words": [
      "锄头",
      "锄地"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "剥",
    "pinyin": "bō",
    "grade": "G4下",
    "strokes": 10,
    "seq": 6,
    "words": [
      "剥削",
      "剥皮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "冠",
    "pinyin": "guān",
    "grade": "G4下",
    "strokes": 9,
    "seq": 8,
    "words": [
      "鸡冠",
      "衣冠"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第2课",
    "pronunciations": [
      "guān",
      "guàn"
    ]
  },
  {
    "char": "朴",
    "pinyin": "pǔ",
    "grade": "G4下",
    "strokes": 6,
    "seq": 10,
    "words": [
      "朴素",
      "简朴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "素",
    "pinyin": "sù",
    "grade": "G4下",
    "strokes": 10,
    "seq": 11,
    "words": [
      "朴素",
      "素质"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "率",
    "pinyin": "lǜ",
    "grade": "G4下",
    "strokes": 11,
    "seq": 12,
    "words": [
      "效率",
      "概率"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lǜ",
      "shuài"
    ],
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "倘",
    "pinyin": "tǎng",
    "grade": "G4下",
    "strokes": 10,
    "seq": 13,
    "words": [
      "倘若",
      "倘使"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "附",
    "pinyin": "fù",
    "grade": "G4下",
    "strokes": 7,
    "seq": 14,
    "words": [
      "附近",
      "附加"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "捣",
    "pinyin": "dǎo",
    "grade": "G4下",
    "strokes": 10,
    "seq": 15,
    "words": [
      "捣乱",
      "捣碎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "绘",
    "pinyin": "huì",
    "grade": "G4下",
    "strokes": 9,
    "seq": 16,
    "words": [
      "绘画",
      "描绘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "谐",
    "pinyin": "xié",
    "grade": "G4下",
    "strokes": 11,
    "seq": 17,
    "words": [
      "和谐",
      "诙谐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "慰",
    "pinyin": "wèi",
    "grade": "G4下",
    "strokes": 15,
    "seq": 18,
    "words": [
      "安慰",
      "欣慰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "藉",
    "pinyin": "jí",
    "grade": "G4下",
    "strokes": 17,
    "seq": 19,
    "words": [
      "慰藉",
      "狼藉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "卜",
    "pinyin": "bǔ",
    "grade": "G4下",
    "strokes": 2,
    "seq": 20,
    "words": [
      "占卜",
      "卜卦"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bo",
      "bǔ"
    ],
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "绮",
    "pinyin": "qǐ",
    "grade": "G4下",
    "strokes": 11,
    "seq": 21,
    "words": [
      "绮丽",
      "绮想"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "和",
    "pinyin": "huó",
    "grade": "G4下",
    "strokes": 8,
    "seq": 22,
    "words": [
      "和面",
      "和泥"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hé",
      "hè",
      "huó"
    ],
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "琥",
    "pinyin": "hǔ",
    "grade": "G4下",
    "strokes": 12,
    "seq": 24,
    "words": [
      "琥珀",
      "树脂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "珀",
    "pinyin": "pò",
    "grade": "G4下",
    "strokes": 9,
    "seq": 25,
    "words": [
      "琥珀",
      "珀金"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "嗡",
    "pinyin": "wēng",
    "grade": "G4下",
    "strokes": 13,
    "seq": 26,
    "words": [
      "嗡嗡",
      "嗡鸣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "脂",
    "pinyin": "zhī",
    "grade": "G4下",
    "strokes": 10,
    "seq": 27,
    "words": [
      "脂肪",
      "油脂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "拭",
    "pinyin": "shì",
    "grade": "G4下",
    "strokes": 9,
    "seq": 28,
    "words": [
      "擦拭",
      "拭目以待"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "渗",
    "pinyin": "shèn",
    "grade": "G4下",
    "strokes": 11,
    "seq": 29,
    "words": [
      "渗透",
      "渗水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "俯",
    "pinyin": "fǔ",
    "grade": "G4下",
    "strokes": 10,
    "seq": 30,
    "words": [
      "俯视",
      "俯身"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "扎",
    "pinyin": "zhá",
    "grade": "G4下",
    "strokes": 4,
    "seq": 31,
    "words": [
      "挣扎",
      "马扎"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhā",
      "zā",
      "zhá"
    ],
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "番",
    "pinyin": "fān",
    "grade": "G4下",
    "strokes": 12,
    "seq": 32,
    "words": [
      "番茄",
      "番薯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "埋",
    "pinyin": "mái",
    "grade": "G4下",
    "strokes": 10,
    "seq": 33,
    "words": [
      "埋藏",
      "埋头"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "澎",
    "pinyin": "pēng",
    "grade": "G4下",
    "strokes": 15,
    "seq": 34,
    "words": [
      "澎湃",
      "澎湖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "湃",
    "pinyin": "pài",
    "grade": "G4下",
    "strokes": 12,
    "seq": 35,
    "words": [
      "澎湃",
      "湃浪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "钝",
    "pinyin": "dùn",
    "grade": "G4下",
    "strokes": 9,
    "seq": 36,
    "words": [
      "迟钝",
      "钝角"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "描",
    "pinyin": "miáo",
    "grade": "G4下",
    "strokes": 11,
    "seq": 37,
    "words": [
      "描写",
      "描述"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "隧",
    "pinyin": "suì",
    "grade": "G4下",
    "strokes": 14,
    "seq": 38,
    "words": [
      "隧道",
      "隧洞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "衍",
    "pinyin": "yǎn",
    "grade": "G4下",
    "strokes": 9,
    "seq": 39,
    "words": [
      "繁衍",
      "衍生"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "吨",
    "pinyin": "dūn",
    "grade": "G4下",
    "strokes": 7,
    "seq": 40,
    "words": [
      "一吨",
      "吨位"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "颅",
    "pinyin": "lú",
    "grade": "G4下",
    "strokes": 11,
    "seq": 41,
    "words": [
      "头颅",
      "颅骨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "膨",
    "pinyin": "péng",
    "grade": "G4下",
    "strokes": 16,
    "seq": 42,
    "words": [
      "膨胀",
      "膨大"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "捷",
    "pinyin": "jié",
    "grade": "G4下",
    "strokes": 11,
    "seq": 43,
    "words": [
      "快捷",
      "捷报"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "辟",
    "pinyin": "pì",
    "grade": "G4下",
    "strokes": 13,
    "seq": 44,
    "words": [
      "开辟",
      "辟谣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "崭",
    "pinyin": "zhǎn",
    "grade": "G4下",
    "strokes": 11,
    "seq": 45,
    "words": [
      "崭新",
      "崭露头角"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "乒",
    "pinyin": "pīng",
    "grade": "G4下",
    "strokes": 6,
    "seq": 46,
    "words": [
      "乒乓球",
      "乒乓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "乓",
    "pinyin": "pāng",
    "grade": "G4下",
    "strokes": 6,
    "seq": 47,
    "words": [
      "乒乓球",
      "乒乓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "菌",
    "pinyin": "jūn",
    "grade": "G4下",
    "strokes": 11,
    "seq": 49,
    "words": [
      "细菌",
      "真菌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "臭",
    "pinyin": "chòu",
    "grade": "G4下",
    "strokes": 10,
    "seq": 50,
    "words": [
      "臭味",
      "发臭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "蔬",
    "pinyin": "shū",
    "grade": "G4下",
    "strokes": 15,
    "seq": 51,
    "words": [
      "蔬菜",
      "蔬果"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "碳",
    "pinyin": "tàn",
    "grade": "G4下",
    "strokes": 14,
    "seq": 52,
    "words": [
      "碳酸",
      "碳素"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "癌",
    "pinyin": "ái",
    "grade": "G4下",
    "strokes": 17,
    "seq": 53,
    "words": [
      "癌症",
      "肝癌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "症",
    "pinyin": "zhèng",
    "grade": "G4下",
    "strokes": 10,
    "seq": 54,
    "words": [
      "病症",
      "症状"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "率",
    "pinyin": "shuài",
    "grade": "G4下",
    "strokes": 11,
    "seq": 55,
    "words": [
      "率领",
      "直率"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lǜ",
      "shuài"
    ],
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "疾",
    "pinyin": "jí",
    "grade": "G4下",
    "strokes": 10,
    "seq": 56,
    "words": [
      "疾病",
      "疾驰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "鹏",
    "pinyin": "péng",
    "grade": "G4下",
    "strokes": 13,
    "seq": 58,
    "words": [
      "大鹏",
      "鹏程万里"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "揽",
    "pinyin": "lǎn",
    "grade": "G4下",
    "strokes": 12,
    "seq": 59,
    "words": [
      "揽住",
      "包揽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "践",
    "pinyin": "jiàn",
    "grade": "G4下",
    "strokes": 12,
    "seq": 61,
    "words": [
      "实践",
      "践踏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "着",
    "pinyin": "zhuó",
    "grade": "G4下",
    "strokes": 11,
    "seq": 62,
    "words": [
      "着手",
      "着想"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhe",
      "zháo",
      "zhuó"
    ],
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "施",
    "pinyin": "shī",
    "grade": "G4下",
    "strokes": 9,
    "seq": 64,
    "words": [
      "施工",
      "措施"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "懈",
    "pinyin": "xiè",
    "grade": "G4下",
    "strokes": 16,
    "seq": 65,
    "words": [
      "松懈",
      "不懈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "宛",
    "pinyin": "wǎn",
    "grade": "G4下",
    "strokes": 8,
    "seq": 66,
    "words": [
      "宛然",
      "宛如"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "碑",
    "pinyin": "bēi",
    "grade": "G4下",
    "strokes": 13,
    "seq": 67,
    "words": [
      "石碑",
      "纪念碑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "宾",
    "pinyin": "bīn",
    "grade": "G4下",
    "strokes": 10,
    "seq": 68,
    "words": [
      "宾客",
      "宾朋"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "吉",
    "pinyin": "jí",
    "grade": "G4下",
    "strokes": 6,
    "seq": 69,
    "words": [
      "吉祥",
      "吉利"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "咸",
    "pinyin": "xián",
    "grade": "G4下",
    "strokes": 9,
    "seq": 70,
    "words": [
      "咸淡",
      "咸味"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "兆",
    "pinyin": "zhào",
    "grade": "G4下",
    "strokes": 6,
    "seq": 71,
    "words": [
      "征兆",
      "兆头"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "廷",
    "pinyin": "tíng",
    "grade": "G4下",
    "strokes": 6,
    "seq": 72,
    "words": [
      "朝廷",
      "宫廷"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "予",
    "pinyin": "yǔ",
    "grade": "G4下",
    "strokes": 4,
    "seq": 73,
    "words": [
      "给予",
      "赋予"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "肿",
    "pinyin": "zhǒng",
    "grade": "G4下",
    "strokes": 8,
    "seq": 74,
    "words": [
      "肿胀",
      "肿瘤"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "阶",
    "pinyin": "jiē",
    "grade": "G4下",
    "strokes": 6,
    "seq": 75,
    "words": [
      "台阶",
      "阶层"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "趾",
    "pinyin": "zhǐ",
    "grade": "G4下",
    "strokes": 11,
    "seq": 76,
    "words": [
      "脚趾",
      "趾高气扬"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "逻",
    "pinyin": "luó",
    "grade": "G4下",
    "strokes": 11,
    "seq": 77,
    "words": [
      "逻辑",
      "巡逻"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "浏",
    "pinyin": "liú",
    "grade": "G4下",
    "strokes": 9,
    "seq": 79,
    "words": [
      "浏览",
      "浏河"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地一"
  },
  {
    "char": "漫",
    "pinyin": "màn",
    "grade": "G4下",
    "strokes": 14,
    "seq": 80,
    "words": [
      "浪漫",
      "漫山遍野"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "涛",
    "pinyin": "tāo",
    "grade": "G4下",
    "strokes": 10,
    "seq": 81,
    "words": [
      "波涛",
      "海涛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "叉",
    "pinyin": "chā",
    "grade": "G4下",
    "strokes": 3,
    "seq": 83,
    "words": [
      "交叉",
      "叉子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "绣",
    "pinyin": "xiù",
    "grade": "G4下",
    "strokes": 10,
    "seq": 84,
    "words": [
      "刺绣",
      "绣花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "潇",
    "pinyin": "xiāo",
    "grade": "G4下",
    "strokes": 14,
    "seq": 85,
    "words": [
      "潇洒",
      "潇潇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "绽",
    "pinyin": "zhàn",
    "grade": "G4下",
    "strokes": 11,
    "seq": 86,
    "words": [
      "绽放",
      "绽开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "朦",
    "pinyin": "méng",
    "grade": "G4下",
    "strokes": 17,
    "seq": 87,
    "words": [
      "朦胧",
      "朦朦胧胧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "胧",
    "pinyin": "lóng",
    "grade": "G4下",
    "strokes": 9,
    "seq": 88,
    "words": [
      "朦胧",
      "胧月"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "晖",
    "pinyin": "huī",
    "grade": "G4下",
    "strokes": 10,
    "seq": 89,
    "words": [
      "春晖",
      "朝晖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "徜",
    "pinyin": "cháng",
    "grade": "G4下",
    "strokes": 11,
    "seq": 90,
    "words": [
      "徜徉",
      "徜徉其间"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "徉",
    "pinyin": "yáng",
    "grade": "G4下",
    "strokes": 9,
    "seq": 91,
    "words": [
      "徜徉",
      "徉步"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "炫",
    "pinyin": "xuàn",
    "grade": "G4下",
    "strokes": 9,
    "seq": 92,
    "words": [
      "炫耀",
      "炫目"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "垢",
    "pinyin": "gòu",
    "grade": "G4下",
    "strokes": 9,
    "seq": 93,
    "words": [
      "污垢",
      "垢面"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "怯",
    "pinyin": "qiè",
    "grade": "G4下",
    "strokes": 8,
    "seq": 94,
    "words": [
      "胆怯",
      "怯弱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "曝",
    "pinyin": "pù",
    "grade": "G4下",
    "strokes": 19,
    "seq": 95,
    "words": [
      "曝光",
      "曝晒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "赤",
    "pinyin": "chì",
    "grade": "G4下",
    "strokes": 7,
    "seq": 96,
    "words": [
      "赤色",
      "赤红"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "涉",
    "pinyin": "shè",
    "grade": "G4下",
    "strokes": 10,
    "seq": 98,
    "words": [
      "涉及",
      "跋涉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "晕",
    "pinyin": "yùn",
    "grade": "G4下",
    "strokes": 10,
    "seq": 99,
    "words": [
      "晕车",
      "日晕"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "yūn",
      "yùn"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "渊",
    "pinyin": "yuān",
    "grade": "G4下",
    "strokes": 11,
    "seq": 101,
    "words": [
      "深渊",
      "渊博"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "孟",
    "pinyin": "mèng",
    "grade": "G4下",
    "strokes": 8,
    "seq": 102,
    "words": [
      "孟子",
      "孟母"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "韩",
    "pinyin": "hán",
    "grade": "G4下",
    "strokes": 12,
    "seq": 104,
    "words": [
      "韩国",
      "韩愈"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "愈",
    "pinyin": "yù",
    "grade": "G4下",
    "strokes": 13,
    "seq": 105,
    "words": [
      "痊愈",
      "愈加"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "禹",
    "pinyin": "yǔ",
    "grade": "G4下",
    "strokes": 9,
    "seq": 106,
    "words": [
      "大禹",
      "禹门"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "锡",
    "pinyin": "xī",
    "grade": "G4下",
    "strokes": 13,
    "seq": 107,
    "words": [
      "无锡",
      "锡纸"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "仲",
    "pinyin": "zhòng",
    "grade": "G4下",
    "strokes": 6,
    "seq": 108,
    "words": [
      "仲夏",
      "仲裁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "龚",
    "pinyin": "gōng",
    "grade": "G4下",
    "strokes": 11,
    "seq": 109,
    "words": [
      "姓龚",
      "龚自珍"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地二"
  },
  {
    "char": "职",
    "pinyin": "zhí",
    "grade": "G4下",
    "strokes": 11,
    "seq": 112,
    "words": [
      "职业",
      "职责"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "蹭",
    "pinyin": "cèng",
    "grade": "G4下",
    "strokes": 19,
    "seq": 114,
    "words": [
      "蹭破",
      "磨蹭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "稿",
    "pinyin": "gǎo",
    "grade": "G4下",
    "strokes": 15,
    "seq": 115,
    "words": [
      "稿件",
      "草稿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "腔",
    "pinyin": "qiāng",
    "grade": "G4下",
    "strokes": 12,
    "seq": 116,
    "words": [
      "口腔",
      "腔调"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "殃",
    "pinyin": "yāng",
    "grade": "G4下",
    "strokes": 9,
    "seq": 117,
    "words": [
      "遭殃",
      "城门失火殃及池鱼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "折",
    "pinyin": "zhē",
    "grade": "G4下",
    "strokes": 7,
    "seq": 118,
    "words": [
      "折腾",
      "折跟头"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "zhé",
      "shé",
      "zhē"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "疙",
    "pinyin": "gē",
    "grade": "G4下",
    "strokes": 8,
    "seq": 119,
    "words": [
      "疙瘩",
      "打疙瘩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "瘩",
    "pinyin": "dā",
    "grade": "G4下",
    "strokes": 14,
    "seq": 120,
    "words": [
      "疙瘩",
      "瘩背"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "侮",
    "pinyin": "wǔ",
    "grade": "G4下",
    "strokes": 9,
    "seq": 121,
    "words": [
      "侮辱",
      "欺侮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "恶",
    "pinyin": "ě",
    "grade": "G4下",
    "strokes": 10,
    "seq": 122,
    "words": [
      "恶心",
      "恶心事儿"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "è",
      "wù",
      "ě"
    ],
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "聋",
    "pinyin": "lóng",
    "grade": "G4下",
    "strokes": 11,
    "seq": 124,
    "words": [
      "耳聋",
      "聋哑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "啄",
    "pinyin": "zhuó",
    "grade": "G4下",
    "strokes": 11,
    "seq": 125,
    "words": [
      "啄木鸟",
      "啄食"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "伏",
    "pinyin": "fú",
    "grade": "G4下",
    "strokes": 6,
    "seq": 126,
    "words": [
      "伏天",
      "埋伏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "哼",
    "pinyin": "hēng",
    "grade": "G4下",
    "strokes": 10,
    "seq": 127,
    "words": [
      "哼唱",
      "哼哈"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第14课",
    "pronunciations": [
      "hēng",
      "hng"
    ]
  },
  {
    "char": "啼",
    "pinyin": "tí",
    "grade": "G4下",
    "strokes": 12,
    "seq": 128,
    "words": [
      "啼哭",
      "啼叫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "凄",
    "pinyin": "qī",
    "grade": "G4下",
    "strokes": 10,
    "seq": 129,
    "words": [
      "凄凉",
      "凄惨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "调",
    "pinyin": "tiáo",
    "grade": "G4下",
    "strokes": 10,
    "seq": 130,
    "words": [
      "调整",
      "调节"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "diào",
      "tiáo"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "看",
    "pinyin": "kān",
    "grade": "G4下",
    "strokes": 9,
    "seq": 131,
    "words": [
      "看守",
      "看门"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "kàn",
      "kān"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "嚣",
    "pinyin": "xiāo",
    "grade": "G4下",
    "strokes": 18,
    "seq": 132,
    "words": [
      "嚣张",
      "叫嚣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "吭",
    "pinyin": "kēng",
    "grade": "G4下",
    "strokes": 7,
    "seq": 133,
    "words": [
      "吭声",
      "吭气"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "kēng",
      "háng"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "吠",
    "pinyin": "fèi",
    "grade": "G4下",
    "strokes": 7,
    "seq": 134,
    "words": [
      "狗吠",
      "狂吠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "颇",
    "pinyin": "pǒ",
    "grade": "G4下",
    "strokes": 11,
    "seq": 136,
    "words": [
      "颇多",
      "颇为"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "奢",
    "pinyin": "shē",
    "grade": "G4下",
    "strokes": 11,
    "seq": 137,
    "words": [
      "奢侈",
      "奢华"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "侈",
    "pinyin": "chǐ",
    "grade": "G4下",
    "strokes": 8,
    "seq": 138,
    "words": [
      "奢侈",
      "侈谈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "苟",
    "pinyin": "gǒu",
    "grade": "G4下",
    "strokes": 8,
    "seq": 139,
    "words": [
      "一丝不苟",
      "苟且"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "譬",
    "pinyin": "pì",
    "grade": "G4下",
    "strokes": 20,
    "seq": 140,
    "words": [
      "譬如",
      "譬喻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "侍",
    "pinyin": "shì",
    "grade": "G4下",
    "strokes": 8,
    "seq": 141,
    "words": [
      "侍候",
      "侍从"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "窥",
    "pinyin": "kuī",
    "grade": "G4下",
    "strokes": 13,
    "seq": 142,
    "words": [
      "窥视",
      "窥探"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "伺",
    "pinyin": "cì",
    "grade": "G4下",
    "strokes": 7,
    "seq": 143,
    "words": [
      "伺候",
      "窥伺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "肝",
    "pinyin": "gān",
    "grade": "G4下",
    "strokes": 7,
    "seq": 144,
    "words": [
      "肝脏",
      "心肝"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "秆",
    "pinyin": "gǎn",
    "grade": "G4下",
    "strokes": 8,
    "seq": 145,
    "words": [
      "麦秆",
      "秸秆"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "俏",
    "pinyin": "qiào",
    "grade": "G4下",
    "strokes": 9,
    "seq": 146,
    "words": [
      "俏丽",
      "俏皮"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "峭",
    "pinyin": "qiào",
    "grade": "G4下",
    "strokes": 10,
    "seq": 147,
    "words": [
      "陡峭",
      "峭壁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "哺",
    "pinyin": "bǔ",
    "grade": "G4下",
    "strokes": 10,
    "seq": 148,
    "words": [
      "哺育",
      "哺养"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "浦",
    "pinyin": "pǔ",
    "grade": "G4下",
    "strokes": 10,
    "seq": 149,
    "words": [
      "浦东",
      "浦江"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "沦",
    "pinyin": "lún",
    "grade": "G4下",
    "strokes": 7,
    "seq": 150,
    "words": [
      "沦陷",
      "沦落"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "抡",
    "pinyin": "lūn",
    "grade": "G4下",
    "strokes": 7,
    "seq": 151,
    "words": [
      "抡起",
      "抡拳"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "涣",
    "pinyin": "huàn",
    "grade": "G4下",
    "strokes": 10,
    "seq": 152,
    "words": [
      "涣散",
      "涣然"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "焕",
    "pinyin": "huàn",
    "grade": "G4下",
    "strokes": 11,
    "seq": 153,
    "words": [
      "焕发",
      "焕然"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "俊",
    "pinyin": "jùn",
    "grade": "G4下",
    "strokes": 9,
    "seq": 154,
    "words": [
      "英俊",
      "俊俏"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "峻",
    "pinyin": "jùn",
    "grade": "G4下",
    "strokes": 10,
    "seq": 155,
    "words": [
      "险峻",
      "严峻"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地三"
  },
  {
    "char": "扩",
    "pinyin": "kuò",
    "grade": "G4下",
    "strokes": 6,
    "seq": 156,
    "words": [
      "扩大",
      "扩展"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "荷",
    "pinyin": "hè",
    "grade": "G4下",
    "strokes": 10,
    "seq": 157,
    "words": [
      "负荷",
      "重荷"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hé",
      "hè"
    ],
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "刹",
    "pinyin": "shā",
    "grade": "G4下",
    "strokes": 8,
    "seq": 158,
    "words": [
      "刹那",
      "刹车"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "镶",
    "pinyin": "xiāng",
    "grade": "G4下",
    "strokes": 22,
    "seq": 159,
    "words": [
      "镶嵌",
      "镶边"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "浙",
    "pinyin": "zhè",
    "grade": "G4下",
    "strokes": 10,
    "seq": 160,
    "words": [
      "浙江",
      "浙商"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "臀",
    "pinyin": "tún",
    "grade": "G4下",
    "strokes": 17,
    "seq": 162,
    "words": [
      "臀部",
      "臀尖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "漆",
    "pinyin": "qī",
    "grade": "G4下",
    "strokes": 14,
    "seq": 163,
    "words": [
      "油漆",
      "漆黑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "蜿",
    "pinyin": "wān",
    "grade": "G4下",
    "strokes": 14,
    "seq": 164,
    "words": [
      "蜿蜒",
      "蜿蜒曲折"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "蜒",
    "pinyin": "yán",
    "grade": "G4下",
    "strokes": 12,
    "seq": 165,
    "words": [
      "蜿蜒",
      "蜒蛇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "恭",
    "pinyin": "gōng",
    "grade": "G4下",
    "strokes": 10,
    "seq": 166,
    "words": [
      "恭敬",
      "恭维"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "焉",
    "pinyin": "yān",
    "grade": "G4下",
    "strokes": 11,
    "seq": 168,
    "words": [
      "心不在焉",
      "焉知"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "卒",
    "pinyin": "zú",
    "grade": "G4下",
    "strokes": 8,
    "seq": 169,
    "words": [
      "兵卒",
      "卒子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "晋",
    "pinyin": "jìn",
    "grade": "G4下",
    "strokes": 10,
    "seq": 170,
    "words": [
      "晋朝",
      "晋升"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "絮",
    "pinyin": "xù",
    "grade": "G4下",
    "strokes": 12,
    "seq": 171,
    "words": [
      "柳絮",
      "棉絮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "扭",
    "pinyin": "niǔ",
    "grade": "G4下",
    "strokes": 7,
    "seq": 172,
    "words": [
      "扭动",
      "扭头"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "姥",
    "pinyin": "lǎo",
    "grade": "G4下",
    "strokes": 9,
    "seq": 173,
    "words": [
      "姥姥",
      "姥爷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "吧",
    "pinyin": "bā",
    "grade": "G4下",
    "strokes": 7,
    "seq": 174,
    "words": [
      "吧嗒",
      "吧台"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "ba",
      "bā"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "塞",
    "pinyin": "sài",
    "grade": "G4下",
    "strokes": 13,
    "seq": 175,
    "words": [
      "塞外",
      "要塞"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "sāi",
      "sài"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "哇",
    "pinyin": "wā",
    "grade": "G4下",
    "strokes": 9,
    "seq": 177,
    "words": [
      "哇塞",
      "哇哇叫"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "wa",
      "wā"
    ],
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "糠",
    "pinyin": "kāng",
    "grade": "G4下",
    "strokes": 17,
    "seq": 178,
    "words": [
      "米糠",
      "糠秕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "栓",
    "pinyin": "shuān",
    "grade": "G4下",
    "strokes": 10,
    "seq": 179,
    "words": [
      "栓住",
      "枪栓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "捆",
    "pinyin": "kǔn",
    "grade": "G4下",
    "strokes": 10,
    "seq": 180,
    "words": [
      "捆绑",
      "捆住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "绑",
    "pinyin": "bǎng",
    "grade": "G4下",
    "strokes": 9,
    "seq": 181,
    "words": [
      "绑住",
      "捆绑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "劫",
    "pinyin": "jié",
    "grade": "G4下",
    "strokes": 7,
    "seq": 182,
    "words": [
      "抢劫",
      "劫难"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "毙",
    "pinyin": "bì",
    "grade": "G4下",
    "strokes": 10,
    "seq": 183,
    "words": [
      "击毙",
      "毙命"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "扒",
    "pinyin": "bā",
    "grade": "G4下",
    "strokes": 5,
    "seq": 184,
    "words": [
      "扒开",
      "扒皮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "尸",
    "pinyin": "shī",
    "grade": "G4下",
    "strokes": 3,
    "seq": 185,
    "words": [
      "尸体",
      "尸骨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "徽",
    "pinyin": "huī",
    "grade": "G4下",
    "strokes": 17,
    "seq": 186,
    "words": [
      "安徽",
      "徽章"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "谜",
    "pinyin": "mí",
    "grade": "G4下",
    "strokes": 11,
    "seq": 187,
    "words": [
      "谜语",
      "猜谜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "唇",
    "pinyin": "chún",
    "grade": "G4下",
    "strokes": 10,
    "seq": 188,
    "words": [
      "嘴唇",
      "唇齿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "尚",
    "pinyin": "shàng",
    "grade": "G4下",
    "strokes": 8,
    "seq": 189,
    "words": [
      "高尚",
      "尚且"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "倔",
    "pinyin": "jué",
    "grade": "G4下",
    "strokes": 10,
    "seq": 191,
    "words": [
      "倔强",
      "倔脾气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "嘱",
    "pinyin": "zhǔ",
    "grade": "G4下",
    "strokes": 15,
    "seq": 193,
    "words": [
      "嘱咐",
      "叮嘱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "咐",
    "pinyin": "fù",
    "grade": "G4下",
    "strokes": 8,
    "seq": 194,
    "words": [
      "吩咐",
      "嘱咐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "沮",
    "pinyin": "jǔ",
    "grade": "G4下",
    "strokes": 8,
    "seq": 196,
    "words": [
      "沮丧",
      "沮丧失落"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "吭",
    "pinyin": "háng",
    "grade": "G4下",
    "strokes": 7,
    "seq": 197,
    "words": [
      "引吭高歌",
      "引吭"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "kēng",
      "háng"
    ],
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "仪",
    "pinyin": "yí",
    "grade": "G4下",
    "strokes": 5,
    "seq": 198,
    "words": [
      "仪式",
      "礼仪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "蹬",
    "pinyin": "dēng",
    "grade": "G4下",
    "strokes": 19,
    "seq": 199,
    "words": [
      "蹬车",
      "蹬腿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "妨",
    "pinyin": "fáng",
    "grade": "G4下",
    "strokes": 7,
    "seq": 200,
    "words": [
      "妨碍",
      "不妨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "搓",
    "pinyin": "cuō",
    "grade": "G4下",
    "strokes": 12,
    "seq": 201,
    "words": [
      "搓手",
      "搓洗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "祈",
    "pinyin": "qí",
    "grade": "G4下",
    "strokes": 8,
    "seq": 203,
    "words": [
      "祈祷",
      "祈求"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "憾",
    "pinyin": "hàn",
    "grade": "G4下",
    "strokes": 16,
    "seq": 205,
    "words": [
      "遗憾",
      "憾事"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "污",
    "pinyin": "wū",
    "grade": "G4下",
    "strokes": 6,
    "seq": 206,
    "words": [
      "污染",
      "污点"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "屑",
    "pinyin": "xiè",
    "grade": "G4下",
    "strokes": 10,
    "seq": 207,
    "words": [
      "不屑",
      "纸屑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "芙",
    "pinyin": "fú",
    "grade": "G4下",
    "strokes": 7,
    "seq": 208,
    "words": [
      "芙蓉",
      "芙蓉花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "蓉",
    "pinyin": "róng",
    "grade": "G4下",
    "strokes": 13,
    "seq": 209,
    "words": [
      "芙蓉",
      "蓉城"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "洛",
    "pinyin": "luò",
    "grade": "G4下",
    "strokes": 9,
    "seq": 210,
    "words": [
      "洛阳",
      "洛水"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "单",
    "pinyin": "chán",
    "grade": "G4下",
    "strokes": 8,
    "seq": 211,
    "words": [
      "单于",
      "单于"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "dān",
      "chán"
    ],
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "砚",
    "pinyin": "yàn",
    "grade": "G4下",
    "strokes": 9,
    "seq": 212,
    "words": [
      "砚台",
      "笔墨砚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "乾",
    "pinyin": "qián",
    "grade": "G4下",
    "strokes": 11,
    "seq": 213,
    "words": [
      "乾坤",
      "乾隆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "坤",
    "pinyin": "kūn",
    "grade": "G4下",
    "strokes": 8,
    "seq": 214,
    "words": [
      "乾坤",
      "坤德"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "役",
    "pinyin": "yì",
    "grade": "G4下",
    "strokes": 7,
    "seq": 215,
    "words": [
      "战役",
      "服役"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "屡",
    "pinyin": "lǚ",
    "grade": "G4下",
    "strokes": 12,
    "seq": 216,
    "words": [
      "屡次",
      "屡屡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "摧",
    "pinyin": "cuī",
    "grade": "G4下",
    "strokes": 14,
    "seq": 217,
    "words": [
      "摧毁",
      "摧残"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "雹",
    "pinyin": "báo",
    "grade": "G4下",
    "strokes": 13,
    "seq": 218,
    "words": [
      "冰雹",
      "雹子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "膛",
    "pinyin": "táng",
    "grade": "G4下",
    "strokes": 15,
    "seq": 220,
    "words": [
      "胸膛",
      "开膛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "弥",
    "pinyin": "mí",
    "grade": "G4下",
    "strokes": 8,
    "seq": 221,
    "words": [
      "弥漫",
      "弥补"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "脉",
    "pinyin": "mài",
    "grade": "G4下",
    "strokes": 9,
    "seq": 222,
    "words": [
      "脉搏",
      "山脉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "葬",
    "pinyin": "zàng",
    "grade": "G4下",
    "strokes": 12,
    "seq": 223,
    "words": [
      "埋葬",
      "葬礼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "剖",
    "pinyin": "pōu",
    "grade": "G4下",
    "strokes": 10,
    "seq": 224,
    "words": [
      "解剖",
      "剖析"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "裸",
    "pinyin": "luǒ",
    "grade": "G4下",
    "strokes": 13,
    "seq": 225,
    "words": [
      "裸露",
      "赤裸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "泣",
    "pinyin": "qì",
    "grade": "G4下",
    "strokes": 8,
    "seq": 226,
    "words": [
      "哭泣",
      "泣不成声"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "秩",
    "pinyin": "zhì",
    "grade": "G4下",
    "strokes": 10,
    "seq": 229,
    "words": [
      "秩序",
      "秩次"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "酣",
    "pinyin": "hān",
    "grade": "G4下",
    "strokes": 12,
    "seq": 230,
    "words": [
      "酣睡",
      "酣畅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "械",
    "pinyin": "xiè",
    "grade": "G4下",
    "strokes": 11,
    "seq": 231,
    "words": [
      "机械",
      "器械"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "岗",
    "pinyin": "gǎng",
    "grade": "G4下",
    "strokes": 7,
    "seq": 232,
    "words": [
      "岗位",
      "站岗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "宰",
    "pinyin": "zǎi",
    "grade": "G4下",
    "strokes": 10,
    "seq": 233,
    "words": [
      "宰相",
      "屠宰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "遣",
    "pinyin": "qiǎn",
    "grade": "G4下",
    "strokes": 13,
    "seq": 234,
    "words": [
      "派遣",
      "遣送"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "泰",
    "pinyin": "tài",
    "grade": "G4下",
    "strokes": 10,
    "seq": 235,
    "words": [
      "泰山",
      "泰然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "杖",
    "pinyin": "zhàng",
    "grade": "G4下",
    "strokes": 7,
    "seq": 236,
    "words": [
      "拐杖",
      "打杖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "敞",
    "pinyin": "chǎng",
    "grade": "G4下",
    "strokes": 12,
    "seq": 237,
    "words": [
      "宽敞",
      "敞开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "拘",
    "pinyin": "jū",
    "grade": "G4下",
    "strokes": 8,
    "seq": 238,
    "words": [
      "拘束",
      "不拘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "蕴",
    "pinyin": "yùn",
    "grade": "G4下",
    "strokes": 15,
    "seq": 239,
    "words": [
      "蕴含",
      "底蕴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "蔼",
    "pinyin": "ǎi",
    "grade": "G4下",
    "strokes": 14,
    "seq": 240,
    "words": [
      "和蔼",
      "蔼然"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "慷",
    "pinyin": "kāng",
    "grade": "G4下",
    "strokes": 14,
    "seq": 241,
    "words": [
      "慷慨",
      "慷慨激昂"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "慨",
    "pinyin": "kǎi",
    "grade": "G4下",
    "strokes": 12,
    "seq": 242,
    "words": [
      "感慨",
      "慷慨"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "贤",
    "pinyin": "xián",
    "grade": "G4下",
    "strokes": 8,
    "seq": 243,
    "words": [
      "贤惠",
      "圣贤"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "戚",
    "pinyin": "qī",
    "grade": "G4下",
    "strokes": 11,
    "seq": 244,
    "words": [
      "亲戚",
      "悲戚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "惧",
    "pinyin": "jù",
    "grade": "G4下",
    "strokes": 11,
    "seq": 245,
    "words": [
      "恐惧",
      "畏惧"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "彬",
    "pinyin": "bīn",
    "grade": "G4下",
    "strokes": 11,
    "seq": 246,
    "words": [
      "彬彬有礼",
      "彬彬"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "躁",
    "pinyin": "zào",
    "grade": "G4下",
    "strokes": 20,
    "seq": 247,
    "words": [
      "暴躁",
      "急躁"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "焚",
    "pinyin": "fén",
    "grade": "G4下",
    "strokes": 12,
    "seq": 248,
    "words": [
      "焚烧",
      "自焚"
    ],
    "isDuoyinzi": false,
    "section": "语文园地",
    "lesson": "语文园地四"
  },
  {
    "char": "妖",
    "pinyin": "yāo",
    "grade": "G4下",
    "strokes": 7,
    "seq": 249,
    "words": [
      "妖怪",
      "妖魔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "乖",
    "pinyin": "guāi",
    "grade": "G4下",
    "strokes": 8,
    "seq": 251,
    "words": [
      "乖巧",
      "听乖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "撵",
    "pinyin": "niǎn",
    "grade": "G4下",
    "strokes": 15,
    "seq": 252,
    "words": [
      "撵走",
      "撵出去"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "硕",
    "pinyin": "shuò",
    "grade": "G4下",
    "strokes": 11,
    "seq": 257,
    "words": [
      "硕士",
      "硕大"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "允",
    "pinyin": "yǔn",
    "grade": "G4下",
    "strokes": 4,
    "seq": 258,
    "words": [
      "允许",
      "公允"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "覆",
    "pinyin": "fù",
    "grade": "G4下",
    "strokes": 18,
    "seq": 260,
    "words": [
      "覆盖",
      "颠覆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "啸",
    "pinyin": "xiào",
    "grade": "G4下",
    "strokes": 11,
    "seq": 261,
    "words": [
      "呼啸",
      "啸叫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "缕",
    "pinyin": "lǚ",
    "grade": "G4下",
    "strokes": 12,
    "seq": 262,
    "words": [
      "一缕",
      "千丝万缕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "搂",
    "pinyin": "lǒu",
    "grade": "G4下",
    "strokes": 12,
    "seq": 263,
    "words": [
      "搂住",
      "搂抱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "颊",
    "pinyin": "jiá",
    "grade": "G4下",
    "strokes": 12,
    "seq": 264,
    "words": [
      "脸颊",
      "面颊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第27课"
  },
  {
    "char": "矢",
    "pinyin": "shǐ",
    "grade": "G4下",
    "strokes": 5,
    "seq": 265,
    "words": [
      "矢口",
      "有的放矢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第28课"
  },
  {
    "char": "殿",
    "pinyin": "diàn",
    "grade": "G4下",
    "strokes": 13,
    "seq": 266,
    "words": [
      "宫殿",
      "殿堂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第28课"
  },
  {
    "char": "抚",
    "pinyin": "fǔ",
    "grade": "G4下",
    "strokes": 7,
    "seq": 267,
    "words": [
      "抚摸",
      "安抚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第28课"
  },
  {
    "char": "鲸",
    "pinyin": "jīng",
    "grade": "G4下",
    "strokes": 16,
    "seq": 268,
    "words": [
      "鲸鱼",
      "蓝鲸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第28课"
  },
  {
    "char": "恰",
    "pinyin": "qià",
    "grade": "G4下",
    "strokes": 9,
    "seq": 269,
    "words": [
      "恰好",
      "恰巧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第28课"
  },
  {
    "char": "鹭",
    "pinyin": "lù",
    "grade": "G5上",
    "strokes": 18,
    "seq": 1,
    "words": [
      "白鹭",
      "鹭鸶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "嵌",
    "pinyin": "qiàn",
    "grade": "G5上",
    "strokes": 12,
    "seq": 3,
    "words": [
      "镶嵌",
      "嵌入"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "匣",
    "pinyin": "xiá",
    "grade": "G5上",
    "strokes": 7,
    "seq": 4,
    "words": [
      "匣子",
      "木匣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "嗜",
    "pinyin": "shì",
    "grade": "G5上",
    "strokes": 13,
    "seq": 5,
    "words": [
      "嗜好",
      "嗜学"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "亩",
    "pinyin": "mǔ",
    "grade": "G5上",
    "strokes": 7,
    "seq": 6,
    "words": [
      "一亩",
      "亩产"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "吩",
    "pinyin": "fēn",
    "grade": "G5上",
    "strokes": 7,
    "seq": 7,
    "words": [
      "吩咐",
      "吩嘱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "榨",
    "pinyin": "zhà",
    "grade": "G5上",
    "strokes": 14,
    "seq": 8,
    "words": [
      "榨汁",
      "榨油"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "榴",
    "pinyin": "liú",
    "grade": "G5上",
    "strokes": 14,
    "seq": 9,
    "words": [
      "石榴",
      "榴莲"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "矮",
    "pinyin": "ǎi",
    "grade": "G5上",
    "strokes": 13,
    "seq": 10,
    "words": [
      "矮小",
      "高矮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "箩",
    "pinyin": "luó",
    "grade": "G5上",
    "strokes": 14,
    "seq": 11,
    "words": [
      "箩筐",
      "竹箩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "杭",
    "pinyin": "háng",
    "grade": "G5上",
    "strokes": 8,
    "seq": 12,
    "words": [
      "杭州",
      "杭绸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "幽",
    "pinyin": "yōu",
    "grade": "G5上",
    "strokes": 9,
    "seq": 14,
    "words": [
      "幽静",
      "幽暗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "悉",
    "pinyin": "xī",
    "grade": "G5上",
    "strokes": 11,
    "seq": 15,
    "words": [
      "熟悉",
      "悉心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "雏",
    "pinyin": "chú",
    "grade": "G5上",
    "strokes": 13,
    "seq": 16,
    "words": [
      "雏鸟",
      "雏形"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "哟",
    "pinyin": "yō",
    "grade": "G5上",
    "strokes": 9,
    "seq": 17,
    "words": [
      "唉哟",
      "哟呵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "享",
    "pinyin": "xiǎng",
    "grade": "G5上",
    "strokes": 8,
    "seq": 19,
    "words": [
      "享受",
      "享乐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "陪",
    "pinyin": "péi",
    "grade": "G5上",
    "strokes": 10,
    "seq": 20,
    "words": [
      "陪伴",
      "陪同"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "睑",
    "pinyin": "jiǎn",
    "grade": "G5上",
    "strokes": 12,
    "seq": 22,
    "words": [
      "眼睑",
      "睑板"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "眸",
    "pinyin": "móu",
    "grade": "G5上",
    "strokes": 11,
    "seq": 23,
    "words": [
      "眼眸",
      "明眸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "咂",
    "pinyin": "zā",
    "grade": "G5上",
    "strokes": 8,
    "seq": 24,
    "words": [
      "咂嘴",
      "咂摸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "汛",
    "pinyin": "xùn",
    "grade": "G5上",
    "strokes": 6,
    "seq": 25,
    "words": [
      "汛期",
      "防汛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "挽",
    "pinyin": "wǎn",
    "grade": "G5上",
    "strokes": 10,
    "seq": 26,
    "words": [
      "挽手",
      "挽救"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "间",
    "pinyin": "jiàn",
    "grade": "G5上",
    "strokes": 7,
    "seq": 27,
    "words": [
      "间谍",
      "间隔"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiān",
      "jiàn"
    ],
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "惰",
    "pinyin": "duò",
    "grade": "G5上",
    "strokes": 12,
    "seq": 28,
    "words": [
      "懒惰",
      "惰性"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "衡",
    "pinyin": "héng",
    "grade": "G5上",
    "strokes": 16,
    "seq": 29,
    "words": [
      "平衡",
      "衡量"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "协",
    "pinyin": "xié",
    "grade": "G5上",
    "strokes": 6,
    "seq": 30,
    "words": [
      "协助",
      "协议"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "绰",
    "pinyin": "chuò",
    "grade": "G5上",
    "strokes": 11,
    "seq": 31,
    "words": [
      "宽绰",
      "绰号"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第5课",
    "pronunciations": [
      "chuò",
      "chāo"
    ]
  },
  {
    "char": "璧",
    "pinyin": "bì",
    "grade": "G5上",
    "strokes": 18,
    "seq": 32,
    "words": [
      "和氏璧",
      "白璧无瑕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "臣",
    "pinyin": "chén",
    "grade": "G5上",
    "strokes": 6,
    "seq": 33,
    "words": [
      "大臣",
      "臣民"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "罪",
    "pinyin": "zuì",
    "grade": "G5上",
    "strokes": 13,
    "seq": 38,
    "words": [
      "犯罪",
      "罪恶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "廉",
    "pinyin": "lián",
    "grade": "G5上",
    "strokes": 13,
    "seq": 39,
    "words": [
      "廉洁",
      "廉价"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "御",
    "pinyin": "yù",
    "grade": "G5上",
    "strokes": 12,
    "seq": 41,
    "words": [
      "防御",
      "抵御"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "辞",
    "pinyin": "cí",
    "grade": "G5上",
    "strokes": 13,
    "seq": 42,
    "words": [
      "辞退",
      "辞职"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "辱",
    "pinyin": "rǔ",
    "grade": "G5上",
    "strokes": 10,
    "seq": 43,
    "words": [
      "侮辱",
      "耻辱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "擅",
    "pinyin": "shàn",
    "grade": "G5上",
    "strokes": 16,
    "seq": 44,
    "words": [
      "擅长",
      "擅自"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "缶",
    "pinyin": "fǒu",
    "grade": "G5上",
    "strokes": 6,
    "seq": 45,
    "words": [
      "瓦缶",
      "击缶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "卿",
    "pinyin": "qīng",
    "grade": "G5上",
    "strokes": 10,
    "seq": 46,
    "words": [
      "爱卿",
      "卿相"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "削",
    "pinyin": "xiāo",
    "grade": "G5上",
    "strokes": 9,
    "seq": 47,
    "words": [
      "削皮",
      "削铅笔"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xuē",
      "xiāo",
      "qiào",
      "shào"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "鸵",
    "pinyin": "tuó",
    "grade": "G5上",
    "strokes": 10,
    "seq": 49,
    "words": [
      "鸵鸟",
      "鸵鸟蛋"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "赢",
    "pinyin": "yíng",
    "grade": "G5上",
    "strokes": 17,
    "seq": 50,
    "words": [
      "输赢",
      "赢家"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "冠",
    "pinyin": "guàn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 51,
    "words": [
      "冠军",
      "夺冠"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "guān",
      "guàn"
    ],
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "侵",
    "pinyin": "qīn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 52,
    "words": [
      "侵略",
      "入侵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "垒",
    "pinyin": "lěi",
    "grade": "G5上",
    "strokes": 9,
    "seq": 54,
    "words": [
      "堡垒",
      "垒球"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "任",
    "pinyin": "rén",
    "grade": "G5上",
    "strokes": 6,
    "seq": 55,
    "words": [
      "任丘",
      "任正非"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "rèn",
      "rén"
    ],
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "丘",
    "pinyin": "qiū",
    "grade": "G5上",
    "strokes": 5,
    "seq": 56,
    "words": [
      "山丘",
      "丘陵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "搁",
    "pinyin": "gē",
    "grade": "G5上",
    "strokes": 12,
    "seq": 57,
    "words": [
      "搁置",
      "搁下"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "陷",
    "pinyin": "xiàn",
    "grade": "G5上",
    "strokes": 10,
    "seq": 58,
    "words": [
      "陷阱",
      "陷害"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "拐",
    "pinyin": "guǎi",
    "grade": "G5上",
    "strokes": 8,
    "seq": 59,
    "words": [
      "拐弯",
      "拐杖"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "岔",
    "pinyin": "chà",
    "grade": "G5上",
    "strokes": 7,
    "seq": 60,
    "words": [
      "岔路",
      "岔口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "酬",
    "pinyin": "chóu",
    "grade": "G5上",
    "strokes": 13,
    "seq": 61,
    "words": [
      "报酬",
      "酬谢"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "誓",
    "pinyin": "shì",
    "grade": "G5上",
    "strokes": 14,
    "seq": 62,
    "words": [
      "誓言",
      "发誓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "谎",
    "pinyin": "huǎng",
    "grade": "G5上",
    "strokes": 11,
    "seq": 63,
    "words": [
      "说谎",
      "谎言"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "牺",
    "pinyin": "xī",
    "grade": "G5上",
    "strokes": 10,
    "seq": 64,
    "words": [
      "牺牲",
      "牺性"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "嫂",
    "pinyin": "sǎo",
    "grade": "G5上",
    "strokes": 12,
    "seq": 65,
    "words": [
      "嫂子",
      "大嫂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "恳",
    "pinyin": "kěn",
    "grade": "G5上",
    "strokes": 10,
    "seq": 66,
    "words": [
      "诚恳",
      "恳求"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "筛",
    "pinyin": "shāi",
    "grade": "G5上",
    "strokes": 12,
    "seq": 67,
    "words": [
      "筛选",
      "筛子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "歹",
    "pinyin": "dǎi",
    "grade": "G5上",
    "strokes": 4,
    "seq": 68,
    "words": [
      "歹徒",
      "好歹"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "罕",
    "pinyin": "hǎn",
    "grade": "G5上",
    "strokes": 7,
    "seq": 69,
    "words": [
      "罕见",
      "稀罕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "梭",
    "pinyin": "suō",
    "grade": "G5上",
    "strokes": 11,
    "seq": 70,
    "words": [
      "穿梭",
      "梭子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "监",
    "pinyin": "jiān",
    "grade": "G5上",
    "strokes": 10,
    "seq": 71,
    "words": [
      "监督",
      "监控"
    ],
    "isDuoyinzi": true,
    "section": "阅读",
    "lesson": "第10课",
    "pronunciations": [
      "jiān",
      "jiàn"
    ]
  },
  {
    "char": "狱",
    "pinyin": "yù",
    "grade": "G5上",
    "strokes": 9,
    "seq": 72,
    "words": [
      "监狱",
      "地狱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "酿",
    "pinyin": "niàng",
    "grade": "G5上",
    "strokes": 14,
    "seq": 73,
    "words": [
      "酿酒",
      "酿造"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "瞌",
    "pinyin": "kē",
    "grade": "G5上",
    "strokes": 15,
    "seq": 74,
    "words": [
      "瞌睡",
      "打瞌睡"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "落",
    "pinyin": "là",
    "grade": "G5上",
    "strokes": 12,
    "seq": 75,
    "words": [
      "丢三落四",
      "一字不落"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "luò",
      "là"
    ],
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "俭",
    "pinyin": "jiǎn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 77,
    "words": [
      "节俭",
      "勤俭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "皇",
    "pinyin": "huáng",
    "grade": "G5上",
    "strokes": 9,
    "seq": 78,
    "words": [
      "皇帝",
      "皇宫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "偎",
    "pinyin": "wēi",
    "grade": "G5上",
    "strokes": 11,
    "seq": 79,
    "words": [
      "依偎",
      "偎依"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "珊",
    "pinyin": "shān",
    "grade": "G5上",
    "strokes": 9,
    "seq": 81,
    "words": [
      "珊瑚",
      "珊瑚礁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "瑚",
    "pinyin": "hú",
    "grade": "G5上",
    "strokes": 13,
    "seq": 82,
    "words": [
      "珊瑚",
      "瑚琏"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "礁",
    "pinyin": "jiāo",
    "grade": "G5上",
    "strokes": 17,
    "seq": 83,
    "words": [
      "礁石",
      "暗礁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "筐",
    "pinyin": "kuāng",
    "grade": "G5上",
    "strokes": 12,
    "seq": 84,
    "words": [
      "竹筐",
      "筐子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "拗",
    "pinyin": "ǎo",
    "grade": "G5上",
    "strokes": 8,
    "seq": 85,
    "words": [
      "执拗",
      "拗口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "乃",
    "pinyin": "nǎi",
    "grade": "G5上",
    "strokes": 2,
    "seq": 86,
    "words": [
      "乃是",
      "乃至"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "熏",
    "pinyin": "xūn",
    "grade": "G5上",
    "strokes": 14,
    "seq": 87,
    "words": [
      "熏陶",
      "熏染"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "亥",
    "pinyin": "hài",
    "grade": "G5上",
    "strokes": 6,
    "seq": 88,
    "words": [
      "亥时",
      "辛亥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "恃",
    "pinyin": "shì",
    "grade": "G5上",
    "strokes": 9,
    "seq": 89,
    "words": [
      "有恃无恐",
      "恃强凌弱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "擞",
    "pinyin": "sǒu",
    "grade": "G5上",
    "strokes": 16,
    "seq": 90,
    "words": [
      "精神抖擞",
      "擞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "泻",
    "pinyin": "xiè",
    "grade": "G5上",
    "strokes": 8,
    "seq": 91,
    "words": [
      "倾泻",
      "腹泻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "鳞",
    "pinyin": "lín",
    "grade": "G5上",
    "strokes": 20,
    "seq": 92,
    "words": [
      "鱼鳞",
      "鳞片"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "惶",
    "pinyin": "huáng",
    "grade": "G5上",
    "strokes": 12,
    "seq": 93,
    "words": [
      "惶恐",
      "惊惶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "胎",
    "pinyin": "tāi",
    "grade": "G5上",
    "strokes": 9,
    "seq": 94,
    "words": [
      "胎儿",
      "轮胎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "履",
    "pinyin": "lǚ",
    "grade": "G5上",
    "strokes": 15,
    "seq": 95,
    "words": [
      "履行",
      "履历"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "哉",
    "pinyin": "zāi",
    "grade": "G5上",
    "strokes": 9,
    "seq": 96,
    "words": [
      "善哉",
      "快哉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "估",
    "pinyin": "gū",
    "grade": "G5上",
    "strokes": 7,
    "seq": 97,
    "words": [
      "估计",
      "估算"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "煌",
    "pinyin": "huáng",
    "grade": "G5上",
    "strokes": 13,
    "seq": 98,
    "words": [
      "辉煌",
      "金碧辉煌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "珑",
    "pinyin": "lóng",
    "grade": "G5上",
    "strokes": 9,
    "seq": 99,
    "words": [
      "玲珑",
      "玲珑剔透"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "剔",
    "pinyin": "tī",
    "grade": "G5上",
    "strokes": 10,
    "seq": 100,
    "words": [
      "挑剔",
      "剔除"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "澜",
    "pinyin": "lán",
    "grade": "G5上",
    "strokes": 15,
    "seq": 101,
    "words": [
      "波澜",
      "澜沧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "瑶",
    "pinyin": "yáo",
    "grade": "G5上",
    "strokes": 14,
    "seq": 102,
    "words": [
      "瑶池",
      "瑶族"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "陵",
    "pinyin": "líng",
    "grade": "G5上",
    "strokes": 10,
    "seq": 103,
    "words": [
      "丘陵",
      "中山陵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "宏",
    "pinyin": "hóng",
    "grade": "G5上",
    "strokes": 7,
    "seq": 104,
    "words": [
      "宏大",
      "宏伟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "奉",
    "pinyin": "fèng",
    "grade": "G5上",
    "strokes": 8,
    "seq": 105,
    "words": [
      "奉命",
      "奉献"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "烬",
    "pinyin": "jìn",
    "grade": "G5上",
    "strokes": 10,
    "seq": 106,
    "words": [
      "灰烬",
      "余烬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "瞒",
    "pinyin": "mán",
    "grade": "G5上",
    "strokes": 15,
    "seq": 107,
    "words": [
      "隐瞒",
      "瞒着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "域",
    "pinyin": "yù",
    "grade": "G5上",
    "strokes": 11,
    "seq": 108,
    "words": [
      "领域",
      "地域"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "艇",
    "pinyin": "tǐng",
    "grade": "G5上",
    "strokes": 12,
    "seq": 109,
    "words": [
      "游艇",
      "快艇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "矛",
    "pinyin": "máo",
    "grade": "G5上",
    "strokes": 5,
    "seq": 110,
    "words": [
      "矛盾",
      "矛头"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "盾",
    "pinyin": "dùn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 111,
    "words": [
      "矛盾",
      "盾牌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "筷",
    "pinyin": "kuài",
    "grade": "G5上",
    "strokes": 13,
    "seq": 112,
    "words": [
      "筷子",
      "碗筷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "炊",
    "pinyin": "chuī",
    "grade": "G5上",
    "strokes": 8,
    "seq": 113,
    "words": [
      "炊烟",
      "炊事"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "哼",
    "pinyin": "hng",
    "grade": "G5上",
    "strokes": 10,
    "seq": 114,
    "words": [
      "哼！",
      "哼！"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hēng",
      "hng"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "喉",
    "pinyin": "hóu",
    "grade": "G5上",
    "strokes": 12,
    "seq": 115,
    "words": [
      "喉咙",
      "喉结"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "咙",
    "pinyin": "lóng",
    "grade": "G5上",
    "strokes": 8,
    "seq": 116,
    "words": [
      "喉咙",
      "咙喉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "哽",
    "pinyin": "gěng",
    "grade": "G5上",
    "strokes": 10,
    "seq": 117,
    "words": [
      "哽咽",
      "哽住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "舀",
    "pinyin": "yǎo",
    "grade": "G5上",
    "strokes": 10,
    "seq": 120,
    "words": [
      "舀水",
      "舀起"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "摄",
    "pinyin": "shè",
    "grade": "G5上",
    "strokes": 13,
    "seq": 121,
    "words": [
      "拍摄",
      "摄影"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "殖",
    "pinyin": "zhí",
    "grade": "G5上",
    "strokes": 12,
    "seq": 122,
    "words": [
      "繁殖",
      "殖民"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "炭",
    "pinyin": "tàn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 123,
    "words": [
      "木炭",
      "煤炭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "疗",
    "pinyin": "liáo",
    "grade": "G5上",
    "strokes": 7,
    "seq": 124,
    "words": [
      "治疗",
      "疗养"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "矫",
    "pinyin": "jiǎo",
    "grade": "G5上",
    "strokes": 11,
    "seq": 126,
    "words": [
      "矫健",
      "矫正"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "歇",
    "pinyin": "xiē",
    "grade": "G5上",
    "strokes": 13,
    "seq": 127,
    "words": [
      "歇息",
      "歇脚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "杈",
    "pinyin": "chā",
    "grade": "G5上",
    "strokes": 7,
    "seq": 128,
    "words": [
      "树杈",
      "丫杈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "藓",
    "pinyin": "xiǎn",
    "grade": "G5上",
    "strokes": 17,
    "seq": 129,
    "words": [
      "苔藓",
      "青藓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "狭",
    "pinyin": "xiá",
    "grade": "G5上",
    "strokes": 9,
    "seq": 130,
    "words": [
      "狭窄",
      "狭小"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "勉",
    "pinyin": "miǎn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 131,
    "words": [
      "勉强",
      "勤勉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "锥",
    "pinyin": "zhuī",
    "grade": "G5上",
    "strokes": 13,
    "seq": 132,
    "words": [
      "锥子",
      "圆锥"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "魄",
    "pinyin": "pò",
    "grade": "G5上",
    "strokes": 14,
    "seq": 133,
    "words": [
      "魄力",
      "气魄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "抑",
    "pinyin": "yì",
    "grade": "G5上",
    "strokes": 7,
    "seq": 134,
    "words": [
      "抑制",
      "压抑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "颓",
    "pinyin": "tuí",
    "grade": "G5上",
    "strokes": 13,
    "seq": 135,
    "words": [
      "颓废",
      "颓唐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "纫",
    "pinyin": "rèn",
    "grade": "G5上",
    "strokes": 6,
    "seq": 136,
    "words": [
      "缝纫",
      "纫针"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "噪",
    "pinyin": "zào",
    "grade": "G5上",
    "strokes": 16,
    "seq": 137,
    "words": [
      "噪音",
      "鼓噪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "惫",
    "pinyin": "bèi",
    "grade": "G5上",
    "strokes": 12,
    "seq": 139,
    "words": [
      "疲惫",
      "惫懒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "耽",
    "pinyin": "dān",
    "grade": "G5上",
    "strokes": 10,
    "seq": 140,
    "words": [
      "耽误",
      "耽搁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "兜",
    "pinyin": "dōu",
    "grade": "G5上",
    "strokes": 11,
    "seq": 141,
    "words": [
      "兜住",
      "衣兜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "权",
    "pinyin": "quán",
    "grade": "G5上",
    "strokes": 6,
    "seq": 142,
    "words": [
      "权力",
      "权利"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "茧",
    "pinyin": "jiǎn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 143,
    "words": [
      "蚕茧",
      "茧子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "栈",
    "pinyin": "zhàn",
    "grade": "G5上",
    "strokes": 9,
    "seq": 144,
    "words": [
      "客栈",
      "栈道"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "冤",
    "pinyin": "yuān",
    "grade": "G5上",
    "strokes": 10,
    "seq": 145,
    "words": [
      "冤枉",
      "冤屈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "枉",
    "pinyin": "wǎng",
    "grade": "G5上",
    "strokes": 8,
    "seq": 146,
    "words": [
      "冤枉",
      "枉然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "恍",
    "pinyin": "huǎng",
    "grade": "G5上",
    "strokes": 9,
    "seq": 147,
    "words": [
      "恍惚",
      "恍然大悟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "惚",
    "pinyin": "hū",
    "grade": "G5上",
    "strokes": 11,
    "seq": 148,
    "words": [
      "恍惚",
      "惚忽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "跷",
    "pinyin": "qiāo",
    "grade": "G5上",
    "strokes": 13,
    "seq": 149,
    "words": [
      "跷脚",
      "跷跷板"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "僻",
    "pinyin": "pì",
    "grade": "G5上",
    "strokes": 15,
    "seq": 150,
    "words": [
      "偏僻",
      "僻静"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "迪",
    "pinyin": "dí",
    "grade": "G5上",
    "strokes": 8,
    "seq": 152,
    "words": [
      "启迪",
      "迪斯科"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "嫁",
    "pinyin": "jià",
    "grade": "G5上",
    "strokes": 13,
    "seq": 153,
    "words": [
      "出嫁",
      "嫁人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "缴",
    "pinyin": "jiǎo",
    "grade": "G5上",
    "strokes": 16,
    "seq": 154,
    "words": [
      "上缴",
      "缴纳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "榜",
    "pinyin": "bǎng",
    "grade": "G5上",
    "strokes": 14,
    "seq": 155,
    "words": [
      "榜样",
      "榜单"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "兼",
    "pinyin": "jiān",
    "grade": "G5上",
    "strokes": 10,
    "seq": 156,
    "words": [
      "兼顾",
      "兼职"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "嘲",
    "pinyin": "cháo",
    "grade": "G5上",
    "strokes": 15,
    "seq": 157,
    "words": [
      "嘲笑",
      "嘲讽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "枕",
    "pinyin": "zhěn",
    "grade": "G5上",
    "strokes": 8,
    "seq": 158,
    "words": [
      "枕头",
      "枕木"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "腼",
    "pinyin": "miǎn",
    "grade": "G5上",
    "strokes": 13,
    "seq": 159,
    "words": [
      "腼腆",
      "腼然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "腆",
    "pinyin": "tiǎn",
    "grade": "G5上",
    "strokes": 12,
    "seq": 160,
    "words": [
      "腼腆",
      "腆脸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "誊",
    "pinyin": "téng",
    "grade": "G5上",
    "strokes": 13,
    "seq": 161,
    "words": [
      "誊写",
      "誊抄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "版",
    "pinyin": "bǎn",
    "grade": "G5上",
    "strokes": 8,
    "seq": 163,
    "words": [
      "出版",
      "版面"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "歧",
    "pinyin": "qí",
    "grade": "G5上",
    "strokes": 8,
    "seq": 165,
    "words": [
      "歧义",
      "歧视"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "谨",
    "pinyin": "jǐn",
    "grade": "G5上",
    "strokes": 13,
    "seq": 166,
    "words": [
      "谨慎",
      "严谨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "榆",
    "pinyin": "yú",
    "grade": "G5上",
    "strokes": 13,
    "seq": 167,
    "words": [
      "榆树",
      "榆钱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "畔",
    "pinyin": "pàn",
    "grade": "G5上",
    "strokes": 10,
    "seq": 168,
    "words": [
      "湖畔",
      "河畔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "聒",
    "pinyin": "guā",
    "grade": "G5上",
    "strokes": 12,
    "seq": 170,
    "words": [
      "聒噪",
      "聒耳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "桨",
    "pinyin": "jiǎng",
    "grade": "G5上",
    "strokes": 10,
    "seq": 171,
    "words": [
      "船桨",
      "双桨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "桩",
    "pinyin": "zhuāng",
    "grade": "G5上",
    "strokes": 10,
    "seq": 172,
    "words": [
      "木桩",
      "打桩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "暇",
    "pinyin": "xiá",
    "grade": "G5上",
    "strokes": 13,
    "seq": 173,
    "words": [
      "闲暇",
      "无暇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "悄",
    "pinyin": "qiǎo",
    "grade": "G5上",
    "strokes": 10,
    "seq": 174,
    "words": [
      "悄然",
      "悄声"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "qiāo",
      "qiǎo"
    ],
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "累",
    "pinyin": "léi",
    "grade": "G5上",
    "strokes": 11,
    "seq": 175,
    "words": [
      "果实累累",
      "累赘"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "lèi",
      "lěi",
      "léi"
    ],
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "嫦",
    "pinyin": "cháng",
    "grade": "G5上",
    "strokes": 14,
    "seq": 176,
    "words": [
      "嫦娥",
      "嫦娥奔月"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "娥",
    "pinyin": "é",
    "grade": "G5上",
    "strokes": 10,
    "seq": 177,
    "words": [
      "嫦娥",
      "娥眉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "嫉",
    "pinyin": "jí",
    "grade": "G5上",
    "strokes": 13,
    "seq": 178,
    "words": [
      "嫉妒",
      "嫉恨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "妒",
    "pinyin": "dù",
    "grade": "G5上",
    "strokes": 7,
    "seq": 179,
    "words": [
      "嫉妒",
      "妒忌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "耻",
    "pinyin": "chǐ",
    "grade": "G5上",
    "strokes": 10,
    "seq": 181,
    "words": [
      "耻辱",
      "可耻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "识",
    "pinyin": "zhì",
    "grade": "G5上",
    "strokes": 7,
    "seq": 182,
    "words": [
      "标识",
      "博闻强识"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "shí",
      "zhì"
    ],
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "寝",
    "pinyin": "qǐn",
    "grade": "G5上",
    "strokes": 13,
    "seq": 183,
    "words": [
      "就寝",
      "寝室"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "矣",
    "pinyin": "yǐ",
    "grade": "G5上",
    "strokes": 7,
    "seq": 184,
    "words": [
      "矣哉",
      "悔之晚矣"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第24课"
  },
  {
    "char": "宴",
    "pinyin": "yàn",
    "grade": "G5上",
    "strokes": 10,
    "seq": 187,
    "words": [
      "宴会",
      "宴席"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "斩",
    "pinyin": "zhǎn",
    "grade": "G5上",
    "strokes": 8,
    "seq": 188,
    "words": [
      "斩断",
      "斩首"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "凯",
    "pinyin": "kǎi",
    "grade": "G5上",
    "strokes": 8,
    "seq": 189,
    "words": [
      "凯旋",
      "凯歌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "葛",
    "pinyin": "gé",
    "grade": "G5上",
    "strokes": 12,
    "seq": 190,
    "words": [
      "葛藤",
      "诸葛"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "述",
    "pinyin": "shù",
    "grade": "G5上",
    "strokes": 8,
    "seq": 191,
    "words": [
      "描述",
      "讲述"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "传",
    "pinyin": "zhuàn",
    "grade": "G5上",
    "strokes": 6,
    "seq": 192,
    "words": [
      "传记",
      "列传"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chuán",
      "zhuàn"
    ],
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "鲁",
    "pinyin": "lǔ",
    "grade": "G5上",
    "strokes": 12,
    "seq": 193,
    "words": [
      "鲁班",
      "鲁莽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "煞",
    "pinyin": "shā",
    "grade": "G5上",
    "strokes": 13,
    "seq": 194,
    "words": [
      "煞车",
      "凶煞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "寇",
    "pinyin": "kòu",
    "grade": "G5上",
    "strokes": 11,
    "seq": 195,
    "words": [
      "敌寇",
      "倭寇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "贾",
    "pinyin": "jiǎ",
    "grade": "G5上",
    "strokes": 10,
    "seq": 196,
    "words": [
      "商贾",
      "姓贾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "卷",
    "pinyin": "juǎn",
    "grade": "G5上",
    "strokes": 8,
    "seq": 197,
    "words": [
      "卷帘",
      "卷起"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "juàn",
      "juǎn"
    ],
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "刊",
    "pinyin": "kān",
    "grade": "G5上",
    "strokes": 5,
    "seq": 198,
    "words": [
      "刊物",
      "报刊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "琐",
    "pinyin": "suǒ",
    "grade": "G5上",
    "strokes": 11,
    "seq": 199,
    "words": [
      "琐碎",
      "琐事"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "呻",
    "pinyin": "shēn",
    "grade": "G5上",
    "strokes": 8,
    "seq": 200,
    "words": [
      "呻吟",
      "吟呻"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "某",
    "pinyin": "mǒu",
    "grade": "G5上",
    "strokes": 9,
    "seq": 201,
    "words": [
      "某人",
      "某个"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第25课"
  },
  {
    "char": "喻",
    "pinyin": "yù",
    "grade": "G5上",
    "strokes": 12,
    "seq": 202,
    "words": [
      "比喻",
      "家喻户晓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "差",
    "pinyin": "chāi",
    "grade": "G5上",
    "strokes": 9,
    "seq": 203,
    "words": [
      "出差",
      "差事"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chā",
      "chà",
      "chāi"
    ],
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "瘾",
    "pinyin": "yǐn",
    "grade": "G5上",
    "strokes": 16,
    "seq": 204,
    "words": [
      "上瘾",
      "网瘾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "奔",
    "pinyin": "bèn",
    "grade": "G5上",
    "strokes": 8,
    "seq": 205,
    "words": [
      "投奔",
      "奔向"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bēn",
      "bèn"
    ],
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "籍",
    "pinyin": "jí",
    "grade": "G5上",
    "strokes": 20,
    "seq": 206,
    "words": [
      "书籍",
      "国籍"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "偿",
    "pinyin": "cháng",
    "grade": "G5上",
    "strokes": 11,
    "seq": 208,
    "words": [
      "赔偿",
      "偿还"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "甸",
    "pinyin": "diān",
    "grade": "G5上",
    "strokes": 7,
    "seq": 209,
    "words": [
      "沉甸甸",
      "甸子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "悟",
    "pinyin": "wù",
    "grade": "G5上",
    "strokes": 10,
    "seq": 210,
    "words": [
      "领悟",
      "觉悟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "馈",
    "pinyin": "kuì",
    "grade": "G5上",
    "strokes": 12,
    "seq": 211,
    "words": [
      "馈赠",
      "反馈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "磁",
    "pinyin": "cí",
    "grade": "G5上",
    "strokes": 14,
    "seq": 212,
    "words": [
      "磁铁",
      "磁场"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "酵",
    "pinyin": "jiào",
    "grade": "G5上",
    "strokes": 14,
    "seq": 213,
    "words": [
      "发酵",
      "酵母"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "皎",
    "pinyin": "jiǎo",
    "grade": "G5上",
    "strokes": 11,
    "seq": 214,
    "words": [
      "皎洁",
      "皎月"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "鉴",
    "pinyin": "jiàn",
    "grade": "G5上",
    "strokes": 13,
    "seq": 215,
    "words": [
      "借鉴",
      "鉴定"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "沥",
    "pinyin": "lì",
    "grade": "G5上",
    "strokes": 7,
    "seq": 216,
    "words": [
      "沥青",
      "沥尽心血"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第26课"
  },
  {
    "char": "昼",
    "pinyin": "zhòu",
    "grade": "G5下",
    "strokes": 9,
    "seq": 1,
    "words": [
      "白昼",
      "昼夜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "耘",
    "pinyin": "yún",
    "grade": "G5下",
    "strokes": 10,
    "seq": 2,
    "words": [
      "耕耘",
      "耘田"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "供",
    "pinyin": "gòng",
    "grade": "G5下",
    "strokes": 8,
    "seq": 3,
    "words": [
      "供品",
      "供奉"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "gōng",
      "gòng"
    ],
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "稚",
    "pinyin": "zhì",
    "grade": "G5下",
    "strokes": 13,
    "seq": 4,
    "words": [
      "幼稚",
      "稚嫩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "漪",
    "pinyin": "yī",
    "grade": "G5下",
    "strokes": 14,
    "seq": 5,
    "words": [
      "涟漪",
      "清漪"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第1课"
  },
  {
    "char": "蚱",
    "pinyin": "zhà",
    "grade": "G5下",
    "strokes": 11,
    "seq": 6,
    "words": [
      "蚱蜢",
      "蚱蜢虫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "樱",
    "pinyin": "yīng",
    "grade": "G5下",
    "strokes": 15,
    "seq": 8,
    "words": [
      "樱花",
      "樱桃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "蚌",
    "pinyin": "bàng",
    "grade": "G5下",
    "strokes": 10,
    "seq": 9,
    "words": [
      "河蚌",
      "蚌壳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "割",
    "pinyin": "gē",
    "grade": "G5下",
    "strokes": 12,
    "seq": 10,
    "words": [
      "割草",
      "收割"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "嘟",
    "pinyin": "dū",
    "grade": "G5下",
    "strokes": 13,
    "seq": 11,
    "words": [
      "嘟嘟",
      "嘟囔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "倭",
    "pinyin": "wō",
    "grade": "G5下",
    "strokes": 10,
    "seq": 12,
    "words": [
      "倭瓜",
      "倭寇"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "拴",
    "pinyin": "shuān",
    "grade": "G5下",
    "strokes": 9,
    "seq": 13,
    "words": [
      "拴住",
      "拴马"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "啰",
    "pinyin": "luō",
    "grade": "G5下",
    "strokes": 11,
    "seq": 14,
    "words": [
      "啰嗦",
      "啰唆"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "逛",
    "pinyin": "guàng",
    "grade": "G5下",
    "strokes": 10,
    "seq": 15,
    "words": [
      "逛街",
      "逛公园"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第2课"
  },
  {
    "char": "徘",
    "pinyin": "pái",
    "grade": "G5下",
    "strokes": 11,
    "seq": 16,
    "words": [
      "徘徊",
      "徘徊不定"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "徊",
    "pinyin": "huái",
    "grade": "G5下",
    "strokes": 9,
    "seq": 17,
    "words": [
      "徘徊",
      "徊徘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "渺",
    "pinyin": "miǎo",
    "grade": "G5下",
    "strokes": 12,
    "seq": 18,
    "words": [
      "渺小",
      "渺茫"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "篝",
    "pinyin": "gōu",
    "grade": "G5下",
    "strokes": 16,
    "seq": 19,
    "words": [
      "篝火",
      "篝灯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "澄",
    "pinyin": "chéng",
    "grade": "G5下",
    "strokes": 15,
    "seq": 21,
    "words": [
      "澄澈",
      "澄清"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "澈",
    "pinyin": "chè",
    "grade": "G5下",
    "strokes": 15,
    "seq": 22,
    "words": [
      "清澈",
      "澄澈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "旖",
    "pinyin": "yǐ",
    "grade": "G5下",
    "strokes": 14,
    "seq": 23,
    "words": [
      "旖旎",
      "旖旎风光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "旎",
    "pinyin": "nǐ",
    "grade": "G5下",
    "strokes": 11,
    "seq": 24,
    "words": [
      "旖旎",
      "旎光"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "瑞",
    "pinyin": "ruì",
    "grade": "G5下",
    "strokes": 13,
    "seq": 25,
    "words": [
      "祥瑞",
      "瑞士"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "莱",
    "pinyin": "lái",
    "grade": "G5下",
    "strokes": 10,
    "seq": 26,
    "words": [
      "蓬莱",
      "莱茵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "垠",
    "pinyin": "yín",
    "grade": "G5下",
    "strokes": 9,
    "seq": 27,
    "words": [
      "无垠",
      "一望无垠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "顷",
    "pinyin": "qǐng",
    "grade": "G5下",
    "strokes": 8,
    "seq": 28,
    "words": [
      "顷刻",
      "公顷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "峨",
    "pinyin": "é",
    "grade": "G5下",
    "strokes": 10,
    "seq": 29,
    "words": [
      "巍峨",
      "峨眉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "燕",
    "pinyin": "yān",
    "grade": "G5下",
    "strokes": 16,
    "seq": 30,
    "words": [
      "燕国",
      "燕山"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "yàn",
      "yān"
    ],
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "缀",
    "pinyin": "zhuì",
    "grade": "G5下",
    "strokes": 11,
    "seq": 31,
    "words": [
      "点缀",
      "缀满"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第3课"
  },
  {
    "char": "腮",
    "pinyin": "sāi",
    "grade": "G5下",
    "strokes": 13,
    "seq": 32,
    "words": [
      "腮帮",
      "腮红"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "虬",
    "pinyin": "qiú",
    "grade": "G5下",
    "strokes": 7,
    "seq": 33,
    "words": [
      "虬枝",
      "虬龙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "玷",
    "pinyin": "diàn",
    "grade": "G5下",
    "strokes": 9,
    "seq": 34,
    "words": [
      "玷污",
      "玷辱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "郑",
    "pinyin": "zhèng",
    "grade": "G5下",
    "strokes": 8,
    "seq": 35,
    "words": [
      "郑州",
      "郑重"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "秉",
    "pinyin": "bǐng",
    "grade": "G5下",
    "strokes": 8,
    "seq": 36,
    "words": [
      "秉承",
      "秉性"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "飕",
    "pinyin": "sōu",
    "grade": "G5下",
    "strokes": 13,
    "seq": 37,
    "words": [
      "凉飕飕",
      "冷飕飕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "撩",
    "pinyin": "liāo",
    "grade": "G5下",
    "strokes": 15,
    "seq": 39,
    "words": [
      "撩起",
      "撩拨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "绢",
    "pinyin": "juàn",
    "grade": "G5下",
    "strokes": 10,
    "seq": 40,
    "words": [
      "手绢",
      "绢花"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "侨",
    "pinyin": "qiáo",
    "grade": "G5下",
    "strokes": 8,
    "seq": 41,
    "words": [
      "华侨",
      "侨胞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "眷",
    "pinyin": "juàn",
    "grade": "G5下",
    "strokes": 11,
    "seq": 42,
    "words": [
      "眷恋",
      "眷属"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第4课"
  },
  {
    "char": "瑜",
    "pinyin": "yú",
    "grade": "G5下",
    "strokes": 13,
    "seq": 43,
    "words": [
      "瑕不掩瑜",
      "瑜珈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "忌",
    "pinyin": "jì",
    "grade": "G5下",
    "strokes": 7,
    "seq": 44,
    "words": [
      "忌讳",
      "禁忌"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "督",
    "pinyin": "dū",
    "grade": "G5下",
    "strokes": 13,
    "seq": 45,
    "words": [
      "监督",
      "督促"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "幔",
    "pinyin": "màn",
    "grade": "G5下",
    "strokes": 14,
    "seq": 46,
    "words": [
      "布幔",
      "帐幔"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "翎",
    "pinyin": "líng",
    "grade": "G5下",
    "strokes": 11,
    "seq": 47,
    "words": [
      "翎毛",
      "花翎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "寨",
    "pinyin": "zhài",
    "grade": "G5下",
    "strokes": 14,
    "seq": 48,
    "words": [
      "山寨",
      "村寨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "擂",
    "pinyin": "léi",
    "grade": "G5下",
    "strokes": 16,
    "seq": 49,
    "words": [
      "擂台",
      "擂鼓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "呐",
    "pinyin": "nà",
    "grade": "G5下",
    "strokes": 7,
    "seq": 50,
    "words": [
      "呐喊",
      "唢呐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "弩",
    "pinyin": "nǔ",
    "grade": "G5下",
    "strokes": 8,
    "seq": 51,
    "words": [
      "弓弩",
      "弩弓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "丞",
    "pinyin": "chéng",
    "grade": "G5下",
    "strokes": 6,
    "seq": 52,
    "words": [
      "丞相",
      "县丞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第5课"
  },
  {
    "char": "倚",
    "pinyin": "yǐ",
    "grade": "G5下",
    "strokes": 10,
    "seq": 53,
    "words": [
      "倚靠",
      "倚着"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "箸",
    "pinyin": "zhù",
    "grade": "G5下",
    "strokes": 14,
    "seq": 54,
    "words": [
      "竹箸",
      "碗箸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "碟",
    "pinyin": "dié",
    "grade": "G5下",
    "strokes": 14,
    "seq": 55,
    "words": [
      "碟子",
      "飞碟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "俺",
    "pinyin": "ǎn",
    "grade": "G5下",
    "strokes": 10,
    "seq": 57,
    "words": [
      "俺们",
      "俺家"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "绰",
    "pinyin": "chāo",
    "grade": "G5下",
    "strokes": 11,
    "seq": 58,
    "words": [
      "绰起",
      "绰刀"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "chuò",
      "chāo"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "擒",
    "pinyin": "qín",
    "grade": "G5下",
    "strokes": 15,
    "seq": 59,
    "words": [
      "擒拿",
      "生擒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "勿",
    "pinyin": "wù",
    "grade": "G5下",
    "strokes": 4,
    "seq": 60,
    "words": [
      "请勿",
      "勿动"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "笠",
    "pinyin": "lì",
    "grade": "G5下",
    "strokes": 11,
    "seq": 61,
    "words": [
      "斗笠",
      "竹笠"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "肋",
    "pinyin": "lē",
    "grade": "G5下",
    "strokes": 6,
    "seq": 62,
    "words": [
      "肋骨",
      "肋条"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "踉",
    "pinyin": "liáng",
    "grade": "G5下",
    "strokes": 14,
    "seq": 63,
    "words": [
      "踉跄",
      "踉踉跄跄"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "跄",
    "pinyin": "qiāng",
    "grade": "G5下",
    "strokes": 11,
    "seq": 64,
    "words": [
      "踉跄",
      "跄踉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "呵",
    "pinyin": "a",
    "grade": "G5下",
    "strokes": 8,
    "seq": 65,
    "words": [
      "来呵",
      "好呵"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "hē",
      "a"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "胯",
    "pinyin": "kuà",
    "grade": "G5下",
    "strokes": 10,
    "seq": 66,
    "words": [
      "胯下",
      "胯骨"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "霹",
    "pinyin": "pī",
    "grade": "G5下",
    "strokes": 21,
    "seq": 67,
    "words": [
      "霹雳",
      "晴天霹雳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "雳",
    "pinyin": "lì",
    "grade": "G5下",
    "strokes": 12,
    "seq": 68,
    "words": [
      "霹雳",
      "霹雳声"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "咆",
    "pinyin": "páo",
    "grade": "G5下",
    "strokes": 8,
    "seq": 69,
    "words": [
      "咆哮",
      "咆哮如雷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "哮",
    "pinyin": "xiāo",
    "grade": "G5下",
    "strokes": 10,
    "seq": 70,
    "words": [
      "咆哮",
      "哮喘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "锤",
    "pinyin": "chuí",
    "grade": "G5下",
    "strokes": 13,
    "seq": 71,
    "words": [
      "铁锤",
      "锤子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "泊",
    "pinyin": "pō",
    "grade": "G5下",
    "strokes": 8,
    "seq": 72,
    "words": [
      "湖泊",
      "水泊"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "bó",
      "pō"
    ],
    "section": "阅读",
    "lesson": "第6课"
  },
  {
    "char": "芝",
    "pinyin": "zhī",
    "grade": "G5下",
    "strokes": 6,
    "seq": 73,
    "words": [
      "芝麻",
      "灵芝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "遂",
    "pinyin": "suì",
    "grade": "G5下",
    "strokes": 12,
    "seq": 74,
    "words": [
      "遂愿",
      "未遂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "迸",
    "pinyin": "bèng",
    "grade": "G5下",
    "strokes": 9,
    "seq": 75,
    "words": [
      "迸发",
      "迸溅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "涧",
    "pinyin": "jiàn",
    "grade": "G5下",
    "strokes": 10,
    "seq": 76,
    "words": [
      "山涧",
      "溪涧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "獐",
    "pinyin": "zhāng",
    "grade": "G5下",
    "strokes": 14,
    "seq": 77,
    "words": [
      "獐子",
      "獐鹿"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "猕",
    "pinyin": "mí",
    "grade": "G5下",
    "strokes": 11,
    "seq": 78,
    "words": [
      "猕猴",
      "猕猴桃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "猿",
    "pinyin": "yuán",
    "grade": "G5下",
    "strokes": 13,
    "seq": 79,
    "words": [
      "猿猴",
      "猿人"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "耶",
    "pinyin": "yé",
    "grade": "G5下",
    "strokes": 8,
    "seq": 80,
    "words": [
      "耶稣",
      "耶路撒冷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "挈",
    "pinyin": "qiè",
    "grade": "G5下",
    "strokes": 10,
    "seq": 81,
    "words": [
      "提挈",
      "挈带"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "瞑",
    "pinyin": "míng",
    "grade": "G5下",
    "strokes": 15,
    "seq": 82,
    "words": [
      "瞑目",
      "死不瞑目"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "窍",
    "pinyin": "qiào",
    "grade": "G5下",
    "strokes": 10,
    "seq": 83,
    "words": [
      "诀窍",
      "窍门"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "碣",
    "pinyin": "jié",
    "grade": "G5下",
    "strokes": 14,
    "seq": 84,
    "words": [
      "石碣",
      "碣石"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "楷",
    "pinyin": "kǎi",
    "grade": "G5下",
    "strokes": 13,
    "seq": 85,
    "words": [
      "楷书",
      "楷模"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "镌",
    "pinyin": "juān",
    "grade": "G5下",
    "strokes": 15,
    "seq": 86,
    "words": [
      "镌刻",
      "镌石"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "挠",
    "pinyin": "náo",
    "grade": "G5下",
    "strokes": 9,
    "seq": 87,
    "words": [
      "阻挠",
      "挠痒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "劣",
    "pinyin": "liè",
    "grade": "G5下",
    "strokes": 6,
    "seq": 88,
    "words": [
      "恶劣",
      "劣质"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第7课"
  },
  {
    "char": "屉",
    "pinyin": "tì",
    "grade": "G5下",
    "strokes": 8,
    "seq": 90,
    "words": [
      "抽屉",
      "屉子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "嫣",
    "pinyin": "yān",
    "grade": "G5下",
    "strokes": 14,
    "seq": 91,
    "words": [
      "嫣然",
      "嫣然一笑"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "讳",
    "pinyin": "huì",
    "grade": "G5下",
    "strokes": 6,
    "seq": 92,
    "words": [
      "忌讳",
      "讳言"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "黛",
    "pinyin": "dài",
    "grade": "G5下",
    "strokes": 17,
    "seq": 93,
    "words": [
      "粉黛",
      "黛色"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "晦",
    "pinyin": "huì",
    "grade": "G5下",
    "strokes": 11,
    "seq": 94,
    "words": [
      "晦暗",
      "晦气"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "墩",
    "pinyin": "dūn",
    "grade": "G5下",
    "strokes": 15,
    "seq": 95,
    "words": [
      "桥墩",
      "墩子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "钗",
    "pinyin": "chāi",
    "grade": "G5下",
    "strokes": 8,
    "seq": 96,
    "words": [
      "金钗",
      "宝钗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "雯",
    "pinyin": "wén",
    "grade": "G5下",
    "strokes": 12,
    "seq": 97,
    "words": [
      "彩雯",
      "雯华"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "袭",
    "pinyin": "xí",
    "grade": "G5下",
    "strokes": 11,
    "seq": 98,
    "words": [
      "袭击",
      "抄袭"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "豁",
    "pinyin": "huō",
    "grade": "G5下",
    "strokes": 17,
    "seq": 100,
    "words": [
      "豁然",
      "豁口"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第8课"
  },
  {
    "char": "仞",
    "pinyin": "rèn",
    "grade": "G5下",
    "strokes": 5,
    "seq": 102,
    "words": [
      "万仞",
      "壁立千仞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "岳",
    "pinyin": "yuè",
    "grade": "G5下",
    "strokes": 8,
    "seq": 103,
    "words": [
      "山岳",
      "五岳"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "蓟",
    "pinyin": "jì",
    "grade": "G5下",
    "strokes": 13,
    "seq": 104,
    "words": [
      "蓟县",
      "蓟门"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "涕",
    "pinyin": "tì",
    "grade": "G5下",
    "strokes": 10,
    "seq": 105,
    "words": [
      "涕泪",
      "痛哭流涕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "裳",
    "pinyin": "shang",
    "grade": "G5下",
    "strokes": 14,
    "seq": 106,
    "words": [
      "衣裳",
      "衣裳"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "cháng",
      "shang"
    ],
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "襄",
    "pinyin": "xiāng",
    "grade": "G5下",
    "strokes": 17,
    "seq": 107,
    "words": [
      "襄阳",
      "襄樊"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第9课"
  },
  {
    "char": "彭",
    "pinyin": "péng",
    "grade": "G5下",
    "strokes": 12,
    "seq": 108,
    "words": [
      "姓彭",
      "彭德怀"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "拟",
    "pinyin": "nǐ",
    "grade": "G5下",
    "strokes": 7,
    "seq": 109,
    "words": [
      "拟定",
      "模拟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "谋",
    "pinyin": "móu",
    "grade": "G5下",
    "strokes": 11,
    "seq": 110,
    "words": [
      "计谋",
      "谋略"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "赴",
    "pinyin": "fù",
    "grade": "G5下",
    "strokes": 9,
    "seq": 111,
    "words": [
      "赴约",
      "赴京"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "踌",
    "pinyin": "chóu",
    "grade": "G5下",
    "strokes": 14,
    "seq": 113,
    "words": [
      "踌躇",
      "踌躇满志"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "躇",
    "pinyin": "chú",
    "grade": "G5下",
    "strokes": 18,
    "seq": 114,
    "words": [
      "踌躇",
      "躇步"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "黯",
    "pinyin": "àn",
    "grade": "G5下",
    "strokes": 21,
    "seq": 115,
    "words": [
      "黯淡",
      "黯然"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第10课"
  },
  {
    "char": "沃",
    "pinyin": "wò",
    "grade": "G5下",
    "strokes": 7,
    "seq": 117,
    "words": [
      "肥沃",
      "沃土"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "匪",
    "pinyin": "fěi",
    "grade": "G5下",
    "strokes": 10,
    "seq": 118,
    "words": [
      "土匪",
      "匪徒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "绷",
    "pinyin": "bēng",
    "grade": "G5下",
    "strokes": 11,
    "seq": 119,
    "words": [
      "绷带",
      "绷紧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "衷",
    "pinyin": "zhōng",
    "grade": "G5下",
    "strokes": 10,
    "seq": 120,
    "words": [
      "衷心",
      "由衷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "堪",
    "pinyin": "kān",
    "grade": "G5下",
    "strokes": 12,
    "seq": 121,
    "words": [
      "不堪",
      "堪称"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第11课"
  },
  {
    "char": "筹",
    "pinyin": "chóu",
    "grade": "G5下",
    "strokes": 13,
    "seq": 122,
    "words": [
      "筹划",
      "筹备"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "矜",
    "pinyin": "jīn",
    "grade": "G5下",
    "strokes": 9,
    "seq": 123,
    "words": [
      "矜持",
      "骄傲自矜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "俘",
    "pinyin": "fú",
    "grade": "G5下",
    "strokes": 9,
    "seq": 124,
    "words": [
      "俘虏",
      "俘获"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "镯",
    "pinyin": "zhuó",
    "grade": "G5下",
    "strokes": 18,
    "seq": 125,
    "words": [
      "手镯",
      "玉镯"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "吓",
    "pinyin": "hè",
    "grade": "G5下",
    "strokes": 6,
    "seq": 126,
    "words": [
      "恐吓",
      "威吓"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "xià",
      "hè"
    ],
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "裆",
    "pinyin": "dāng",
    "grade": "G5下",
    "strokes": 11,
    "seq": 127,
    "words": [
      "裤裆",
      "裆部"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "企",
    "pinyin": "qǐ",
    "grade": "G5下",
    "strokes": 6,
    "seq": 128,
    "words": [
      "企业",
      "企图"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "彼",
    "pinyin": "bǐ",
    "grade": "G5下",
    "strokes": 8,
    "seq": 129,
    "words": [
      "彼此",
      "彼岸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "褂",
    "pinyin": "guà",
    "grade": "G5下",
    "strokes": 13,
    "seq": 130,
    "words": [
      "褂子",
      "马褂"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "坞",
    "pinyin": "wù",
    "grade": "G5下",
    "strokes": 7,
    "seq": 131,
    "words": [
      "船坞",
      "坞港"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第12课"
  },
  {
    "char": "嘎",
    "pinyin": "gā",
    "grade": "G5下",
    "strokes": 14,
    "seq": 132,
    "words": [
      "嘎嘎",
      "嘎吱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "绊",
    "pinyin": "bàn",
    "grade": "G5下",
    "strokes": 8,
    "seq": 133,
    "words": [
      "绊倒",
      "绊脚"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "揪",
    "pinyin": "jiū",
    "grade": "G5下",
    "strokes": 12,
    "seq": 134,
    "words": [
      "揪住",
      "揪心"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "扳",
    "pinyin": "bān",
    "grade": "G5下",
    "strokes": 7,
    "seq": 135,
    "words": [
      "扳手",
      "扳倒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "腕",
    "pinyin": "wàn",
    "grade": "G5下",
    "strokes": 12,
    "seq": 136,
    "words": [
      "手腕",
      "腕力"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "铸",
    "pinyin": "zhù",
    "grade": "G5下",
    "strokes": 12,
    "seq": 137,
    "words": [
      "铸造",
      "铸铁"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "颧",
    "pinyin": "quán",
    "grade": "G5下",
    "strokes": 23,
    "seq": 138,
    "words": [
      "颧骨",
      "颧部"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "疤",
    "pinyin": "bā",
    "grade": "G5下",
    "strokes": 9,
    "seq": 139,
    "words": [
      "伤疤",
      "疤痕"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "监",
    "pinyin": "jiàn",
    "grade": "G5下",
    "strokes": 10,
    "seq": 140,
    "words": [
      "太监",
      "国子监"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "jiān",
      "jiàn"
    ],
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "侄",
    "pinyin": "zhí",
    "grade": "G5下",
    "strokes": 8,
    "seq": 141,
    "words": [
      "侄子",
      "侄女"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "痰",
    "pinyin": "tán",
    "grade": "G5下",
    "strokes": 13,
    "seq": 142,
    "words": [
      "痰液",
      "吐痰"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "揩",
    "pinyin": "kāi",
    "grade": "G5下",
    "strokes": 12,
    "seq": 143,
    "words": [
      "揩汗",
      "揩油"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第13课"
  },
  {
    "char": "傅",
    "pinyin": "fù",
    "grade": "G5下",
    "strokes": 12,
    "seq": 144,
    "words": [
      "师傅",
      "傅雷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "袱",
    "pinyin": "fú",
    "grade": "G5下",
    "strokes": 11,
    "seq": 145,
    "words": [
      "包袱",
      "袱子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "蘸",
    "pinyin": "zhàn",
    "grade": "G5下",
    "strokes": 22,
    "seq": 146,
    "words": [
      "蘸水",
      "蘸酱"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "馅",
    "pinyin": "xiàn",
    "grade": "G5下",
    "strokes": 11,
    "seq": 148,
    "words": [
      "馅饼",
      "肉馅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "诈",
    "pinyin": "zhà",
    "grade": "G5下",
    "strokes": 7,
    "seq": 149,
    "words": [
      "诈骗",
      "欺诈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "怔",
    "pinyin": "zhēng",
    "grade": "G5下",
    "strokes": 8,
    "seq": 150,
    "words": [
      "发怔",
      "怔住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第14课"
  },
  {
    "char": "吾",
    "pinyin": "wú",
    "grade": "G5下",
    "strokes": 7,
    "seq": 151,
    "words": [
      "吾辈",
      "支吾"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "弗",
    "pinyin": "fú",
    "grade": "G5下",
    "strokes": 5,
    "seq": 152,
    "words": [
      "弗如",
      "自愧弗如"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "夫",
    "pinyin": "fú",
    "grade": "G5下",
    "strokes": 4,
    "seq": 153,
    "words": [
      "若夫霪雨霏霏",
      "夫天地者"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "fū",
      "fú"
    ],
    "section": "阅读",
    "lesson": "第15课"
  },
  {
    "char": "策",
    "pinyin": "cè",
    "grade": "G5下",
    "strokes": 12,
    "seq": 154,
    "words": [
      "策略",
      "对策"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "荐",
    "pinyin": "jiàn",
    "grade": "G5下",
    "strokes": 9,
    "seq": 155,
    "words": [
      "推荐",
      "举荐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第16课"
  },
  {
    "char": "肆",
    "pinyin": "sì",
    "grade": "G5下",
    "strokes": 13,
    "seq": 156,
    "words": [
      "放肆",
      "肆无忌惮"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "桅",
    "pinyin": "wéi",
    "grade": "G5下",
    "strokes": 10,
    "seq": 157,
    "words": [
      "桅杆",
      "船桅"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "撕",
    "pinyin": "sī",
    "grade": "G5下",
    "strokes": 15,
    "seq": 158,
    "words": [
      "撕开",
      "撕碎"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "唬",
    "pinyin": "hǔ",
    "grade": "G5下",
    "strokes": 11,
    "seq": 159,
    "words": [
      "唬人",
      "吓唬"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "龇",
    "pinyin": "zī",
    "grade": "G5下",
    "strokes": 14,
    "seq": 160,
    "words": [
      "龇牙",
      "龇牙咧嘴"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "咧",
    "pinyin": "liě",
    "grade": "G5下",
    "strokes": 9,
    "seq": 161,
    "words": [
      "咧嘴",
      "咧开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "瞄",
    "pinyin": "miáo",
    "grade": "G5下",
    "strokes": 13,
    "seq": 162,
    "words": [
      "瞄准",
      "瞄一眼"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第17课"
  },
  {
    "char": "尼",
    "pinyin": "ní",
    "grade": "G5下",
    "strokes": 5,
    "seq": 163,
    "words": [
      "尼姑",
      "尼龙"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "艄",
    "pinyin": "shāo",
    "grade": "G5下",
    "strokes": 13,
    "seq": 164,
    "words": [
      "船艄",
      "艄公"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "姆",
    "pinyin": "mǔ",
    "grade": "G5下",
    "strokes": 8,
    "seq": 166,
    "words": [
      "保姆",
      "姆妈"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "祷",
    "pinyin": "dǎo",
    "grade": "G5下",
    "strokes": 11,
    "seq": 167,
    "words": [
      "祈祷",
      "祷告"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "雇",
    "pinyin": "gù",
    "grade": "G5下",
    "strokes": 12,
    "seq": 168,
    "words": [
      "雇佣",
      "雇员"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "哗",
    "pinyin": "huā",
    "grade": "G5下",
    "strokes": 9,
    "seq": 169,
    "words": [
      "哗啦",
      "白哗哗"
    ],
    "isDuoyinzi": true,
    "pronunciations": [
      "huá",
      "huā"
    ],
    "section": "阅读",
    "lesson": "第18课"
  },
  {
    "char": "毡",
    "pinyin": "zhān",
    "grade": "G5下",
    "strokes": 9,
    "seq": 170,
    "words": [
      "毛毡",
      "毡子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "犊",
    "pinyin": "dú",
    "grade": "G5下",
    "strokes": 12,
    "seq": 171,
    "words": [
      "牛犊",
      "犊子"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "眺",
    "pinyin": "tiào",
    "grade": "G5下",
    "strokes": 11,
    "seq": 172,
    "words": [
      "眺望",
      "远眺"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "膘",
    "pinyin": "biāo",
    "grade": "G5下",
    "strokes": 15,
    "seq": 173,
    "words": [
      "膘肥",
      "上膘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "爵",
    "pinyin": "jué",
    "grade": "G5下",
    "strokes": 17,
    "seq": 174,
    "words": [
      "爵位",
      "伯爵"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "噜",
    "pinyin": "lū",
    "grade": "G5下",
    "strokes": 15,
    "seq": 175,
    "words": [
      "呼噜",
      "咕噜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "哞",
    "pinyin": "mōu",
    "grade": "G5下",
    "strokes": 9,
    "seq": 177,
    "words": [
      "哞哞",
      "牛哞"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "畜",
    "pinyin": "chù",
    "grade": "G5下",
    "strokes": 10,
    "seq": 178,
    "words": [
      "畜牧",
      "牲畜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第19课"
  },
  {
    "char": "译",
    "pinyin": "yì",
    "grade": "G5下",
    "strokes": 7,
    "seq": 179,
    "words": [
      "翻译",
      "译文"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "熠",
    "pinyin": "yì",
    "grade": "G5下",
    "strokes": 15,
    "seq": 181,
    "words": [
      "熠熠",
      "熠熠生辉"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "遐",
    "pinyin": "xiá",
    "grade": "G5下",
    "strokes": 12,
    "seq": 182,
    "words": [
      "遐想",
      "遐迩"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "黏",
    "pinyin": "nián",
    "grade": "G5下",
    "strokes": 17,
    "seq": 183,
    "words": [
      "黏土",
      "黏住"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "埃",
    "pinyin": "āi",
    "grade": "G5下",
    "strokes": 10,
    "seq": 184,
    "words": [
      "尘埃",
      "埃尘"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "淤",
    "pinyin": "yū",
    "grade": "G5下",
    "strokes": 11,
    "seq": 186,
    "words": [
      "淤泥",
      "淤积"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "湛",
    "pinyin": "zhàn",
    "grade": "G5下",
    "strokes": 12,
    "seq": 187,
    "words": [
      "精湛",
      "湛蓝"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第20课"
  },
  {
    "char": "诣",
    "pinyin": "yì",
    "grade": "G5下",
    "strokes": 8,
    "seq": 188,
    "words": [
      "造诣",
      "诣谒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "禽",
    "pinyin": "qín",
    "grade": "G5下",
    "strokes": 12,
    "seq": 189,
    "words": [
      "家禽",
      "飞禽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第21课"
  },
  {
    "char": "拇",
    "pinyin": "mǔ",
    "grade": "G5下",
    "strokes": 8,
    "seq": 190,
    "words": [
      "拇指",
      "拇印"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "弦",
    "pinyin": "xián",
    "grade": "G5下",
    "strokes": 8,
    "seq": 191,
    "words": [
      "琴弦",
      "弦乐"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "揿",
    "pinyin": "qìn",
    "grade": "G5下",
    "strokes": 12,
    "seq": 192,
    "words": [
      "揿住",
      "揿铃"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "搔",
    "pinyin": "sāo",
    "grade": "G5下",
    "strokes": 12,
    "seq": 193,
    "words": [
      "搔头",
      "搔痒"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "窈",
    "pinyin": "yǎo",
    "grade": "G5下",
    "strokes": 10,
    "seq": 194,
    "words": [
      "窈窕",
      "窈窕淑女"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "窕",
    "pinyin": "tiǎo",
    "grade": "G5下",
    "strokes": 11,
    "seq": 195,
    "words": [
      "窈窕",
      "窈窕淑女"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "秽",
    "pinyin": "huì",
    "grade": "G5下",
    "strokes": 11,
    "seq": 196,
    "words": [
      "污秽",
      "秽物"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "轧",
    "pinyin": "yà",
    "grade": "G5下",
    "strokes": 5,
    "seq": 197,
    "words": [
      "轧钢",
      "倾轧"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "拧",
    "pinyin": "níng",
    "grade": "G5下",
    "strokes": 8,
    "seq": 198,
    "words": [
      "拧干",
      "拧开"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "纽",
    "pinyin": "niǔ",
    "grade": "G5下",
    "strokes": 7,
    "seq": 199,
    "words": [
      "纽扣",
      "纽带"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "仓",
    "pinyin": "cāng",
    "grade": "G5下",
    "strokes": 4,
    "seq": 200,
    "words": [
      "仓库",
      "粮仓"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "庸",
    "pinyin": "yōng",
    "grade": "G5下",
    "strokes": 11,
    "seq": 201,
    "words": [
      "平庸",
      "庸俗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "憎",
    "pinyin": "zēng",
    "grade": "G5下",
    "strokes": 15,
    "seq": 202,
    "words": [
      "憎恨",
      "憎恶"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第22课"
  },
  {
    "char": "胚",
    "pinyin": "pēi",
    "grade": "G5下",
    "strokes": 9,
    "seq": 203,
    "words": [
      "胚胎",
      "胚芽"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "祸",
    "pinyin": "huò",
    "grade": "G5下",
    "strokes": 11,
    "seq": 204,
    "words": [
      "祸害",
      "闯祸"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "患",
    "pinyin": "huàn",
    "grade": "G5下",
    "strokes": 11,
    "seq": 205,
    "words": [
      "患病",
      "隐患"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "赋",
    "pinyin": "fù",
    "grade": "G5下",
    "strokes": 12,
    "seq": 206,
    "words": [
      "天赋",
      "赋予"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "痴",
    "pinyin": "chī",
    "grade": "G5下",
    "strokes": 13,
    "seq": 207,
    "words": [
      "痴呆",
      "痴迷"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "绞",
    "pinyin": "jiǎo",
    "grade": "G5下",
    "strokes": 9,
    "seq": 208,
    "words": [
      "绞尽",
      "绞索"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "嘿",
    "pinyin": "hēi",
    "grade": "G5下",
    "strokes": 15,
    "seq": 209,
    "words": [
      "嘿嘿",
      "嘿哟"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "伊",
    "pinyin": "yī",
    "grade": "G5下",
    "strokes": 6,
    "seq": 210,
    "words": [
      "伊人",
      "伊朗"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "娜",
    "pinyin": "nà",
    "grade": "G5下",
    "strokes": 9,
    "seq": 211,
    "words": [
      "安娜",
      "婀娜"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  },
  {
    "char": "窘",
    "pinyin": "jiǒng",
    "grade": "G5下",
    "strokes": 12,
    "seq": 212,
    "words": [
      "窘迫",
      "窘境"
    ],
    "isDuoyinzi": false,
    "section": "阅读",
    "lesson": "第23课"
  }
];

// 按汉字建立索引（去重，保留首次出现）
const charIndex = {};
for (let i = 0; i < charData.length; i++) {
  const item = charData[i];
  if (!charIndex[item.char]) {
    charIndex[item.char] = item;
  }
}

// 按年级分组索引
const gradeIndex = {};
GRADE_ORDER.forEach(function(g) { gradeIndex[g] = []; });
charData.forEach(function(item) {
  if (gradeIndex[item.grade]) {
    gradeIndex[item.grade].push(item);
  }
});

// 总条目数（含跨册重复字）
const TOTAL_ENTRIES = charData.length;

// 独立汉字数（去重）
const TOTAL_CHARS = TOTAL_ENTRIES;

/**
 * Fisher-Yates 洗牌算法
 * @param {Array} arr - 待打乱的数组
 * @returns {Array} 打乱后的新数组
 */
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/**
 * 获取年级列表
 * @returns {Array<{grade: string, label: string, count: number}>}
 */
function getGradeList() {
  return GRADE_ORDER.map(function(g) {
    return {
      grade: g,
      label: GRADE_MAP[g],
      count: gradeIndex[g] ? gradeIndex[g].length : 0
    };
  });
}

/**
 * 获取指定年级的汉字列表
 * @param {string} grade - 年级代码，如 'G1上'
 * @returns {Array<{char: string, pinyin: string, strokes: number, seq: number}>}
 */
function getCharsByGrade(grade) {
  var list = gradeIndex[grade];
  if (!list) return [];
  return list.map(function(item) {
    return { char: item.char, pinyin: item.pinyin, strokes: item.strokes, seq: item.seq };
  });
}

/**
 * 获取所有汉字列表
 * @returns {Array<{char: string, pinyin: string, grade: string, strokes: number, seq: number}>}
 */
function getAllChars() {
  return charData.map(function(item) {
    return { char: item.char, pinyin: item.pinyin, grade: item.grade, strokes: item.strokes, seq: item.seq, words: item.words || [], isDuoyinzi: item.isDuoyinzi || false, pronunciations: item.pronunciations || [] };
  });
}

/**
 * 获取单个汉字信息
 * @param {string} char - 汉字
 * @returns {{char: string, pinyin: string, grade: string, strokes: number, seq: number}|null}
 */
function getCharInfo(char) {
  var item = charIndex[char];
  if (!item) return null;
  return { char: item.char, pinyin: item.pinyin, grade: item.grade, strokes: item.strokes, seq: item.seq, words: item.words || [], isDuoyinzi: item.isDuoyinzi || false, pronunciations: item.pronunciations || [] };
}

/**
 * 从指定年级随机取指定数量的字
 * @param {string} grade - 年级代码
 * @param {number} count - 需要的字数
 * @returns {Array<{char: string, pinyin: string, strokes: number, seq: number}>}
 */
function getRandomChars(grade, count) {
  var list = getCharsByGrade(grade);
  if (list.length === 0) return [];
  var shuffled = shuffle(list);
  return shuffled.slice(0, Math.min(count, list.length));
}

/**
 * 获取测评用的字列表（打乱顺序）
 * @param {string} grade - 年级代码
 * @returns {Array<{char: string, pinyin: string, strokes: number, seq: number}>}
 */
function getCharsForAssess(grade) {
  return shuffle(getCharsByGrade(grade));
}

/**
 * 按生字表原始顺序获取指定数量的字（用于快速测评）
 * @param {string} grade - 年级代码
 * @param {number} count - 需要获取的字数
 * @returns {Array<{char: string, pinyin: string, strokes: number, seq: number}>}
 */
function getCharsSequential(grade, count) {
  var list = getCharsByGrade(grade);
  return list.slice(0, Math.min(count, list.length));
}

module.exports = {
  GRADE_MAP: GRADE_MAP,
  GRADE_ORDER: GRADE_ORDER,
  TOTAL_ENTRIES: TOTAL_ENTRIES,
  TOTAL_CHARS: TOTAL_CHARS,
  getGradeList: getGradeList,
  getCharsByGrade: getCharsByGrade,
  getAllChars: getAllChars,
  getCharInfo: getCharInfo,
  getRandomChars: getRandomChars,
  getCharsForAssess: getCharsForAssess,
  getCharsSequential: getCharsSequential
};
