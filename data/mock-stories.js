// L0-L1 本地备用 mock 数据（从云端导出 JSON 生成，无插图）
// L0: 100本, L1: 80本, 共 180本
var mockStories = [
  {
    "storyId": "s_L0_001",
    "title": "我的眼睛",
    "level": "L0",
    "levelName": "认物",
    "category": "我的身体",
    "stars": 1,
    "totalChars": 24,
    "readTime": 1,
    "tags": [
      "身体",
      "五官",
      "认知"
    ],
    "charList": [
      "一",
      "东",
      "你",
      "到",
      "双",
      "大",
      "我",
      "是",
      "有",
      "的",
      "看",
      "眼",
      "睛",
      "能",
      "西",
      "这"
    ],
    "newCharsHint": [
      "眼",
      "睛",
      "看"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的眼睛。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "我有一双大眼睛。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "眼睛能看东西，我能看到你。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_002",
    "title": "我的耳朵",
    "level": "L0",
    "levelName": "认物",
    "category": "我的身体",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "身体",
      "五官",
      "认知"
    ],
    "charList": [
      "两",
      "只",
      "听",
      "声",
      "好",
      "小",
      "我",
      "是",
      "有",
      "朵",
      "的",
      "看",
      "真",
      "耳",
      "能",
      "这",
      "音"
    ],
    "newCharsHint": [
      "耳",
      "朵",
      "听"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的耳朵。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "耳朵能听声音。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我有两只小耳朵，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_003",
    "title": "我的鼻子",
    "level": "L0",
    "levelName": "认物",
    "category": "我的身体",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "身体",
      "五官",
      "认知"
    ],
    "charList": [
      "味",
      "好",
      "子",
      "小",
      "很",
      "我",
      "是",
      "的",
      "看",
      "能",
      "这",
      "道",
      "闻",
      "鼻"
    ],
    "newCharsHint": [
      "鼻",
      "闻"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的鼻子。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "鼻子能闻味道。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我的鼻子小小的，很好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_004",
    "title": "我的嘴巴",
    "level": "L0",
    "levelName": "认物",
    "category": "我的身体",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "身体",
      "五官",
      "认知"
    ],
    "charList": [
      "东",
      "吃",
      "和",
      "唱",
      "嘴",
      "巴",
      "我",
      "是",
      "歌",
      "用",
      "的",
      "能",
      "西",
      "话",
      "说",
      "这"
    ],
    "newCharsHint": [
      "嘴",
      "巴",
      "吃"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的嘴巴。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "嘴巴能吃东西。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我用嘴巴说话和唱歌。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_005",
    "title": "我的手和脚",
    "level": "L0",
    "levelName": "认物",
    "category": "我的身体",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "身体",
      "四肢",
      "认知"
    ],
    "charList": [
      "写",
      "字",
      "小",
      "我",
      "手",
      "是",
      "用",
      "的",
      "脚",
      "走",
      "路",
      "这"
    ],
    "newCharsHint": [
      "手",
      "脚",
      "写"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的小手。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "这是我的小脚。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我用手写字，用脚走路。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_006",
    "title": "这是爸爸",
    "level": "L0",
    "levelName": "认物",
    "category": "我的家人",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "家人",
      "人物",
      "认知"
    ],
    "charList": [
      "个",
      "也",
      "大",
      "子",
      "很",
      "我",
      "是",
      "爱",
      "爸",
      "的",
      "这",
      "高"
    ],
    "newCharsHint": [
      "爸",
      "高",
      "爱"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的爸爸。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "爸爸个子很高很大。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "我爱爸爸，爸爸也爱我。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_007",
    "title": "这是妈妈",
    "level": "L0",
    "levelName": "认物",
    "category": "我的家人",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "家人",
      "人物",
      "认知"
    ],
    "charList": [
      "也",
      "好",
      "妈",
      "对",
      "我",
      "是",
      "爱",
      "的",
      "真",
      "这"
    ],
    "newCharsHint": [
      "妈",
      "对"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的妈妈。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈对我真好。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "我爱妈妈，妈妈也爱我。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_008",
    "title": "这是爷爷",
    "level": "L0",
    "levelName": "认物",
    "category": "我的家人",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "家人",
      "人物",
      "认知"
    ],
    "charList": [
      "一",
      "了",
      "发",
      "和",
      "头",
      "开",
      "心",
      "我",
      "是",
      "爷",
      "玩",
      "白",
      "的",
      "真",
      "起",
      "这"
    ],
    "newCharsHint": [
      "爷",
      "白",
      "玩"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的爷爷。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "爷爷头发白了。",
        "imageFileId": "",
        "charPinyinMap": {
          "发": "fà",
          "了": "le"
        }
      },
      {
        "pageNum": 3,
        "text": "爷爷和我一起玩，真开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_009",
    "title": "这是奶奶",
    "level": "L0",
    "levelName": "认物",
    "category": "我的家人",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "家人",
      "人物",
      "认知"
    ],
    "charList": [
      "做",
      "吃",
      "喜",
      "奶",
      "好",
      "我",
      "是",
      "欢",
      "的",
      "真",
      "给",
      "这"
    ],
    "newCharsHint": [
      "奶",
      "给",
      "做"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的奶奶。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "奶奶给我做好吃的。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我喜欢奶奶，奶奶真好。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_010",
    "title": "我的哥哥",
    "level": "L0",
    "levelName": "认物",
    "category": "我的家人",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "家人",
      "人物",
      "认知"
    ],
    "charList": [
      "一",
      "和",
      "哥",
      "好",
      "对",
      "很",
      "我",
      "是",
      "爱",
      "玩",
      "的",
      "起",
      "这"
    ],
    "newCharsHint": [
      "哥",
      "起"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的哥哥。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "哥哥和我一起玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 3,
        "text": "哥哥对我很好，我爱哥哥。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_011",
    "title": "大米饭",
    "level": "L0",
    "levelName": "认物",
    "category": "吃的食物",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "食物",
      "主食",
      "认知"
    ],
    "charList": [
      "一",
      "吃",
      "大",
      "天",
      "好",
      "我",
      "是",
      "每",
      "白",
      "的",
      "真",
      "碗",
      "米",
      "色",
      "这",
      "饭"
    ],
    "newCharsHint": [
      "米",
      "饭",
      "碗"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一碗米饭。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "米饭是白色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我每天吃大米饭，真好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_012",
    "title": "好吃的苹果",
    "level": "L0",
    "levelName": "认物",
    "category": "吃的食物",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "食物",
      "水果",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "又",
      "吃",
      "大",
      "好",
      "是",
      "果",
      "的",
      "真",
      "红",
      "色",
      "苹",
      "这"
    ],
    "newCharsHint": [
      "苹",
      "果"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一个大苹果。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "苹果是红色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "苹果又大又红，真好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_013",
    "title": "黄香蕉",
    "level": "L0",
    "levelName": "认物",
    "category": "吃的食物",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "食物",
      "水果",
      "认知"
    ],
    "charList": [
      "一",
      "又",
      "吃",
      "我",
      "是",
      "根",
      "爱",
      "甜",
      "的",
      "色",
      "蕉",
      "软",
      "这",
      "香",
      "黄"
    ],
    "newCharsHint": [
      "香",
      "蕉",
      "根"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一根香蕉。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "香蕉是黄色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "香蕉又甜又软，我爱吃。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_014",
    "title": "鸡蛋",
    "level": "L0",
    "levelName": "认物",
    "category": "吃的食物",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "食物",
      "蛋",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "吃",
      "圆",
      "天",
      "好",
      "我",
      "是",
      "每",
      "的",
      "真",
      "蛋",
      "这",
      "鸡"
    ],
    "newCharsHint": [
      "鸡",
      "蛋",
      "每"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是鸡蛋。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "鸡蛋是圆圆的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我每天吃一个鸡蛋，真好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_015",
    "title": "喝牛奶",
    "level": "L0",
    "levelName": "认物",
    "category": "吃的食物",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "食物",
      "饮品",
      "认知"
    ],
    "charList": [
      "一",
      "喝",
      "天",
      "奶",
      "好",
      "我",
      "是",
      "杯",
      "每",
      "牛",
      "白",
      "的",
      "真",
      "色",
      "这"
    ],
    "newCharsHint": [
      "牛",
      "奶",
      "喝"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一杯牛奶。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "牛奶是白色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我每天喝一杯牛奶，真好喝。",
        "imageFileId": "",
        "charPinyinMap": {
          "喝": "hē",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_016",
    "title": "小杯子",
    "level": "L0",
    "levelName": "认物",
    "category": "用的东西",
    "stars": 1,
    "totalChars": 20,
    "readTime": 1,
    "tags": [
      "用品",
      "生活",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "喝",
      "好",
      "子",
      "小",
      "我",
      "是",
      "杯",
      "水",
      "用",
      "看",
      "真",
      "这"
    ],
    "newCharsHint": [
      "杯",
      "水"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是杯子。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "我用杯子喝水。",
        "imageFileId": "",
        "charPinyinMap": {
          "喝": "hē"
        }
      },
      {
        "pageNum": 3,
        "text": "这是一个小杯子，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_017",
    "title": "大碗",
    "level": "L0",
    "levelName": "认物",
    "category": "用的东西",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "用品",
      "生活",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "吃",
      "多",
      "大",
      "得",
      "我",
      "是",
      "有",
      "用",
      "真",
      "碗",
      "米",
      "这",
      "里",
      "饭"
    ],
    "newCharsHint": [
      "碗",
      "里"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一个大碗。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "碗里有米饭。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我用大碗吃饭，吃得真多。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "得": "dé"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_018",
    "title": "筷子和勺子",
    "level": "L0",
    "levelName": "认物",
    "category": "用的东西",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "用品",
      "生活",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "勺",
      "双",
      "吃",
      "和",
      "子",
      "小",
      "我",
      "是",
      "用",
      "筷",
      "这",
      "饭"
    ],
    "newCharsHint": [
      "筷",
      "勺"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一双筷子。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "这是一个小勺子。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我用筷子和勺子吃饭。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_019",
    "title": "我的小书包",
    "level": "L0",
    "levelName": "认物",
    "category": "用的东西",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "用品",
      "学习",
      "认知"
    ],
    "charList": [
      "上",
      "书",
      "包",
      "学",
      "开",
      "心",
      "我",
      "是",
      "有",
      "的",
      "真",
      "着",
      "背",
      "这",
      "里"
    ],
    "newCharsHint": [
      "书",
      "包",
      "学"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是我的书包。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "书包里有书。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我背着书包上学，真开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "背": "bèi",
          "着": "zhe"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_020",
    "title": "大桌子",
    "level": "L0",
    "levelName": "认物",
    "category": "用的东西",
    "stars": 1,
    "totalChars": 24,
    "readTime": 1,
    "tags": [
      "用品",
      "家具",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "在",
      "大",
      "子",
      "小",
      "张",
      "我",
      "把",
      "旁",
      "是",
      "有",
      "桌",
      "椅",
      "画",
      "边",
      "这"
    ],
    "newCharsHint": [
      "桌",
      "椅",
      "画"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一张大桌子。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "我在桌子上画画。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "桌子旁边有一把小椅子。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_021",
    "title": "小狗",
    "level": "L0",
    "levelName": "认物",
    "category": "动物朋友",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "动物",
      "宠物",
      "认知"
    ],
    "charList": [
      "一",
      "会",
      "只",
      "叫",
      "可",
      "喜",
      "小",
      "我",
      "是",
      "欢",
      "汪",
      "爱",
      "狗",
      "真",
      "这"
    ],
    "newCharsHint": [
      "狗",
      "汪"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一只小狗。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 2,
        "text": "小狗会汪汪叫。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我喜欢小狗，小狗真可爱。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_022",
    "title": "小猫",
    "level": "L0",
    "levelName": "认物",
    "category": "动物朋友",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "动物",
      "宠物",
      "认知"
    ],
    "charList": [
      "一",
      "会",
      "只",
      "叫",
      "可",
      "吃",
      "喵",
      "小",
      "是",
      "爱",
      "猫",
      "真",
      "这",
      "鱼"
    ],
    "newCharsHint": [
      "猫",
      "喵",
      "鱼"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一只小猫。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 2,
        "text": "小猫会喵喵叫。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "小猫爱吃小鱼，真可爱。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_023",
    "title": "小鸟",
    "level": "L0",
    "levelName": "认物",
    "category": "动物朋友",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "动物",
      "飞禽",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "会",
      "只",
      "听",
      "唱",
      "在",
      "天",
      "好",
      "小",
      "得",
      "是",
      "歌",
      "真",
      "这",
      "飞",
      "鸟"
    ],
    "newCharsHint": [
      "鸟",
      "唱",
      "歌"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一只小鸟。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 2,
        "text": "小鸟在天上飞。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "小鸟会唱歌，唱得真好听。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "de",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_024",
    "title": "小鱼",
    "level": "L0",
    "levelName": "认物",
    "category": "动物朋友",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "动物",
      "水族",
      "认知"
    ],
    "charList": [
      "一",
      "喜",
      "在",
      "好",
      "小",
      "我",
      "是",
      "条",
      "欢",
      "水",
      "游",
      "看",
      "真",
      "这",
      "里",
      "鱼"
    ],
    "newCharsHint": [
      "游"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一条小鱼。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "小鱼在水里游。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "小鱼真好看，我喜欢小鱼。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_025",
    "title": "小白兔",
    "level": "L0",
    "levelName": "认物",
    "category": "动物朋友",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "动物",
      "哺乳",
      "认知"
    ],
    "charList": [
      "一",
      "兔",
      "只",
      "可",
      "吃",
      "小",
      "是",
      "有",
      "朵",
      "爱",
      "白",
      "真",
      "耳",
      "草",
      "这",
      "长"
    ],
    "newCharsHint": [
      "兔",
      "长"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一只小白兔。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 2,
        "text": "小白兔有长耳朵。",
        "imageFileId": "",
        "charPinyinMap": {
          "长": "cháng"
        }
      },
      {
        "pageNum": 3,
        "text": "小白兔爱吃草，真可爱。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_026",
    "title": "红色的花",
    "level": "L0",
    "levelName": "认物",
    "category": "植物花草",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "植物",
      "花",
      "认知"
    ],
    "charList": [
      "一",
      "喜",
      "好",
      "我",
      "是",
      "朵",
      "欢",
      "的",
      "看",
      "真",
      "红",
      "色",
      "花",
      "这",
      "香"
    ],
    "newCharsHint": [
      "花",
      "朵"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一朵红色的花。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "花真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      },
      {
        "pageNum": 3,
        "text": "我喜欢好看的花，花真香。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_027",
    "title": "小草",
    "level": "L0",
    "levelName": "认物",
    "category": "植物花草",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "植物",
      "草",
      "认知"
    ],
    "charList": [
      "上",
      "地",
      "多",
      "好",
      "小",
      "很",
      "我",
      "是",
      "有",
      "爱",
      "的",
      "看",
      "真",
      "绿",
      "色",
      "草"
    ],
    "newCharsHint": [
      "草",
      "绿"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "地上有很多小草。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "dì"
        }
      },
      {
        "pageNum": 2,
        "text": "草是绿色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "小草真好看，我爱小草。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_028",
    "title": "大树",
    "level": "L0",
    "levelName": "认物",
    "category": "植物花草",
    "stars": 1,
    "totalChars": 24,
    "readTime": 1,
    "tags": [
      "植物",
      "树",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "叶",
      "在",
      "大",
      "子",
      "小",
      "是",
      "有",
      "树",
      "棵",
      "的",
      "真",
      "绿",
      "色",
      "这",
      "高",
      "鸟"
    ],
    "newCharsHint": [
      "树",
      "棵"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一棵大树。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "树上有绿色的叶子。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "大树真高大，小鸟在树上。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_029",
    "title": "绿叶子",
    "level": "L0",
    "levelName": "认物",
    "category": "植物花草",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "植物",
      "叶子",
      "认知"
    ],
    "charList": [
      "一",
      "叶",
      "好",
      "子",
      "我",
      "是",
      "爱",
      "片",
      "的",
      "看",
      "真",
      "绿",
      "色",
      "这"
    ],
    "newCharsHint": [
      "叶",
      "片"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一片叶子。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "叶子是绿色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "叶子真好看，我爱绿叶。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_030",
    "title": "大果实",
    "level": "L0",
    "levelName": "认物",
    "category": "植物花草",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "植物",
      "果实",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "个",
      "又",
      "吃",
      "在",
      "大",
      "好",
      "实",
      "是",
      "果",
      "树",
      "甜",
      "真",
      "这",
      "长"
    ],
    "newCharsHint": [
      "果",
      "实"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一个大果实。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "果实长在树上。",
        "imageFileId": "",
        "charPinyinMap": {
          "长": "cháng"
        }
      },
      {
        "pageNum": 3,
        "text": "果实真好吃，又大又甜。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "大": "dà"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_031",
    "title": "红色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "也",
      "好",
      "我",
      "是",
      "果",
      "的",
      "看",
      "真",
      "红",
      "色",
      "花",
      "苹",
      "认",
      "识"
    ],
    "newCharsHint": [
      "红",
      "认",
      "识"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我认识红色。",
        "imageFileId": "",
        "charPinyinMap": {
          "识": "shí"
        }
      },
      {
        "pageNum": 2,
        "text": "苹果是红色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "花也是红色的，红色真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_032",
    "title": "蓝色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "也",
      "大",
      "天",
      "好",
      "我",
      "是",
      "海",
      "的",
      "看",
      "真",
      "色",
      "蓝",
      "认",
      "识"
    ],
    "newCharsHint": [
      "蓝",
      "海"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我认识蓝色。",
        "imageFileId": "",
        "charPinyinMap": {
          "识": "shí"
        }
      },
      {
        "pageNum": 2,
        "text": "天是蓝色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "大海也是蓝色的，蓝色真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "的": "de",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_033",
    "title": "黄色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "也",
      "太",
      "好",
      "我",
      "是",
      "的",
      "看",
      "真",
      "色",
      "蕉",
      "认",
      "识",
      "阳",
      "香",
      "黄"
    ],
    "newCharsHint": [
      "黄"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我认识黄色。",
        "imageFileId": "",
        "charPinyinMap": {
          "识": "shí"
        }
      },
      {
        "pageNum": 2,
        "text": "香蕉是黄色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "太阳也是黄色的，黄色真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_034",
    "title": "大和小",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "大小",
      "对比",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "大",
      "好",
      "小",
      "很",
      "是",
      "玩",
      "球",
      "这",
      "都"
    ],
    "newCharsHint": [
      "球"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一个大球。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "这是一个小球。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "大球很大，小球很小，都好玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "都": "dōu",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_035",
    "title": "圆和方",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "形状",
      "对比",
      "认知"
    ],
    "charList": [
      "一",
      "不",
      "和",
      "圆",
      "子",
      "方",
      "是",
      "样",
      "球",
      "的",
      "盒",
      "这",
      "都"
    ],
    "newCharsHint": [
      "圆",
      "方",
      "盒"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是圆圆的球。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "这是方方的盒子。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "圆的和方的，都不一样。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "和": "hé",
          "都": "dōu"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_036",
    "title": "一二三",
    "level": "L0",
    "levelName": "认物",
    "category": "数字",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "数字",
      "数学",
      "认知"
    ],
    "charList": [
      "一",
      "三",
      "两",
      "二",
      "于",
      "会",
      "加",
      "只",
      "小",
      "我",
      "数",
      "棒",
      "狗",
      "猫",
      "真",
      "等"
    ],
    "newCharsHint": [
      "一",
      "二",
      "三",
      "加"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我会数一、二、三。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shù"
        }
      },
      {
        "pageNum": 2,
        "text": "一只小狗，两只小猫。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 3,
        "text": "一加二等于三，我真棒。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_037",
    "title": "四五六",
    "level": "L0",
    "levelName": "认物",
    "category": "数字",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "数字",
      "数学",
      "认知"
    ],
    "charList": [
      "一",
      "于",
      "五",
      "会",
      "六",
      "加",
      "四",
      "我",
      "数",
      "棒",
      "真",
      "等"
    ],
    "newCharsHint": [
      "四",
      "五",
      "六"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我会数四、五、六。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shù"
        }
      },
      {
        "pageNum": 2,
        "text": "四加一等于五。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "五加一等于六，我真棒。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_038",
    "title": "七八九",
    "level": "L0",
    "levelName": "认物",
    "category": "数字",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "数字",
      "数学",
      "认知"
    ],
    "charList": [
      "一",
      "七",
      "九",
      "于",
      "会",
      "八",
      "加",
      "我",
      "数",
      "棒",
      "真",
      "等"
    ],
    "newCharsHint": [
      "七",
      "八",
      "九"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我会数七、八、九。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shù"
        }
      },
      {
        "pageNum": 2,
        "text": "七加一等于八。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "八加一等于九，我真棒。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_039",
    "title": "十",
    "level": "L0",
    "levelName": "认物",
    "category": "数字",
    "stars": 1,
    "totalChars": 20,
    "readTime": 1,
    "tags": [
      "数字",
      "数学",
      "认知"
    ],
    "charList": [
      "一",
      "个",
      "九",
      "于",
      "会",
      "加",
      "十",
      "头",
      "我",
      "手",
      "指",
      "数",
      "有",
      "棒",
      "真",
      "等"
    ],
    "newCharsHint": [
      "十",
      "指"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我会数十。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shù"
        }
      },
      {
        "pageNum": 2,
        "text": "我有十个手指头。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "九加一等于十，我真棒。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_040",
    "title": "数一数",
    "level": "L0",
    "levelName": "认物",
    "category": "数字",
    "stars": 1,
    "totalChars": 20,
    "readTime": 1,
    "tags": [
      "数字",
      "复习",
      "认知"
    ],
    "charList": [
      "一",
      "会",
      "到",
      "十",
      "好",
      "我",
      "数",
      "棒",
      "玩",
      "真",
      "都"
    ],
    "newCharsHint": [
      "到",
      "都"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我会数一数。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shù"
        }
      },
      {
        "pageNum": 2,
        "text": "一到十我都会数。",
        "imageFileId": "",
        "charPinyinMap": {
          "都": "dōu",
          "数": "shù"
        }
      },
      {
        "pageNum": 3,
        "text": "数数真好玩，我真棒。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shǔ",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_041",
    "title": "太阳",
    "level": "L0",
    "levelName": "认物",
    "category": "天气",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "天气",
      "天体",
      "认知"
    ],
    "charList": [
      "上",
      "亮",
      "在",
      "大",
      "天",
      "太",
      "很",
      "我",
      "是",
      "有",
      "照",
      "的",
      "红",
      "色",
      "身",
      "阳"
    ],
    "newCharsHint": [
      "太",
      "阳",
      "亮"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天上有太阳。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "太阳是红色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "太阳很大很亮，照在我身上。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_042",
    "title": "月亮",
    "level": "L0",
    "levelName": "认物",
    "category": "天气",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "天气",
      "天体",
      "认知"
    ],
    "charList": [
      "上",
      "亮",
      "像",
      "天",
      "好",
      "小",
      "弯",
      "是",
      "月",
      "有",
      "白",
      "的",
      "看",
      "真",
      "船",
      "色"
    ],
    "newCharsHint": [
      "月",
      "亮",
      "弯",
      "像"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天上有月亮。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "月亮是白色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "月亮弯弯像小船，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_043",
    "title": "小星星",
    "level": "L0",
    "levelName": "认物",
    "category": "天气",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "天气",
      "天体",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "多",
      "天",
      "好",
      "很",
      "我",
      "星",
      "有",
      "爱",
      "看",
      "真",
      "闪"
    ],
    "newCharsHint": [
      "星",
      "闪"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天上有很多星星。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "星星一闪一闪。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "星星真好看，我爱看星星。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_044",
    "title": "下雨了",
    "level": "L0",
    "levelName": "认物",
    "category": "天气",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "天气",
      "下雨",
      "认知"
    ],
    "charList": [
      "上",
      "下",
      "了",
      "从",
      "伞",
      "出",
      "别",
      "天",
      "小",
      "心",
      "我",
      "打",
      "来",
      "水",
      "淋",
      "湿",
      "要",
      "门",
      "雨"
    ],
    "newCharsHint": [
      "雨",
      "伞"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天上下雨了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "雨水从天上下来。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我要打伞出门，小心别淋湿。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_045",
    "title": "下雪了",
    "level": "L0",
    "levelName": "认物",
    "category": "天气",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "天气",
      "下雪",
      "认知"
    ],
    "charList": [
      "上",
      "下",
      "了",
      "从",
      "天",
      "好",
      "是",
      "来",
      "玩",
      "白",
      "的",
      "看",
      "真",
      "色",
      "花",
      "雪"
    ],
    "newCharsHint": [
      "雪"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天上下雪了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "雪花从天上下来。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "雪是白色的，真好看真好玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_046",
    "title": "小汽车",
    "level": "L0",
    "levelName": "认物",
    "category": "交通工具",
    "stars": 1,
    "totalChars": 24,
    "readTime": 1,
    "tags": [
      "交通",
      "汽车",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "喜",
      "在",
      "小",
      "得",
      "快",
      "我",
      "是",
      "欢",
      "汽",
      "真",
      "跑",
      "路",
      "车",
      "辆",
      "这"
    ],
    "newCharsHint": [
      "汽",
      "车",
      "路",
      "快"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一辆小汽车。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "汽车在路上跑。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "汽车跑得真快，我喜欢汽车。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_047",
    "title": "大飞机",
    "level": "L0",
    "levelName": "认物",
    "category": "交通工具",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "交通",
      "飞机",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "厉",
      "在",
      "大",
      "天",
      "好",
      "害",
      "得",
      "是",
      "机",
      "架",
      "真",
      "这",
      "飞",
      "高"
    ],
    "newCharsHint": [
      "飞",
      "机",
      "架"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一架大飞机。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "飞机在天上飞。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "飞机飞得好高，真厉害。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "dé",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_048",
    "title": "火车",
    "level": "L0",
    "levelName": "认物",
    "category": "交通工具",
    "stars": 1,
    "totalChars": 21,
    "readTime": 1,
    "tags": [
      "交通",
      "火车",
      "认知"
    ],
    "charList": [
      "一",
      "列",
      "呜",
      "大",
      "很",
      "得",
      "快",
      "是",
      "火",
      "真",
      "跑",
      "车",
      "这",
      "长"
    ],
    "newCharsHint": [
      "火",
      "列",
      "长"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一列火车。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "火车很长很大。",
        "imageFileId": "",
        "charPinyinMap": {
          "长": "cháng",
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "火车跑得真快，呜呜呜。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_049",
    "title": "小船",
    "level": "L0",
    "levelName": "认物",
    "category": "交通工具",
    "stars": 1,
    "totalChars": 22,
    "readTime": 1,
    "tags": [
      "交通",
      "船",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "喜",
      "在",
      "好",
      "小",
      "我",
      "是",
      "条",
      "欢",
      "水",
      "游",
      "看",
      "真",
      "船",
      "这"
    ],
    "newCharsHint": [
      "船"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一条小船。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "小船在水上游。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "小船真好看，我喜欢小船。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_050",
    "title": "大公交车",
    "level": "L0",
    "levelName": "认物",
    "category": "交通工具",
    "stars": 1,
    "totalChars": 23,
    "readTime": 1,
    "tags": [
      "交通",
      "公交车",
      "认知"
    ],
    "charList": [
      "一",
      "上",
      "交",
      "公",
      "坐",
      "大",
      "学",
      "开",
      "很",
      "心",
      "我",
      "是",
      "真",
      "车",
      "辆",
      "这"
    ],
    "newCharsHint": [
      "公",
      "交",
      "坐"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "这是一辆大公交车。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "公交车很大。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "我坐公交车上学，真开心。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_001",
    "title": "我自己穿衣服",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 78,
    "readTime": 3,
    "tags": [
      "日常",
      "自理"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "亮",
      "件",
      "先",
      "再",
      "出",
      "到",
      "前",
      "和",
      "多",
      "天",
      "太",
      "好",
      "子",
      "己",
      "床",
      "开",
      "我",
      "打",
      "拿",
      "有",
      "服",
      "条",
      "来",
      "柜",
      "照",
      "的",
      "看",
      "真",
      "眼",
      "睁",
      "睛",
      "穿",
      "红",
      "自",
      "色",
      "蓝",
      "衣",
      "裤",
      "走",
      "起",
      "里",
      "镜",
      "门",
      "阳",
      "面"
    ],
    "newCharsHint": [
      "亮",
      "件",
      "先",
      "再",
      "出",
      "前",
      "多",
      "天"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天亮了，太阳出来了。我睁开眼睛，起床了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我走到衣柜前，打开门。里面有好多衣服。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "我拿出一件红色的上衣和一条蓝色的裤子。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "和": "hé"
        }
      },
      {
        "pageNum": 4,
        "text": "我自己穿衣服。先穿上衣，再穿裤子。",
        "imageFileId": ""
      },
      {
        "pageNum": 5,
        "text": "衣服穿好了，我照了照镜子，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_002",
    "title": "我自己穿鞋子",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 68,
    "readTime": 3,
    "tags": [
      "日常",
      "自理"
    ],
    "charList": [
      "一",
      "上",
      "不",
      "也",
      "了",
      "先",
      "凳",
      "出",
      "刚",
      "到",
      "去",
      "口",
      "只",
      "右",
      "在",
      "坐",
      "大",
      "好",
      "子",
      "小",
      "左",
      "己",
      "我",
      "把",
      "放",
      "来",
      "板",
      "的",
      "看",
      "穿",
      "站",
      "脚",
      "自",
      "要",
      "走",
      "起",
      "边",
      "进",
      "门",
      "鞋"
    ],
    "newCharsHint": [
      "先",
      "凳",
      "出",
      "刚",
      "口",
      "只",
      "右",
      "坐"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我要出门了，先要穿鞋子。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我走到门口，看到我的小鞋子。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我坐在小板凳上，把脚放进去。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "我自己穿鞋子，左边一只，右边一只。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 5,
        "text": "鞋子穿好了，不大也不小，刚刚好。我站起来走一走。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le",
          "大": "dà"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_003",
    "title": "我在刷牙",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 62,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "了",
      "净",
      "刷",
      "卫",
      "又",
      "口",
      "右",
      "好",
      "左",
      "干",
      "我",
      "拿",
      "挤",
      "早",
      "水",
      "漱",
      "牙",
      "生",
      "用",
      "白",
      "的",
      "真",
      "膏",
      "色",
      "要",
      "走",
      "起",
      "进",
      "间",
      "面",
      "齿"
    ],
    "newCharsHint": [
      "净",
      "刷",
      "卫",
      "又",
      "口",
      "右",
      "左",
      "干"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "早上好，我要刷牙了。我走进卫生间。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "要": "yào",
          "了": "le",
          "间": "jiān"
        }
      },
      {
        "pageNum": 2,
        "text": "我拿起牙刷，挤上白色的牙膏。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "上刷刷，下刷刷，左刷刷，右刷刷。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "我刷了上面，又刷了下面。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "用水漱一漱口。牙齿白白的，真干净。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "干": "gān"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_004",
    "title": "我在洗脸",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 56,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "净",
      "出",
      "刷",
      "右",
      "哗",
      "地",
      "头",
      "完",
      "左",
      "巾",
      "干",
      "开",
      "往",
      "我",
      "手",
      "打",
      "拿",
      "捧",
      "擦",
      "服",
      "来",
      "毛",
      "水",
      "洗",
      "流",
      "牙",
      "用",
      "真",
      "脸",
      "舒",
      "要",
      "起",
      "边",
      "龙"
    ],
    "newCharsHint": [
      "净",
      "出",
      "刷",
      "右",
      "哗",
      "地",
      "头",
      "完"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "刷完牙了，我要洗脸。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "我打开水龙头，水哗哗地流出来。",
        "imageFileId": "",
        "charPinyinMap": {
          "哗": "huá",
          "地": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我用手捧起水，往脸上洗。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "左边洗一洗，右边洗一洗。",
        "imageFileId": ""
      },
      {
        "pageNum": 5,
        "text": "脸洗干净了。我拿毛巾擦干脸，真舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_005",
    "title": "我自己梳头",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 56,
    "readTime": 3,
    "tags": [
      "日常",
      "自理"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "不",
      "个",
      "乱",
      "了",
      "从",
      "到",
      "前",
      "发",
      "变",
      "地",
      "头",
      "好",
      "始",
      "子",
      "小",
      "开",
      "往",
      "很",
      "得",
      "我",
      "拿",
      "整",
      "有",
      "桌",
      "梳",
      "看",
      "真",
      "着",
      "走",
      "起",
      "辫",
      "镜",
      "齐"
    ],
    "newCharsHint": [
      "个",
      "乱",
      "前",
      "发",
      "变",
      "地",
      "头",
      "始"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走到桌子前，拿起小梳子。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "我看着镜子，开始梳头。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "着": "zhe"
        }
      },
      {
        "pageNum": 3,
        "text": "从上往下，一下一下地梳。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "头发不乱了，变得很整齐。",
        "imageFileId": "",
        "charPinyinMap": {
          "发": "fà",
          "了": "le",
          "得": "dé"
        }
      },
      {
        "pageNum": 5,
        "text": "我梳好了头，头上有一个小辫子，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_006",
    "title": "我自己叠被子",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 61,
    "readTime": 3,
    "tags": [
      "日常",
      "自理"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "两",
      "中",
      "乱",
      "了",
      "事",
      "从",
      "做",
      "再",
      "叠",
      "好",
      "妈",
      "子",
      "对",
      "就",
      "己",
      "干",
      "平",
      "床",
      "往",
      "情",
      "我",
      "把",
      "折",
      "整",
      "方",
      "有",
      "点",
      "的",
      "真",
      "能",
      "自",
      "被",
      "说",
      "起",
      "边",
      "铺",
      "间",
      "齐"
    ],
    "newCharsHint": [
      "两",
      "中",
      "乱",
      "事",
      "再",
      "叠",
      "妈",
      "子"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我起床了，床上的被子有点乱。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈说，自己的事情自己做。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我把被子铺平，从两边往中间叠。",
        "imageFileId": "",
        "charPinyinMap": {
          "铺": "pū",
          "中": "zhōng",
          "间": "jiān"
        }
      },
      {
        "pageNum": 4,
        "text": "再对折一下，被子就叠好了。",
        "imageFileId": "",
        "charPinyinMap": {
          "折": "zhé",
          "好": "hǎo",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "被子方方的，整整齐齐的，我真能干。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "干": "gàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_007",
    "title": "我收拾房间",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 77,
    "readTime": 3,
    "tags": [
      "日常",
      "自理"
    ],
    "charList": [
      "一",
      "上",
      "个",
      "书",
      "乱",
      "了",
      "先",
      "具",
      "再",
      "净",
      "后",
      "回",
      "地",
      "圾",
      "垃",
      "子",
      "己",
      "干",
      "得",
      "我",
      "房",
      "扔",
      "把",
      "捡",
      "掌",
      "摆",
      "放",
      "整",
      "最",
      "有",
      "服",
      "来",
      "架",
      "桌",
      "桶",
      "点",
      "玩",
      "的",
      "看",
      "真",
      "箱",
      "纸",
      "给",
      "自",
      "舒",
      "起",
      "进",
      "里",
      "间",
      "鼓",
      "齐"
    ],
    "newCharsHint": [
      "个",
      "书",
      "乱",
      "先",
      "具",
      "再",
      "净",
      "后"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我的房间有点乱，地上有玩具，桌上有书。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "间": "jiān",
          "地": "dì"
        }
      },
      {
        "pageNum": 2,
        "text": "我先把玩具一个一个放回箱子里。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "再把书放回书架上，摆得整整齐齐。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "dé"
        }
      },
      {
        "pageNum": 4,
        "text": "最后把地上的纸捡起来，扔进垃圾桶。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "dì",
          "的": "de"
        }
      },
      {
        "pageNum": 5,
        "text": "房间干净了，看起来真舒服。我给自己鼓鼓掌。",
        "imageFileId": "",
        "charPinyinMap": {
          "间": "jiān",
          "干": "gān",
          "了": "le",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_008",
    "title": "早上好",
    "level": "L1",
    "levelName": "生活",
    "category": "起床穿衣",
    "stars": 1,
    "totalChars": 71,
    "readTime": 3,
    "tags": [
      "日常",
      "礼貌"
    ],
    "charList": [
      "一",
      "上",
      "书",
      "了",
      "再",
      "出",
      "刷",
      "包",
      "发",
      "叠",
      "天",
      "太",
      "头",
      "好",
      "妈",
      "始",
      "子",
      "学",
      "对",
      "小",
      "己",
      "床",
      "开",
      "我",
      "房",
      "拾",
      "收",
      "新",
      "早",
      "服",
      "来",
      "梳",
      "洗",
      "牙",
      "的",
      "穿",
      "背",
      "脸",
      "自",
      "衣",
      "被",
      "见",
      "说",
      "起",
      "门",
      "间",
      "阳",
      "鞋"
    ],
    "newCharsHint": [
      "书",
      "再",
      "出",
      "刷",
      "包",
      "发",
      "叠",
      "天"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "太阳出来了，新的一天开始了。早上好！",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "的": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 2,
        "text": "我自己起床，自己穿衣服，自己穿鞋子。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我刷了牙，洗了脸，梳好了头发。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo",
          "发": "fà"
        }
      },
      {
        "pageNum": 4,
        "text": "我叠好了被子，收拾好了房间。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le",
          "间": "jiān"
        }
      },
      {
        "pageNum": 5,
        "text": "我背上小书包，对妈妈说再见，出门上学了。",
        "imageFileId": "",
        "charPinyinMap": {
          "背": "bèi",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_009",
    "title": "我吃早餐",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 67,
    "readTime": 3,
    "tags": [
      "日常",
      "饮食"
    ],
    "charList": [
      "一",
      "上",
      "两",
      "个",
      "了",
      "到",
      "前",
      "力",
      "包",
      "口",
      "叫",
      "吃",
      "咕",
      "啊",
      "地",
      "多",
      "大",
      "奶",
      "好",
      "子",
      "学",
      "完",
      "很",
      "我",
      "早",
      "有",
      "杯",
      "桌",
      "气",
      "片",
      "牛",
      "的",
      "看",
      "真",
      "肚",
      "蛋",
      "走",
      "还",
      "面",
      "餐",
      "饱",
      "饿",
      "香",
      "鸡"
    ],
    "newCharsHint": [
      "两",
      "个",
      "前",
      "力",
      "包",
      "口",
      "叫",
      "吃"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "早上好，我饿了，肚子咕咕叫。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我走到餐桌前，看到桌上有很多好吃的。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "好": "hǎo",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "有一个鸡蛋，两片面包，还有一杯牛奶。",
        "imageFileId": "",
        "charPinyinMap": {
          "还": "hái"
        }
      },
      {
        "pageNum": 4,
        "text": "我大口大口地吃，真香啊。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "地": "de",
          "啊": "á"
        }
      },
      {
        "pageNum": 5,
        "text": "早餐吃完了，我吃饱了，有力气上学了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "liǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_010",
    "title": "我吃午餐",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 70,
    "readTime": 3,
    "tags": [
      "日常",
      "饮食"
    ],
    "charList": [
      "一",
      "下",
      "中",
      "也",
      "了",
      "今",
      "到",
      "剩",
      "午",
      "口",
      "吃",
      "嘴",
      "天",
      "夹",
      "好",
      "子",
      "完",
      "我",
      "把",
      "拿",
      "放",
      "时",
      "有",
      "柿",
      "没",
      "炒",
      "白",
      "的",
      "真",
      "筷",
      "米",
      "粒",
      "红",
      "色",
      "菜",
      "蛋",
      "西",
      "起",
      "软",
      "还",
      "进",
      "都",
      "里",
      "间",
      "餐",
      "饭",
      "香",
      "鸡"
    ],
    "newCharsHint": [
      "中",
      "今",
      "剩",
      "午",
      "口",
      "吃",
      "嘴",
      "天"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "中午了，到了吃午餐的时间。",
        "imageFileId": "",
        "charPinyinMap": {
          "中": "zhōng",
          "了": "le",
          "的": "de",
          "间": "jiān"
        }
      },
      {
        "pageNum": 2,
        "text": "今天有白米饭，还有红色的西红柿炒鸡蛋。",
        "imageFileId": "",
        "charPinyinMap": {
          "还": "hái",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我拿起筷子，夹了一口菜放进嘴里。",
        "imageFileId": "",
        "charPinyinMap": {
          "夹": "jiā",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "米饭软软的，菜香香的，真好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "我把饭菜都吃完了，一粒米也没有剩下。",
        "imageFileId": "",
        "charPinyinMap": {
          "都": "dōu",
          "了": "liǎo",
          "没": "méi"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_011",
    "title": "我吃水果",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 61,
    "readTime": 3,
    "tags": [
      "日常",
      "饮食"
    ],
    "charList": [
      "一",
      "个",
      "了",
      "净",
      "出",
      "又",
      "口",
      "吃",
      "咬",
      "多",
      "大",
      "天",
      "好",
      "妈",
      "完",
      "干",
      "想",
      "我",
      "拿",
      "有",
      "果",
      "每",
      "水",
      "汁",
      "洗",
      "甜",
      "的",
      "真",
      "红",
      "脆",
      "苹",
      "蕉",
      "还",
      "都",
      "饭",
      "香",
      "黄"
    ],
    "newCharsHint": [
      "个",
      "净",
      "出",
      "又",
      "口",
      "吃",
      "咬",
      "多"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃完饭了，妈妈拿出水果。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "有红红的苹果，还有黄黄的香蕉。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "还": "hái"
        }
      },
      {
        "pageNum": 3,
        "text": "我拿了一个大苹果，洗干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà",
          "干": "gān"
        }
      },
      {
        "pageNum": 4,
        "text": "我咬了一口，又脆又甜，好多汁水。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "苹果真好吃，我每天都想吃水果。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "都": "dōu"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_012",
    "title": "我喝汤",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 55,
    "readTime": 3,
    "tags": [
      "日常",
      "饮食"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "候",
      "冒",
      "几",
      "勺",
      "又",
      "口",
      "吃",
      "吹",
      "喝",
      "喷",
      "地",
      "好",
      "子",
      "我",
      "拿",
      "时",
      "暖",
      "有",
      "桌",
      "气",
      "汤",
      "热",
      "的",
      "真",
      "着",
      "碗",
      "舀",
      "起",
      "轻",
      "饭",
      "香"
    ],
    "newCharsHint": [
      "候",
      "冒",
      "几",
      "勺",
      "又",
      "口",
      "吃",
      "吹"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃饭的时候，桌上有一碗汤。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "汤冒着热气，香喷喷的。",
        "imageFileId": "",
        "charPinyinMap": {
          "着": "zhe",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我拿起勺子，舀了一勺汤。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "我吹一吹，轻轻地喝了一口。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "喝": "hē",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "汤暖暖的，真好喝。我又喝了好几口。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "喝": "hē",
          "了": "le",
          "几": "jǐ"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_013",
    "title": "我用筷子",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 61,
    "readTime": 3,
    "tags": [
      "日常",
      "饮食"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "习",
      "了",
      "今",
      "会",
      "住",
      "又",
      "吃",
      "在",
      "块",
      "天",
      "夹",
      "子",
      "差",
      "我",
      "手",
      "抖",
      "掉",
      "有",
      "来",
      "根",
      "次",
      "点",
      "用",
      "筷",
      "练",
      "肉",
      "要",
      "试",
      "这",
      "面",
      "饭"
    ],
    "newCharsHint": [
      "习",
      "今",
      "住",
      "又",
      "吃",
      "块",
      "天",
      "夹"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃饭了，今天我要练习用筷子。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "一根筷子在上面，一根筷子在下面。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我用筷子夹了一块肉。",
        "imageFileId": "",
        "charPinyinMap": {
          "夹": "jiā",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "手有点抖，差点掉下来。",
        "imageFileId": "",
        "charPinyinMap": {
          "差": "chā"
        }
      },
      {
        "pageNum": 5,
        "text": "我又试了一次，这次夹住了。我会用筷子了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "夹": "jiā"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_014",
    "title": "我擦嘴",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 57,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "净",
      "出",
      "到",
      "右",
      "吃",
      "嘴",
      "地",
      "圾",
      "垃",
      "子",
      "完",
      "左",
      "巾",
      "干",
      "张",
      "我",
      "扔",
      "把",
      "抽",
      "擦",
      "旁",
      "有",
      "来",
      "桌",
      "桶",
      "点",
      "站",
      "纸",
      "脏",
      "走",
      "起",
      "轻",
      "边",
      "进",
      "饭"
    ],
    "newCharsHint": [
      "净",
      "出",
      "右",
      "吃",
      "嘴",
      "地",
      "圾",
      "垃"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我吃完饭了，嘴上有点脏。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "脏": "zāng"
        }
      },
      {
        "pageNum": 2,
        "text": "我站起来，走到桌子旁边。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我抽出一张纸巾。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "我轻轻地擦嘴，左边擦一擦，右边擦一擦。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de"
        }
      },
      {
        "pageNum": 5,
        "text": "嘴擦干净了。我把纸巾扔进垃圾桶。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_015",
    "title": "我洗碗",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 65,
    "readTime": 3,
    "tags": [
      "日常",
      "自理"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "亮",
      "再",
      "冲",
      "净",
      "吃",
      "吧",
      "和",
      "多",
      "头",
      "夸",
      "好",
      "妈",
      "子",
      "完",
      "帮",
      "干",
      "开",
      "我",
      "打",
      "把",
      "擦",
      "有",
      "来",
      "桌",
      "水",
      "沾",
      "洁",
      "洗",
      "海",
      "用",
      "的",
      "盘",
      "真",
      "碗",
      "精",
      "绵",
      "能",
      "说",
      "饭",
      "龙"
    ],
    "newCharsHint": [
      "亮",
      "再",
      "冲",
      "净",
      "吃",
      "多",
      "头",
      "夸"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃完饭了，桌上有好多碗和盘子。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo",
          "和": "hé"
        }
      },
      {
        "pageNum": 2,
        "text": "我说，我来帮妈妈洗碗吧。",
        "imageFileId": "",
        "charPinyinMap": {
          "吧": "ba"
        }
      },
      {
        "pageNum": 3,
        "text": "我打开水龙头，把碗冲一冲。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng"
        }
      },
      {
        "pageNum": 4,
        "text": "我用海绵沾上洗洁精，把碗擦一擦。",
        "imageFileId": ""
      },
      {
        "pageNum": 5,
        "text": "再用水冲干净。碗亮亮的，妈妈夸我真能干。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng",
          "干": "gān",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_016",
    "title": "我倒水喝",
    "level": "L1",
    "levelName": "生活",
    "category": "吃饭喝水",
    "stars": 1,
    "totalChars": 64,
    "readTime": 3,
    "tags": [
      "日常",
      "饮食"
    ],
    "charList": [
      "不",
      "了",
      "从",
      "体",
      "倒",
      "凉",
      "到",
      "厨",
      "口",
      "啊",
      "喝",
      "回",
      "地",
      "壶",
      "外",
      "多",
      "大",
      "好",
      "子",
      "完",
      "对",
      "小",
      "开",
      "往",
      "心",
      "我",
      "房",
      "打",
      "拿",
      "来",
      "杯",
      "水",
      "渴",
      "的",
      "要",
      "走",
      "起",
      "跑",
      "身",
      "里",
      "面"
    ],
    "newCharsHint": [
      "体",
      "倒",
      "凉",
      "厨",
      "口",
      "喝",
      "回",
      "地"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我从外面跑回来，好渴啊。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "啊": "á"
        }
      },
      {
        "pageNum": 2,
        "text": "我走到厨房，拿起我的小水杯。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我打开水壶，小心地往杯子里倒水。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "倒": "dǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "水凉凉的，我大口大口地喝。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "大": "dà",
          "地": "de",
          "喝": "hē"
        }
      },
      {
        "pageNum": 5,
        "text": "喝完了，不渴了。喝水对身体好，我要多喝水。",
        "imageFileId": "",
        "charPinyinMap": {
          "喝": "hē",
          "了": "liǎo",
          "好": "hǎo",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_017",
    "title": "我要洗手",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 58,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "也",
      "了",
      "先",
      "冲",
      "净",
      "到",
      "前",
      "吃",
      "头",
      "好",
      "干",
      "开",
      "弄",
      "心",
      "我",
      "手",
      "打",
      "把",
      "指",
      "搓",
      "水",
      "池",
      "洗",
      "湿",
      "用",
      "白",
      "皂",
      "的",
      "缝",
      "肥",
      "背",
      "要",
      "走",
      "边",
      "饭",
      "龙"
    ],
    "newCharsHint": [
      "先",
      "冲",
      "净",
      "前",
      "吃",
      "头",
      "干",
      "开"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃饭前，我要先洗手。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "我走到水池边，打开水龙头。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我把手弄湿，打上肥皂。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "手心搓一搓，手背搓一搓，指缝也搓一搓。",
        "imageFileId": "",
        "charPinyinMap": {
          "背": "bèi",
          "缝": "féng"
        }
      },
      {
        "pageNum": 5,
        "text": "用水冲干净，手洗好了，白白净净的。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng",
          "干": "gān",
          "好": "hǎo",
          "了": "le",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_018",
    "title": "我要洗脸",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 63,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "也",
      "了",
      "净",
      "凉",
      "到",
      "双",
      "右",
      "头",
      "左",
      "巾",
      "干",
      "开",
      "我",
      "手",
      "扑",
      "打",
      "把",
      "拿",
      "捧",
      "擦",
      "早",
      "来",
      "毛",
      "水",
      "洗",
      "清",
      "用",
      "的",
      "真",
      "神",
      "精",
      "脸",
      "要",
      "起",
      "边",
      "面",
      "龙"
    ],
    "newCharsHint": [
      "净",
      "凉",
      "双",
      "右",
      "头",
      "左",
      "巾",
      "干"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "早上起来，我要洗脸。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "我打开水龙头，用双手捧起清水。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我把水扑到脸上，凉凉的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "左边洗一洗，右边洗一洗，上面也洗一洗。",
        "imageFileId": ""
      },
      {
        "pageNum": 5,
        "text": "我拿毛巾把脸擦干。脸洗干净了，真精神。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_019",
    "title": "我洗头",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 61,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "冲",
      "净",
      "出",
      "到",
      "又",
      "发",
      "在",
      "多",
      "头",
      "好",
      "妈",
      "帮",
      "干",
      "弄",
      "我",
      "把",
      "挤",
      "搓",
      "晚",
      "水",
      "泡",
      "洗",
      "湿",
      "滑",
      "点",
      "玩",
      "用",
      "的",
      "真",
      "要",
      "闻",
      "香"
    ],
    "newCharsHint": [
      "冲",
      "净",
      "出",
      "又",
      "发",
      "多",
      "头",
      "妈"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "到了晚上，我要洗头了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈帮我把头发弄湿。",
        "imageFileId": "",
        "charPinyinMap": {
          "发": "fà"
        }
      },
      {
        "pageNum": 3,
        "text": "妈妈挤了一点洗发水，在我头上搓出好多泡泡。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "发": "fā",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "泡泡滑滑的，香香的，真好玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "用水冲干净，头发又干净又好闻。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng",
          "干": "gān",
          "发": "fà",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_020",
    "title": "我洗澡",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 55,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "上",
      "了",
      "净",
      "和",
      "在",
      "好",
      "妈",
      "室",
      "干",
      "开",
      "我",
      "打",
      "掉",
      "晚",
      "服",
      "水",
      "洒",
      "洗",
      "浴",
      "淋",
      "温",
      "澡",
      "皂",
      "的",
      "真",
      "睡",
      "穿",
      "肥",
      "胳",
      "脱",
      "腿",
      "膊",
      "舒",
      "花",
      "衣",
      "要",
      "走",
      "身",
      "进"
    ],
    "newCharsHint": [
      "净",
      "妈",
      "室",
      "干",
      "开",
      "打",
      "掉",
      "晚"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "晚上，我要洗澡了。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我脱掉衣服，走进浴室。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "妈妈打开花洒，温水淋在我身上。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "我打了肥皂，洗了洗胳膊和腿。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "和": "hé"
        }
      },
      {
        "pageNum": 5,
        "text": "洗好了，我穿上干净的睡衣，真舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le",
          "干": "gān",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_021",
    "title": "我擦手",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 57,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "上",
      "久",
      "了",
      "从",
      "但",
      "全",
      "净",
      "去",
      "又",
      "回",
      "外",
      "好",
      "巾",
      "干",
      "我",
      "手",
      "把",
      "拿",
      "擦",
      "是",
      "有",
      "来",
      "毛",
      "水",
      "泥",
      "洗",
      "用",
      "皂",
      "真",
      "紧",
      "肥",
      "赶",
      "还",
      "间",
      "面"
    ],
    "newCharsHint": [
      "久",
      "但",
      "全",
      "净",
      "又",
      "回",
      "外",
      "巾"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我从外面回来，手上全是泥。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "我赶紧去洗手间洗手。",
        "imageFileId": "",
        "charPinyinMap": {
          "间": "jiān"
        }
      },
      {
        "pageNum": 3,
        "text": "我用了肥皂，洗了好久。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "手洗干净了，但是手上还有水。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le",
          "还": "hái"
        }
      },
      {
        "pageNum": 5,
        "text": "我拿毛巾把手擦干。手又干净又干，真好。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_022",
    "title": "我用毛巾",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 69,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "候",
      "友",
      "图",
      "好",
      "子",
      "完",
      "小",
      "巾",
      "很",
      "我",
      "手",
      "摸",
      "擦",
      "时",
      "是",
      "有",
      "朋",
      "服",
      "条",
      "来",
      "案",
      "毛",
      "洗",
      "澡",
      "熊",
      "用",
      "的",
      "脸",
      "舒",
      "起",
      "身",
      "软",
      "面"
    ],
    "newCharsHint": [
      "候",
      "友",
      "图",
      "子",
      "完",
      "巾",
      "手",
      "摸"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我有一条小毛巾，上面有小熊的图案。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "毛巾软软的，摸起来很舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "洗脸的时候，我用毛巾擦脸。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "洗手的时候，我用毛巾擦手。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 5,
        "text": "洗完澡的时候，我用毛巾擦身子。毛巾是我的好朋友。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_023",
    "title": "我用肥皂",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 59,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "候",
      "冲",
      "出",
      "变",
      "在",
      "多",
      "好",
      "得",
      "我",
      "手",
      "把",
      "拿",
      "搓",
      "方",
      "时",
      "是",
      "水",
      "没",
      "泡",
      "洗",
      "用",
      "白",
      "皂",
      "的",
      "肥",
      "色",
      "要",
      "都",
      "里",
      "颜",
      "香"
    ],
    "newCharsHint": [
      "候",
      "冲",
      "出",
      "变",
      "多",
      "手",
      "拿",
      "搓"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "洗手的时候，我要用肥皂。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "肥皂是方方的，颜色是白色的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我把肥皂拿在手里，搓一搓。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "手上出了好多白白的泡泡。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo",
          "的": "de"
        }
      },
      {
        "pageNum": 5,
        "text": "用水一冲，泡泡都没了，手变得香香的。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng",
          "都": "dōu",
          "没": "méi",
          "了": "le",
          "得": "dé",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_024",
    "title": "我变干净了",
    "level": "L1",
    "levelName": "生活",
    "category": "洗手洗脸",
    "stars": 1,
    "totalChars": 57,
    "readTime": 3,
    "tags": [
      "日常",
      "卫生"
    ],
    "charList": [
      "一",
      "个",
      "了",
      "全",
      "净",
      "发",
      "变",
      "头",
      "好",
      "妈",
      "子",
      "孩",
      "干",
      "我",
      "手",
      "是",
      "棒",
      "洗",
      "澡",
      "的",
      "真",
      "脸",
      "说",
      "身",
      "都"
    ],
    "newCharsHint": [
      "个",
      "全",
      "净",
      "发",
      "变",
      "头",
      "妈",
      "子"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我洗手了，手变干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "干": "gān"
        }
      },
      {
        "pageNum": 2,
        "text": "我洗脸了，脸变干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "干": "gān"
        }
      },
      {
        "pageNum": 3,
        "text": "我洗头了，头发变干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "发": "fà",
          "干": "gān"
        }
      },
      {
        "pageNum": 4,
        "text": "我洗澡了，全身都变干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "都": "dōu",
          "干": "gān"
        }
      },
      {
        "pageNum": 5,
        "text": "我是一个干干净净的好孩子。妈妈说我真棒。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "的": "de",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_025",
    "title": "我走路去学校",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 58,
    "readTime": 3,
    "tags": [
      "日常",
      "出行"
    ],
    "charList": [
      "一",
      "上",
      "书",
      "了",
      "们",
      "出",
      "到",
      "包",
      "去",
      "同",
      "和",
      "多",
      "好",
      "学",
      "家",
      "小",
      "就",
      "很",
      "快",
      "我",
      "早",
      "明",
      "有",
      "树",
      "校",
      "看",
      "笑",
      "背",
      "花",
      "要",
      "说",
      "走",
      "起",
      "路",
      "门"
    ],
    "newCharsHint": [
      "书",
      "出",
      "包",
      "同",
      "多",
      "学",
      "家",
      "就"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "早上好，我要上学去了。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "要": "yào",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我背上书包，走出家门。",
        "imageFileId": "",
        "charPinyinMap": {
          "背": "bèi"
        }
      },
      {
        "pageNum": 3,
        "text": "我走路去学校，路上有很多树和花。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 4,
        "text": "我看到了同学小明，我们一起走。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "我们说说笑笑，很快就到了学校。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_026",
    "title": "我过马路",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 62,
    "readTime": 3,
    "tags": [
      "日常",
      "安全"
    ],
    "charList": [
      "一",
      "了",
      "先",
      "全",
      "再",
      "到",
      "前",
      "右",
      "在",
      "大",
      "妈",
      "安",
      "对",
      "小",
      "左",
      "往",
      "心",
      "快",
      "我",
      "斑",
      "是",
      "有",
      "条",
      "来",
      "步",
      "没",
      "的",
      "看",
      "站",
      "线",
      "要",
      "说",
      "走",
      "路",
      "车",
      "边",
      "过",
      "面",
      "马"
    ],
    "newCharsHint": [
      "先",
      "全",
      "再",
      "前",
      "右",
      "妈",
      "安",
      "左"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "前面是一条大马路，车来车往的。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈说，过马路要走斑马线。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào"
        }
      },
      {
        "pageNum": 3,
        "text": "我站在马路边，先看左边，再看右边。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "没有车了，我快步走过斑马线。",
        "imageFileId": "",
        "charPinyinMap": {
          "没": "méi",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "安全到了对面，过马路要小心。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_027",
    "title": "我等红灯",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 66,
    "readTime": 3,
    "tags": [
      "日常",
      "安全"
    ],
    "charList": [
      "一",
      "下",
      "不",
      "乱",
      "了",
      "亮",
      "以",
      "停",
      "全",
      "到",
      "十",
      "口",
      "可",
      "在",
      "地",
      "字",
      "安",
      "我",
      "是",
      "来",
      "灭",
      "灯",
      "现",
      "看",
      "站",
      "等",
      "红",
      "绿",
      "能",
      "行",
      "要",
      "走",
      "跑",
      "路",
      "边",
      "过",
      "马"
    ],
    "newCharsHint": [
      "乱",
      "亮",
      "停",
      "全",
      "十",
      "口",
      "地",
      "字"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走到了十字路口，看到了红绿灯。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "看": "kàn"
        }
      },
      {
        "pageNum": 2,
        "text": "现在是红灯，红灯亮了要停下来。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "要": "yào"
        }
      },
      {
        "pageNum": 3,
        "text": "我站在路边等一等，不能乱跑。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "红灯灭了，绿灯亮了，可以走了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "我安全地走过了马路。红灯停，绿灯行。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "了": "le",
          "行": "xíng"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_028",
    "title": "我坐公交车",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 70,
    "readTime": 3,
    "tags": [
      "日常",
      "出行"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "个",
      "了",
      "交",
      "人",
      "今",
      "们",
      "位",
      "公",
      "到",
      "去",
      "台",
      "和",
      "在",
      "坐",
      "外",
      "多",
      "天",
      "妈",
      "学",
      "带",
      "座",
      "很",
      "我",
      "找",
      "排",
      "来",
      "校",
      "的",
      "看",
      "真",
      "着",
      "窗",
      "站",
      "等",
      "走",
      "路",
      "车",
      "进",
      "队",
      "雨"
    ],
    "newCharsHint": [
      "个",
      "交",
      "今",
      "位",
      "公",
      "台",
      "坐",
      "外"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "今天下雨了，妈妈带我坐公交车去学校。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我们在站台等车，车来了，我排队上车。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 3,
        "text": "车上人很多，我找到了一个座位坐下来。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "我看着窗外，路上的车和人真多。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "着": "zhe",
          "的": "de",
          "和": "hé"
        }
      },
      {
        "pageNum": 5,
        "text": "到站了，我下车走进学校。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_029",
    "title": "我到学校了",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 65,
    "readTime": 3,
    "tags": [
      "日常",
      "校园"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "写",
      "到",
      "口",
      "同",
      "名",
      "园",
      "在",
      "场",
      "坛",
      "大",
      "天",
      "好",
      "始",
      "字",
      "学",
      "开",
      "得",
      "我",
      "操",
      "新",
      "有",
      "校",
      "步",
      "的",
      "看",
      "真",
      "着",
      "花",
      "要",
      "走",
      "跑",
      "进",
      "里",
      "门",
      "面",
      "高"
    ],
    "newCharsHint": [
      "写",
      "口",
      "同",
      "名",
      "园",
      "场",
      "坛",
      "天"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走到了学校大门口。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "学校的大门高高的，上面写着学校的名字。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "大": "dà",
          "着": "zhe"
        }
      },
      {
        "pageNum": 3,
        "text": "我走进校园，看到操场上有同学在跑步。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "场": "chǎng"
        }
      },
      {
        "pageNum": 4,
        "text": "花坛里的花开得真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "得": "dé",
          "好": "hǎo",
          "看": "kàn"
        }
      },
      {
        "pageNum": 5,
        "text": "我到学校了，新的一天要开始了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "的": "de",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_030",
    "title": "我进教室",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 68,
    "readTime": 3,
    "tags": [
      "日常",
      "校园"
    ],
    "charList": [
      "上",
      "下",
      "书",
      "了",
      "位",
      "准",
      "到",
      "包",
      "口",
      "同",
      "听",
      "在",
      "坐",
      "声",
      "备",
      "多",
      "好",
      "学",
      "室",
      "己",
      "座",
      "开",
      "我",
      "把",
      "推",
      "放",
      "教",
      "旁",
      "有",
      "来",
      "的",
      "看",
      "自",
      "话",
      "说",
      "课",
      "走",
      "边",
      "进",
      "里",
      "门",
      "面",
      "音"
    ],
    "newCharsHint": [
      "书",
      "位",
      "准",
      "包",
      "口",
      "同",
      "听",
      "坐"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走到了教室门口，听到里面有说话的声音。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "教": "jiào",
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "我推开门，走进教室。",
        "imageFileId": "",
        "charPinyinMap": {
          "教": "jiào"
        }
      },
      {
        "pageNum": 3,
        "text": "教室里有好多同学，有的在看书，有的在说话。",
        "imageFileId": "",
        "charPinyinMap": {
          "教": "jiào",
          "好": "hǎo",
          "的": "de",
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "我走到自己的座位旁边，把书包放好。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "我坐下来，准备上课了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_031",
    "title": "我放下书包",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 67,
    "readTime": 3,
    "tags": [
      "日常",
      "校园"
    ],
    "charList": [
      "上",
      "东",
      "书",
      "了",
      "位",
      "准",
      "出",
      "到",
      "包",
      "又",
      "右",
      "和",
      "在",
      "坐",
      "备",
      "好",
      "子",
      "座",
      "开",
      "我",
      "把",
      "拉",
      "拿",
      "放",
      "文",
      "本",
      "桌",
      "橡",
      "的",
      "皮",
      "盒",
      "真",
      "笔",
      "西",
      "要",
      "角",
      "认",
      "语",
      "课",
      "都",
      "里",
      "铅"
    ],
    "newCharsHint": [
      "东",
      "书",
      "位",
      "准",
      "出",
      "包",
      "又",
      "右"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我坐到座位上，把书包放在桌子上。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "我拉开书包，拿出语文课本。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我把课本放在桌子的右上角。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "角": "jiǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "我又拿出了铅笔和橡皮，放在铅笔盒里。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "和": "hé"
        }
      },
      {
        "pageNum": 5,
        "text": "东西都准备好了，我要认真上课了。",
        "imageFileId": "",
        "charPinyinMap": {
          "都": "dōu",
          "好": "hǎo",
          "了": "le",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_032",
    "title": "我见到老师",
    "level": "L1",
    "levelName": "生活",
    "category": "上学路上",
    "stars": 1,
    "totalChars": 61,
    "readTime": 3,
    "tags": [
      "日常",
      "礼貌"
    ],
    "charList": [
      "一",
      "上",
      "东",
      "个",
      "了",
      "你",
      "到",
      "前",
      "台",
      "喜",
      "在",
      "好",
      "室",
      "已",
      "师",
      "我",
      "教",
      "整",
      "早",
      "来",
      "欢",
      "正",
      "理",
      "看",
      "真",
      "着",
      "站",
      "笑",
      "经",
      "老",
      "西",
      "讲",
      "说",
      "走",
      "躬",
      "进",
      "面",
      "鞠"
    ],
    "newCharsHint": [
      "东",
      "个",
      "前",
      "台",
      "喜",
      "室",
      "已",
      "师"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走进教室，看到老师已经来了。",
        "imageFileId": "",
        "charPinyinMap": {
          "教": "jiào",
          "看": "kàn",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "老师站在讲台上，正在整理东西。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我走到老师面前，鞠了一个躬。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "我说：老师早上好！老师笑着说：你好。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "着": "zhe"
        }
      },
      {
        "pageNum": 5,
        "text": "老师真好，我喜欢老师。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_033",
    "title": "我上课了",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 56,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "上",
      "了",
      "事",
      "叮",
      "听",
      "响",
      "喜",
      "在",
      "坐",
      "好",
      "始",
      "子",
      "师",
      "开",
      "我",
      "手",
      "把",
      "放",
      "故",
      "有",
      "来",
      "桌",
      "欢",
      "的",
      "看",
      "真",
      "着",
      "紧",
      "老",
      "认",
      "讲",
      "话",
      "说",
      "课",
      "走",
      "赶",
      "趣",
      "进",
      "铃"
    ],
    "newCharsHint": [
      "事",
      "叮",
      "听",
      "响",
      "喜",
      "坐",
      "始",
      "子"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "叮铃铃，上课铃响了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我赶紧坐好，把手放在桌子上。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "老师走进来，开始上课了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "我看着老师，认真听老师说话。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "着": "zhe"
        }
      },
      {
        "pageNum": 5,
        "text": "老师讲的故事真有趣，我喜欢上课。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_034",
    "title": "我举手",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 62,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "一",
      "上",
      "个",
      "举",
      "了",
      "会",
      "做",
      "写",
      "到",
      "右",
      "回",
      "在",
      "对",
      "师",
      "想",
      "我",
      "手",
      "扬",
      "来",
      "板",
      "案",
      "看",
      "知",
      "站",
      "答",
      "老",
      "表",
      "让",
      "谁",
      "起",
      "这",
      "道",
      "问",
      "题",
      "高",
      "黑"
    ],
    "newCharsHint": [
      "个",
      "举",
      "写",
      "右",
      "回",
      "师",
      "想",
      "手"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "老师在黑板上写了一个问题。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "老师问：谁会做这道题？",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我想了想，我知道答案。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "答": "dá"
        }
      },
      {
        "pageNum": 4,
        "text": "我高高举起右手，老师看到了我。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "老师让我站起来回答，我答对了，老师表扬了我。",
        "imageFileId": "",
        "charPinyinMap": {
          "答": "dá",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_035",
    "title": "我写字",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 62,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "一",
      "么",
      "了",
      "先",
      "写",
      "出",
      "后",
      "和",
      "在",
      "坐",
      "大",
      "好",
      "子",
      "字",
      "家",
      "己",
      "师",
      "开",
      "很",
      "得",
      "心",
      "怎",
      "我",
      "拿",
      "本",
      "来",
      "正",
      "然",
      "现",
      "画",
      "看",
      "真",
      "端",
      "笔",
      "老",
      "自",
      "认",
      "说",
      "走",
      "过",
      "铅"
    ],
    "newCharsHint": [
      "么",
      "先",
      "写",
      "出",
      "后",
      "坐",
      "子",
      "字"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "老师说，现在大家来写字。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "我拿出本子和铅笔，坐端正。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 3,
        "text": "我先看老师怎么写，然后自己写。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "一笔一画，我写得很认真。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "dé"
        }
      },
      {
        "pageNum": 5,
        "text": "老师走过来看了看，说我写得很好。我真开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "了": "le",
          "得": "dé",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_036",
    "title": "我看书",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 65,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "书",
      "了",
      "事",
      "从",
      "兔",
      "入",
      "出",
      "包",
      "只",
      "喜",
      "地",
      "多",
      "好",
      "子",
      "封",
      "小",
      "开",
      "很",
      "得",
      "情",
      "我",
      "打",
      "拿",
      "故",
      "有",
      "本",
      "欢",
      "的",
      "看",
      "真",
      "课",
      "趣",
      "这",
      "迷",
      "里",
      "面",
      "页"
    ],
    "newCharsHint": [
      "书",
      "事",
      "兔",
      "入",
      "出",
      "包",
      "只",
      "喜"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "下课了，我从书包里拿出一本书。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "这本书的封面上有一只小兔子。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "只": "zhī"
        }
      },
      {
        "pageNum": 3,
        "text": "我打开书，一页一页地看。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "书里的故事真好看，我看得很入迷。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn",
          "得": "de"
        }
      },
      {
        "pageNum": 5,
        "text": "我喜欢看书，书里有好多有趣的事情。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "好": "hǎo",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_037",
    "title": "我画画",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 75,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "一",
      "上",
      "个",
      "丽",
      "了",
      "们",
      "出",
      "又",
      "叶",
      "和",
      "大",
      "子",
      "完",
      "小",
      "师",
      "幅",
      "彩",
      "得",
      "想",
      "我",
      "拿",
      "有",
      "术",
      "朵",
      "树",
      "棒",
      "棵",
      "画",
      "的",
      "看",
      "真",
      "窝",
      "笔",
      "红",
      "纸",
      "给",
      "绿",
      "美",
      "老",
      "色",
      "花",
      "让",
      "说",
      "课",
      "还",
      "鸟"
    ],
    "newCharsHint": [
      "个",
      "丽",
      "出",
      "又",
      "叶",
      "子",
      "完",
      "师"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "美术课上，老师让我们画画。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "我拿出画纸和彩笔，想画一幅美丽的画。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我画了一朵红色的花，还有绿色的叶子。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "的": "de",
          "还": "hái"
        }
      },
      {
        "pageNum": 4,
        "text": "我又画了一棵大树，树上有一个小鸟窝。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà"
        }
      },
      {
        "pageNum": 5,
        "text": "我画完了，给老师看。老师说我画得真棒。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "liǎo",
          "看": "kàn",
          "得": "dé"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_038",
    "title": "我听老师说话",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 69,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "一",
      "上",
      "东",
      "个",
      "候",
      "做",
      "到",
      "句",
      "台",
      "听",
      "在",
      "好",
      "学",
      "师",
      "心",
      "我",
      "才",
      "把",
      "时",
      "朵",
      "每",
      "点",
      "生",
      "的",
      "看",
      "真",
      "眼",
      "着",
      "睛",
      "老",
      "耳",
      "能",
      "西",
      "要",
      "认",
      "记",
      "讲",
      "话",
      "说",
      "课",
      "都",
      "里",
      "重"
    ],
    "newCharsHint": [
      "东",
      "个",
      "候",
      "句",
      "台",
      "听",
      "学",
      "师"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "上课的时候，老师在讲台上说话。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "我眼睛看着老师，耳朵听着老师。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "着": "zhe"
        }
      },
      {
        "pageNum": 3,
        "text": "老师说的每一句话，我都认真听。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "都": "dōu"
        }
      },
      {
        "pageNum": 4,
        "text": "我把老师说的重点记在心里。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "重": "zhòng"
        }
      },
      {
        "pageNum": 5,
        "text": "认真听讲才能学到东西，我要做一个好学生。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_039",
    "title": "我回答问题",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 69,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "一",
      "下",
      "个",
      "举",
      "了",
      "们",
      "出",
      "勇",
      "叫",
      "同",
      "回",
      "在",
      "地",
      "声",
      "大",
      "学",
      "对",
      "师",
      "很",
      "心",
      "想",
      "我",
      "手",
      "掌",
      "敢",
      "来",
      "案",
      "楚",
      "清",
      "站",
      "答",
      "给",
      "老",
      "能",
      "说",
      "谁",
      "起",
      "都",
      "里",
      "问",
      "音",
      "题",
      "鼓"
    ],
    "newCharsHint": [
      "个",
      "举",
      "出",
      "勇",
      "叫",
      "同",
      "回",
      "地"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "老师问了一个问题，问谁能回答。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "答": "dá"
        }
      },
      {
        "pageNum": 2,
        "text": "我在心里想了一下，想出了答案。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "答": "dá"
        }
      },
      {
        "pageNum": 3,
        "text": "我勇敢地举起手，老师叫我站起来。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "我大声地说出了答案，声音很清楚。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "地": "de",
          "了": "le",
          "答": "dá"
        }
      },
      {
        "pageNum": 5,
        "text": "老师说我答对了，同学们都给我鼓掌。",
        "imageFileId": "",
        "charPinyinMap": {
          "答": "dá",
          "了": "le",
          "都": "dōu"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_040",
    "title": "我交作业",
    "level": "L1",
    "levelName": "生活",
    "category": "在教室",
    "stars": 1,
    "totalChars": 67,
    "readTime": 3,
    "tags": [
      "日常",
      "学习"
    ],
    "charList": [
      "上",
      "下",
      "业",
      "书",
      "了",
      "交",
      "们",
      "位",
      "作",
      "写",
      "出",
      "到",
      "加",
      "包",
      "台",
      "回",
      "地",
      "天",
      "好",
      "对",
      "师",
      "座",
      "开",
      "很",
      "得",
      "心",
      "我",
      "打",
      "把",
      "拿",
      "明",
      "本",
      "油",
      "的",
      "着",
      "笑",
      "给",
      "继",
      "续",
      "翻",
      "老",
      "要",
      "让",
      "讲",
      "说",
      "课",
      "走",
      "还"
    ],
    "newCharsHint": [
      "业",
      "书",
      "交",
      "位",
      "作",
      "写",
      "出",
      "加"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "下课了，老师让我们交作业。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我打开书包，拿出写好的作业本。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我走上讲台，把作业交给老师。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "老师翻了翻，笑着对我说：写得很好。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "着": "zhe",
          "得": "dé",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "我开心地回到座位上。明天还要继续加油。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "还": "hái",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_041",
    "title": "下课了",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 52,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "上",
      "下",
      "了",
      "以",
      "们",
      "出",
      "去",
      "可",
      "响",
      "喜",
      "回",
      "在",
      "场",
      "大",
      "室",
      "家",
      "开",
      "得",
      "心",
      "快",
      "我",
      "操",
      "教",
      "来",
      "欢",
      "玩",
      "真",
      "课",
      "跑",
      "铃"
    ],
    "newCharsHint": [
      "课",
      "跑",
      "出",
      "快",
      "铃"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "下课了，下课了！",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我们跑出去，在操场上玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "场": "chǎng"
        }
      },
      {
        "pageNum": 3,
        "text": "大家跑来跑去，玩得真开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "得": "dé"
        }
      },
      {
        "pageNum": 4,
        "text": "上课铃响了，我们快跑回教室去。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "教": "jiào"
        }
      },
      {
        "pageNum": 5,
        "text": "我喜欢下课，下课可以出去玩。",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_042",
    "title": "跑步",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 45,
    "readTime": 2,
    "tags": [
      "日常",
      "运动"
    ],
    "charList": [
      "一",
      "下",
      "了",
      "们",
      "出",
      "力",
      "去",
      "和",
      "啊",
      "天",
      "好",
      "小",
      "得",
      "快",
      "慢",
      "我",
      "明",
      "来",
      "步",
      "汗",
      "玩",
      "用",
      "真",
      "课",
      "跑",
      "身",
      "都"
    ],
    "newCharsHint": [
      "跑",
      "步",
      "快",
      "慢"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "下课了，我和小明去跑步。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "和": "hé"
        }
      },
      {
        "pageNum": 2,
        "text": "小明跑得快，我跑得慢。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我用力跑，跑啊跑，跑出了一身汗。",
        "imageFileId": "",
        "charPinyinMap": {
          "啊": "á",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "跑步真好玩，我们天天都来跑步。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "都": "dōu"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_043",
    "title": "跳绳",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "运动"
    ],
    "charList": [
      "一",
      "三",
      "上",
      "下",
      "两",
      "也",
      "习",
      "了",
      "在",
      "场",
      "多",
      "天",
      "好",
      "小",
      "我",
      "操",
      "来",
      "玩",
      "真",
      "红",
      "练",
      "绳",
      "要",
      "跳"
    ],
    "newCharsHint": [
      "跳",
      "绳",
      "多",
      "下"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "小红在操场上跳绳。",
        "imageFileId": "",
        "charPinyinMap": {
          "场": "chǎng"
        }
      },
      {
        "pageNum": 2,
        "text": "一下，两下，三下，跳了好多下。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "我也来跳绳，跳一跳，跳两跳。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "跳绳真好玩，我也要天天练习。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_044",
    "title": "打球",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 50,
    "readTime": 2,
    "tags": [
      "日常",
      "运动"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "也",
      "了",
      "们",
      "出",
      "到",
      "去",
      "又",
      "在",
      "场",
      "大",
      "好",
      "家",
      "小",
      "我",
      "打",
      "把",
      "拍",
      "操",
      "明",
      "来",
      "玩",
      "球",
      "真",
      "笑",
      "跑",
      "跳",
      "追",
      "都"
    ],
    "newCharsHint": [
      "球",
      "打",
      "拍",
      "追"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我们在操场上打球。",
        "imageFileId": "",
        "charPinyinMap": {
          "场": "chǎng"
        }
      },
      {
        "pageNum": 2,
        "text": "小明拍球，拍一下，跳一下。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我也来打球，球跑了，我去追。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "追到了，我又把球打了出去。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "打球真好玩，大家都在笑。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "大": "dà",
          "都": "dōu"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_045",
    "title": "捉迷藏",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 46,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "一",
      "三",
      "了",
      "二",
      "他",
      "们",
      "你",
      "到",
      "去",
      "吧",
      "啊",
      "始",
      "小",
      "开",
      "我",
      "找",
      "捉",
      "数",
      "明",
      "来",
      "玩",
      "藏",
      "起",
      "轮",
      "迷"
    ],
    "newCharsHint": [
      "藏",
      "找",
      "到",
      "轮",
      "数"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我们一起来玩捉迷藏。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "小明藏起来，我去找他。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "我数了一二三，开始找了。",
        "imageFileId": "",
        "charPinyinMap": {
          "数": "shù",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "找啊找，找到你了！",
        "imageFileId": "",
        "charPinyinMap": {
          "啊": "á",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "轮到我藏了，你们来找我吧。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "吧": "ba"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_046",
    "title": "滑梯",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 44,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "个",
      "了",
      "们",
      "去",
      "又",
      "友",
      "啊",
      "场",
      "大",
      "好",
      "小",
      "怕",
      "我",
      "操",
      "有",
      "朋",
      "来",
      "梯",
      "次",
      "滑",
      "点",
      "爬",
      "玩",
      "真",
      "都",
      "高"
    ],
    "newCharsHint": [
      "滑",
      "梯",
      "高",
      "爬"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "操场上有一个大滑梯。",
        "imageFileId": "",
        "charPinyinMap": {
          "场": "chǎng",
          "大": "dà"
        }
      },
      {
        "pageNum": 2,
        "text": "滑梯好高啊，我有点怕。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "啊": "á"
        }
      },
      {
        "pageNum": 3,
        "text": "我爬上去，又滑下来。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "一次又一次，真好玩！",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "小朋友们都来滑滑梯了。",
        "imageFileId": "",
        "charPinyinMap": {
          "都": "dōu",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_047",
    "title": "秋千",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 43,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "像",
      "再",
      "千",
      "后",
      "在",
      "坐",
      "天",
      "好",
      "小",
      "得",
      "想",
      "我",
      "推",
      "明",
      "来",
      "次",
      "玩",
      "真",
      "秋",
      "起",
      "还",
      "面",
      "飞",
      "高",
      "鸟"
    ],
    "newCharsHint": [
      "秋",
      "千",
      "飞",
      "推"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我坐在秋千上。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "小明在后面推我，秋千飞起来了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 3,
        "text": "飞得好高，好像小鸟在天上飞。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "dé",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "秋千真好玩，我还想再玩一次。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "还": "hái"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_048",
    "title": "和朋友玩",
    "level": "L1",
    "levelName": "生活",
    "category": "课间玩耍",
    "stars": 1,
    "totalChars": 44,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍",
      "朋友"
    ],
    "charList": [
      "一",
      "下",
      "了",
      "们",
      "做",
      "出",
      "去",
      "友",
      "在",
      "多",
      "天",
      "好",
      "学",
      "开",
      "很",
      "心",
      "戏",
      "我",
      "有",
      "朋",
      "校",
      "每",
      "游",
      "玩",
      "课",
      "起",
      "跑",
      "跳",
      "都"
    ],
    "newCharsHint": [
      "朋",
      "友",
      "一",
      "起"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我在学校有很多好朋友。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 2,
        "text": "下课了，我们一起出去玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 3,
        "text": "我们一起跑，一起跳，一起做游戏。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "朋友在一起，每天都好开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "都": "dōu",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_049",
    "title": "放学了",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 47,
    "readTime": 2,
    "tags": [
      "日常",
      "学校"
    ],
    "charList": [
      "上",
      "书",
      "了",
      "再",
      "出",
      "包",
      "同",
      "呢",
      "和",
      "啦",
      "回",
      "在",
      "天",
      "妈",
      "学",
      "室",
      "家",
      "师",
      "我",
      "放",
      "教",
      "明",
      "来",
      "等",
      "老",
      "背",
      "要",
      "见",
      "说",
      "走",
      "起"
    ],
    "newCharsHint": [
      "放",
      "学",
      "背",
      "书",
      "再"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "放学了，放学了！",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我背起书包，走出教室。",
        "imageFileId": "",
        "charPinyinMap": {
          "背": "bèi",
          "教": "jiào"
        }
      },
      {
        "pageNum": 3,
        "text": "和老师说再见，和同学说再见。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 4,
        "text": "我要回家啦，妈妈在家等我呢。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào",
          "呢": "ne"
        }
      },
      {
        "pageNum": 5,
        "text": "明天再来上学，再见！",
        "imageFileId": ""
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_050",
    "title": "走回家",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 49,
    "readTime": 2,
    "tags": [
      "日常",
      "走路"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "到",
      "回",
      "在",
      "大",
      "好",
      "家",
      "得",
      "快",
      "我",
      "有",
      "来",
      "树",
      "步",
      "的",
      "看",
      "花",
      "草",
      "走",
      "起",
      "跑",
      "路",
      "边",
      "还"
    ],
    "newCharsHint": [
      "走",
      "路",
      "边",
      "步",
      "树"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走在回家的路上。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "路边有花，有草，还有大树。",
        "imageFileId": "",
        "charPinyinMap": {
          "还": "hái",
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "一步一步走，一步一步走。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "快到了，快到了，我走得好快。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "得": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "看到我家了，我跑了起来。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_051",
    "title": "看到小狗",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 48,
    "readTime": 2,
    "tags": [
      "日常",
      "动物"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "像",
      "到",
      "只",
      "叫",
      "可",
      "呼",
      "和",
      "在",
      "地",
      "好",
      "它",
      "小",
      "尾",
      "巴",
      "开",
      "心",
      "想",
      "我",
      "打",
      "招",
      "摇",
      "摸",
      "汪",
      "爱",
      "狗",
      "看",
      "走",
      "跑",
      "路"
    ],
    "newCharsHint": [
      "狗",
      "叫",
      "汪",
      "尾"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我在路上看到一只小狗。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "只": "zhī"
        }
      },
      {
        "pageNum": 2,
        "text": "小狗汪汪叫，好像在和我打招呼。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "和": "hé"
        }
      },
      {
        "pageNum": 3,
        "text": "小狗好可爱，我想摸一摸它。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "小狗摇摇尾巴，开开心心地跑走了。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_052",
    "title": "路过商店",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 41,
    "readTime": 2,
    "tags": [
      "日常",
      "商店"
    ],
    "charList": [
      "一",
      "东",
      "个",
      "么",
      "什",
      "吃",
      "商",
      "喝",
      "多",
      "好",
      "家",
      "小",
      "店",
      "很",
      "想",
      "我",
      "有",
      "玩",
      "的",
      "看",
      "西",
      "要",
      "路",
      "边",
      "还",
      "这",
      "那",
      "都",
      "里"
    ],
    "newCharsHint": [
      "商",
      "店",
      "里",
      "东"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "路边有一家小商店。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "商店里有很多东西。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "有吃的，有喝的，还有好玩的。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "喝": "hē",
          "还": "hái",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "我看看这个，看看那个，什么都想要。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "都": "dōu",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_053",
    "title": "买冰淇淋",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 47,
    "readTime": 2,
    "tags": [
      "日常",
      "食物"
    ],
    "charList": [
      "一",
      "个",
      "买",
      "了",
      "冰",
      "凉",
      "口",
      "吃",
      "啊",
      "地",
      "大",
      "天",
      "好",
      "妈",
      "完",
      "就",
      "很",
      "快",
      "想",
      "我",
      "淇",
      "淋",
      "热",
      "甜",
      "的",
      "给"
    ],
    "newCharsHint": [
      "冰",
      "淇",
      "淋",
      "甜"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天好热啊，我想吃冰淇淋。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "啊": "á"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈给我买了一个大冰淇淋。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "冰淇淋甜甜的，凉凉的，好好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "我一口一口地吃，很快就吃完了。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "了": "liǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_054",
    "title": "过小桥",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 49,
    "readTime": 2,
    "tags": [
      "日常",
      "走路"
    ],
    "charList": [
      "一",
      "下",
      "不",
      "了",
      "到",
      "前",
      "去",
      "在",
      "地",
      "好",
      "家",
      "小",
      "座",
      "开",
      "心",
      "快",
      "慢",
      "我",
      "敢",
      "有",
      "来",
      "桥",
      "水",
      "流",
      "游",
      "走",
      "跑",
      "过",
      "还",
      "里",
      "面",
      "鱼"
    ],
    "newCharsHint": [
      "桥",
      "水",
      "河",
      "流",
      "鱼"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "前面有一座小桥。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "桥下有水，水在慢慢地流。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "水里还有小鱼在游来游去。",
        "imageFileId": "",
        "charPinyinMap": {
          "还": "hái"
        }
      },
      {
        "pageNum": 4,
        "text": "我小心地走过小桥，不敢跑。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de"
        }
      },
      {
        "pageNum": 5,
        "text": "过桥了，快到家了，好开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_055",
    "title": "到家了",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 46,
    "readTime": 2,
    "tags": [
      "日常",
      "家"
    ],
    "charList": [
      "了",
      "你",
      "到",
      "口",
      "叫",
      "回",
      "声",
      "大",
      "好",
      "妈",
      "家",
      "开",
      "心",
      "想",
      "我",
      "打",
      "抱",
      "来",
      "着",
      "笑",
      "说",
      "走",
      "门"
    ],
    "newCharsHint": [
      "到",
      "家",
      "门",
      "口",
      "想"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我走到家门口。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "到家了！我大声叫妈妈。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "妈妈打开门，笑着说回来了。",
        "imageFileId": "",
        "charPinyinMap": {
          "着": "zhe",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "我回来了，妈妈！我好想你。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "妈妈抱了抱我，我好开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_056",
    "title": "开门",
    "level": "L1",
    "levelName": "生活",
    "category": "回家路上",
    "stars": 1,
    "totalChars": 50,
    "readTime": 2,
    "tags": [
      "日常",
      "家"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "书",
      "了",
      "以",
      "休",
      "出",
      "到",
      "包",
      "匙",
      "去",
      "口",
      "可",
      "喝",
      "回",
      "坐",
      "好",
      "家",
      "小",
      "屋",
      "开",
      "息",
      "我",
      "打",
      "把",
      "拖",
      "拿",
      "换",
      "放",
      "来",
      "歇",
      "水",
      "真",
      "走",
      "进",
      "里",
      "钥",
      "门",
      "鞋"
    ],
    "newCharsHint": [
      "开",
      "进",
      "屋",
      "鞋",
      "钥"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我拿出钥匙，打开门。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "门开了，我走进屋里去。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 3,
        "text": "把书包放好，换上小拖鞋。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "回到家真好，我可以休息了。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "我喝了一口水，坐下来歇一歇。",
        "imageFileId": "",
        "charPinyinMap": {
          "喝": "hē",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_057",
    "title": "妈妈做饭",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 41,
    "readTime": 2,
    "tags": [
      "日常",
      "做饭"
    ],
    "charList": [
      "么",
      "了",
      "什",
      "做",
      "到",
      "厨",
      "吃",
      "味",
      "和",
      "啊",
      "喜",
      "在",
      "好",
      "妈",
      "我",
      "房",
      "是",
      "最",
      "欢",
      "的",
      "米",
      "菜",
      "道",
      "里",
      "闻",
      "饭",
      "香"
    ],
    "newCharsHint": [
      "做",
      "饭",
      "香",
      "厨"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "妈妈在厨房里做饭。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "好香啊，是什么好吃的？",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "啊": "á",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我闻到了，是米饭和菜的味道。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "和": "hé",
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "妈妈做的饭最好吃，我好喜欢。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_058",
    "title": "帮忙摆碗筷",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "帮忙"
    ],
    "charList": [
      "一",
      "上",
      "个",
      "了",
      "出",
      "吃",
      "和",
      "在",
      "夸",
      "好",
      "妈",
      "子",
      "帮",
      "开",
      "心",
      "忙",
      "我",
      "手",
      "拿",
      "放",
      "是",
      "来",
      "桌",
      "爸",
      "真",
      "碗",
      "筷",
      "给",
      "饭"
    ],
    "newCharsHint": [
      "碗",
      "筷",
      "摆",
      "帮"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃饭了！我来帮忙。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我拿出碗和筷子，放在桌上。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 3,
        "text": "一个碗给爸爸，一个碗给妈妈。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "妈妈夸我是个好帮手，真开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_059",
    "title": "吃晚饭",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 43,
    "readTime": 2,
    "tags": [
      "日常",
      "吃饭"
    ],
    "charList": [
      "一",
      "了",
      "人",
      "口",
      "吃",
      "啊",
      "圆",
      "在",
      "地",
      "坐",
      "大",
      "好",
      "子",
      "家",
      "得",
      "我",
      "晚",
      "白",
      "的",
      "真",
      "米",
      "肚",
      "菜",
      "起",
      "都",
      "饭",
      "饱",
      "香"
    ],
    "newCharsHint": [
      "晚",
      "米",
      "饱",
      "口"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "一家人坐在一起吃晚饭。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "白白的米饭，香香的菜，真好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "我大口大口地吃，吃得好香。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "地": "de",
          "得": "dé",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "吃得好饱啊，肚子都圆了。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "dé",
          "好": "hǎo",
          "啊": "á",
          "都": "dōu",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_060",
    "title": "吃青菜",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 41,
    "readTime": 2,
    "tags": [
      "日常",
      "食物"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "会",
      "体",
      "口",
      "吃",
      "多",
      "大",
      "好",
      "妈",
      "很",
      "我",
      "才",
      "有",
      "来",
      "桌",
      "的",
      "盘",
      "看",
      "真",
      "绿",
      "菜",
      "说",
      "起",
      "身",
      "青"
    ],
    "newCharsHint": [
      "青",
      "菜",
      "绿",
      "身"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "桌上有一盘青菜。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "青菜绿绿的，看起来很好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "看": "kàn",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "妈妈说多吃青菜，身体才会好。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "我吃了一大口青菜，真好吃！",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_061",
    "title": "喝汤",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 49,
    "readTime": 2,
    "tags": [
      "日常",
      "吃饭"
    ],
    "charList": [
      "一",
      "了",
      "做",
      "又",
      "口",
      "吹",
      "喜",
      "喝",
      "地",
      "大",
      "好",
      "妈",
      "想",
      "我",
      "最",
      "来",
      "欢",
      "汤",
      "烫",
      "热",
      "的",
      "真",
      "碗",
      "端",
      "轻",
      "还"
    ],
    "newCharsHint": [
      "汤",
      "热",
      "吹",
      "碗",
      "端"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "妈妈端来一碗热热的汤。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 2,
        "text": "汤好烫，我轻轻地吹一吹。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "地": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "喝一口，真好喝！",
        "imageFileId": "",
        "charPinyinMap": {
          "喝": "hē",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "我又喝了一大口，还想喝。",
        "imageFileId": "",
        "charPinyinMap": {
          "喝": "hē",
          "了": "le",
          "大": "dà",
          "还": "hái"
        }
      },
      {
        "pageNum": 5,
        "text": "妈妈做的汤真好喝，我最喜欢了。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "喝": "hē",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_062",
    "title": "擦桌子",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 40,
    "readTime": 2,
    "tags": [
      "日常",
      "帮忙"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "净",
      "吃",
      "块",
      "夸",
      "好",
      "妈",
      "子",
      "完",
      "布",
      "干",
      "开",
      "心",
      "我",
      "拿",
      "擦",
      "来",
      "桌",
      "真",
      "能",
      "脏",
      "饭"
    ],
    "newCharsHint": [
      "擦",
      "桌",
      "干",
      "净"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃完饭了，桌子上脏了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "脏": "zāng"
        }
      },
      {
        "pageNum": 2,
        "text": "我拿一块布来擦桌子。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "擦一擦，擦一擦，桌子干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "妈妈夸我真能干，我好开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gàn",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_063",
    "title": "洗碗",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 40,
    "readTime": 2,
    "tags": [
      "日常",
      "帮忙"
    ],
    "charList": [
      "一",
      "了",
      "亮",
      "像",
      "冲",
      "净",
      "好",
      "妈",
      "完",
      "布",
      "帮",
      "干",
      "我",
      "擦",
      "新",
      "样",
      "水",
      "洗",
      "用",
      "的",
      "碗",
      "筷",
      "要"
    ],
    "newCharsHint": [
      "洗",
      "干",
      "净",
      "亮"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "碗筷用完了，要洗一洗。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "liǎo",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "我帮妈妈洗碗，用水冲一冲。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng"
        }
      },
      {
        "pageNum": 3,
        "text": "用布擦一擦，碗洗干净了。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "碗亮亮的，好像新的一样。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_064",
    "title": "吃水果",
    "level": "L1",
    "levelName": "生活",
    "category": "晚饭时间",
    "stars": 1,
    "totalChars": 40,
    "readTime": 2,
    "tags": [
      "日常",
      "食物"
    ],
    "charList": [
      "一",
      "个",
      "了",
      "吃",
      "和",
      "啊",
      "大",
      "好",
      "妈",
      "完",
      "我",
      "拿",
      "来",
      "果",
      "水",
      "甜",
      "的",
      "真",
      "红",
      "苹",
      "蕉",
      "该",
      "饭",
      "香"
    ],
    "newCharsHint": [
      "果",
      "苹",
      "甜",
      "香"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃完饭了，该吃水果了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈拿来苹果和香蕉。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 3,
        "text": "苹果红红的，甜甜的，好香啊。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "啊": "á"
        }
      },
      {
        "pageNum": 4,
        "text": "我吃了一个大苹果，真好吃。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_065",
    "title": "洗澡",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 48,
    "readTime": 2,
    "tags": [
      "日常",
      "洗澡"
    ],
    "charList": [
      "上",
      "了",
      "冲",
      "净",
      "去",
      "喜",
      "在",
      "天",
      "好",
      "完",
      "室",
      "干",
      "我",
      "掉",
      "服",
      "欢",
      "水",
      "洗",
      "浴",
      "澡",
      "热",
      "的",
      "真",
      "脱",
      "舒",
      "衣",
      "该",
      "走",
      "身",
      "进",
      "香",
      "黑"
    ],
    "newCharsHint": [
      "澡",
      "水",
      "热",
      "舒",
      "脱"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "天黑了，该洗澡了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我脱掉衣服，走进浴室去。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "水热热的，冲在身上好舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "冲": "chōng",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "我喜欢洗澡，洗完真干净。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān"
        }
      },
      {
        "pageNum": 5,
        "text": "洗完澡，身上香香的，真好。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_066",
    "title": "用肥皂",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "洗澡"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "候",
      "净",
      "出",
      "圆",
      "多",
      "好",
      "干",
      "我",
      "搓",
      "时",
      "服",
      "泡",
      "洗",
      "澡",
      "用",
      "白",
      "皂",
      "的",
      "看",
      "真",
      "肥",
      "舒",
      "要",
      "身",
      "香"
    ],
    "newCharsHint": [
      "肥",
      "皂",
      "泡",
      "搓"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "洗澡的时候要用肥皂。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "我搓一搓，搓出了好多泡泡。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "泡泡白白的，圆圆的，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "身上香香的，好干净，好舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "干": "gān"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_067",
    "title": "洗头发",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 47,
    "readTime": 2,
    "tags": [
      "日常",
      "洗澡"
    ],
    "charList": [
      "一",
      "了",
      "冲",
      "净",
      "发",
      "多",
      "头",
      "好",
      "妈",
      "帮",
      "干",
      "我",
      "揉",
      "搓",
      "服",
      "柔",
      "水",
      "没",
      "泡",
      "洗",
      "温",
      "的",
      "真",
      "舒",
      "该",
      "都",
      "香"
    ],
    "newCharsHint": [
      "头",
      "发",
      "揉",
      "香",
      "温"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "该洗头发了。",
        "imageFileId": "",
        "charPinyinMap": {
          "发": "fà",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈帮我洗头发，好温柔。",
        "imageFileId": "",
        "charPinyinMap": {
          "发": "fà",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "揉一揉，搓一搓，好多泡泡。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "温水冲一冲，泡泡都没了。",
        "imageFileId": "",
        "charPinyinMap": {
          "冲": "chōng",
          "都": "dōu",
          "没": "méi",
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "头发洗干净了，香香的，真舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "发": "fà",
          "干": "gān",
          "了": "le",
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_068",
    "title": "擦干身体",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 51,
    "readTime": 2,
    "tags": [
      "日常",
      "洗澡"
    ],
    "charList": [
      "一",
      "上",
      "不",
      "也",
      "了",
      "体",
      "冷",
      "凉",
      "大",
      "好",
      "妈",
      "完",
      "巾",
      "干",
      "把",
      "拿",
      "擦",
      "是",
      "暖",
      "服",
      "条",
      "来",
      "毛",
      "水",
      "洗",
      "澡",
      "点",
      "的",
      "着",
      "穿",
      "舒",
      "衣",
      "要",
      "身",
      "都"
    ],
    "newCharsHint": [
      "擦",
      "毛",
      "巾",
      "干",
      "凉"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "洗完澡了，身上都是水。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "都": "dōu"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈拿来一条大大的毛巾。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "把身体擦干，不要着凉了。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "要": "yào",
          "着": "zhe",
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "擦干了，穿上衣服，好舒服。",
        "imageFileId": "",
        "charPinyinMap": {
          "干": "gān",
          "了": "le",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 5,
        "text": "身上暖暖的，一点也不冷了。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "了": "le"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_069",
    "title": "穿睡衣",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 46,
    "readTime": 2,
    "tags": [
      "日常",
      "穿衣"
    ],
    "charList": [
      "上",
      "了",
      "喜",
      "好",
      "子",
      "完",
      "小",
      "我",
      "是",
      "最",
      "有",
      "欢",
      "洗",
      "澡",
      "照",
      "熊",
      "的",
      "看",
      "真",
      "睡",
      "穿",
      "衣",
      "该",
      "软",
      "镜",
      "面"
    ],
    "newCharsHint": [
      "睡",
      "衣",
      "软",
      "熊"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "洗完澡了，该穿睡衣了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我的睡衣是软软的，上面有小熊。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我穿上睡衣，照照镜子，真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "小熊睡衣是我最喜欢的睡衣。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_070",
    "title": "刷牙",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "刷牙"
    ],
    "charList": [
      "上",
      "下",
      "净",
      "出",
      "到",
      "刷",
      "前",
      "外",
      "天",
      "干",
      "我",
      "拿",
      "挤",
      "每",
      "牙",
      "白",
      "的",
      "真",
      "睡",
      "膏",
      "要",
      "觉",
      "都",
      "里",
      "齿"
    ],
    "newCharsHint": [
      "刷",
      "牙",
      "白",
      "膏"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "睡觉前要刷牙。",
        "imageFileId": "",
        "charPinyinMap": {
          "觉": "jiào",
          "要": "yào"
        }
      },
      {
        "pageNum": 2,
        "text": "我拿出牙刷，挤上牙膏。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "上刷刷，下刷刷，里里外外都刷到。",
        "imageFileId": "",
        "charPinyinMap": {
          "都": "dōu"
        }
      },
      {
        "pageNum": 4,
        "text": "牙齿白白的，真干净！每天都要刷牙。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "干": "gān",
          "都": "dōu",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_071",
    "title": "关灯",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 46,
    "readTime": 2,
    "tags": [
      "日常",
      "睡觉"
    ],
    "charList": [
      "上",
      "了",
      "亮",
      "像",
      "关",
      "到",
      "吧",
      "啪",
      "在",
      "外",
      "好",
      "妈",
      "屋",
      "床",
      "我",
      "把",
      "月",
      "灯",
      "的",
      "看",
      "着",
      "睡",
      "窗",
      "觉",
      "该",
      "说",
      "躺",
      "里",
      "黑"
    ],
    "newCharsHint": [
      "关",
      "灯",
      "黑",
      "月"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "该睡觉了，妈妈说把灯关了吧。",
        "imageFileId": "",
        "charPinyinMap": {
          "觉": "jiào",
          "了": "le",
          "吧": "ba"
        }
      },
      {
        "pageNum": 2,
        "text": "啪，灯关了，屋里黑黑的。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我躺在床上，看到窗外的月亮。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "月亮亮亮的，好像在看着我睡觉。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de",
          "好": "hǎo",
          "看": "kàn",
          "着": "zhe",
          "觉": "jiào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_072",
    "title": "睡觉",
    "level": "L1",
    "levelName": "生活",
    "category": "洗澡睡觉",
    "stars": 1,
    "totalChars": 47,
    "readTime": 2,
    "tags": [
      "日常",
      "睡觉"
    ],
    "charList": [
      "一",
      "上",
      "个",
      "也",
      "了",
      "亲",
      "做",
      "在",
      "好",
      "妈",
      "子",
      "安",
      "床",
      "我",
      "晚",
      "来",
      "梦",
      "爸",
      "的",
      "盖",
      "眼",
      "睛",
      "脸",
      "被",
      "要",
      "说",
      "躺",
      "闭"
    ],
    "newCharsHint": [
      "睡",
      "梦",
      "床",
      "被",
      "亲"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我躺在床上，盖好被子。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 2,
        "text": "妈妈亲亲我的脸，说晚安。",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "我也说晚安，妈妈晚安。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "爸爸也来说晚安了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 5,
        "text": "闭上眼睛，我要做一个好梦。",
        "imageFileId": "",
        "charPinyinMap": {
          "要": "yào",
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_073",
    "title": "去公园",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 46,
    "readTime": 2,
    "tags": [
      "日常",
      "公园"
    ],
    "charList": [
      "下",
      "今",
      "公",
      "去",
      "友",
      "周",
      "园",
      "在",
      "多",
      "大",
      "天",
      "好",
      "小",
      "带",
      "我",
      "是",
      "有",
      "朋",
      "末",
      "来",
      "树",
      "次",
      "爸",
      "玩",
      "真",
      "花",
      "草",
      "要",
      "还",
      "里"
    ],
    "newCharsHint": [
      "公",
      "园",
      "大",
      "花"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "今天是周末，爸爸带我去公园。",
        "imageFileId": ""
      },
      {
        "pageNum": 2,
        "text": "公园好大，有花有草有大树。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "还有好多小朋友在公园里玩。",
        "imageFileId": "",
        "charPinyinMap": {
          "还": "hái",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "公园真好玩，下次我还要来。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "还": "hái",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_074",
    "title": "骑自行车",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "运动"
    ],
    "charList": [
      "一",
      "上",
      "不",
      "两",
      "了",
      "会",
      "倒",
      "去",
      "只",
      "后",
      "啊",
      "在",
      "地",
      "坐",
      "好",
      "开",
      "心",
      "慢",
      "我",
      "扶",
      "摔",
      "教",
      "爸",
      "着",
      "脚",
      "自",
      "行",
      "让",
      "踩",
      "车",
      "面",
      "骑"
    ],
    "newCharsHint": [
      "骑",
      "自",
      "行",
      "车"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "爸爸教我骑自行车。",
        "imageFileId": "",
        "charPinyinMap": {
          "教": "jiào",
          "行": "xíng"
        }
      },
      {
        "pageNum": 2,
        "text": "我坐上去，两只脚踩一踩。",
        "imageFileId": "",
        "charPinyinMap": {
          "只": "zhī"
        }
      },
      {
        "pageNum": 3,
        "text": "爸爸在后面扶着我，不让我摔倒。",
        "imageFileId": "",
        "charPinyinMap": {
          "着": "zhe",
          "倒": "dǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "慢慢地，我会骑了，好开心啊！",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "de",
          "了": "le",
          "好": "hǎo",
          "啊": "á"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_075",
    "title": "放风筝",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "上",
      "了",
      "公",
      "到",
      "去",
      "和",
      "啊",
      "园",
      "天",
      "好",
      "我",
      "拉",
      "放",
      "来",
      "爸",
      "看",
      "真",
      "着",
      "筝",
      "线",
      "起",
      "越",
      "跑",
      "风",
      "飞",
      "高"
    ],
    "newCharsHint": [
      "风",
      "筝",
      "线",
      "高"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我和爸爸去公园放风筝。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé"
        }
      },
      {
        "pageNum": 2,
        "text": "风来了，风筝飞起来了。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 3,
        "text": "风筝越飞越高，飞到了天上。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "我拉着线跑啊跑，风筝真好看。",
        "imageFileId": "",
        "charPinyinMap": {
          "着": "zhe",
          "啊": "á",
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_076",
    "title": "看小鸟",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 43,
    "readTime": 2,
    "tags": [
      "日常",
      "动物"
    ],
    "charList": [
      "一",
      "上",
      "下",
      "了",
      "公",
      "再",
      "到",
      "只",
      "叽",
      "听",
      "唱",
      "喳",
      "园",
      "在",
      "大",
      "好",
      "它",
      "小",
      "我",
      "来",
      "树",
      "次",
      "歌",
      "看",
      "真",
      "站",
      "走",
      "里",
      "飞",
      "鸟"
    ],
    "newCharsHint": [
      "鸟",
      "树",
      "叫",
      "歌"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我在公园里看到一只小鸟。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "只": "zhī"
        }
      },
      {
        "pageNum": 2,
        "text": "小鸟站在大树上唱歌。",
        "imageFileId": "",
        "charPinyinMap": {
          "大": "dà"
        }
      },
      {
        "pageNum": 3,
        "text": "叽叽喳喳，叽叽喳喳，真好听。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "小鸟飞走了，下次我再来看它。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_077",
    "title": "画画",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 43,
    "readTime": 2,
    "tags": [
      "日常",
      "画画"
    ],
    "charList": [
      "一",
      "了",
      "出",
      "又",
      "只",
      "和",
      "好",
      "妈",
      "小",
      "我",
      "把",
      "拿",
      "朵",
      "玩",
      "画",
      "的",
      "真",
      "笔",
      "红",
      "纸",
      "给",
      "色",
      "花",
      "蓝",
      "要",
      "送",
      "鸟"
    ],
    "newCharsHint": [
      "画",
      "笔",
      "纸",
      "颜"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我拿出画笔和纸，要画画了。",
        "imageFileId": "",
        "charPinyinMap": {
          "和": "hé",
          "要": "yào",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "我画了一朵红色的花。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "又画了一只蓝色的小鸟。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "只": "zhī",
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "画画真好玩，我要把画送给妈妈。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "要": "yào"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_078",
    "title": "搭积木",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 42,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "一",
      "上",
      "了",
      "喜",
      "在",
      "地",
      "坐",
      "块",
      "大",
      "好",
      "子",
      "小",
      "座",
      "往",
      "得",
      "我",
      "房",
      "搭",
      "有",
      "木",
      "欢",
      "看",
      "真",
      "积",
      "还",
      "院",
      "高"
    ],
    "newCharsHint": [
      "积",
      "木",
      "块",
      "房"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我坐在地上搭积木。",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "dì"
        }
      },
      {
        "pageNum": 2,
        "text": "一块一块往上搭，搭得好高。",
        "imageFileId": "",
        "charPinyinMap": {
          "得": "dé",
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "搭了一座大房子，还有小院子。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le",
          "大": "dà",
          "还": "hái"
        }
      },
      {
        "pageNum": 4,
        "text": "积木房子真好看，我好喜欢。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_079",
    "title": "看书",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 44,
    "readTime": 2,
    "tags": [
      "日常",
      "阅读"
    ],
    "charList": [
      "一",
      "个",
      "书",
      "了",
      "事",
      "再",
      "听",
      "喜",
      "图",
      "在",
      "坐",
      "多",
      "好",
      "妈",
      "开",
      "想",
      "我",
      "打",
      "故",
      "旁",
      "最",
      "有",
      "欢",
      "画",
      "的",
      "看",
      "真",
      "给",
      "读",
      "趣",
      "边",
      "还",
      "里",
      "面"
    ],
    "newCharsHint": [
      "书",
      "读",
      "故",
      "事"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "我最喜欢看书了。",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "了": "le"
        }
      },
      {
        "pageNum": 2,
        "text": "打开书，里面有好多好看的图画。",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn",
          "的": "de"
        }
      },
      {
        "pageNum": 3,
        "text": "妈妈坐在我旁边，给我读故事。",
        "imageFileId": ""
      },
      {
        "pageNum": 4,
        "text": "故事真有趣，我还想再听一个。",
        "imageFileId": "",
        "charPinyinMap": {
          "还": "hái"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L1_080",
    "title": "和爸爸下棋",
    "level": "L1",
    "levelName": "生活",
    "category": "周末玩耍",
    "stars": 1,
    "totalChars": 40,
    "readTime": 2,
    "tags": [
      "日常",
      "玩耍"
    ],
    "charList": [
      "一",
      "下",
      "习",
      "了",
      "会",
      "但",
      "你",
      "关",
      "多",
      "就",
      "开",
      "很",
      "心",
      "我",
      "教",
      "是",
      "有",
      "棋",
      "步",
      "没",
      "爸",
      "盘",
      "真",
      "系",
      "练",
      "说",
      "赢",
      "走",
      "趣",
      "输",
      "这"
    ],
    "newCharsHint": [
      "棋",
      "赢",
      "输",
      "步"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "爸爸教我下棋。",
        "imageFileId": "",
        "charPinyinMap": {
          "教": "jiào"
        }
      },
      {
        "pageNum": 2,
        "text": "你走一步，我走一步，真有趣。",
        "imageFileId": ""
      },
      {
        "pageNum": 3,
        "text": "这盘我输了，但是我很开心。",
        "imageFileId": "",
        "charPinyinMap": {
          "了": "le"
        }
      },
      {
        "pageNum": 4,
        "text": "爸爸说没关系，多练习就会赢。",
        "imageFileId": "",
        "charPinyinMap": {
          "没": "méi",
          "系": "xì"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_051",
    "title": "大米",
    "level": "L0",
    "levelName": "认物",
    "category": "食物饮品",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "食物",
      "认知"
    ],
    "charList": [
      "米",
      "大",
      "白",
      "好",
      "吃"
    ],
    "newCharsHint": [
      "米"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "米",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大米",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "白米饭",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "白米饭好吃",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_052",
    "title": "白菜",
    "level": "L0",
    "levelName": "认物",
    "category": "食物饮品",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "食物",
      "认知"
    ],
    "charList": [
      "菜",
      "白",
      "大",
      "好",
      "吃"
    ],
    "newCharsHint": [
      "菜"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "菜",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "白菜",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大白菜",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大白菜好吃",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_053",
    "title": "红苹果",
    "level": "L0",
    "levelName": "认物",
    "category": "食物饮品",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "食物",
      "认知"
    ],
    "charList": [
      "果",
      "苹",
      "红",
      "大",
      "好",
      "吃"
    ],
    "newCharsHint": [
      "苹",
      "果"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "果",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "苹果",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "红苹果",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "红苹果好吃",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_054",
    "title": "西瓜",
    "level": "L0",
    "levelName": "认物",
    "category": "食物饮品",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "食物",
      "认知"
    ],
    "charList": [
      "瓜",
      "西",
      "大",
      "甜"
    ],
    "newCharsHint": [
      "瓜",
      "西"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "瓜",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "西瓜",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大西瓜",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大西瓜甜",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_055",
    "title": "鸡蛋",
    "level": "L0",
    "levelName": "认物",
    "category": "食物饮品",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "食物",
      "认知"
    ],
    "charList": [
      "蛋",
      "鸡",
      "好",
      "吃",
      "一"
    ],
    "newCharsHint": [
      "蛋",
      "鸡"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "蛋",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "鸡蛋",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一个鸡蛋",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "一个鸡蛋好吃",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_056",
    "title": "小鸟",
    "level": "L0",
    "levelName": "认物",
    "category": "动物名称",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "动物",
      "认知"
    ],
    "charList": [
      "鸟",
      "小",
      "飞",
      "天"
    ],
    "newCharsHint": [
      "鸟"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "鸟",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "小鸟",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "小鸟飞",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "小鸟飞上天",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_057",
    "title": "大牛",
    "level": "L0",
    "levelName": "认物",
    "category": "动物名称",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "动物",
      "认知"
    ],
    "charList": [
      "牛",
      "大",
      "小",
      "一头"
    ],
    "newCharsHint": [
      "牛"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "牛",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大牛",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一头大牛",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大牛小牛一起走",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_058",
    "title": "白马",
    "level": "L0",
    "levelName": "认物",
    "category": "动物名称",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "动物",
      "认知"
    ],
    "charList": [
      "马",
      "白",
      "大",
      "跑",
      "快"
    ],
    "newCharsHint": [
      "马"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "马",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "白马",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大白马",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大白马快跑",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_059",
    "title": "小猪",
    "level": "L0",
    "levelName": "认物",
    "category": "动物名称",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "动物",
      "认知"
    ],
    "charList": [
      "猪",
      "小",
      "胖",
      "吃",
      "饭"
    ],
    "newCharsHint": [
      "猪"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "猪",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "小猪",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "胖小猪",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "胖小猪吃饭",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_060",
    "title": "小白兔",
    "level": "L0",
    "levelName": "认物",
    "category": "动物名称",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "动物",
      "认知"
    ],
    "charList": [
      "兔",
      "小",
      "白",
      "跳",
      "草"
    ],
    "newCharsHint": [
      "兔"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "兔",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "小兔",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "小白兔",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "小白兔吃草",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_061",
    "title": "大头",
    "level": "L0",
    "levelName": "认物",
    "category": "身体部位",
    "stars": 1,
    "totalChars": 10,
    "readTime": 1,
    "tags": [
      "身体",
      "认知"
    ],
    "charList": [
      "头",
      "大",
      "小",
      "脑"
    ],
    "newCharsHint": [
      "头"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "头",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大头",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大头小头",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大头有大脑",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_062",
    "title": "小手",
    "level": "L0",
    "levelName": "认物",
    "category": "身体部位",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "身体",
      "认知"
    ],
    "charList": [
      "手",
      "小",
      "大",
      "拍",
      "手"
    ],
    "newCharsHint": [
      "手"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "手",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "小手",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大手小手",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "小手拍拍手",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_063",
    "title": "眼睛",
    "level": "L0",
    "levelName": "认物",
    "category": "身体部位",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "身体",
      "认知"
    ],
    "charList": [
      "眼",
      "睛",
      "大",
      "亮",
      "看"
    ],
    "newCharsHint": [
      "眼",
      "睛"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "眼",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "眼睛",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大眼睛",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大眼睛看看",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_064",
    "title": "小口",
    "level": "L0",
    "levelName": "认物",
    "category": "身体部位",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "身体",
      "认知"
    ],
    "charList": [
      "口",
      "小",
      "大",
      "吃",
      "饭"
    ],
    "newCharsHint": [
      "口"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "口",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "小口",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大口大口",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大口大口吃饭",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_065",
    "title": "开心",
    "level": "L0",
    "levelName": "认物",
    "category": "情绪表达",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "情绪",
      "认知"
    ],
    "charList": [
      "心",
      "开",
      "好",
      "笑",
      "哈"
    ],
    "newCharsHint": [
      "心",
      "开"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "心",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "开心",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "好开心",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "哈哈好开心",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_066",
    "title": "大山",
    "level": "L0",
    "levelName": "认物",
    "category": "自然景物",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "自然",
      "认知"
    ],
    "charList": [
      "山",
      "大",
      "高",
      "上",
      "好"
    ],
    "newCharsHint": [
      "山"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "山",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大山",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "高高的山",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "上山好好看",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_067",
    "title": "喝水",
    "level": "L0",
    "levelName": "认物",
    "category": "自然景物",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "自然",
      "认知"
    ],
    "charList": [
      "水",
      "好",
      "喝",
      "清",
      "凉"
    ],
    "newCharsHint": [
      "水"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "水",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "好水",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "清凉的水",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "好水好好喝",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_068",
    "title": "白云",
    "level": "L0",
    "levelName": "认物",
    "category": "自然景物",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "自然",
      "认知"
    ],
    "charList": [
      "云",
      "白",
      "大",
      "天",
      "飞"
    ],
    "newCharsHint": [
      "云"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "云",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "白云",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大白云",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "白云在天上",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_069",
    "title": "大风",
    "level": "L0",
    "levelName": "认物",
    "category": "自然景物",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "自然",
      "认知"
    ],
    "charList": [
      "风",
      "大",
      "小",
      "吹"
    ],
    "newCharsHint": [
      "风"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "风",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大风",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大风吹",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大风大风吹",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_070",
    "title": "红花",
    "level": "L0",
    "levelName": "认物",
    "category": "自然景物",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "自然",
      "认知"
    ],
    "charList": [
      "花",
      "红",
      "好",
      "看",
      "一朵"
    ],
    "newCharsHint": [
      "花"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "花",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "红花",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一朵红花",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "红花好好看",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_071",
    "title": "红色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "红",
      "色",
      "花",
      "苹果"
    ],
    "newCharsHint": [
      "红"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "红",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "红色",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "红苹果",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "红色红苹果",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_072",
    "title": "黄色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "黄",
      "色",
      "花",
      "叶"
    ],
    "newCharsHint": [
      "黄"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "黄",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "黄色",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "黄叶子",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "黄色黄叶子",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_073",
    "title": "蓝色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "蓝",
      "色",
      "天",
      "海"
    ],
    "newCharsHint": [
      "蓝"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "蓝",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "蓝色",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "蓝蓝的天",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      },
      {
        "pageNum": 4,
        "text": "蓝天蓝色的海",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_074",
    "title": "绿色",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "绿",
      "色",
      "草",
      "叶"
    ],
    "newCharsHint": [
      "绿"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "绿",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "绿色",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "绿草地",
        "imageFileId": "",
        "charPinyinMap": {
          "地": "dì"
        }
      },
      {
        "pageNum": 4,
        "text": "绿色绿叶子",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_075",
    "title": "黑白",
    "level": "L0",
    "levelName": "认物",
    "category": "颜色形状",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "颜色",
      "认知"
    ],
    "charList": [
      "黑",
      "白",
      "猫",
      "狗"
    ],
    "newCharsHint": [
      "黑",
      "白"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "黑",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "白",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "黑猫白猫",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "黑狗白狗",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_076",
    "title": "上下",
    "level": "L0",
    "levelName": "认物",
    "category": "方位空间",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "方位",
      "认知"
    ],
    "charList": [
      "上",
      "下",
      "走",
      "楼"
    ],
    "newCharsHint": [
      "上",
      "下"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "上",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "下",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "上上下下",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "上楼下楼",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_077",
    "title": "左右",
    "level": "L0",
    "levelName": "认物",
    "category": "方位空间",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "方位",
      "认知"
    ],
    "charList": [
      "左",
      "右",
      "手",
      "看"
    ],
    "newCharsHint": [
      "左",
      "右"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "左",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "右",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "左手右手",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "左看右看",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_078",
    "title": "前后",
    "level": "L0",
    "levelName": "认物",
    "category": "方位空间",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "方位",
      "认知"
    ],
    "charList": [
      "前",
      "后",
      "走",
      "面"
    ],
    "newCharsHint": [
      "前",
      "后"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "前",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "后",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "前面后面",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "前走后走",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_079",
    "title": "里外",
    "level": "L0",
    "levelName": "认物",
    "category": "方位空间",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "方位",
      "认知"
    ],
    "charList": [
      "里",
      "外",
      "门",
      "进"
    ],
    "newCharsHint": [
      "里",
      "外"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "里",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "外",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "门里门外",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "进里出外",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_080",
    "title": "中间",
    "level": "L0",
    "levelName": "认物",
    "category": "方位空间",
    "stars": 1,
    "totalChars": 11,
    "readTime": 1,
    "tags": [
      "方位",
      "认知"
    ],
    "charList": [
      "中",
      "间",
      "在",
      "站"
    ],
    "newCharsHint": [
      "中",
      "间"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "中",
        "imageFileId": "",
        "charPinyinMap": {
          "中": "zhōng"
        }
      },
      {
        "pageNum": 2,
        "text": "中间",
        "imageFileId": "",
        "charPinyinMap": {
          "中": "zhōng"
        }
      },
      {
        "pageNum": 3,
        "text": "在中间",
        "imageFileId": "",
        "charPinyinMap": {
          "中": "zhōng"
        }
      },
      {
        "pageNum": 4,
        "text": "站在中间",
        "imageFileId": "",
        "charPinyinMap": {
          "中": "zhōng"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_081",
    "title": "一二三",
    "level": "L0",
    "levelName": "认物",
    "category": "数字数量",
    "stars": 1,
    "totalChars": 10,
    "readTime": 1,
    "tags": [
      "数字",
      "认知"
    ],
    "charList": [
      "一",
      "二",
      "三"
    ],
    "newCharsHint": [
      "一",
      "二",
      "三"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "一",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "一二",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一二三",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "一二三四",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_082",
    "title": "四五六",
    "level": "L0",
    "levelName": "认物",
    "category": "数字数量",
    "stars": 1,
    "totalChars": 10,
    "readTime": 1,
    "tags": [
      "数字",
      "认知"
    ],
    "charList": [
      "四",
      "五",
      "六"
    ],
    "newCharsHint": [
      "四",
      "五",
      "六"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "四",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "四五",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "四五六",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "四五六七",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_083",
    "title": "七八九十",
    "level": "L0",
    "levelName": "认物",
    "category": "数字数量",
    "stars": 1,
    "totalChars": 10,
    "readTime": 1,
    "tags": [
      "数字",
      "认知"
    ],
    "charList": [
      "七",
      "八",
      "九",
      "十"
    ],
    "newCharsHint": [
      "七",
      "八",
      "九",
      "十"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "七",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "七八",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "七八九",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "七八九十",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_084",
    "title": "一个",
    "level": "L0",
    "levelName": "认物",
    "category": "数字数量",
    "stars": 1,
    "totalChars": 14,
    "readTime": 1,
    "tags": [
      "数字",
      "认知"
    ],
    "charList": [
      "个",
      "一",
      "两",
      "苹果",
      "鸡蛋"
    ],
    "newCharsHint": [
      "个",
      "两"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "个",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "一个",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一个苹果",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "两个大鸡蛋",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_085",
    "title": "多少",
    "level": "L0",
    "levelName": "认物",
    "category": "数字数量",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "数字",
      "认知"
    ],
    "charList": [
      "多",
      "少",
      "一",
      "好"
    ],
    "newCharsHint": [
      "多",
      "少"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "多",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "少",
        "imageFileId": "",
        "charPinyinMap": {
          "少": "shǎo"
        }
      },
      {
        "pageNum": 3,
        "text": "多多少少",
        "imageFileId": "",
        "charPinyinMap": {
          "少": "shǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "多好多好看",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_086",
    "title": "爸爸",
    "level": "L0",
    "levelName": "认物",
    "category": "家庭人物",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "家庭",
      "认知"
    ],
    "charList": [
      "爸",
      "好",
      "高",
      "大"
    ],
    "newCharsHint": [
      "爸"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "爸",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "爸爸",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "好爸爸",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "高高大大爸爸",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_087",
    "title": "妈妈",
    "level": "L0",
    "levelName": "认物",
    "category": "家庭人物",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "家庭",
      "认知"
    ],
    "charList": [
      "妈",
      "好",
      "爱",
      "亲"
    ],
    "newCharsHint": [
      "妈"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "妈",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "妈妈",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "好妈妈",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "亲爱的妈妈",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_088",
    "title": "哥哥",
    "level": "L0",
    "levelName": "认物",
    "category": "家庭人物",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "家庭",
      "认知"
    ],
    "charList": [
      "哥",
      "大",
      "好",
      "一起"
    ],
    "newCharsHint": [
      "哥"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "哥",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "哥哥",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大哥哥",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "哥哥好大哥",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_089",
    "title": "姐姐",
    "level": "L0",
    "levelName": "认物",
    "category": "家庭人物",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "家庭",
      "认知"
    ],
    "charList": [
      "姐",
      "小",
      "好",
      "美"
    ],
    "newCharsHint": [
      "姐"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "姐",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "姐姐",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "小姐姐",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "美丽的姐姐",
        "imageFileId": "",
        "charPinyinMap": {
          "的": "de"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_090",
    "title": "弟弟妹妹",
    "level": "L0",
    "levelName": "认物",
    "category": "家庭人物",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "家庭",
      "认知"
    ],
    "charList": [
      "弟",
      "妹",
      "小",
      "可爱"
    ],
    "newCharsHint": [
      "弟",
      "妹"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "弟",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "妹",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "小弟弟",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "可爱妹妹",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_091",
    "title": "走跑",
    "level": "L0",
    "levelName": "认物",
    "category": "动作行为",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "动作",
      "认知"
    ],
    "charList": [
      "走",
      "跑",
      "快",
      "慢"
    ],
    "newCharsHint": [
      "走",
      "跑"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "走",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "跑",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "走走跑跑",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "快跑慢走",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_092",
    "title": "飞坐",
    "level": "L0",
    "levelName": "认物",
    "category": "动作行为",
    "stars": 1,
    "totalChars": 12,
    "readTime": 1,
    "tags": [
      "动作",
      "认知"
    ],
    "charList": [
      "飞",
      "坐",
      "起来",
      "下来"
    ],
    "newCharsHint": [
      "飞",
      "坐"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "飞",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "坐",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "飞起来",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "坐下来",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_093",
    "title": "看听",
    "level": "L0",
    "levelName": "认物",
    "category": "动作行为",
    "stars": 1,
    "totalChars": 14,
    "readTime": 1,
    "tags": [
      "动作",
      "认知"
    ],
    "charList": [
      "看",
      "听",
      "书",
      "歌"
    ],
    "newCharsHint": [
      "看",
      "听"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "看",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      },
      {
        "pageNum": 2,
        "text": "听",
        "imageFileId": "",
        "charPinyinMap": {
          "听": "tīng"
        }
      },
      {
        "pageNum": 3,
        "text": "看书",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn"
        }
      },
      {
        "pageNum": 4,
        "text": "看书听歌",
        "imageFileId": "",
        "charPinyinMap": {
          "看": "kàn",
          "听": "tīng"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_094",
    "title": "吃喝",
    "level": "L0",
    "levelName": "认物",
    "category": "动作行为",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "动作",
      "认知"
    ],
    "charList": [
      "吃",
      "喝",
      "饭",
      "水"
    ],
    "newCharsHint": [
      "吃",
      "喝"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "吃",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "喝",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "吃饭",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "吃饭喝水",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_095",
    "title": "读书",
    "level": "L0",
    "levelName": "认物",
    "category": "动作行为",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "动作",
      "认知"
    ],
    "charList": [
      "读",
      "书",
      "写",
      "字"
    ],
    "newCharsHint": [
      "读",
      "书"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "读",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "读书",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "读好书",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      },
      {
        "pageNum": 4,
        "text": "读书写字",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_096",
    "title": "大书",
    "level": "L0",
    "levelName": "认物",
    "category": "日常用品",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "用品",
      "认知"
    ],
    "charList": [
      "书",
      "大",
      "好",
      "看",
      "一本"
    ],
    "newCharsHint": [
      "书"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "书",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大书",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一本书",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "大书好好看",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo",
          "看": "kàn"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_097",
    "title": "小笔",
    "level": "L0",
    "levelName": "认物",
    "category": "日常用品",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "用品",
      "认知"
    ],
    "charList": [
      "笔",
      "小",
      "写",
      "字",
      "好"
    ],
    "newCharsHint": [
      "笔"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "笔",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "小笔",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "写字笔",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "小笔写好字",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_098",
    "title": "白纸",
    "level": "L0",
    "levelName": "认物",
    "category": "日常用品",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "用品",
      "认知"
    ],
    "charList": [
      "纸",
      "白",
      "好",
      "画",
      "一张"
    ],
    "newCharsHint": [
      "纸"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "纸",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "白纸",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "一张白纸",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "白纸画好画",
        "imageFileId": "",
        "charPinyinMap": {
          "好": "hǎo"
        }
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_099",
    "title": "开门",
    "level": "L0",
    "levelName": "认物",
    "category": "日常用品",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "用品",
      "认知"
    ],
    "charList": [
      "门",
      "大",
      "开",
      "关",
      "进"
    ],
    "newCharsHint": [
      "门"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "门",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "大门",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "开门关门",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "进门开大门",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  },
  {
    "storyId": "s_L0_100",
    "title": "飞机",
    "level": "L0",
    "levelName": "认物",
    "category": "交通工具",
    "stars": 1,
    "totalChars": 13,
    "readTime": 1,
    "tags": [
      "交通",
      "认知"
    ],
    "charList": [
      "机",
      "飞",
      "大",
      "上",
      "天"
    ],
    "newCharsHint": [
      "机"
    ],
    "pages": [
      {
        "pageNum": 1,
        "text": "机",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 2,
        "text": "飞机",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 3,
        "text": "大飞机",
        "imageFileId": "",
        "charPinyinMap": {}
      },
      {
        "pageNum": 4,
        "text": "飞机飞上天",
        "imageFileId": "",
        "charPinyinMap": {}
      }
    ],
    "coverFileId": ""
  }
];
module.exports = mockStories;
