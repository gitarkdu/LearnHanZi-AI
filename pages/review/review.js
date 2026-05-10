/**
 * 爱宝贝 AI识字 - 打打小怪兽页面
 * 基于遗忘曲线的智能复习 + 怪兽进化游戏化
 */
var app = getApp();
var audio = require('../../utils/audio');
var tts = require('../../utils/tts');
var scheduler = require('../../utils/review-scheduler');
var charData = require('../../data/chars');

Page({
  data: {
    // 状态: empty / reviewing / result
    state: 'empty',
    // 复习队列
    dueChars: [],
    totalDue: 0,
    // 当前题目
    currentIndex: 0,
    currentQuiz: null,
    progress: 0,
    // 本轮统计
    correctCount: 0,
    wrongCount: 0,
    graduatedChars: [],
    // 升级动画
    showUpgrade: false,
    upgradeChar: '',
    upgradeStage: null,
    // 最终结果
    showResult: false,
    resultStars: 0
  },

  onLoad: function() {
    this.loadDueChars();
  },

  onShow: function() {
    // 每次显示刷新到期字
    if (this.data.state === 'empty') {
      this.loadDueChars();
    }
  },

  /**
   * 加载到期复习字并生成题目
   */
  loadDueChars: function() {
    var dueChars = scheduler.getDueChars();
    if (dueChars.length === 0) {
      this.setData({ state: 'empty', dueChars: [], totalDue: 0 });
      return;
    }

    // 生成题目队列
    var allChars = charData.getAllChars();
    var charPool = allChars.map(function(c) { return typeof c === 'string' ? c : (c.char || ''); }).filter(function(c) { return c; });

    var questions = dueChars.map(function(item) {
      var target = item.char;
      // 生成3个干扰字
      var distractors = [];
      // 优先从到期字列表中选（排除目标字）
      var otherDue = dueChars.filter(function(d) { return d.char !== target; });
      var shuffled = otherDue.sort(function() { return Math.random() - 0.5; });
      for (var i = 0; i < Math.min(2, shuffled.length); i++) {
        distractors.push(shuffled[i].char);
      }
      // 不足3个从字库补充
      while (distractors.length < 3) {
        var rand = charPool[Math.floor(Math.random() * charPool.length)];
        if (rand !== target && distractors.indexOf(rand) === -1) {
          distractors.push(rand);
        }
      }
      // 组合选项并打乱
      var options = [{ text: target, correct: true }];
      for (var j = 0; j < distractors.length; j++) {
        options.push({ text: distractors[j], correct: false });
      }
      options.sort(function() { return Math.random() - 0.5; });

      // 获取目标字拼音和组词，题目用拼音避免泄露答案
      var charInfo = charData.getCharInfo(target);
      var targetPinyin = charInfo ? charInfo.pinyin : '';
      var targetWord = (charInfo && charInfo.words && charInfo.words.length > 0) ? charInfo.words[0] : target;
      var speakText = '请找出' + targetWord + '的' + target;

      return {
        char: target,
        monsterIcon: item.monsterStage.icon,
        overdueDays: item.overdueDays,
        prompt: '请找出：' + (targetPinyin || target),
        speakText: speakText,
        options: options
      };
    });

    this.setData({
      state: 'reviewing',
      dueChars: dueChars,
      totalDue: dueChars.length,
      questions: questions,
      currentIndex: 0,
      currentQuiz: questions[0],
      progress: 0,
      correctCount: 0,
      wrongCount: 0,
      graduatedChars: [],
      showUpgrade: false,
      showResult: false
    });

    // 自动朗读第一题
    if (questions[0]) {
      tts.speak(questions[0].speakText);
    }
  },

  /**
   * 点击题目重复朗读
   */
  replayPrompt: function() {
    if (this.data.currentQuiz) {
      tts.speak(this.data.currentQuiz.speakText);
    }
  },

  /**
   * 选择答案
   */
  onAnswer: function(e) {
    var idx = e.currentTarget.dataset.index;
    var quiz = this.data.currentQuiz;
    if (!quiz || quiz.answered) return;

    var opt = quiz.options[idx];
    // 标记已回答
    var opts = quiz.options.map(function(o, i) {
      return { text: o.text, correct: o.correct, selected: i === idx };
    });
    this.setData({ 'currentQuiz.options': opts, 'currentQuiz.answered': true });

    // 提交结果到调度器
    var result = scheduler.submitResult(quiz.char, opt.correct);

    if (opt.correct) {
      audio.playSound('correct');
      tts.speak('真棒！');
      this.setData({ correctCount: this.data.correctCount + 1 });
    } else {
      audio.playSound('wrong');
      tts.speak('再想想，是' + quiz.char);
      this.setData({ wrongCount: this.data.wrongCount + 1 });
    }

    // 检查升级
    if (result.upgraded) {
      this.setData({
        showUpgrade: true,
        upgradeChar: quiz.char,
        upgradeStage: result.newStage
      });
    }

    // 检查毕业
    if (result.graduated) {
      this.data.graduatedChars.push(quiz.char);
    }

    // 0天复习通过，确认生字，通过统一函数更新识字量
    if (result.confirmed) {
      var knownCharsCalc = require('../../utils/known-chars-calc');
      var charInfo = knownCharsCalc.calcKnownChars();
      app.updateStats({ knownChars: charInfo.knownChars });
    }

    // 1.2秒后下一题或显示结果
    var self = this;
    setTimeout(function() {
      self.setData({ showUpgrade: false });
      var nextIdx = self.data.currentIndex + 1;
      if (nextIdx < self.data.questions.length) {
        var nextQuiz = self.data.questions[nextIdx];
        self.setData({
          currentIndex: nextIdx,
          currentQuiz: nextQuiz,
          progress: Math.round((nextIdx / self.data.questions.length) * 100)
        });
        // 朗读下一题
        tts.speak(nextQuiz.speakText);
      } else {
        // 全部完成
        self.showFinalResult();
      }
    }, 1200);
  },

  /**
   * 显示最终结果
   */
  showFinalResult: function() {
    var total = this.data.questions.length;
    var correct = this.data.correctCount;
    var accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    // 星星奖励：100%=3星, >=80%=2星, >=60%=1星
    var stars = accuracy >= 100 ? 3 : (accuracy >= 80 ? 2 : (accuracy >= 60 ? 1 : 0));

    // 更新全局统计
    app.updateStats({ stars: app.globalData.stats.stars + stars });

    this.setData({
      state: 'result',
      showResult: true,
      resultStars: stars,
      resultAccuracy: accuracy
    });
  },

  /**
   * 再复习一次
   */
  retryReview: function() {
    this.loadDueChars();
  },

  /**
   * 返回首页
   */
  goHome: function() {
    wx.navigateBack();
  }
});
