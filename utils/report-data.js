/**
 * 评测报告数据计算模块
 * 包含：年龄计算、识字等级评定、同龄对比（内置权威数据）
 */

// 权威参考数据来源：《3-6岁儿童学习与发展指南》(教育部2012)、《义务教育语文课程标准》(2022版)
// 各年龄段识字量参考标准
var PEER_DATA = [
  { ageMin: 36, ageMax: 41, label: '3岁0-6个月', avg: 50,  good: 100, top: 200 },
  { ageMin: 42, ageMax: 47, label: '3岁7-12个月', avg: 100, good: 200, top: 350 },
  { ageMin: 48, ageMax: 53, label: '4岁0-6个月', avg: 180, good: 350, top: 550 },
  { ageMin: 54, ageMax: 59, label: '4岁7-12个月', avg: 280, good: 480, top: 700 },
  { ageMin: 60, ageMax: 65, label: '5岁0-6个月', avg: 400, good: 620, top: 850 },
  { ageMin: 66, ageMax: 71, label: '5岁7-12个月', avg: 520, good: 750, top: 1000 },
  { ageMin: 72, ageMax: 77, label: '6岁0-6个月', avg: 650, good: 900, top: 1200 },
  { ageMin: 78, ageMax: 83, label: '6岁7-12个月', avg: 800, good: 1100, top: 1400 },
  { ageMin: 84, ageMax: 95, label: '7岁', avg: 1000, good: 1350, top: 1700 },
  { ageMin: 96, ageMax: 107, label: '8岁', avg: 1300, good: 1700, top: 2100 },
  { ageMin: 108, ageMax: 999, label: '9岁以上', avg: 1600, good: 2000, top: 2500 }
];

// 识字等级评定
var LEVELS = [
  { min: 2500, grade: 'S+', title: '识字小博士', desc: '可自主阅读绝大多数儿童读物' },
  { min: 1800, grade: 'S',  title: '识字大王', desc: '可阅读大部分注音版儿童读物' },
  { min: 1000, grade: 'A+', title: '识字小能手', desc: '可自主阅读简单绘本' },
  { min: 700,  grade: 'A',  title: '识字小能手', desc: '一年级毕业优秀水平' },
  { min: 500,  grade: 'A-', title: '识字小达人', desc: '超过同龄大部分小朋友' },
  { min: 300,  grade: 'B+', title: '识字小学徒', desc: '正在稳步积累中' },
  { min: 100,  grade: 'B',  title: '识字小萌新', desc: '识字之旅刚刚起步' },
  { min: 0,    grade: 'C',  title: '识字小种子', desc: '启蒙阶段，未来可期' }
];

// 年级key映射：assess_result中的key -> 显示名
var GRADE_KEY_MAP = {
  'G1上': '一年级上', 'G1下': '一年级下',
  'G2上': '二年级上', 'G2下': '二年级下',
  'G3上': '三年级上', 'G3下': '三年级下',
  'G4上': '四年级上', 'G4下': '四年级下',
  'G5上': '五年级上', 'G5下': '五年级下'
};

// 小学各年级识字量标准（部编版教材）
var GRADE_STANDARDS = [
  { grade: '一年级上', total: 284, key: 'G1上' },
  { grade: '一年级下', total: 417, key: 'G1下' },
  { grade: '二年级上', total: 637, key: 'G2上' },
  { grade: '二年级下', total: 832, key: 'G2下' },
  { grade: '三年级上', total: 1065, key: 'G3上' },
  { grade: '三年级下', total: 1285, key: 'G3下' },
  { grade: '四年级上', total: 1530, key: 'G4上' },
  { grade: '四年级下', total: 1750, key: 'G4下' },
  { grade: '五年级上', total: 1941, key: 'G5上' },
  { grade: '五年级下', total: 2139, key: 'G5下' }
];

/**
 * 根据生日计算年龄（几岁几个月）
 * @param {string} birthday - 格式 YYYY-MM-DD
 * @returns {object} { years, months, totalMonths, display }
 */
function calcAge(birthday) {
  if (!birthday) return { years: 0, months: 0, totalMonths: 0, display: '未知' };
  var birth = new Date(birthday);
  var now = new Date();
  var years = now.getFullYear() - birth.getFullYear();
  var months = now.getMonth() - birth.getMonth();
  if (months < 0) { years--; months += 12; }
  var dayDiff = now.getDate() - birth.getDate();
  if (dayDiff < 0) { months--; if (months < 0) { years--; months += 12; } }
  return {
    years: years,
    months: months,
    totalMonths: years * 12 + months,
    display: years + '岁' + months + '个月'
  };
}

/**
 * 获取识字等级
 * @param {number} knownChars - 识字量
 * @returns {object} { grade, title, desc }
 */
function getCharLevel(knownChars) {
  for (var i = 0; i < LEVELS.length; i++) {
    if (knownChars >= LEVELS[i].min) return LEVELS[i];
  }
  return LEVELS[LEVELS.length - 1];
}

/**
 * 获取同龄对比数据
 * @param {number} totalMonths - 年龄（月）
 * @param {number} knownChars - 识字量
 * @returns {object} { ageGroup, avg, good, top, diff, percentile }
 */
function getPeerCompare(totalMonths, knownChars) {
  var peer = PEER_DATA[0];
  for (var i = 0; i < PEER_DATA.length; i++) {
    if (totalMonths >= PEER_DATA[i].ageMin && totalMonths <= PEER_DATA[i].ageMax) {
      peer = PEER_DATA[i];
      break;
    }
  }
  var diff = knownChars - peer.avg;
  var percentile = 50;
  if (diff > 0) {
    percentile = Math.min(99, 50 + Math.round(diff / (peer.top - peer.avg) * 49));
  } else if (diff < 0) {
    percentile = Math.max(1, 50 + Math.round(diff / (peer.avg - 0) * 49));
  }
  return {
    ageGroup: peer.label,
    avg: peer.avg,
    good: peer.good,
    top: peer.top,
    diff: diff,
    percentile: percentile
  };
}

/**
 * 获取年级进度
 * @param {object} assessResult - 测评结果
 * @returns {array} [{ grade, total, known, percent }]
 */
function getGradeProgress(assessResult) {
  if (!assessResult || !assessResult.gradeResults) {
    return GRADE_STANDARDS.map(function(g) { return { grade: g.grade, total: g.total, known: 0, percent: 0 }; });
  }
  var gr = assessResult.gradeResults;
  return GRADE_STANDARDS.map(function(g) {
    var entry = gr[g.key];
    var known = 0;
    if (entry) {
      // 兼容两种格式：对象{knownCount} 或 直接数字
      known = typeof entry === 'object' ? (entry.knownCount || 0) : (entry || 0);
    }
    return { grade: g.grade, total: g.total, known: known, percent: g.total > 0 ? Math.round(known / g.total * 100) : 0 };
  });
}

/**
 * 获取已获勋章列表
 * @param {object} stats - { knownChars, readWords, studyMinutes, stars, poemsLearned, consecutiveDays }
 * @returns {array} [{ icon, name, unlocked }]
 */
function getMedals(stats) {
  var s = stats || {};
  var medals = [
    { icon: '⭐', name: '识字新星', unlocked: s.knownChars >= 100 },
    { icon: '💥', name: '识字达人', unlocked: s.knownChars >= 500 },
    { icon: '🏆', name: '识字大师', unlocked: s.knownChars >= 1000 },
    { icon: '👑', name: '识字博士', unlocked: s.knownChars >= 2000 },
    { icon: '📚', name: '阅读启蒙', unlocked: s.readWords >= 50 },
    { icon: '📖', name: '阅读达人', unlocked: s.readWords >= 500 },
    { icon: '🌸', name: '小诗人', unlocked: (s.poemsLearned || 0) >= 5 },
    { icon: '🎋', name: '诗词达人', unlocked: (s.poemsLearned || 0) >= 20 },
    { icon: '🔥', name: '连续学习', unlocked: (s.consecutiveDays || 0) >= 7 },
    { icon: '💪', name: '学习标兵', unlocked: (s.consecutiveDays || 0) >= 30 },
    { icon: '⏰', name: '全勤宝宝', unlocked: s.studyMinutes >= 1000 },
    { icon: '🌟', name: '星星收集', unlocked: s.stars >= 100 }
  ];
  return medals;
}

module.exports = {
  calcAge: calcAge,
  getCharLevel: getCharLevel,
  getPeerCompare: getPeerCompare,
  getGradeProgress: getGradeProgress,
  getMedals: getMedals,
  GRADE_STANDARDS: GRADE_STANDARDS,
  PEER_DATA: PEER_DATA
};
