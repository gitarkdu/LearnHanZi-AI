const app = getApp();
const adaptive = require('../../utils/adaptive');
var charsModule = require('../../data/chars');
var GRADE_MAP = charsModule.GRADE_MAP;
var GRADE_ORDER = charsModule.GRADE_ORDER;
var TOTAL_CHARS = charsModule.TOTAL_CHARS;
var getCharsByGrade = charsModule.getCharsByGrade;
var getCharInfo = charsModule.getCharInfo;
var scheduler = require('../../utils/review-scheduler');
var knownCharsCalc = require('../../utils/known-chars-calc');
const MEDALS = [
  { name: '识字新星', icon: '⭐', condition: s => s.knownChars >= 100 }, { name: '识字达人', icon: '🌟', condition: s => s.knownChars >= 500 },
  { name: '识字大师', icon: '💫', condition: s => s.knownChars >= 1000 }, { name: '识字博士', icon: '🎓', condition: s => s.knownChars >= 2000 },
  { name: '阅读启蒙', icon: '📖', condition: s => s.readWords >= 50 }, { name: '阅读达人', icon: '📚', condition: s => s.readWords >= 500 },
  { name: '小诗人', icon: '🏮', condition: s => s.poemsLearned >= 5 }, { name: '诗词达人', icon: '🎋', condition: s => s.poemsLearned >= 20 },
  { name: '连续学习', icon: '🔥', condition: s => s.consecutiveDays >= 7 }, { name: '学习标兵', icon: '💪', condition: s => s.consecutiveDays >= 30 },
  { name: '全勤宝宝', icon: '⏰', condition: s => s.studyMinutes >= 1000 }, { name: '星星收集', icon: '✨', condition: s => s.stars >= 100 }
];
Page({
  data: { profile: {}, stats: {}, ageText: '', heroBgColor1: '#74B9FF', heroBgColor2: '#A29BFE', statsItems: [], statsItems2: [], peerPercentile: 50, natRank: 50, progressPercent: 0, gradeProgress: [], medals: [], totalChars: TOTAL_CHARS },
  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 4 });
    }
    this.refreshData();
  },
  refreshData() {
    const p = app.globalData.profile || {}, s = app.globalData.stats, isBoy = p.gender !== 'girl';
    // 年龄显示到月份
    let ageText = '';
    if (p.birthday) {
      const b = new Date(p.birthday), n = new Date();
      let y = n.getFullYear() - b.getFullYear(), m = n.getMonth() - b.getMonth();
      if (n.getDate() < b.getDate()) m--;
      if (m < 0) { y--; m += 12; }
      ageText = y + '岁' + m + '个月';
    }

    // 使用统一的识字量计算（与首页完全一致）
    var charInfo = knownCharsCalc.calcKnownChars();
    var realKnownChars = charInfo.knownChars;

    // 同步更新全局stats
    if (s.knownChars !== realKnownChars) {
      app.updateStats({ knownChars: realKnownChars });
      s.knownChars = realKnownChars;
    }

    // 同龄对比
    var reportData = require('../../utils/report-data');
    var age = reportData.calcAge(p.birthday);
    var peer = reportData.getPeerCompare(age.totalMonths, realKnownChars);
    var natRank = Math.max(1, 100 - peer.percentile);

    // 识字等级
    var lv = reportData.getCharLevel(realKnownChars);
    var levelColor = '#FF6B6B';
    if (realKnownChars >= 2500) levelColor = '#FF6B6B';
    else if (realKnownChars >= 1000) levelColor = '#FFD166';
    else if (realKnownChars >= 500) levelColor = '#06D6A0';
    else if (realKnownChars >= 300) levelColor = '#4ECDC4';
    else levelColor = '#A78BFA';

    var levelTags = [];
    if (realKnownChars >= 700) levelTags.push({ text: '可读绘本', bg: '#E0F8F0', color: '#06D6A0' });
    if (realKnownChars >= 700) levelTags.push({ text: '桥梁书入门', bg: '#FFF3D6', color: '#F5A623' });
    if (realKnownChars >= 500) levelTags.push({ text: '一年级达标', bg: '#EDE7F6', color: '#8E44AD' });
    if (realKnownChars >= 1000) levelTags.push({ text: '二年级+', bg: '#E0F8F0', color: '#06D6A0' });
    if (realKnownChars < 100) levelTags.push({ text: '启蒙阶段', bg: '#FFE8E8', color: '#FF6B6B' });
    if (realKnownChars < 300 && realKnownChars >= 100) levelTags.push({ text: '潜力无限', bg: '#E0F8F0', color: '#06D6A0' });

    // 同龄对比柱状图数据
    var maxPeer = Math.max(realKnownChars, peer.top, 1) * 1.1;
    var peerBars = [
      { icon: '😊', name: '我的识字量（同龄排名）', value: realKnownChars, color: '#FF6B6B', pct: Math.round(realKnownChars / maxPeer * 100) },
      { icon: '📊', name: '同龄平均（大部分小朋友）', value: peer.avg, color: '#4ECDC4', pct: Math.round(peer.avg / maxPeer * 100) },
      { icon: '🎯', name: '同龄优秀线（前20%）', value: peer.good, color: '#9B59B6', pct: Math.round(peer.good / maxPeer * 100) },
      { icon: '🏆', name: '同龄卓越线（前5%）', value: peer.top, color: '#8E44AD', pct: Math.round(peer.top / maxPeer * 100) }
    ];

    // 对比总结
    var diff = realKnownChars - peer.avg;
    var peerSummary = '';
    if (realKnownChars >= peer.top) {
      peerSummary = '超过同龄卓越线，属于最优秀群体！';
    } else if (realKnownChars >= peer.good) {
      peerSummary = '超过同龄优秀线，领先平均 +' + diff + '字，表现出色！';
    } else if (diff >= 0) {
      peerSummary = '领先同龄平均 +' + diff + '字，继续加油！';
    } else {
      peerSummary = '与平均差' + Math.abs(diff) + '字，每天10分钟很快追上！';
    }

    var assessResult = {};
    try { assessResult = wx.getStorageSync('assess_result') || {}; } catch(e) {}

    this.setData({ profile: p, stats: s, ageText, heroBgColor1: isBoy ? '#74B9FF' : '#FD79A8', heroBgColor2: isBoy ? '#A29BFE' : '#FDCB6E',
      peerPercentile: peer.percentile, natRank: natRank,
      levelGrade: lv.grade, levelTitle: lv.title, levelDesc: lv.desc, levelEmoji: '', levelColor: levelColor, levelTags: levelTags,
      peerBars: peerBars, peerSummary: peerSummary,
      statsItems: [{ key: 'knownChars', icon: '📖', value: realKnownChars, label: '识字量' }, { key: 'readWords', icon: '📚', value: s.readWords, label: '阅读字数' }, { key: 'studyMinutes', icon: '⏱️', value: s.studyMinutes, label: '学习分钟' }, { key: 'stars', icon: '🌟', value: s.stars, label: '星星' }],
      statsItems2: [{ key: 'readWords', icon: '📚', value: s.readWords, label: '阅读字数' }, { key: 'studyMinutes', icon: '⏱️', value: s.studyMinutes, label: '学习分钟' }, { key: 'stars', icon: '🌟', value: s.stars, label: '星星' }],
      progressPercent: Math.round(realKnownChars / TOTAL_CHARS * 100),
      gradeProgress: this.buildGradeProgress(assessResult, scheduler.getConfirmedChars()),
      medals: MEDALS.map(m => ({ ...m, earned: m.condition(s) }))
    });
  },
  goToEdit() { wx.navigateTo({ url: '/pages/profile-edit/profile-edit' }); },
  goToKnownChars() { wx.navigateTo({ url: '/pages/known-chars/known-chars' }); },
  buildGradeProgress: function (assessResult, confirmedChars) {
    // 年级分布 = 测评时各年级分布 + 新确认生字按读音匹配的年级分布
    var gradeResults = (assessResult && assessResult.gradeResults) || {};
    var hasAssessData = Object.keys(gradeResults).length > 0;

    // 统计确认生字在各年级的分布（按读音精确匹配，不与测评重复）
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

      progress.push({
        grade: label,
        known: known,
        total: total,
        percent: total > 0 ? Math.round(known / total * 100) : 0
      });
    }

    // 统计超纲字（在knownCharsList中但不在字库中的字）
    var extraChars = this.countExtraChars();
    if (extraChars > 0) {
      progress.push({
        grade: '🌟 超纲字',
        known: extraChars,
        total: extraChars,
        percent: 100,
        isExtra: true
      });
    }

    return progress;
  },
  countExtraChars: function () {
    var knownList = [];
    try { knownList = wx.getStorageSync('knownCharsList') || []; } catch (e) {}
    var extraSet = {};
    var count = 0;
    for (var i = 0; i < knownList.length; i++) {
      var ch = knownList[i].char;
      if (!extraSet[ch]) {
        extraSet[ch] = true;
        if (!getCharInfo(ch)) { count++; }
      }
    }
    return count;
  },
  confirmReset() { wx.showModal({ title: '确认清零', content: '这将清除所有学习记录，此操作不可恢复！', confirmColor: '#E17055', success: r => { if (r.confirm) { app.updateStats({ knownChars: 0, readWords: 0, studyMinutes: 0, stars: 0 }); wx.removeStorageSync('assess_progress'); wx.removeStorageSync('readStatus'); wx.removeStorageSync('poemProgress'); wx.removeStorageSync('knownCharsList'); wx.removeStorageSync('assess_result'); scheduler.clearAll(); this.refreshData(); wx.showToast({ title: '已清零', icon: 'success' }); } } }); },
  goStudy() { wx.reLaunch({ url: '/pages/home/home' }); },
  goReport() { wx.navigateTo({ url: '/pages/report/report' }); }
});
