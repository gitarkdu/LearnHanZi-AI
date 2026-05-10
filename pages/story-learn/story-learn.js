var app = getApp();
var cloudService = require('../../utils/cloud-service');
var audio = require('../../utils/audio');
var cache = require('../../utils/cache');
var charsModule = require('../../data/chars');
var getCharInfo = charsModule.getCharInfo;
var getAllChars = charsModule.getAllChars;
var tts = require('../../utils/tts');
var extCharsData = require('../../data/ext-chars');
var scheduler = require('../../utils/review-scheduler');

function buildPinyinMap(newChars) {
  var map = {};
  for (var i = 0; i < newChars.length; i++) {
    var info = getCharInfo(newChars[i]);
    if (info) map[newChars[i]] = info.pinyin;
  }
  return map;
}

function buildWordsMap(newChars) {
  var map = {};
  for (var i = 0; i < newChars.length; i++) {
    var info = getCharInfo(newChars[i]);
    if (info && info.words && info.words.length > 0) {
      map[newChars[i]] = info.words.slice(0, 3);
    }
  }
  return map;
}

// 获取已识字集合
function getKnownSet() {
  var knownList = [];
  try { knownList = wx.getStorageSync('knownCharsList') || []; } catch (e) {}
  var knownSet = {};
  for (var i = 0; i < knownList.length; i++) {
    if (knownList[i].char) knownSet[knownList[i].char] = true;
  }
  return knownSet;
}

// 解析页面文字：根据knownCharsList动态判断每个字的状态
// isKnown: 已认识（绿色）= 在knownCharsList中
// isNew: 生字（红色）= 中文汉字 且 不在knownCharsList中 且 不是扩展字
// isExt: 扩展字（黑色）= 在扩展字库中
function parsePageChars(text, charPinyinMap) {
  var extSet = extCharsData.getExtCharSet();
  var knownSet = getKnownSet();
  var chars = [];
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    var contextWord = '';
    var pinyin = (charPinyinMap && charPinyinMap[ch]) || '';
    // 为汉字提取上下文词语（优先2字词，避免3字组合歧义）
    if (/[\u4e00-\u9fff]/.test(ch)) {
      var prev = (i > 0 && /[\u4e00-\u9fff]/.test(text[i-1])) ? text[i-1] : '';
      var next = (i < text.length-1 && /[\u4e00-\u9fff]/.test(text[i+1])) ? text[i+1] : '';
      if (next) contextWord = ch + next;
      else if (prev) contextWord = prev + ch;
    }
    if (!/[\u4e00-\u9fff]/.test(ch)) {
      chars.push({ char: ch, isKnown: false, isNew: false, isExt: false });
    } else if (extSet.has(ch)) {
      chars.push({ char: ch, isKnown: false, isNew: false, isExt: false, contextWord: contextWord, pinyin: pinyin });
    } else if (knownSet[ch]) {
      chars.push({ char: ch, isKnown: true, isNew: false, isExt: false, contextWord: contextWord, pinyin: pinyin });
    } else {
      chars.push({ char: ch, isKnown: false, isNew: true, isExt: false, contextWord: contextWord, pinyin: pinyin });
    }
  }
  return chars;
}

// 获取绘本中所有不重复的汉字（排除扩展字）
function getAllStoryChars(story) {
  var extSet = extCharsData.getExtCharSet();
  var seen = {};
  var chars = [];
  for (var p = 0; p < story.pages.length; p++) {
    var text = story.pages[p].text || '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (/[\u4e00-\u9fff]/.test(ch) && !seen[ch] && !extSet.has(ch)) {
        seen[ch] = true;
        chars.push(ch);
      }
    }
  }
  return chars;
}

// 从绘本全文中为每个汉字提取首次出现的上下文词和拼音标注
// 策略：优先取2字词（char+next），避免3字组合导致多音字歧义
function buildContextWordMap(story) {
  var map = {};
  for (var p = 0; p < story.pages.length; p++) {
    var text = story.pages[p].text || '';
    var pm = story.pages[p].charPinyinMap || {};
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (/[\u4e00-\u9fff]/.test(ch) && !map[ch]) {
        var prev = (i > 0 && /[\u4e00-\u9fff]/.test(text[i-1])) ? text[i-1] : '';
        var next = (i < text.length-1 && /[\u4e00-\u9fff]/.test(text[i+1])) ? text[i+1] : '';
        var word = '';
        if (next) word = ch + next;       // 优先：字+后字（如"背上"）
        else if (prev) word = prev + ch;  // 兜底：前字+字
        map[ch] = { word: word, pinyin: pm[ch] || '' };
      }
    }
  }
  return map;
}

// 获取真正的生字列表（排除扩展字）—— 保留兼容
function getRealNewChars(newChars) {
  var extSet = extCharsData.getExtCharSet();
  return newChars.filter(function(c) { return !extSet.has(c); });
}

function generateDistractors(target, storyChars) {
  var distractors = [];
  var others = [];
  for (var i = 0; i < storyChars.length; i++) {
    if (storyChars[i] !== target) others.push(storyChars[i]);
  }
  for (var si = others.length - 1; si > 0; si--) {
    var ri = Math.floor(Math.random() * (si + 1));
    var tmp = others[si]; others[si] = others[ri]; others[ri] = tmp;
  }
  for (var d = 0; d < others.length && distractors.length < 2; d++) {
    if (distractors.indexOf(others[d]) === -1) distractors.push(others[d]);
  }
  if (distractors.length < 3) {
    var targetInfo = getCharInfo(target);
    var targetStrokes = targetInfo ? targetInfo.strokes : 0;
    try {
      var allCharsList = getAllChars();
      var filtered = [];
      for (var f = 0; f < allCharsList.length; f++) {
        var c = typeof allCharsList[f] === 'string' ? allCharsList[f] : (allCharsList[f].char || '');
        if (c && c !== target && distractors.indexOf(c) === -1 && storyChars.indexOf(c) === -1) {
          filtered.push(c);
        }
      }
      filtered.sort(function(a, b) {
        var infoA = getCharInfo(a);
        var infoB = getCharInfo(b);
        return Math.abs((infoA ? infoA.strokes : 0) - targetStrokes) - Math.abs((infoB ? infoB.strokes : 0) - targetStrokes);
      });
      for (var d2 = 0; d2 < filtered.length && distractors.length < 3; d2++) {
        distractors.push(filtered[d2]);
      }
    } catch (e) {}
  }
  return distractors;
}

Page({
  data: {
    storyId: '', story: null, activeStep: 0,
    steps: [{ dot: '①', label: '阅读' }, { dot: '②', label: '识字' }, { dot: '③', label: '闯关' }],
    currentPage: 0, pageChars: [], isFav: false, currentCharIndex: 0,
    highlightStart: -1, highlightEnd: -1, _stopHighlight: null,
    charPinyin: {}, charWords: {},
    realNewChars: [],  // 真正的生字（排除扩展字）
    quizQuestions: [], quizIndex: 0, currentQuiz: null, quizProgress: 0, quizScore: 0,
    showQuizResult: false, quizAnswered: false,
    showCharDetail: false, charDetailInfo: null
  },
  _startTime: 0,
  onLoad: function(options) {
    var id = options.id;
    var self = this;
    // 通过 cloud-service 加载绘本详情（优先云端，降级本地）
    cloudService.getStoryDetail(id).then(function(story) {
      if (!story) {
        wx.showToast({ title: '绘本不存在', icon: 'none' });
        return;
      }
      var allStoryChars = getAllStoryChars(story);
      var knownSet = getKnownSet();
      var realNewChars = allStoryChars.filter(function(c) { return !knownSet[c]; });
      self.setData({
        storyId: id, story: story, currentPage: 0,
        pageChars: parsePageChars(story.pages[0].text, story.pages[0].charPinyinMap),
        charPinyin: buildPinyinMap(realNewChars),
        charWords: buildWordsMap(realNewChars),
        realNewChars: realNewChars,
        charContextWords: buildContextWordMap(story)
      });
      self._startTime = Date.now();
      // 自动朗读第一页（逐句高亮）
      if (story.pages[0] && story.pages[0].text) {
        var stopFn = tts.speakWithHighlight(story.pages[0].text, {
          onHighlight: function(startIdx, endIdx) {
            self.setData({ highlightStart: startIdx, highlightEnd: endIdx });
          },
          onComplete: function() {
            self.setData({ highlightStart: -1, highlightEnd: -1, _stopHighlight: null });
          }
        });
        self.setData({ _stopHighlight: stopFn });
      }
    });
  },
  onUnload: function() { tts.stopSpeak(); this._updateStudyMinutes(); },
  onStepChange: function(e) {
    var stepIndex = e.detail.index;
    this.setData({ activeStep: stepIndex });
    if (stepIndex === 2) {
      this.generateQuiz();
      this.setData({ quizIndex: 0, quizScore: 0, showQuizResult: false, quizAnswered: false });
      this.showQuizQuestion();
    }
  },
  prevPage: function() {
    if (this.data.currentPage > 0) {
      var p = this.data.currentPage - 1;
      this.setData({ currentPage: p, pageChars: parsePageChars(this.data.story.pages[p].text, this.data.story.pages[p].charPinyinMap) });
      this.speakPage();
    }
  },
  nextPage: function() {
    var s = this.data.story;
    if (this.data.currentPage < s.pages.length - 1) {
      var p = this.data.currentPage + 1;
      this.setData({ currentPage: p, pageChars: parsePageChars(s.pages[p].text, s.pages[p].charPinyinMap) });
      audio.playSound('pageTurn');
      this.speakPage();
    } else {
      this.setData({ activeStep: 1 });
      audio.playSound('levelUp');
    }
  },
  speakPage: function() {
    var self = this;
    var page = this.data.story.pages[this.data.currentPage];
    if (!page || !page.text) return;
    if (this.data._stopHighlight) { this.data._stopHighlight(); }
    this.setData({ highlightStart: -1, highlightEnd: -1 });
    var stopFn = tts.speakWithHighlight(page.text, {
      onHighlight: function(startIdx, endIdx) {
        self.setData({ highlightStart: startIdx, highlightEnd: endIdx });
      },
      onComplete: function() {
        self.setData({ highlightStart: -1, highlightEnd: -1, _stopHighlight: null });
      }
    });
    self.setData({ _stopHighlight: stopFn });
  },
  onCharTap: function(e) {
    var ch = e.currentTarget.dataset.char;
    var idx = e.currentTarget.dataset.index;
    audio.playSound('tap');
    // 优先使用绘本标注的拼音，其次用上下文词，保证多音字发音正确
    var charData = this.data.pageChars[idx] || {};
    var pinyin = charData.pinyin || '';
    var word = charData.contextWord || '';
    console.log('[speakChar] char=' + ch + ' pinyin=' + pinyin + ' word=' + word);
    tts.speakChar(ch, { pinyin: pinyin, word: word });
  },
  onCharLongPress: function(e) {
    var ch = e.currentTarget.dataset.char;
    if (!ch) return;
    var info = getCharInfo(ch);
    if (!info) {
      var extInfo = extCharsData.getExtCharInfo(ch);
      if (extInfo) info = { pinyin: extInfo.pinyin, strokes: extInfo.strokes, grade: '扩展', words: extInfo.words };
    }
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
  closeCharDetail: function() { this.setData({ showCharDetail: false, charDetailInfo: null }); },
  previewImage: function() {
    var pages = this.data.story.pages;
    var current = pages[this.data.currentPage];
    if (current && current.imageUrl) {
      wx.previewImage({ current: current.imageUrl, urls: pages.map(function(p){return p.imageUrl}).filter(Boolean) });
    }
  },
  toggleFav: function() { this.setData({ isFav: !this.data.isFav }); },
  onCharFlip: function(e) {
    var ch = e.detail.char;
    this.setData({ currentCharIndex: this.data.realNewChars.indexOf(ch) });
    audio.playSound('tap');
    // 从charContextWords中获取拼音和上下文词
    var ctxInfo = (this.data.charContextWords && this.data.charContextWords[ch]) || {};
    tts.speakChar(ch, { pinyin: ctxInfo.pinyin || '', word: ctxInfo.word || '' });
  },
  goToQuiz: function() {
    this.setData({ activeStep: 2, quizIndex: 0, quizScore: 0, showQuizResult: false, quizAnswered: false });
    this.generateQuiz();
    this.showQuizQuestion();
  },

  // ========== 闯关（全覆盖生字，排除扩展字） ==========

  generateQuiz: function() {
    var story = this.data.story;
    if (!story) return;
    // 收集绘本所有不重复汉字
    var storyChars = [];
    var seen = {};
    for (var p = 0; p < story.pages.length; p++) {
      var text = story.pages[p].text || '';
      for (var i = 0; i < text.length; i++) {
        var ch = text[i];
        if (/[\u4e00-\u9fff]/.test(ch) && !seen[ch]) { seen[ch] = true; storyChars.push(ch); }
      }
    }
    // 目标字 = 真正的生字（排除扩展字），全覆盖
    var targetChars = this.data.realNewChars.slice();
    var qs = [];
    for (var t = 0; t < targetChars.length; t++) {
      var target = targetChars[t];
      // 获取目标字拼音，题目用拼音代替汉字，避免泄露答案
      var targetInfo = getCharInfo(target);
      var targetPinyin = targetInfo ? targetInfo.pinyin : '';
      // 生成3个干扰字（不含目标字）
      var distractors = generateDistractors(target, storyChars);
      // 四个选项都显示汉字（包含目标字和干扰字）
      var options = [{ text: target, correct: true }];
      for (var di = 0; di < distractors.length && di < 3; di++) {
        options.push({ text: distractors[di], correct: false });
      }
      // 打乱选项顺序
      for (var oi = options.length - 1; oi > 0; oi--) {
        var rj = Math.floor(Math.random() * (oi + 1));
        var tmp = options[oi]; options[oi] = options[rj]; options[rj] = tmp;
      }
      // 朗读用"哪个字是X的X？"格式，优先使用组词
      var speakText = '哪个字是' + target + '的' + target + '？';
      if (targetInfo && targetInfo.words && targetInfo.words.length > 0) {
        speakText = '哪个字是' + targetInfo.words[0] + '的' + target + '？';
      }
      qs.push({
        prompt: '哪个字是' + (targetPinyin || target) + '？',
        speakText: speakText,
        target: target,
        targetPinyin: targetPinyin,
        options: options
      });
    }
    this.setData({ quizQuestions: qs });
  },

  showQuizQuestion: function() {
    if (this.data.quizIndex < this.data.quizQuestions.length) {
      var q = this.data.quizQuestions[this.data.quizIndex];
      this.setData({
        currentQuiz: q,
        quizProgress: Math.round((this.data.quizIndex / this.data.quizQuestions.length) * 100),
        quizAnswered: false
      });
      // 自动朗读题目（朗读包含目标字的版本）
      tts.speak(q.speakText || q.prompt);
    }
  },

  // 点击题目可重复朗读
  speakQuizPrompt: function() {
    if (this.data.currentQuiz) {
      tts.speak(this.data.currentQuiz.speakText || this.data.currentQuiz.prompt);
    }
  },

  onQuizAnswer: function(e) {
    if (this.data.quizAnswered) return;
    this.setData({ quizAnswered: true });
    var idx = e.currentTarget.dataset.index;
    var opt = this.data.currentQuiz.options[idx];
    var opts = this.data.currentQuiz.options.map(function(o, i) {
      return { text: o.text, correct: o.correct, selected: i === idx };
    });
    this.setData({ 'currentQuiz.options': opts });
    var self = this;
    if (opt.correct) {
      audio.playSound('correct');
      this.setData({ quizScore: this.data.quizScore + 1 });
      tts.speak('真棒！');
      var target = this.data.currentQuiz.target;
      var targetPinyin = this.data.currentQuiz.targetPinyin || '';
      if (target) this.addCharToKnownList(target, targetPinyin);
    } else {
      audio.playSound('wrong');
      tts.speak('再想想');
    }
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
      knownList.push({ char: ch, pinyin: py || (info ? info.pinyin : ''), grade: '', gradeLabel: '', strokes: info ? info.strokes : 0 });
      try { wx.setStorageSync('knownCharsList', knownList); } catch (e) {}
      scheduler.addChar(ch);
    }
  },

  finishQuiz: function() {
    var rs = cache.get('readStatus', {});
    rs[this.data.storyId] = 'completed';
    cache.set('readStatus', rs);
    app.updateStats({ stars: app.globalData.stats.stars + this.data.quizScore });
    var totalChars = this.data.story.totalChars || 0;
    if (totalChars > 0) app.updateStats({ readWords: app.globalData.stats.readWords + totalChars });
    this._updateStudyMinutes();
    this.setData({ showQuizResult: true, quizProgress: 100 });
  },

  retryQuiz: function() {
    this.setData({ quizIndex: 0, quizScore: 0, showQuizResult: false, quizAnswered: false });
    this.generateQuiz();
    this.showQuizQuestion();
  },

  goBack: function() { this._updateStudyMinutes(); tts.stopSpeak(); wx.navigateBack(); },
  _updateStudyMinutes: function() {
    if (!this._startTime) return;
    var elapsed = Math.floor((Date.now() - this._startTime) / 60000);
    if (elapsed < 1) elapsed = 1;
    app.updateStats({ studyMinutes: app.globalData.stats.studyMinutes + elapsed });
    this._startTime = 0;
  }
});
