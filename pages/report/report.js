var app = getApp();
var knownCharsCalc = require('../../utils/known-chars-calc');
var reportData = require('../../utils/report-data');
var reportCanvasV = require('../../utils/report-canvas');
var reportCanvasH = require('../../utils/report-canvas-h');
var charsModule = require('../../data/chars');
var GRADE_MAP = charsModule.GRADE_MAP;
var GRADE_ORDER = charsModule.GRADE_ORDER;
var getCharsByGrade = charsModule.getCharsByGrade;
var scheduler = require('../../utils/review-scheduler');

Page({
  data: { loading: true, reportReady: false, isLandscape: false, reportData: null },

  onLoad: function () {},

  onReady: function () {
    var self = this;
    setTimeout(function () {
      self.generateReport();
    }, 500);
  },

  generateReport: function () {
    var self = this;
    var profile = app.globalData.profile || {};
    var stats = app.globalData.stats || {};

    var charInfo = knownCharsCalc.calcKnownChars();
    var knownChars = charInfo.knownChars;
    var age = reportData.calcAge(profile.birthday);
    var level = reportData.getCharLevel(knownChars);
    var peer = reportData.getPeerCompare(age.totalMonths, knownChars);

    var assessResult = {};
    try { assessResult = wx.getStorageSync('assess_result') || {}; } catch (e) {}
    var gradeProgress = self.buildGradeProgress(assessResult, scheduler.getConfirmedChars());
    var medals = reportData.getMedals(stats);

    var data = {
      avatar: profile.avatar || '\uD83D\uDC66',
      nickname: profile.nickname || '\u5B9D\u5B9D',
      ageDisplay: age.display,
      knownChars: knownChars,
      readWords: stats.readWords || 0,
      studyMinutes: stats.studyMinutes || 0,
      stars: stats.stars || 0,
      levelGrade: level.grade,
      levelTitle: level.title,
      levelDesc: level.desc,
      percentile: peer.percentile,
      peerAvg: peer.avg,
      peerGood: peer.good,
      peerTop: peer.top,
      peerDiff: peer.diff,
      gradeProgress: gradeProgress,
      medals: medals
    };

    self.setData({ reportData: data });
    self.drawBoth(data);
  },

  drawBoth: function (data) {
    var self = this;
    var done = 0;
    function checkDone() {
      done++;
      if (done >= 2) self.setData({ loading: false, reportReady: true });
    }
    // 竖屏
    var ctxV = wx.createCanvasContext('reportCanvasV', this);
    reportCanvasV.drawReportCard(ctxV, data);
    ctxV.draw(false, checkDone);
    // 横屏
    var ctxH = wx.createCanvasContext('reportCanvasH', this);
    reportCanvasH.drawReportCard(ctxH, data);
    ctxH.draw(false, checkDone);
  },

  buildGradeProgress: function (assessResult, confirmedChars) {
    var gradeResults = (assessResult && assessResult.gradeResults) || {};
    var hasAssessData = Object.keys(gradeResults).length > 0;
    var confirmedByGrade = {};
    for (var i = 0; i < GRADE_ORDER.length; i++) {
      confirmedByGrade[GRADE_ORDER[i]] = 0;
    }
    for (var c = 0; c < confirmedChars.length; c++) {
      var item = confirmedChars[c];
      if (item.grade && confirmedByGrade[item.grade] !== undefined) {
        confirmedByGrade[item.grade]++;
      }
    }
    var progress = [];
    for (var j = 0; j < GRADE_ORDER.length; j++) {
      var g = GRADE_ORDER[j];
      var chars = getCharsByGrade(g);
      var total = chars.length;
      var known = 0;
      var label = GRADE_MAP[g] || g;
      if (hasAssessData && gradeResults[g]) {
        known = (gradeResults[g].knownCount || 0) + (confirmedByGrade[g] || 0);
      } else if (!hasAssessData) {
        known = confirmedByGrade[g] || 0;
      }
      progress.push({ grade: label, known: known, total: total, percent: total > 0 ? Math.round(known / total * 100) : 0 });
    }
    return progress;
  },

  switchPortrait: function () {
    this.setData({ isLandscape: false });
  },

  switchLandscape: function () {
    this.setData({ isLandscape: true });
  },

  saveToAlbum: function () {
    var self = this;
    var isL = self.data.isLandscape;
    var canvasId = isL ? 'reportCanvasH' : 'reportCanvasV';
    var cw = isL ? reportCanvasH.W : reportCanvasV.W;
    var ch = isL ? reportCanvasH.H : reportCanvasV.H;

    wx.canvasToTempFilePath({
      canvasId: canvasId,
      x: 0, y: 0,
      width: cw, height: ch,
      destWidth: cw, destHeight: ch,
      fileType: 'png', quality: 1,
      success: function (res) {
        wx.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: function () { wx.showToast({ title: '\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C', icon: 'success' }); },
          fail: function (err) {
            if (err.errMsg.indexOf('auth deny') !== -1) {
              wx.showModal({ title: '\u63D0\u793A', content: '\u9700\u8981\u60A8\u6388\u6743\u4FDD\u5B58\u56FE\u7247\u5230\u76F8\u518C', confirmText: '\u53BB\u8BBE\u7F6E', success: function (m) { if (m.confirm) wx.openSetting(); } });
            } else { wx.showToast({ title: '\u4FDD\u5B58\u5931\u8D25', icon: 'none' }); }
          }
        });
      },
      fail: function () { wx.showToast({ title: '\u751F\u6210\u56FE\u7247\u5931\u8D25', icon: 'none' }); }
    }, this);
  },

  onShareAppMessage: function () {
    return { title: (app.globalData.profile || {}).nickname + '\u7684\u8BC6\u5B57\u8BC4\u6D4B\u62A5\u544A', path: '/pages/home/home' };
  }
});
