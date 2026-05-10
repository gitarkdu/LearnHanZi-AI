var app = getApp();
var poemsModule = require('../../data/poems');
var getPoemById = poemsModule.getPoemById;
var getCharFrequency = poemsModule.getCharFrequency;
var charsModule = require('../../data/chars');
var getCharInfo = charsModule.getCharInfo;
var getCharsByGrade = charsModule.getCharsByGrade;
var audio = require('../../utils/audio');
var cache = require('../../utils/cache');
var tts = require('../../utils/tts');
var scheduler = require('../../utils/review-scheduler');

// 意境emoji映射
var EMOJI_MAP = {
  '月': '\uD83C\uDF15', '山': '\uD83D\uDDFB', '水': '\uD83C\uDF0A', '花': '\uD83C\uDF38',
  '鸟': '\uD83D\uDC26', '雪': '\u2744\uFE0F', '春': '\uD83C\uDF31', '秋': '\uD83C\uDF42',
  '风': '\uD83C\uDF2C\uFE0F', '雨': '\uD83C\uDF27\uFE0F', '江': '\uD83C\uDFDE\uFE0F',
  '河': '\uD83C\uDFDE\uFE0F', '海': '\uD83C\uDF0A', '舟': '\uD83D\uDEA3', '柳': '\uD83C\uDF3F',
  '莲': '\uD83E\uDEB7', '梅': '\uD83C\uDF3A', '酒': '\uD83C\uDF76', '剑': '\u2694\uFE0F',
  '马': '\uD83D\uDC34', '鱼': '\uD83D\uDC1F', '云': '\u2601\uFE0F', '星': '\u2B50',
  '日': '\u2600\uFE0F', '夜': '\uD83C\uDF19', '炉': '\uD83D\uDD25', '窗': '\uD83E\uDEB1',
  '钟': '\uD83D\uDD14', '门': '\uD83D\uDEAA', '草': '\uD83C\uDF3F', '树': '\uD83C\uDF33',
  '荷': '\uD83C\uDF3A', '桃': '\uD83C\uDF38', '松': '\uD83C\uDF32', '竹': '\uD83C\uDF38',
  '牛': '\uD83D\uDC02', '羊': '\uD83D\uDC11', '鹅': '\uD83E\uDDA2', '鹤': '\uD83E\uDDA2',
  '蝉': '\uD83D\uDC1B', '雁': '\uD83E\uDD85', '龙': '\uD83D\uDC09', '虎': '\uD83D\uDC2F',
  '鸡': '\uD83D\uDC14', '犬': '\uD83D\uDC36', '猫': '\uD83D\uDC31', '蝶': '\uD83D\uDCB8',
  '霜': '\u2744\uFE0F', '烟': '\uD83D\uDD25', '灯': '\uD83D\uDD25', '琴': '\uD83C\uDFB9',
  '书': '\uD83D\uDCD6', '笔': '\uD83D\uDCDD', '茶': '\uD83C\uDF75', '桥': '\uD83C\uDF09',
  '塔': '\uD83D\uDDFC', '寺': '\uD83C\uDFDB\uFE0F', '城': '\uD83C\uDFD9\uFE0F',
  '湖': '\uD83C\uDFDE\uFE0F', '溪': '\uD83C\uDF0A', '泉': '\u2668\uFE0F', '石': '\uD83E\uDEA8',
  '田': '\uD83C\uDF3E', '园': '\uD83C\uDF3F', '路': '\uD83D\uDEB6', '车': '\uD83D\uDE97',
  '帆': '\u2693\uFE0F', '笛': '\uD83C\uDFB5', '歌': '\uD83C\uDFB5', '舞': '\uD83D\uDC83',
  '梦': '\uD83D\uDE04', '愁': '\uD83D\uDE14', '思': '\uD83E\uDD14', '归': '\uD83C\uDFE0',
  '别': '\uD83D\uDE22', '送': '\uD83D\uDE4F', '忆': '\uD83D\uDCDA', '望': '\uD83D\uDC41\uFE0F',
  '寒': '\u2744\uFE0F', '暖': '\u2600\uFE0F', '晴': '\u2600\uFE0F', '阴': '\u2601\uFE0F'
};

// 标点正则
var PUNC_RE = /[，。、！？；：""''（）《》—…·\s,\.!?;:\"\'\(\)\-\u3000]/;

// 从诗ID推导年级代码（g1s_p01 -> G1上, g1x_p01 -> G1下, g2s_p01 -> G2上, ...）
function parseGradeFromId(id) {
  if (!id) return '';
  var m = id.match(/^g(\d)([sx])_/);
  if (!m) return '';
  var num = m[1];
  var half = m[2] === 's' ? '上' : '下';
  return 'G' + num + half;
}

// 从诗词内容中提取不认识的字（去重，仅正文汉字，按出现顺序）
function extractUnknownChars(poem, knownSet) {
  if (!poem) return [];
  var seen = {};
  var result = [];
  var content = poem.content;
  for (var i = 0; i < content.length; i++) {
    var ch = content[i];
    if (!PUNC_RE.test(ch) && ch.trim() !== '' && !seen[ch] && !knownSet[ch]) {
      seen[ch] = true;
      result.push(ch);
    }
  }
  console.log('[extractUnknownChars] total=' + result.length + ' chars=' + JSON.stringify(result));
  return result;
}

// 将诗词内容拆分为字数组（每行一个数组）
function parseContentToChars(content, knownSet) {
  if (!content) return [];
  var lines = content.split('\n');
  return lines.map(function(line) {
    var chars = [];
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      var isPunc = PUNC_RE.test(ch);
      var inDict = !!getCharInfo(ch);
      chars.push({ char: ch, known: !isPunc && !!knownSet[ch], isPunc: isPunc, inDict: inDict });
    }
    return chars;
  });
}

// 将标题和朝代·作者拆分为字数组
function parseMetaToChars(title, author, dynasty, knownSet) {
  console.log('[parseMetaToChars] title=' + title + ' author=' + author + ' dynasty=' + dynasty);
  var titleChars = [];
  if (title) {
    for (var i = 0; i < title.length; i++) {
      var ch = title[i];
      var isPunc = PUNC_RE.test(ch);
      var inDict = !!getCharInfo(ch);
      titleChars.push({ char: ch, known: !isPunc && !!knownSet[ch], isPunc: isPunc, inDict: inDict });
    }
  }
  var authorStr = '';
  if (dynasty) authorStr += dynasty;
  if (dynasty && author) authorStr += '\u00B7';
  if (author) authorStr += author;
  var authorChars = [];
  for (var j = 0; j < authorStr.length; j++) {
    var ch2 = authorStr[j];
    var isPunc2 = PUNC_RE.test(ch2);
    var inDict2 = !!getCharInfo(ch2);
    authorChars.push({ char: ch2, known: !isPunc2 && !!knownSet[ch2], isPunc: isPunc2, inDict: inDict2 });
  }
  console.log('[parseMetaToChars] titleChars.length=' + titleChars.length + ' authorChars.length=' + authorChars.length);
  return { titleChars: titleChars, authorChars: authorChars };
}

// 根据诗名匹配意境emoji
function matchPoemEmoji(title) {
  if (!title) return '\uD83C\uDF38';
  var keys = Object.keys(EMOJI_MAP);
  for (var i = 0; i < keys.length; i++) {
    if (title.indexOf(keys[i]) !== -1) {
      return EMOJI_MAP[keys[i]];
    }
  }
  return '\uD83C\uDF38';
}

// 统计诗中汉字总数（不含标点）
function countTotalChars(content) {
  if (!content) return 0;
  var count = 0;
  for (var i = 0; i < content.length; i++) {
    if (!PUNC_RE.test(content[i]) && content[i].trim() !== '') {
      count++;
    }
  }
  return count;
}

// 统计不认识的字数
function countUnknownChars(contentLines) {
  var count = 0;
  for (var i = 0; i < contentLines.length; i++) {
    var line = contentLines[i];
    for (var j = 0; j < line.length; j++) {
      if (!line[j].isPunc && !line[j].known) {
        count++;
      }
    }
  }
  return count;
}

// 生成干扰项
function generateDistractors(target, allChars, gradeChars) {
  var distractors = [];
  // 1. 从同诗其他字中选（最多2个）
  var otherPoemChars = [];
  for (var i = 0; i < allChars.length; i++) {
    if (allChars[i] !== target) otherPoemChars.push(allChars[i]);
  }
  // 打乱
  for (var si = otherPoemChars.length - 1; si > 0; si--) {
    var ri = Math.floor(Math.random() * (si + 1));
    var tmp = otherPoemChars[si];
    otherPoemChars[si] = otherPoemChars[ri];
    otherPoemChars[ri] = tmp;
  }
  for (var d = 0; d < otherPoemChars.length && distractors.length < 2; d++) {
    distractors.push(otherPoemChars[d]);
  }
  // 2. 从同年级字中按笔画相近优先选
  if (distractors.length < 3 && gradeChars.length > 0) {
    var targetInfo = getCharInfo(target);
    var targetStrokes = targetInfo ? targetInfo.strokes : 0;
    var gradeFiltered = [];
    for (var gf = 0; gf < gradeChars.length; gf++) {
      if (gradeChars[gf] !== target && distractors.indexOf(gradeChars[gf]) === -1) {
        gradeFiltered.push(gradeChars[gf]);
      }
    }
    gradeFiltered.sort(function(a, b) {
      var infoA = getCharInfo(a);
      var infoB = getCharInfo(b);
      var diffA = Math.abs((infoA ? infoA.strokes : 0) - targetStrokes);
      var diffB = Math.abs((infoB ? infoB.strokes : 0) - targetStrokes);
      return diffA - diffB;
    });
    for (var d2 = 0; d2 < gradeFiltered.length && distractors.length < 3; d2++) {
      distractors.push(gradeFiltered[d2]);
    }
  }
  // 3. 兜底：从 chars.js 随机选
  if (distractors.length < 3) {
    try {
      var allCharsList = charsModule.getAllChars();
      // 打乱
      var shuffled = allCharsList.slice();
      for (var si2 = shuffled.length - 1; si2 > 0; si2--) {
        var ri2 = Math.floor(Math.random() * (si2 + 1));
        var tmp2 = shuffled[si2];
        shuffled[si2] = shuffled[ri2];
        shuffled[ri2] = tmp2;
      }
      for (var d3 = 0; d3 < shuffled.length && distractors.length < 3; d3++) {
        var c = typeof shuffled[d3] === 'string' ? shuffled[d3] : (shuffled[d3].char || '');
        if (c && c !== target && distractors.indexOf(c) === -1) {
          distractors.push(c);
        }
      }
    } catch (e) {
      console.log('[generateDistractors] fallback error: ' + e.message);
    }
  }
  console.log('[generateDistractors] target=' + target + ' distractors=' + JSON.stringify(distractors));
  return distractors;
}

Page({
  data: {
    poemId: '',
    poem: null,
    contentLines: [],
    highlightLineIdx: -1, _stopHighlight: null,
    titleChars: [],
    authorChars: [],
    newChars: [],
    charInfoMap: {},
    activeStep: 0,
    steps: [{ dot: '\u2460', label: '\u8BFB\u8BD7' }, { dot: '\u2461', label: '\u8BC6\u5B57' }, { dot: '\u2462', label: '\u95EF\u5173' }],
    showTranslation: false,
    isFav: false,
    poemEmoji: '',
    totalCharCount: 0,
    unknownCharCount: 0,
    markedChars: {},
    markedCount: 0,
    quizQuestions: [],
    quizIndex: 0,
    currentQuiz: null,
    quizProgress: 0,
    quizScore: 0,
    showQuizResult: false,
    showCharDetail: false,
    charDetailInfo: null,
    quizAnswered: false
  },

  _startTime: 0,

  onLoad: function(options) {
    var id = options.id;
    console.log('[onLoad] poemId=' + id);
    var poem = getPoemById(id) || null;
    console.log('[onLoad] poem=' + (poem ? poem.title : 'null') + ' author=' + (poem ? poem.author : '') + ' dynasty=' + (poem ? poem.dynasty : ''));

    // 获取已识字列表
    var knownList = [];
    try { knownList = wx.getStorageSync('knownCharsList') || []; } catch (e) {}
    var knownSet = {};
    for (var i = 0; i < knownList.length; i++) {
      knownSet[knownList[i].char] = true;
    }
    console.log('[onLoad] knownList.length=' + knownList.length);

    // 解析诗句为字数组
    var contentLines = parseContentToChars(poem ? poem.content : '', knownSet);
    var newChars = extractUnknownChars(poem, knownSet);

    // 解析标题和朝代·作者为字数组
    var metaChars = parseMetaToChars(
      poem ? poem.title : '',
      poem ? poem.author : '',
      poem ? poem.dynasty : '',
      knownSet
    );

    // 为每个生字构建信息
    var charInfoMap = {};
    for (var j = 0; j < newChars.length; j++) {
      var info = getCharInfo(newChars[j]);
      charInfoMap[newChars[j]] = info || { pinyin: '', words: [] };
    }

    // 意境emoji
    var poemEmoji = matchPoemEmoji(poem ? poem.title : '');

    // 统计
    var totalCharCount = countTotalChars(poem ? poem.content : '');
    var unknownCharCount = countUnknownChars(contentLines);

    // 收藏状态
    var isFav = false;
    try {
      var favList = wx.getStorageSync('favPoems') || [];
      if (favList.indexOf(id) !== -1) isFav = true;
    } catch (e) {}

    // 从古诗全文中为每个汉字提取上下文词
    var charContextWords = {};
    if (poem) {
      var fullText = poem.content || '';
      for (var ci = 0; ci < fullText.length; ci++) {
        var c = fullText[ci];
        if (/[\u4e00-\u9fff]/.test(c) && !charContextWords[c]) {
          var cprev = (ci > 0 && /[\u4e00-\u9fff]/.test(fullText[ci-1])) ? fullText[ci-1] : '';
          var cnext = (ci < fullText.length-1 && /[\u4e00-\u9fff]/.test(fullText[ci+1])) ? fullText[ci+1] : '';
          var cword = '';
          if (cnext) cword = c + cnext;
          else if (cprev) cword = cprev + c;
          charContextWords[c] = cword;
        }
      }
    }

    this.setData({
      poemId: id,
      poem: poem,
      contentLines: contentLines,
      titleChars: metaChars.titleChars,
      authorChars: metaChars.authorChars,
      newChars: newChars,
      charInfoMap: charInfoMap,
      charContextWords: charContextWords,
      poemEmoji: poemEmoji,
      totalCharCount: totalCharCount,
      unknownCharCount: unknownCharCount,
      isFav: isFav,
      markedCount: 0,
      steps: newChars.length > 0
        ? [{ dot: '\u2460', label: '\u8BFB\u8BD7' }, { dot: '\u2461', label: '\u8BC6\u5B57' }, { dot: '\u2462', label: '\u95EF\u5173' }]
        : [{ dot: '\u2460', label: '\u8BFB\u8BD7' }, { dot: '\u2461', label: '\u73A9\u8BD7' }]
    });

    console.log('[onLoad] setData done: titleChars=' + metaChars.titleChars.length + ' authorChars=' + metaChars.authorChars.length + ' newChars=' + newChars.length + ' totalCharCount=' + totalCharCount);

    // 记录开始时间
    this._startTime = Date.now();

    // 自动朗读全诗
    var self = this;
    setTimeout(function() { self.speakAll(); }, 500);
  },

  onUnload: function() {
    tts.stopSpeak();
    this._updateStudyMinutes();
  },

  onStepChange: function(e) {
    console.log('[onStepChange] step=' + e.detail.index);
    var stepIndex = e.detail.index;
    this.setData({ activeStep: stepIndex });
    // 无生字时：步骤1(index=1)对应玩诗（闯关面板）
    // 有生字时：步骤2(index=2)对应闯关面板
    var isPlayMode = this.data.newChars.length === 0;
    if ((isPlayMode && stepIndex === 1) || (!isPlayMode && stepIndex === 2)) {
      this.generateQuiz();
      this.setData({ quizIndex: 0, quizScore: 0, showQuizResult: false, quizAnswered: false });
      this.showQuizQuestion();
    }
  },

  // ========== 读诗步骤 ==========

  speakAll: function() {
    var poem = this.data.poem;
    if (!poem) return;
    var self = this;
    if (this.data._stopHighlight) { this.data._stopHighlight(); }
    this.setData({ highlightLineIdx: -1 });
    // 朗读文本：标题 + 朝代 + 作者 + 诗句内容
    var fullText = poem.title + '。' + poem.dynasty + '，' + poem.author + '。' + poem.content;
    var content = poem.content || '';
    // 计算标题+朝代+作者在fullText中的偏移量
    var headerLen = (poem.title + '。' + poem.dynasty + '，' + poem.author + '。').length;
    var stopFn = tts.speakWithHighlight(fullText, {
      onHighlight: function(startIdx, endIdx) {
        // startIdx=-1 表示清除高亮
        if (startIdx < 0) {
          self.setData({ highlightLineIdx: -1 });
          return;
        }
        // 只在诗句部分高亮，将fullText中的索引映射到contentLines的行号
        if (startIdx < headerLen) return; // 标题/作者部分不高亮
        var localIdx = startIdx - headerLen;
        var lines = content.split('\n');
        var charCount = 0;
        for (var i = 0; i < lines.length; i++) {
          var lineEnd = charCount + lines[i].length;
          if (localIdx <= lineEnd) {
            self.setData({ highlightLineIdx: i });
            break;
          }
          charCount = lineEnd + 1;
        }
      },
      onComplete: function() {
        self.setData({ highlightLineIdx: -1, _stopHighlight: null });
      }
    });
    this.setData({ _stopHighlight: stopFn });
  },

  onPoemCharTap: function(e) {
    var ch = e.currentTarget.dataset.char;
    if (!ch) return;
    // 从诗句中提取上下文词，保证多音字发音与诗句一致
    var lineIdx = e.currentTarget.dataset.lineIdx;
    var charIdx = e.currentTarget.dataset.charIdx;
    var word = '';
    if (lineIdx !== undefined && charIdx !== undefined && this.data.contentLines[lineIdx]) {
      var line = this.data.contentLines[lineIdx];
      var prev = (charIdx > 0 && line[charIdx-1] && /[\u4e00-\u9fff]/.test(line[charIdx-1].char)) ? line[charIdx-1].char : '';
      var next = (charIdx < line.length-1 && line[charIdx+1] && /[\u4e00-\u9fff]/.test(line[charIdx+1].char)) ? line[charIdx+1].char : '';
      if (next) word = ch + next;
      else if (prev) word = prev + ch;
    }
    tts.speakChar(ch, { word: word });
  },

  onPoemCharLongPress: function(e) {
    var ch = e.currentTarget.dataset.char;
    if (!ch) return;
    console.log('[onPoemCharLongPress] char=' + ch);
    var info = getCharInfo(ch);
    console.log('[onPoemCharLongPress] info=' + JSON.stringify(info));
    this.setData({
      showCharDetail: true,
      charDetailInfo: {
        char: ch,
        pinyin: info ? (info.pinyin || '未知') : '未知',
        strokes: info && info.strokes > 0 ? info.strokes + '画' : '未知',
        grade: info ? (info.grade || '') : '',
        words: info && info.words ? info.words : []
      }
    });
  },

  closeCharDetail: function() {
    this.setData({ showCharDetail: false, charDetailInfo: null });
  },

  onLearnDone: function() {
    // 获得3颗星星
    app.updateStats({ stars: app.globalData.stats.stars + 3 });
    wx.showToast({ title: '\u2728 \u83B7\u5F973\u9897\u661F\u661F', icon: 'none' });
    // 跳到识字步骤
    this.setData({ activeStep: 1 });
  },

  toggleTranslation: function() {
    this.setData({ showTranslation: !this.data.showTranslation });
  },

  // ========== 识字步骤 ==========

  onMarkChar: function(e) {
    var ch = e.currentTarget.dataset.char;
    var word = (this.data.charContextWords && this.data.charContextWords[ch]) || '';
    tts.speakChar(ch, { word: word });
    var marked = this.data.markedChars;
    if (marked[ch]) {
      delete marked[ch];
    } else {
      marked[ch] = true;
      // 仅表示读过，不标记为已认识（闯关答对才标记）
    }
    var markedCount = 0;
    for (var key in marked) {
      if (marked[key]) markedCount++;
    }
    this.setData({ markedChars: marked, markedCount: markedCount });
    console.log('[onMarkChar] char=' + ch + ' markedCount=' + markedCount);
  },

  addCharToKnownList: function(ch, pinyin) {
    var knownList = [];
    try { knownList = wx.getStorageSync('knownCharsList') || []; } catch (e) {}
    var py = pinyin || '';
    var exists = false;
    for (var i = 0; i < knownList.length; i++) {
      if (knownList[i].char === ch && knownList[i].pinyin === py) { exists = true; break; }
    }
    if (!exists) {
      var info = getCharInfo(ch);
      knownList.push({
        char: ch,
        pinyin: py || (info ? info.pinyin : ''),
        grade: parseGradeFromId(this.data.poemId),
        gradeLabel: '',
        strokes: info ? info.strokes : 0
      });
      try { wx.setStorageSync('knownCharsList', knownList); } catch (e) {}
      scheduler.addChar(ch);
    }
  },

  onSpeakChar: function(e) {
    var ch = e.currentTarget.dataset.char;
    if (ch) {
      var word = (this.data.charContextWords && this.data.charContextWords[ch]) || '';
      tts.speakChar(ch, { word: word });
    }
  },

  goToQuiz: function() {
    console.log('[goToQuiz] newChars=' + JSON.stringify(this.data.newChars));
    // 保存生字快照
    var marked = this.data.markedChars;
    var snapshot = [];
    var newChars = this.data.newChars;
    for (var i = 0; i < newChars.length; i++) {
      snapshot.push({ char: newChars[i], marked: !!marked[newChars[i]] });
    }
    try { wx.setStorageSync('charSnapshot_' + this.data.poemId, snapshot); } catch (e) {}

    this.setData({ activeStep: 2, quizIndex: 0, quizScore: 0, showQuizResult: false, quizAnswered: false });
    this.generateQuiz();
    this.showQuizQuestion();
  },

  // ========== 闯关步骤 ==========

  generateQuiz: function() {
    var poem = this.data.poem;
    if (!poem) {
      console.log('[generateQuiz] ERROR: poem is null');
      return;
    }
    console.log('[generateQuiz] poem=' + poem.title);

    // 获取同年级干扰字（预加载）
    var gradeChars = [];
    try {
      var gradeKey = parseGradeFromId(this.data.poemId);
      console.log('[generateQuiz] gradeKey=' + gradeKey);
      if (gradeKey) {
        var gradeList = getCharsByGrade(gradeKey);
        for (var g = 0; g < gradeList.length; g++) {
          gradeChars.push(gradeList[g].char);
        }
        console.log('[generateQuiz] gradeChars.length=' + gradeChars.length);
      }
    } catch (e) {
      console.log('[generateQuiz] gradeChars error: ' + e.message);
    }

    // 提取诗中所有不重复汉字（按出现顺序）
    var content = poem.content;
    var allChars = [];
    var seen = {};
    for (var i = 0; i < content.length; i++) {
      var ch = content[i];
      if (!PUNC_RE.test(ch) && ch.trim() !== '' && !seen[ch]) {
        seen[ch] = true;
        allChars.push(ch);
      }
    }
    console.log('[generateQuiz] allChars(' + allChars.length + ')=' + JSON.stringify(allChars));

    // 目标字 = 进入页面时的生字列表（newChars），按诗中出现顺序全覆盖
    var targetChars = this.data.newChars.slice();
    if (targetChars.length === 0) {
      // 如果全部认识了，就用全部字
      targetChars = allChars.slice();
    }
    console.log('[generateQuiz] targetChars(' + targetChars.length + ')=' + JSON.stringify(targetChars));

    // 诗句行
    var lines = content.split('\n');

    // 为每个目标字生成题目
    var qs = [];
    for (var t = 0; t < targetChars.length; t++) {
      var target = targetChars[t];
      // 找到包含目标字的诗句
      var questionLine = '';
      for (var l = 0; l < lines.length; l++) {
        if (lines[l].indexOf(target) !== -1) {
          questionLine = lines[l];
          break;
        }
      }
      if (!questionLine) {
        console.log('[generateQuiz] WARNING: no line found for target=' + target);
        continue;
      }

      // 替换目标字为___
      var prompt = questionLine.replace(target, '___');

      // 生成干扰项
      var distractors = generateDistractors(target, allChars, gradeChars);

      // 构建4个选项
      var options = [{ text: target, correct: true }];
      for (var di = 0; di < distractors.length && di < 3; di++) {
        options.push({ text: distractors[di], correct: false });
      }
      // 打乱选项顺序
      for (var oi = options.length - 1; oi > 0; oi--) {
        var rj = Math.floor(Math.random() * (oi + 1));
        var tmp = options[oi];
        options[oi] = options[rj];
        options[rj] = tmp;
      }

      console.log('[generateQuiz] Q' + (t+1) + ': target=' + target + ' prompt=' + prompt + ' options=' + JSON.stringify(options.map(function(o){return o.text})));
      var targetInfo = getCharInfo(target);
      qs.push({ prompt: prompt, options: options, target: target, targetPinyin: targetInfo ? targetInfo.pinyin : '', voiceText: prompt.replace('___', '什么') });
    }

    console.log('[generateQuiz] total questions=' + qs.length);
    this.setData({ quizQuestions: qs });
  },

  showQuizQuestion: function() {
    var quizQuestions = this.data.quizQuestions;
    var quizIndex = this.data.quizIndex;
    console.log('[showQuizQuestion] index=' + quizIndex + ' total=' + quizQuestions.length);
    if (quizIndex < quizQuestions.length) {
      var q = quizQuestions[quizIndex];
      console.log('[showQuizQuestion] currentQuiz options=' + JSON.stringify(q.options.map(function(o){return o.text + '(' + o.correct + ')'})));
      this.setData({
        currentQuiz: q,
        quizProgress: Math.round((quizIndex / quizQuestions.length) * 100),
        quizAnswered: false
      });
      // 语音朗读诗句（含空缺处）
      if (q.voiceText) {
        tts.speak(q.voiceText);
      }
    }
  },

  replayQuizVoice: function() {
    var q = this.data.currentQuiz;
    if (q && q.voiceText) {
      tts.speak(q.voiceText);
    }
  },

  onQuizAnswer: function(e) {
    if (this.data.quizAnswered) return;
    this.setData({ quizAnswered: true });

    var idx = e.currentTarget.dataset.index;
    var opt = this.data.currentQuiz.options[idx];
    console.log('[onQuizAnswer] idx=' + idx + ' text=' + (opt ? opt.text : 'undefined') + ' correct=' + (opt ? opt.correct : 'undefined'));
    var opts = this.data.currentQuiz.options.map(function(o, i) {
      var item = { text: o.text, correct: o.correct, selected: i === idx };
      return item;
    });
    this.setData({ 'currentQuiz.options': opts });

    var self = this;
    if (opt.correct) {
      // 答对
      audio.playSound('correct');
      this.setData({ quizScore: this.data.quizScore + 1 });
      tts.speak('真棒！');
      // 自动标记该字为已认识
      var target = this.data.currentQuiz.target;
      var targetPinyin = this.data.currentQuiz.targetPinyin || '';
      if (target) {
        this.addCharToKnownList(target, targetPinyin);
        // 更新contentLines中的known状态
        var contentLines = this.data.contentLines;
        for (var i = 0; i < contentLines.length; i++) {
          for (var j = 0; j < contentLines[i].length; j++) {
            if (contentLines[i][j].char === target) {
              contentLines[i][j].known = true;
            }
          }
        }
        this.setData({ contentLines: contentLines });
      }
    } else {
      // 答错
      audio.playSound('wrong');
      tts.speak('再想想');
    }

    // 1.2秒后自动下一题
    setTimeout(function() {
      var ni = self.data.quizIndex + 1;
      if (ni < self.data.quizQuestions.length) {
        self.setData({ quizIndex: ni });
        self.showQuizQuestion();
      } else {
        self.finishQuiz();
      }
    }, 1200);
  },

  finishQuiz: function() {
    var score = this.data.quizScore;
    var total = this.data.quizQuestions.length;
    console.log('[finishQuiz] score=' + score + ' total=' + total);

    // 保存进度
    var pp = cache.get('poemProgress', {});
    pp[this.data.poemId] = { completed: true, score: score, total: total, time: Date.now() };
    cache.set('poemProgress', pp);

    // 更新全局星星数（每答对一题1颗星）
    app.updateStats({ stars: app.globalData.stats.stars + score });

    // 更新全局readWords统计
    var totalChars = this.data.totalCharCount;
    if (totalChars > 0) {
      app.updateStats({ readWords: app.globalData.stats.readWords + totalChars });
    }

    // 更新阅读时长
    this._updateStudyMinutes();

    this.setData({ showQuizResult: true, quizProgress: 100 });

    // 检查古诗学习勋章
    var poemProgress = cache.get('poemProgress', {});
    var poemCount = 0;
    for (var key in poemProgress) {
      if (poemProgress[key].completed) poemCount++;
    }
    var badges = [];
    try { badges = wx.getStorageSync('badges') || []; } catch(e) {}
    var poemBadges = [
      { id: 'poem_1', name: '古诗新秀', desc: '学习第1首古诗', condition: poemCount >= 1 },
      { id: 'poem_5', name: '古诗达人', desc: '学习5首古诗', condition: poemCount >= 5 },
      { id: 'poem_10', name: '古诗学者', desc: '学习10首古诗', condition: poemCount >= 10 },
      { id: 'poem_20', name: '古诗大师', desc: '学习20首古诗', condition: poemCount >= 20 }
    ];
    var newBadge = null;
    for (var b = 0; b < poemBadges.length; b++) {
      if (poemBadges[b].condition) {
        var found = false;
        for (var bi = 0; bi < badges.length; bi++) {
          if (badges[bi].id === poemBadges[b].id) { found = true; break; }
        }
        if (!found) {
          newBadge = poemBadges[b];
          badges.push({ id: poemBadges[b].id, name: poemBadges[b].name, time: Date.now() });
          break;
        }
      }
    }
    if (newBadge) {
      try { wx.setStorageSync('badges', badges); } catch(e) {}
      wx.showModal({
        title: '🏅 获得新勋章！',
        content: newBadge.name + '\n' + newBadge.desc,
        showCancel: false
      });
    }
  },

  retryQuiz: function() {
    this.setData({ quizIndex: 0, quizScore: 0, showQuizResult: false, quizAnswered: false });
    this.generateQuiz();
    this.showQuizQuestion();
  },

  // ========== 收藏功能 ==========

  toggleFav: function() {
    var id = this.data.poemId;
    var isFav = !this.data.isFav;
    var favList = [];
    try { favList = wx.getStorageSync('favPoems') || []; } catch (e) {}

    if (isFav) {
      if (favList.indexOf(id) === -1) favList.push(id);
    } else {
      favList = favList.filter(function(item) { return item !== id; });
    }
    try { wx.setStorageSync('favPoems', favList); } catch (e) {}

    this.setData({ isFav: isFav });
    wx.showToast({ title: isFav ? '\u2764\uFE0F \u5DF2\u6536\u85CF' : '\u53D6\u6D88\u6536\u85CF', icon: 'none' });
  },

  // ========== 返回 ==========

  goBack: function() {
    this._updateStudyMinutes();
    tts.stopSpeak();
    wx.reLaunch({ url: '/pages/home/home' });
  },

  // ========== 工具方法 ==========

  _updateStudyMinutes: function() {
    if (!this._startTime) return;
    var elapsed = Math.floor((Date.now() - this._startTime) / 60000);
    if (elapsed < 1) elapsed = 1;
    app.updateStats({ studyMinutes: app.globalData.stats.studyMinutes + elapsed });
    this._startTime = 0;
  }
});
