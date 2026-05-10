/**
 * 爱宝贝 AI识字 - 打打小怪兽调度模块
 *
 * 核心功能：
 * 1. 基于遗忘曲线计算每个字的复习到期时间
 * 2. 管理怪兽进化等级（逾期惩罚+答对升级）
 * 3. 提供复习字队列
 * 4. 确认字功能（复习毕业确认）
 */

var STORAGE_KEY = 'hz_reviewData';
var CONFIRMED_KEY = 'hz_confirmedChars';

// 遗忘曲线复习间隔（毫秒）：复习次数 -> 间隔天数
var INTERVALS = [0, 1, 2, 4, 7, 15, 30, 30];

// 怪兽进化等级
var MONSTER_STAGES = [
  { level: 0, name: '蛋', icon: '🥚', minStreak: 0 },
  { level: 1, name: '破壳', icon: '🐣', minStreak: 1 },
  { level: 2, name: '雏鸟', icon: '🐥', minStreak: 2 },
  { level: 3, name: '幼鸟', icon: '🐤', minStreak: 3 },
  { level: 4, name: '成鸟', icon: '🦅', minStreak: 5 },
  { level: 5, name: '精英', icon: '⭐', minStreak: 7 }
];

// 逾期惩罚：逾期天数 -> 降级数
function getPenalty(overdueDays) {
  if (overdueDays >= 7) return 4;
  if (overdueDays >= 3) return 2;
  if (overdueDays >= 1) return 1;
  return 0;
}

// 获取复习间隔（毫秒）
function getInterval(reviewCount) {
  var idx = Math.min(reviewCount, INTERVALS.length - 1);
  return INTERVALS[idx] * 24 * 60 * 60 * 1000;
}

// 获取怪兽等级
function getMonsterLevel(correctStreak) {
  for (var i = MONSTER_STAGES.length - 1; i >= 0; i--) {
    if (correctStreak >= MONSTER_STAGES[i].minStreak) return MONSTER_STAGES[i];
  }
  return MONSTER_STAGES[0];
}

// 加载复习数据
function loadReviewData() {
  try {
    var data = wx.getStorageSync(STORAGE_KEY);
    if (data && data.chars) return data;
  } catch (e) {}
  return { chars: {}, monsters: { collected: [], active: null } };
}

// 保存复习数据
function saveReviewData(data) {
  try {
    wx.setStorageSync(STORAGE_KEY, data);
  } catch (e) {}
}

/**
 * 添加新字到复习队列（首次学习时调用）
 * @param {string} char - 汉字
 */
function addChar(char) {
  var data = loadReviewData();
  if (data.chars[char]) return; // 已在队列中
  data.chars[char] = {
    firstLearn: Date.now(),
    reviewCount: 0,
    lastReview: 0,
    correctStreak: 0,
    monsterLevel: 0
  };
  saveReviewData(data);
}

/**
 * 批量添加新字到复习队列
 * @param {array} chars - 汉字数组
 */
function addChars(chars) {
  if (!chars || chars.length === 0) return;
  var data = loadReviewData();
  var changed = false;
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (!data.chars[ch]) {
      data.chars[ch] = {
        firstLearn: Date.now(),
        reviewCount: 0,
        lastReview: 0,
        correctStreak: 0,
        monsterLevel: 0
      };
      changed = true;
    }
  }
  if (changed) saveReviewData(data);
}

/**
 * 获取到期需要复习的字列表
 * 会先执行逾期惩罚检查
 * @returns {array} 到期字的数组 [{char, overdueDays, monsterStage}]
 */
function getDueChars() {
  var data = loadReviewData();
  var now = Date.now();
  var todayStart = new Date(); todayStart.setHours(0,0,0,0);
  var todayMs = todayStart.getTime();
  var dueChars = [];

  for (var ch in data.chars) {
    var info = data.chars[ch];
    if (!info) continue;

    // 今天已经复习过的字，今天不再出现
    if (info.lastReview >= todayMs) continue;

    // 计算下次复习时间
    var interval = getInterval(info.reviewCount);
    var nextReview = info.lastReview > 0 ? info.lastReview + interval : info.firstLearn + interval;

    if (now >= nextReview) {
      // 检查逾期惩罚
      var overdueDays = Math.floor((now - nextReview) / (24 * 60 * 60 * 1000));
      var penalty = getPenalty(overdueDays);
      if (penalty > 0 && info.monsterLevel > 0) {
        info.monsterLevel = Math.max(0, info.monsterLevel - penalty);
        // 逾期也重置连续正确
        if (overdueDays >= 3) info.correctStreak = Math.max(0, info.correctStreak - 1);
      }

      dueChars.push({
        char: ch,
        overdueDays: overdueDays,
        monsterStage: getMonsterLevel(info.correctStreak),
        reviewCount: info.reviewCount
      });
    }
  }

  // 保存惩罚后的数据
  saveReviewData(data);

  // 按逾期天数排序（逾期多的优先）
  dueChars.sort(function(a, b) { return b.overdueDays - a.overdueDays; });

  return dueChars;
}

/**
 * 获取到期复习字数量
 * @returns {number}
 */
function getDueCount() {
  return getDueChars().length;
}

/**
 * 提交复习结果
 * @param {string} char - 汉字
 * @param {boolean} correct - 是否答对
 * @returns {object} { upgraded: boolean, newStage: object, graduated: boolean, confirmed: boolean }
 */
function submitResult(char, correct) {
  var data = loadReviewData();
  var info = data.chars[char];
  if (!info) return { upgraded: false, newStage: null, graduated: false, confirmed: false };

  var oldStage = getMonsterLevel(info.correctStreak);
  var oldReviewCount = info.reviewCount;
  info.reviewCount++;
  info.lastReview = Date.now();

  if (correct) {
    info.correctStreak++;
  } else {
    // 答错：连续正确归零，怪兽降1级
    info.correctStreak = 0;
    info.monsterLevel = Math.max(0, info.monsterLevel - 1);
  }

  var newStage = getMonsterLevel(info.correctStreak);
  var upgraded = newStage.level > oldStage.level;
  var graduated = newStage.level >= 5; // 精英等级=毕业

  // 更新怪兽等级
  info.monsterLevel = newStage.level;

  // 毕业的字移出复习队列
  if (graduated) {
    delete data.chars[char];
    if (!data.monsters.collected) data.monsters.collected = [];
    data.monsters.collected.push(char);
  }

  saveReviewData(data);

  // 0天复习（首次复习）且答对 → 确认生字，计入识字量
  var confirmed = false;
  if (correct && oldReviewCount === 0) {
    confirmed = confirmChar(char);
  }

  return { upgraded: upgraded, newStage: newStage, graduated: graduated, confirmed: confirmed };
}

/**
 * 确认一个生字（0天复习通过后调用）
 * 按读音匹配年级，只确认测评时不认识的读音，避免重复计数
 * @param {string} char - 汉字
 * @returns {boolean} 是否有新确认的条目
 */
function confirmChar(char) {
  var confirmedList = [];
  try { confirmedList = wx.getStorageSync(CONFIRMED_KEY) || []; } catch (e) {}

  // 从chars.js获取该字的所有条目（多音字会有多条）
  var charData = require('../data/chars');
  var allChars = charData.getAllChars();
  var entries = [];
  for (var j = 0; j < allChars.length; j++) {
    if (allChars[j].char === char) {
      entries.push(allChars[j]);
    }
  }

  // 获取测评时已认识的读音集合，用 "字|拼音" 作为key精确匹配
  var assessResult = {};
  try { assessResult = wx.getStorageSync('assess_result') || {}; } catch (e) {}
  var assessChars = assessResult.assessChars || [];
  var assessKnownSet = {};
  for (var a = 0; a < assessChars.length; a++) {
    assessKnownSet[assessChars[a].char + '|' + assessChars[a].pinyin] = true;
  }

  var addedCount = 0;
  if (entries.length > 0) {
    for (var k = 0; k < entries.length; k++) {
      var e = entries[k];
      var key = e.char + '|' + e.pinyin;
      // 只添加测评时不认识的读音
      if (!assessKnownSet[key]) {
        // 检查是否已在确认列表中
        var exists = false;
        for (var c = 0; c < confirmedList.length; c++) {
          if (confirmedList[c].char === e.char && confirmedList[c].pinyin === e.pinyin) {
            exists = true;
            break;
          }
        }
        if (!exists) {
          confirmedList.push({
            char: e.char,
            pinyin: e.pinyin,
            grade: e.grade || '',
            gradeLabel: e.grade ? (charData.GRADE_MAP && charData.GRADE_MAP[e.grade]) || e.grade : '',
            confirmedAt: Date.now()
          });
          addedCount++;
        }
      }
    }
  } else {
    // 字库中找不到该字（超纲字），用基本信息记录
    var exists2 = false;
    for (var c2 = 0; c2 < confirmedList.length; c2++) {
      if (confirmedList[c2].char === char) { exists2 = true; break; }
    }
    if (!exists2) {
      confirmedList.push({
        char: char,
        pinyin: '',
        grade: '',
        gradeLabel: '',
        confirmedAt: Date.now()
      });
      addedCount++;
    }
  }

  if (addedCount > 0) {
    try { wx.setStorageSync(CONFIRMED_KEY, confirmedList); } catch (e) {}
  }
  return addedCount > 0;
}

/**
 * 获取已确认字列表
 * @returns {array} 已确认的汉字数组
 */
function getConfirmedChars() {
  try {
    return wx.getStorageSync(CONFIRMED_KEY) || [];
  } catch (e) {
    return [];
  }
}

/**
 * 获取已确认字数量
 * @returns {number}
 */
function getConfirmedCount() {
  return getConfirmedChars().length;
}

/**
 * 获取复习概览统计
 * @returns {object}
 */
function getReviewStats() {
  var data = loadReviewData();
  var totalChars = 0;
  var levelCounts = [0, 0, 0, 0, 0, 0];
  var graduatedCount = (data.monsters.collected || []).length;

  for (var ch in data.chars) {
    var info = data.chars[ch];
    if (!info) continue;
    totalChars++;
    var stage = getMonsterLevel(info.correctStreak);
    if (stage.level < MONSTER_STAGES.length) {
      levelCounts[stage.level]++;
    }
  }

  return {
    totalChars: totalChars,
    dueCount: getDueCount(),
    levelCounts: levelCounts,
    graduatedCount: graduatedCount,
    stages: MONSTER_STAGES
  };
}

/**
 * 清空所有复习数据
 */
function clearAll() {
  wx.removeStorageSync(STORAGE_KEY);
  wx.removeStorageSync(CONFIRMED_KEY);
}

module.exports = {
  addChar: addChar,
  addChars: addChars,
  getDueChars: getDueChars,
  getDueCount: getDueCount,
  submitResult: submitResult,
  confirmChar: confirmChar,
  getConfirmedChars: getConfirmedChars,
  getConfirmedCount: getConfirmedCount,
  getReviewStats: getReviewStats,
  getMonsterLevel: getMonsterLevel,
  MONSTER_STAGES: MONSTER_STAGES,
  clearAll: clearAll
};
