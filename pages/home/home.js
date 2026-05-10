var cloudService = require('../../utils/cloud-service');
var scheduler = require('../../utils/review-scheduler');
var cache = require('../../utils/cache');
var knownCharsCalc = require('../../utils/known-chars-calc');
var app = getApp();

function stripPunctuation(text) { if (!text) return ''; return text.replace(/[^\u4e00-\u9fff]/g, ''); }

/**
 * L0-L10 等级排序映射
 */
var levelOrder = { 'L0': 0, 'L1': 1, 'L2': 2, 'L3': 3, 'L4': 4, 'L5': 5, 'L6': 6, 'L7': 7, 'L8': 8, 'L9': 9, 'L10': 10 };

/**
 * 根据识字量获取推荐的目标等级范围
 */
function getTargetLevels(knownChars) {
  if (knownChars < 50)   return ['L0'];
  if (knownChars < 200)  return ['L0', 'L1'];
  if (knownChars < 500)  return ['L1', 'L2'];
  if (knownChars < 1000) return ['L2', 'L3'];
  if (knownChars < 1500) return ['L3', 'L4'];
  if (knownChars < 2000) return ['L4', 'L5'];
  if (knownChars < 2500) return ['L5', 'L6'];
  if (knownChars < 3000) return ['L6', 'L7'];
  return ['L7', 'L8', 'L9', 'L10'];
}

/**
 * 计算绘本信息：总字数（不去重）、新字数（不去重）、阅读进度
 */
function calcStoryInfo(s, knownSet, readStatus) {
  var allText = '';
  if (s.pages && s.pages.length > 0) {
    for (var p = 0; p < s.pages.length; p++) allText += (s.pages[p].text || '');
  }
  var cleanText = stripPunctuation(allText);
  var totalChars = cleanText.length;

  // 从页面文本提取不重复汉字来计算新字数（与识字页面一致）
  var newCharsCount = 0;
  var seen = {};
  for (var c = 0; c < cleanText.length; c++) {
    var ch = cleanText[c];
    if (!seen[ch]) {
      seen[ch] = true;
      if (!knownSet[ch]) newCharsCount++;
    }
  }

  var charProgress = totalChars > 0 ? Math.round((totalChars - newCharsCount) / totalChars * 100) : 0;
  var sid = s.storyId || s.id;
  var status = readStatus[sid] || '';
  var statusLabel = '未读';
  if (status === 'completed') statusLabel = '已完成';
  return {
    ...s, id: sid, status: status, statusLabel: statusLabel,
    totalChars: totalChars, newCharsCount: newCharsCount, charProgress: charProgress
  };
}

/**
 * 根据识字量获取推荐绘本的最大新字数上限
 * - 识字量低时，推荐含3个生字以内的L0/L1绘本
 * - 识字量越多，可接受的生字数量越多
 * - 识字量1000字以内时，推荐绘本最好不超过6个生字
 */
function getMaxNewChars(knownChars) {
  if (knownChars <= 0) return 3;
  if (knownChars < 100) return 3;
  if (knownChars < 200) return 4;
  if (knownChars < 300) return 4;
  if (knownChars < 500) return 5;
  if (knownChars < 800) return 6;
  if (knownChars < 1000) return 6;
  if (knownChars < 1500) return 8;
  if (knownChars < 2000) return 10;
  if (knownChars < 2500) return 15;
  if (knownChars < 3000) return 20;
  return 30;
}

/**
 * 智能推荐绘本（参考古诗推荐算法）
 * 排序优先级：学习状态（未读>学过>已完成）> 新字数（少>多，但不超过上限）> 级别（低>高）
 */
function getRecommendedStories(allStories, knownSet, readStatus, knownChars, count) {
  count = count || 3;
  var maxNew = getMaxNewChars(knownChars);
  var targetLevels = getTargetLevels(knownChars);

  // 第一步：计算每本绘本的信息
  var stories = allStories.map(function(s) {
    return calcStoryInfo(s, knownSet, readStatus);
  });

  // 第二步：过滤 - 按目标等级范围过滤，排除新字数为0的绘本，排除新字数超过上限的绘本
  var filtered = stories.filter(function(s) {
    // 只保留目标等级范围内的绘本
    if (targetLevels.indexOf(s.level) === -1) return false;
    if (s.newCharsCount <= 0) return false;
    if (s.newCharsCount > maxNew) return false;
    return true;
  });

  // 第三步：三级排序
  filtered.sort(function(a, b) {
    // 第1级：学习状态 未读(0) > 学过(1) > 已完成(2)
    var statusOrder = { '未读': 0, '学过': 1, '已完成': 2 };
    var sa = statusOrder[a.statusLabel] !== undefined ? statusOrder[a.statusLabel] : 0;
    var sb = statusOrder[b.statusLabel] !== undefined ? statusOrder[b.statusLabel] : 0;
    if (sa !== sb) return sa - sb;

    // 第2级：新字数从少到多（生字越少越优先，降低阅读难度）
    if (a.newCharsCount !== b.newCharsCount) return a.newCharsCount - b.newCharsCount;

    // 第3级：级别从低到高（L0 > L1 > ... > L10）
    var la = levelOrder[a.level] !== undefined ? levelOrder[a.level] : 99;
    var lb = levelOrder[b.level] !== undefined ? levelOrder[b.level] : 99;
    if (la !== lb) return la - lb;

    return 0;
  });

  // 第四步：取前N个，且尽量覆盖不同级别（扩展到 L0-L10）
  var result = [];
  var levelUsed = {};
  for (var i = 0; i < filtered.length && result.length < count; i++) {
    var s = filtered[i];
    // 优先选不同级别的绘本
    if (!levelUsed[s.level] || result.length >= 2) {
      result.push(s);
      levelUsed[s.level] = true;
    }
  }

  // 如果推荐不足count个，从过滤后的列表中补充
  if (result.length < count) {
    for (var j = 0; j < filtered.length && result.length < count; j++) {
      if (result.indexOf(filtered[j]) === -1) {
        result.push(filtered[j]);
      }
    }
  }

  return result;
}

Page({
  data: {
    avatar: '👦',
    statsItems: [
      { key: 'knownChars', icon: '📖', value: 0, label: '已识字' },
      { key: 'readWords', icon: '📝', value: 0, label: '阅读字数' },
      { key: 'studyMinutes', icon: '⏱️', value: 0, label: '分钟' },
      { key: 'stars', icon: '🌟', value: 0, label: '星星' }
    ],
    reviewCount: 0, showReviewEntry: false,
    recommendStories: [], recommendDesc: '', storiesLoading: true
  },
  onShow: function() {
    this._updateTabBar();
    this.refreshData();
  },
  _updateTabBar: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
    } else {
      var self = this;
      setTimeout(function() {
        if (typeof self.getTabBar === 'function' && self.getTabBar()) {
          self.getTabBar().setData({ selected: 0 });
        }
      }, 100);
    }
  },
  refreshData() {
    var self = this;
    var stats = app.globalData.stats;
    var profile = app.globalData.profile;

    // 1. 立即计算并显示识字量、复习入口（不依赖绘本数据加载）
    var charInfo = knownCharsCalc.calcKnownChars();
    var realKnownChars = charInfo.knownChars;
    if (stats.knownChars !== realKnownChars) { app.updateStats({ knownChars: realKnownChars }); stats.knownChars = realKnownChars; }
    var reviewCount = scheduler.getDueCount();

    self.setData({
      'statsItems[0].value': realKnownChars,
      'statsItems[1].value': stats.readWords,
      'statsItems[2].value': stats.studyMinutes,
      'statsItems[3].value': stats.stars,
      avatar: profile ? profile.avatar : '👦',
      openId: app.globalData.openId || '',
      reviewCount: reviewCount,
      showReviewEntry: reviewCount > 0,
      recommendDesc: '根据识字量' + realKnownChars + '字，为您推荐以下绘本'
    });

    // 2. 异步加载推荐绘本（智能推荐算法）
    var knownCharsList = [];
    try { knownCharsList = wx.getStorageSync('knownCharsList') || []; } catch(e) {}
    var knownSet = {};
    for (var k = 0; k < knownCharsList.length; k++) knownSet[knownCharsList[k].char] = true;
    var readStatus = cache.get('readStatus', {});

    cloudService.getAllStories().then(function(allStories) {
      if (!allStories || allStories.length === 0) return;
      var recommendStories = getRecommendedStories(allStories, knownSet, readStatus, realKnownChars, 6);
      self.setData({ recommendStories: recommendStories, storiesLoading: false });
    }).catch(function(err) {
      console.log('[home] 加载推荐绘本失败:', err);
    });

    if (app.isFirstTime()) wx.redirectTo({ url: '/pages/profile-setup/profile-setup' });
  },
  onStatsTap(e) { if (e.detail.key === 'knownChars') wx.navigateTo({ url: '/pages/known-chars/known-chars' }); },
  goToAssess() { wx.navigateTo({ url: '/pages/assess/assess' }); },
  goToStories() { wx.switchTab({ url: '/pages/stories/stories' }); },
  goToPoems() { wx.switchTab({ url: '/pages/poems/poems' }); },
  goToProfile() { wx.switchTab({ url: '/pages/profile/profile' }); },
  goToPolyphone() { wx.switchTab({ url: '/pages/polyphone/polyphone' }); },
  goToHelp() { wx.navigateTo({ url: '/pages/help/help' }); },
  goToReview() { wx.navigateTo({ url: '/pages/review/review' }); },
  onStoryTap(e) {
    var id = e.detail.id || e.detail.storyId;
    if (!id) return;
    wx.navigateTo({ url: '/pages/story-learn/story-learn?id=' + id });
  }
});
