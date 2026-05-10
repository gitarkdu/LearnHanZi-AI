var app = getApp();
var charsModule = require('../../data/chars');
var getGradeList = charsModule.getGradeList;
var getCharsByGrade = charsModule.getCharsByGrade;
var getCharInfo = charsModule.getCharInfo;
var GRADE_MAP = charsModule.GRADE_MAP;
var GRADE_ORDER = charsModule.GRADE_ORDER;
var adaptive = require('../../utils/adaptive');
var knownCharsCalc = require('../../utils/known-chars-calc');
var audio = require('../../utils/audio');

var PAGE_SIZE = 25;
var STORAGE_KEY = 'assess_v3_progress';

Page({
  data: {
    layoutClass: '',
    // 模式控制
    mode: 'select',         // 'select' | 'detail' | 'report'
    // 年级选择
    startGrade: 'G1上',
    selectedGrade: 'G1上',
    gradeOptions: [],
    // 详细测评
    detailGrade: '',
    detailGradeLabel: '',
    detailChars: [],
    detailPage: 0,
    detailTotalPages: 0,
    detailPageChars: [],
    detailSelected: {},
    detailKnownCount: 0,
    detailTotalCount: 0,
    detailZeroPageCount: 0,  // 连续零认识页数（用于智能结束）
    // 各册测评结果
    gradeResults: {},
    // 结果报告
    reportData: null,
    // 长按详情
    showCharDetail: false,
    charDetailInfo: null,
    // 总进度
    totalKnownCount: 0,
    totalCharCount: 0
  },

  onLoad: function () {
    var gradeList = getGradeList();
    // 构建年级选择选项（10册：一年级上~五年级下，六年级上下册识字表为0不显示）
    var options = [];
    for (var i = 0; i < GRADE_ORDER.length; i++) {
      var g = GRADE_ORDER[i];
      if (g === 'G6上' || g === 'G6下') continue;
      var info = gradeList.find(function (item) { return item.grade === g; });
      if (info) {
        options.push({ grade: g, label: info.label, count: info.count });
      }
    }
    // 计算总字数
    var totalCount = 0;
    gradeList.forEach(function (g) { totalCount += g.count; });

    this.setData({
      layoutClass: adaptive.getLayoutClass(),
      gradeOptions: options,
      totalCharCount: totalCount,
      hasPreviousResult: !!wx.getStorageSync('assess_result'),
      previousKnown: knownCharsCalc.calcKnownChars().knownChars || 0
    });

    this.tryResume();
  },

  // ========== 进度保存与恢复 ==========

  tryResume: function () {
    var saved = wx.getStorageSync(STORAGE_KEY);
    if (saved && saved.mode && saved.mode !== 'select') {
      var that = this;
      wx.showModal({
        title: '继续测评',
        content: '检测到上次有未完成的测评，是否继续？',
        confirmText: '继续',
        cancelText: '重新开始',
        success: function (res) {
          if (res.confirm) {
            that.resumeFromSaved(saved);
          } else {
            wx.removeStorageSync(STORAGE_KEY);
          }
        }
      });
    }
  },

  resumeFromSaved: function (saved) {
    // 从已测评册次结果中重新计算总识字数
    var totalKnown = 0;
    var gradeResults = saved.gradeResults || {};
    for (var g in gradeResults) {
      if (gradeResults[g].knownCount) totalKnown += gradeResults[g].knownCount;
    }
    // 加上当前册已选字数
    if (saved.detailSelected) {
      totalKnown += Object.keys(saved.detailSelected).length;
    }

    this.setData({
      mode: saved.mode,
      startGrade: saved.startGrade || 'G1上',
      gradeResults: gradeResults,
      totalKnownCount: totalKnown
    });

    // 同步到全局stats
    app.updateStats({ knownChars: totalKnown });

    if (saved.mode === 'detail') {
      var savedSelected = saved.detailSelected || {};
      var savedPage = saved.detailPage || 0;
      var grade = saved.detailGrade;

      // 一次性构建所有数据，避免多次setData的异步竞争
      var chars = getCharsByGrade(grade);
      var totalPages = Math.ceil(chars.length / PAGE_SIZE);
      var detailChars = chars.map(function (c) {
        return {
          char: c.char,
          pinyin: c.pinyin,
          strokes: c.strokes,
          known: !!savedSelected[c.char]
        };
      });
      var pageChars = detailChars.slice(savedPage * PAGE_SIZE, savedPage * PAGE_SIZE + PAGE_SIZE);

      this.setData({
        mode: 'detail',
        detailGrade: grade,
        detailGradeLabel: GRADE_MAP[grade] || '',
        detailPage: savedPage,
        detailChars: detailChars,
        detailTotalPages: totalPages,
        detailTotalCount: detailChars.length,
        detailPageChars: pageChars,
        detailSelected: savedSelected,
        detailKnownCount: Object.keys(savedSelected).length,
        detailZeroPageCount: 0
      });
    } else if (saved.mode === 'report') {
      this.setData({
        reportData: saved.reportData,
        totalKnownCount: totalKnown
      });
    }
  },

  saveProgress: function () {
    var d = this.data;
    var saveData = {
      mode: d.mode,
      startGrade: d.startGrade,
      gradeResults: d.gradeResults,
      totalKnownCount: d.totalKnownCount
    };

    if (d.mode === 'detail') {
      saveData.detailGrade = d.detailGrade;
      saveData.detailSelected = d.detailSelected;
      saveData.detailPage = d.detailPage;
    } else if (d.mode === 'report') {
      saveData.reportData = d.reportData;
    }

    wx.setStorageSync(STORAGE_KEY, saveData);
  },

  clearProgress: function () {
    wx.removeStorageSync(STORAGE_KEY);
  },

  clearAllAssessData: function () {
    wx.removeStorageSync(STORAGE_KEY);
    wx.removeStorageSync('assess_result');
    wx.removeStorageSync('knownCharsList');
    wx.removeStorageSync('hz_reviewData');
    wx.removeStorageSync('hz_confirmedChars');
    wx.removeStorageSync('readStatus');
    wx.removeStorageSync('poemProgress');
    app.updateStats({ knownChars: 0, readWords: 0, studyMinutes: 0, stars: 0 });
  },

  // ========== 年级选择 ==========

  onSelectGrade: function (e) {
    var grade = e.currentTarget.dataset.grade;
    this.setData({ selectedGrade: grade });
  },

  startAssess: function () {
    var startGrade = this.data.selectedGrade;
    this.setData({
      startGrade: startGrade,
      gradeResults: {},
      totalKnownCount: 0
    });
    this.clearProgress();
    // 标记之前的册次为 pass
    var startIdx = GRADE_ORDER.indexOf(startGrade);
    if (startIdx === -1) startIdx = 0;
    for (var i = 0; i < startIdx; i++) {
      var g = GRADE_ORDER[i];
      var chars = getCharsByGrade(g);
      this.data.gradeResults[g] = {
        status: 'pass',
        knownCount: chars.length,
        totalCount: chars.length,
        mode: 'detail'
      };
      this.data.totalKnownCount += chars.length;
    }
    this.setData({
      gradeResults: this.data.gradeResults,
      totalKnownCount: this.data.totalKnownCount
    });
    this.startDetailAssess(startGrade);
  },

  // ========== 详细测评 ==========

  startDetailAssess: function (grade) {
    // 先重置状态，再生成数据（顺序很重要）
    this.setData({
      detailPage: 0,
      detailTotalPages: 0,
      detailPageChars: [],
      detailChars: [],
      detailSelected: {},
      detailKnownCount: 0,
      detailZeroPageCount: 0,
      detailGrade: grade,
      detailGradeLabel: GRADE_MAP[grade] || grade,
      mode: 'detail'
    });
    this.generateDetailChars(grade);
    this.saveProgress();
  },

  generateDetailChars: function (grade, pageOverride) {
    var chars = getCharsByGrade(grade);
    var totalPages = Math.ceil(chars.length / PAGE_SIZE);
    var page = pageOverride !== undefined ? pageOverride : (this.data.detailPage || 0);
    chars = chars.map(function (c) {
      return {
        char: c.char,
        pinyin: c.pinyin,
        strokes: c.strokes,
        known: false
      };
    });
    this.setData({
      detailChars: chars,
      detailTotalPages: totalPages,
      detailTotalCount: chars.length,
      detailPageChars: chars.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
      detailKnownCount: 0
    });
  },

  onDetailCharTap: function (e) {
    var idx = e.currentTarget.dataset.index;
    var ch = e.currentTarget.dataset.char;
    var pageChars = this.data.detailPageChars;
    var selected = this.data.detailSelected;

    if (pageChars[idx].known) {
      pageChars[idx].known = false;
      delete selected[ch];
      audio.playSound('tap');
    } else {
      pageChars[idx].known = true;
      selected[ch] = true;
      audio.playSound('correct');
    }

    this.setData({
      detailPageChars: pageChars,
      detailSelected: selected,
      detailKnownCount: Object.keys(selected).length
    });
    // 实时更新总识字数
    this.updateTotalKnownCount();
  },

  onDetailCharLongPress: function (e) {
    var ch = e.currentTarget.dataset.char;
    var info = getCharInfo(ch);
    if (!info) return;
    this.setData({
      showCharDetail: true,
      charDetailInfo: {
        char: info.char,
        pinyin: info.pinyin || '未知',
        strokes: info.strokes > 0 ? info.strokes + '画' : '未知',
        grade: GRADE_MAP[info.grade] || info.grade,
        words: info.words || []
      }
    });
  },

  markDetailAllKnown: function () {
    var pageChars = this.data.detailPageChars;
    var selected = this.data.detailSelected;
    pageChars.forEach(function (c) {
      if (!c.known) {
        c.known = true;
        selected[c.char] = true;
      }
    });
    audio.playSound('star');
    this.setData({
      detailPageChars: pageChars,
      detailSelected: selected,
      detailKnownCount: Object.keys(selected).length
    });
    // 实时更新总识字数
    this.updateTotalKnownCount();
  },

  detailPrevPage: function () {
    if (this.data.detailPage > 0) {
      this.changeDetailPage(this.data.detailPage - 1);
    }
  },

  detailNextPage: function () {
    if (this.data.detailPage < this.data.detailTotalPages - 1) {
      this.changeDetailPage(this.data.detailPage + 1);
    } else {
      // 最后一页，提交当前册测评结果
      this.submitDetailAssess();
    }
  },

  changeDetailPage: function (page) {
    this.syncDetailPageToChars();
    var start = page * PAGE_SIZE;
    var pageChars = this.data.detailChars.slice(start, start + PAGE_SIZE);

    // 检查即将离开的当前页是否有认识的字
    var currentPageChars = this.data.detailPageChars;
    var currentPageKnown = 0;
    currentPageChars.forEach(function (c) { if (c.known) currentPageKnown++; });

    var zeroCount = this.data.detailZeroPageCount;
    if (currentPageKnown === 0) {
      zeroCount++;
    } else {
      zeroCount = 0;
    }

    // 连续3页零认识 → 智能结束测评
    if (zeroCount >= 3) {
      this.smartFinishAssess();
      return;
    }

    this.setData({
      detailPage: page,
      detailPageChars: pageChars,
      detailZeroPageCount: zeroCount
    });
    this.saveProgress();
  },

  syncDetailPageToChars: function () {
    var pageChars = this.data.detailPageChars;
    var detailChars = this.data.detailChars;
    var pageOffset = this.data.detailPage * PAGE_SIZE;
    for (var i = 0; i < pageChars.length; i++) {
      var globalIdx = pageOffset + i;
      if (globalIdx < detailChars.length) {
        detailChars[globalIdx].known = pageChars[i].known;
      }
    }
    this.setData({ detailChars: detailChars });
  },

  submitDetailAssess: function () {
    this.syncDetailPageToChars();
    var grade = this.data.detailGrade;
    var selected = this.data.detailSelected;
    var knownCount = Object.keys(selected).length;
    var totalCount = this.data.detailTotalCount;
    var results = this.data.gradeResults;

    // 根据掌握比例判定状态
    var ratio = totalCount > 0 ? knownCount / totalCount : 0;
    var status = 'partial';
    if (ratio >= 1) {
      status = 'pass';       // 全部认识 → 已掌握
    } else if (ratio >= 0.8) {
      status = 'good';       // ≥80% → 掌握良好
    } else if (ratio < 0.1 && knownCount > 0) {
      status = 'unknown';    // <10% → 要学习
    } else if (knownCount === 0) {
      status = 'unknown';    // 0个认识 → 要学习
    }

    results[grade] = {
      status: status,
      knownCount: knownCount,
      totalCount: totalCount,
      mode: 'detail',
      knownCharsMap: JSON.parse(JSON.stringify(selected))
    };
    // totalKnownCount 已由 updateTotalKnownCount 实时维护，此处只需更新 gradeResults
    this.setData({ gradeResults: results });

    // 继续下一册的详细测评
    var idx = GRADE_ORDER.indexOf(grade);
    if (idx === -1 || idx >= GRADE_ORDER.length - 1) {
      this.finishAssess();
    } else {
      var nextGrade = GRADE_ORDER[idx + 1];
      this.startDetailAssess(nextGrade);
    }
  },

  // ========== 智能结束测评（连续3页零认识） ==========

  smartFinishAssess: function () {
    // 先提交当前册的结果
    this.syncDetailPageToChars();
    var grade = this.data.detailGrade;
    var selected = this.data.detailSelected;
    var knownCount = Object.keys(selected).length;
    var totalCount = this.data.detailTotalCount;
    var results = this.data.gradeResults;

    var ratio = totalCount > 0 ? knownCount / totalCount : 0;
    var status = 'unknown';
    if (ratio >= 1) { status = 'pass'; }
    else if (ratio >= 0.8) { status = 'good'; }

    results[grade] = {
      status: status,
      knownCount: knownCount,
      totalCount: totalCount,
      mode: 'detail',
      knownCharsMap: JSON.parse(JSON.stringify(selected))
    };

    // 标记之后的所有册次为 unknown（要学习）
    var currentIdx = GRADE_ORDER.indexOf(grade);
    for (var i = currentIdx + 1; i < GRADE_ORDER.length; i++) {
      var g = GRADE_ORDER[i];
      if (!results[g]) {
        var chars = getCharsByGrade(g);
        results[g] = {
          status: 'unknown',
          knownCount: 0,
          totalCount: chars.length,
          mode: 'smart_skip'
        };
      }
    }

    this.setData({ gradeResults: results, totalKnownCount: this.data.totalKnownCount });

    wx.showModal({
      title: '智能结束',
      content: '连续多页没有认识的字，已自动结束测评',
      showCancel: false,
      confirmText: '查看报告',
      success: function () {
        // finishAssess will be called after modal closes
      }
    });

    this.finishAssess();
  },

  // ========== 测评结束与报告 ==========

  finishAssess: function () {
    var results = this.data.gradeResults;
    var totalKnown = this.data.totalKnownCount;
    var totalAll = this.data.totalCharCount;

    var levelText = '识字入门';
    var levelDesc = '';
    if (totalKnown >= 2000) { levelText = '识字博士'; levelDesc = '识字量已超过2000，非常厉害！'; }
    else if (totalKnown >= 1500) { levelText = '识字大师'; levelDesc = '识字量丰富，阅读能力很强！'; }
    else if (totalKnown >= 1000) { levelText = '识字达人'; levelDesc = '识字量不错，继续加油！'; }
    else if (totalKnown >= 500) { levelText = '识字新星'; levelDesc = '已经认识了不少字，继续努力！'; }
    else if (totalKnown >= 200) { levelText = '识字启蒙'; levelDesc = '良好的开始，坚持学习会进步很快！'; }
    else { levelText = '识字入门'; levelDesc = '不要着急，从推荐年级开始学习吧！'; }

    var recommendGrade = '';
    var recommendLabel = '';
    for (var i = 0; i < GRADE_ORDER.length; i++) {
      var g = GRADE_ORDER[i];
      var r = results[g];
      // 找第一个未完全掌握的册次作为推荐起点
      if (r && r.status !== 'pass' && r.status !== 'good') {
        recommendGrade = g;
        recommendLabel = GRADE_MAP[g];
        break;
      }
    }
    if (!recommendGrade) {
      // 全部掌握，推荐复习最高年级
      recommendGrade = 'G6下';
      recommendLabel = '全部掌握，建议复习巩固';
    }

    var gradeReportList = [];
    for (var j = 0; j < GRADE_ORDER.length; j++) {
      var gd = GRADE_ORDER[j];
      var gr = results[gd];
      var chars = getCharsByGrade(gd);
      var known = 0;
      var total = chars.length;
      var status = 'untested';
      var statusText = '未测评';
      var progress = 0;

      if (gr) {
        if (gr.status === 'pass') {
          status = 'pass'; statusText = '已掌握'; known = gr.knownCount;
          progress = Math.round(known / total * 100);
        } else if (gr.status === 'good') {
          status = 'good'; statusText = '掌握良好'; known = gr.knownCount;
          progress = Math.round(known / total * 100);
        } else if (gr.status === 'unknown') {
          status = 'unknown'; statusText = '要学习'; known = gr.knownCount;
          progress = Math.round(known / total * 100);
        } else if (gr.status === 'partial') {
          status = 'partial'; statusText = '部分掌握'; known = gr.knownCount;
          progress = Math.round(known / total * 100);
        }
      }

      gradeReportList.push({
        grade: gd, label: GRADE_MAP[gd], known: known, total: total,
        status: status, statusText: statusText, progress: progress,
        isRecommend: gd === recommendGrade
      });
    }

    var reportData = {
      totalKnown: totalKnown, totalAll: totalAll,
      levelText: levelText, levelDesc: levelDesc,
      recommendGrade: recommendGrade, recommendLabel: recommendLabel,
      gradeList: gradeReportList
    };

    this.setData({ mode: 'select', reportData: null });
    this.clearProgress();

    // 同步测评结果到全局stats
    app.updateStats({ knownChars: totalKnown });

    // 保存测评结果（供profile页读取各册掌握情况）
    var knownCharsList = [];
    try { knownCharsList = wx.getStorageSync('knownCharsList') || []; } catch(e) {}
    wx.setStorageSync('assess_result', { gradeResults: results, totalKnown: totalKnown, date: new Date().toISOString(), assessChars: knownCharsList });

    // 保存已识字清单到本地存储
    this.saveKnownCharsList(results);
    // 测评完成，跳转到"我的"页面查看报告
    wx.reLaunch({ url: '/pages/profile/profile' });
  },

  // 实时计算并更新总识字数（已完成册次 + 当前册已选字数）
  updateTotalKnownCount: function () {
    var prevTotal = 0;
    var results = this.data.gradeResults;
    for (var g in results) {
      if (results[g].knownCount) prevTotal += results[g].knownCount;
    }
    var currentKnown = Object.keys(this.data.detailSelected).length;
    var total = prevTotal + currentKnown;
    this.setData({ totalKnownCount: total });
    app.updateStats({ knownChars: total });
  },

  // 恢复已选字的状态（用于继续测评时恢复现场）
  restoreSelectedState: function (selected, page) {
    var detailChars = this.data.detailChars;
    for (var i = 0; i < detailChars.length; i++) {
      detailChars[i].known = !!selected[detailChars[i].char];
    }
    var pageChars = detailChars.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
    this.setData({
      detailChars: detailChars,
      detailPageChars: pageChars,
      detailKnownCount: Object.keys(selected).length
    });
  },

  // ========== 保存已识字清单 ==========

  saveKnownCharsList: function (gradeResults) {
    var knownList = [];
    for (var i = 0; i < GRADE_ORDER.length; i++) {
      var g = GRADE_ORDER[i];
      var r = gradeResults[g];
      if (!r || r.knownCount === 0) continue;
      var allChars = getCharsByGrade(g);
      for (var j = 0; j < allChars.length; j++) {
        var c = allChars[j];
        if (r.mode === 'detail' && r.knownCharsMap && r.knownCharsMap[c.char]) {
          knownList.push({ char: c.char, pinyin: c.pinyin, grade: g, gradeLabel: GRADE_MAP[g], strokes: c.strokes });
        } else if (r.status === 'pass') {
          // 跳过的册次，全部标记为已认识
          knownList.push({ char: c.char, pinyin: c.pinyin, grade: g, gradeLabel: GRADE_MAP[g], strokes: c.strokes });
        }
      }
    }
    wx.setStorageSync('knownCharsList', knownList);
  },

  // ========== 报告操作 ==========

  startLearning: function () {
    wx.reLaunch({ url: '/pages/home/home' });
  },

  restartAssess: function () {
    this.setData({
      mode: 'select', startGrade: 'G1上', selectedGrade: 'G1上',
      gradeResults: {}, detailGrade: '', detailChars: [],
      detailPage: 0, detailTotalPages: 0, detailPageChars: [],
      detailSelected: {}, detailKnownCount: 0, detailTotalCount: 0,
      detailZeroPageCount: 0,
      reportData: null, totalKnownCount: 0,
      showCharDetail: false, charDetailInfo: null,
      hasPreviousResult: false
    });
    this.clearAllAssessData();
  },

  confirmRestart: function () {
    var self = this;
    wx.showModal({
      title: '重新测评',
      content: '重新测评将清除之前的测评数据，确定要重新测评吗？',
      confirmText: '确定',
      cancelText: '取消',
      confirmColor: '#E17055',
      success: function (res) {
        if (res.confirm) {
          self.showMathVerify();
        }
      }
    });
  },
  showMathVerify: function () {
    var self = this;
    var a = Math.floor(Math.random() * 10) + 1;
    var b = Math.floor(Math.random() * 10) + 1;
    var ops = ['+', '-'];
    var op = ops[Math.floor(Math.random() * 2)];
    var answer = op === '+' ? a + b : a - b;
    if (op === '-' && a < b) { var t = a; a = b; b = t; answer = a - b; }
    self.setData({ mathA: a, mathB: b, mathOp: op, mathAnswer: answer, showMathVerify: true, mathInput: '' });
  },
  onMathInput: function (e) {
    this.setData({ mathInput: e.detail.value });
  },
  onMathConfirm: function () {
    var input = (this.data.mathInput || '').trim();
    if (input === String(this.data.mathAnswer)) {
      this.setData({ showMathVerify: false });
      this.restartAssess();
    } else {
      wx.showToast({ title: '验证码错误', icon: 'none' });
    }
  },
  onMathCancel: function () {
    this.setData({ showMathVerify: false });
  },
  noop: function () {},

  goReport: function () {
    wx.navigateTo({ url: '/pages/report/report' });
  },

  // ========== 长按详情 ==========

  closeCharDetail: function () {
    this.setData({ showCharDetail: false, charDetailInfo: null });
  },

  // ========== 导航 ==========

  pauseAssess: function () {
    this.syncDetailPageToChars();
    this.updateTotalKnownCount();

    // 保存已识字清单（已完成册次 + 当前册已选字）
    var results = this.data.gradeResults;
    this.saveKnownCharsListWithCurrent(results, this.data.detailSelected, this.data.detailGrade);

    // 保存测评现场（含已点击认识的字，便于继续测评恢复）
    this.saveProgress();

    wx.showModal({
      title: '暂停测评',
      content: '测评进度已保存，已识字数据已同步更新',
      showCancel: false,
      confirmText: '确定',
      success: function () {
        wx.navigateBack();
      }
    });
  },

  // 保存已识字清单（包含当前正在测评的册次中已选字）
  saveKnownCharsListWithCurrent: function (gradeResults, currentSelected, currentGrade) {
    var knownList = [];
    for (var i = 0; i < GRADE_ORDER.length; i++) {
      var g = GRADE_ORDER[i];
      var r = gradeResults[g];
      if (!r || r.knownCount === 0) continue;
      var allChars = getCharsByGrade(g);
      for (var j = 0; j < allChars.length; j++) {
        var c = allChars[j];
        if (r.mode === 'detail' && r.knownCharsMap && r.knownCharsMap[c.char]) {
          knownList.push({ char: c.char, pinyin: c.pinyin, grade: g, gradeLabel: GRADE_MAP[g], strokes: c.strokes });
        } else if (r.status === 'pass') {
          knownList.push({ char: c.char, pinyin: c.pinyin, grade: g, gradeLabel: GRADE_MAP[g], strokes: c.strokes });
        }
      }
    }
    // 加入当前正在测评册次中已选的字
    if (currentGrade && currentSelected) {
      var currentChars = getCharsByGrade(currentGrade);
      for (var k = 0; k < currentChars.length; k++) {
        var ch = currentChars[k];
        if (currentSelected[ch.char]) {
          knownList.push({ char: ch.char, pinyin: ch.pinyin, grade: currentGrade, gradeLabel: GRADE_MAP[currentGrade], strokes: ch.strokes });
        }
      }
    }
    wx.setStorageSync('knownCharsList', knownList);
  },

  goBack: function () {
    if (this.data.mode !== 'select') {
      wx.showModal({
        title: '确认退出',
        content: '测评进度已自动保存，确定退出吗？',
        success: function (res) {
          if (res.confirm) { wx.navigateBack(); }
        }
      });
    } else {
      wx.navigateBack();
    }
  }
});
