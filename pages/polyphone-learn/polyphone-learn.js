var polyphoneData = require('../../data/polyphone-stories.js');
var tts = require('../../utils/tts.js');

Page({
  data: {
    storyId: '',
    story: null,
    activeStep: 0,
    steps: [
      { dot: '①', label: '阅读' },
      { dot: '②', label: '读音' },
      { dot: '③', label: '闯关' }
    ],
    currentPage: 0,
    pageSegments: [],
    highlightSegMap: {},
    _stopHighlight: null,
    currentQuiz: null,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    showQuizResult: false
  },

  onLoad: function(options) {
    var id = options.id;
    var story = polyphoneData.getPolyphoneStoryById(id);
    if (story) {
      this.setData({ storyId: id, story: story });
      this.parsePageText(0);
    }
  },

  // 解析页面文本，将{字|拼音}格式解析为文本段数组
  // 连续的普通字合并为一段文本，多音字单独为一段，标点符号单独为一段
  parsePageText: function(pageIdx) {
    var page = this.data.story.pages[pageIdx];
    if (!page) return;
    var text = page.text;
    var segments = [];
    var regex = /\{([^|}]+)\|([^}]+)\}/g;
    var lastIndex = 0;
    var match;
    while ((match = regex.exec(text)) !== null) {
      // 多音字标记之前的普通文本，按标点拆分
      if (match.index > lastIndex) {
        var normalText = text.substring(lastIndex, match.index);
        var punRegex = /([，。！？；：、""''《》（）\n])/g;
        var punLastIdx = 0;
        var punMatch;
        while ((punMatch = punRegex.exec(normalText)) !== null) {
          if (punMatch.index > punLastIdx) {
            segments.push({ text: normalText.substring(punLastIdx, punMatch.index), isPoly: false, pinyin: '' });
          }
          segments.push({ text: punMatch[1], isPoly: false, pinyin: '' });
          punLastIdx = punRegex.lastIndex;
        }
        if (punLastIdx < normalText.length) {
          segments.push({ text: normalText.substring(punLastIdx), isPoly: false, pinyin: '' });
        }
      }
      segments.push({ text: match[1], isPoly: true, pinyin: match[2] });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      var normalText = text.substring(lastIndex);
      var punRegex = /([，。！？；：、""''《》（）\n])/g;
      var punLastIdx = 0;
      var punMatch;
      while ((punMatch = punRegex.exec(normalText)) !== null) {
        if (punMatch.index > punLastIdx) {
          segments.push({ text: normalText.substring(punLastIdx, punMatch.index), isPoly: false, pinyin: '' });
        }
        segments.push({ text: punMatch[1], isPoly: false, pinyin: '' });
        punLastIdx = punRegex.lastIndex;
      }
      if (punLastIdx < normalText.length) {
        segments.push({ text: normalText.substring(punLastIdx), isPoly: false, pinyin: '' });
      }
    }
    this.setData({ currentPage: pageIdx, pageSegments: segments });
    // 翻页自动朗读
    var plainText = text.replace(/\{([^|}]+)\|([^}]+)\}/g, '$1');
    var self = this;
    if (self.data._stopHighlight) { self.data._stopHighlight(); }
    self.setData({ highlightSegMap: {} });
    // 直接用局部变量segments，计算每个segment在plainText中的位置
    var segPositions = [];
    var pos = 0;
    for (var i = 0; i < segments.length; i++) {
      segPositions.push({ start: pos, end: pos + segments[i].text.length - 1 });
      pos += segments[i].text.length;
    }
    setTimeout(function() {
      var stopFn = tts.speakWithHighlight(plainText, {
        onHighlight: function(startIdx, endIdx) {
          if (startIdx < 0) {
            self.setData({ highlightSegMap: {} });
            return;
          }
          // 只高亮当前句子中的多音字segment，用对象存储便于WXML判断
          var highlightMap = {};
          for (var i = 0; i < segPositions.length; i++) {
            if (segments[i].isPoly && segPositions[i].end >= startIdx && segPositions[i].start <= endIdx) {
              highlightMap[i] = true;
            }
          }
          self.setData({ highlightSegMap: highlightMap });
        },
        onComplete: function() {
          self.setData({ highlightSegMap: {}, _stopHighlight: null });
        }
      });
      self.setData({ _stopHighlight: stopFn });
    }, 300);
  },

  prevPage: function() {
    if (this.data.currentPage > 0) this.parsePageText(this.data.currentPage - 1);
  },
  nextPage: function() {
    if (this.data.currentPage < this.data.story.pages.length - 1) {
      this.parsePageText(this.data.currentPage + 1);
    } else {
      this.setData({ activeStep: 1 });
    }
  },
  speakPage: function() {
    var page = this.data.story.pages[this.data.currentPage];
    if (!page || !page.text) return;
    var self = this;
    var plainText = page.text.replace(/\{([^|}]+)\|([^}]+)\}/g, '$1');
    if (this.data._stopHighlight) { this.data._stopHighlight(); }
    this.setData({ highlightSegMap: {} });
    // 计算每个segment在plainText中的字符位置范围
    var segments = this.data.pageSegments;
    var segPositions = [];
    var pos = 0;
    for (var i = 0; i < segments.length; i++) {
      segPositions.push({ start: pos, end: pos + segments[i].text.length - 1 });
      pos += segments[i].text.length;
    }
    var stopFn = tts.speakWithHighlight(plainText, {
      onHighlight: function(startIdx, endIdx) {
        if (startIdx < 0) {
          self.setData({ highlightSegMap: {} });
          return;
        }
        // 只高亮当前句子中的多音字segment，用对象存储便于WXML判断
          var highlightMap = {};
          for (var i = 0; i < segPositions.length; i++) {
            if (segments[i].isPoly && segPositions[i].end >= startIdx && segPositions[i].start <= endIdx) {
              highlightMap[i] = true;
            }
          }
          self.setData({ highlightSegMap: highlightMap });
      },
      onComplete: function() {
        self.setData({ highlightSegMap: {}, _stopHighlight: null });
      }
    });
    this.setData({ _stopHighlight: stopFn });
  },
  speakChar: function(e) {
    var char = e.currentTarget.dataset.char;
    var pinyin = e.currentTarget.dataset.pinyin;
    if (char) tts.speak(char, pinyin);
  },

  // 读音卡片：点击朗读卡片全部内容
  speakReadingCard: function(e) {
    var idx = e.currentTarget.dataset.idx;
    var ridx = e.currentTarget.dataset.ridx;
    var pc = this.data.story.polyChars[idx];
    if (!pc) return;
    var r = pc.readings[ridx];
    if (!r) return;
    // 只朗读组词和例句，避免多音字单独发音出错
    var text = r.words.join('、') + '。' + r.example;
    tts.speak(text);
  },

  // Step 1 -> Step 2
  goToQuiz: function() {
    this.setData({ activeStep: 2, quizIndex: 0, quizScore: 0, showQuizResult: false });
    this.showQuizQuestion(0);
  },

  showQuizQuestion: function(idx) {
    var quiz = this.data.story.quiz;
    if (idx >= quiz.length) {
      this.setData({ showQuizResult: true });
      return;
    }
    // 选项初始不显示正确/错误状态，只显示拼音文本
    var q = quiz[idx];
    var options = q.options.map(function(opt) {
      return { text: opt, selected: false, correct: false };
    });
    // 将句子中的___替换为目标字（红色粗体显示）
    var displaySentence = q.sentence.replace('___', q.targetChar);
    var parts = displaySentence.split(q.targetChar);
    var sentenceBefore = parts[0] || '';
    var sentenceAfter = parts.slice(1).join(q.targetChar);
    this.setData({
      currentQuiz: { sentenceBefore: sentenceBefore, sentenceAfter: sentenceAfter, targetChar: q.targetChar, options: options, answer: q.answer, voiceText: q.voiceText },
      quizAnswered: false
    });
    // 朗读时用"什么"替换目标字
    if (q.voiceText) {
      setTimeout(function() { tts.speak(q.voiceText); }, 300);
    }
  },

  onQuizAnswer: function(e) {
    if (this.data.quizAnswered) return;
    var idx = e.currentTarget.dataset.index;
    var selected = this.data.currentQuiz.options[idx].text;
    var correct = selected === this.data.currentQuiz.answer;
    var self = this;
    var options = this.data.currentQuiz.options.map(function(opt, i) {
      return { text: opt.text, selected: i === idx, correct: opt.text === self.data.currentQuiz.answer };
    });
    this.setData({
      quizAnswered: true,
      'currentQuiz.options': options,
      quizScore: this.data.quizScore + (correct ? 1 : 0)
    });
    if (correct) {
      tts.speak('真棒！');
    } else {
      tts.speak('再想想！');
    }
    // 自动进入下一题（1.5秒后）
    var self = this;
    setTimeout(function() {
      var nextIdx = self.data.quizIndex + 1;
      if (nextIdx >= self.data.story.quiz.length) {
        self.setData({ showQuizResult: true });
      } else {
        self.setData({ quizIndex: nextIdx });
        self.showQuizQuestion(nextIdx);
      }
    }, 1500);
  },

  // 点击问题区域重复朗读
  speakQuizQuestion: function() {
    if (this.data.currentQuiz && this.data.currentQuiz.voiceText) {
      tts.speak(this.data.currentQuiz.voiceText);
    }
  },

  nextQuiz: function() {
    var nextIdx = this.data.quizIndex + 1;
    this.setData({ quizIndex: nextIdx });
    this.showQuizQuestion(nextIdx);
  },

  goBack: function() {
    wx.navigateBack();
  }
});
