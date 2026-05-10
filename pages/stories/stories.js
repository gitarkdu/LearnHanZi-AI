var cloudService = require('../../utils/cloud-service');
var cache = require('../../utils/cache');
var knownCharsCalc = require('../../utils/known-chars-calc');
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
 * 根据识字量获取推荐绘本的最大新字数上限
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
 * 计算绘本新字数：从页面文本提取不重复汉字（与识字页面一致）
 */
function calcNewCharsCount(s, knownSet) {
  var allText = '';
  if (s.pages && s.pages.length > 0) {
    for (var p = 0; p < s.pages.length; p++) allText += (s.pages[p].text || '');
  }
  var cleanText = stripPunctuation(allText);
  var newChars = 0;
  var seen = {};
  for (var c = 0; c < cleanText.length; c++) {
    var ch = cleanText[c];
    if (!seen[ch]) {
      seen[ch] = true;
      if (!knownSet[ch]) newChars++;
    }
  }
  return newChars;
}

Page({
  data: {
    activeFilter: 'recommended',
    filterIndex: 0,
    showDropdown: false,
    filterOptions: [
      { label: '⭐ 推荐', value: 'recommended' },
      { label: '全部', value: 'all' },
      { label: '未读', value: 'unread' },
      { label: 'L0 认物级', value: 'L0' },
      { label: 'L1 生活级', value: 'L1' },
      { label: 'L2 探索级', value: 'L2' },
      { label: 'L3 故事级', value: 'L3' },
      { label: 'L4 成长级', value: 'L4' },
      { label: 'L5 提高级', value: 'L5' },
      { label: 'L6 拓展级', value: 'L6' },
      { label: 'L7 挑战级', value: 'L7' },
      { label: 'L8 素养级', value: 'L8' },
      { label: 'L9 博览级', value: 'L9' },
      { label: 'L10 大师级', value: 'L10' }
    ],
    allStories: [],
    filteredStories: [],
    loading: true,
    knownChars: 0
  },
  onLoad() { this.loadStories(); },
  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 });
    }
    this.refreshStatus();
  },
  loadStories: function() {
    var self = this;
    self.setData({ loading: true });

    // 获取识字量
    var charInfo = knownCharsCalc.calcKnownChars();
    var knownChars = charInfo.knownChars;
    self.setData({ knownChars: knownChars });

    var rs = cache.get('readStatus', {});
    var knownCharsList = [];
    try { knownCharsList = wx.getStorageSync('knownCharsList') || []; } catch(e) {}
    var knownSet = {};
    for (var k = 0; k < knownCharsList.length; k++) knownSet[knownCharsList[k].char] = true;

    cloudService.getAllStories().then(function(list) {
      var all = list.map(function(s) {
        var allText = '';
        if (s.pages && s.pages.length > 0) {
          for (var p = 0; p < s.pages.length; p++) allText += (s.pages[p].text || '');
        }
        var cleanText = stripPunctuation(allText);
        var totalChars = cleanText.length;
        var newCharsCount = calcNewCharsCount(s, knownSet);
        var charProgress = totalChars > 0 ? Math.round((totalChars - newCharsCount) / totalChars * 100) : 0;
        var sid = s.storyId || s.id;
        var status = rs[sid] || '';
        var statusLabel = '未读';
        if (status === 'completed') statusLabel = '已完成';
        return { ...s, id: sid, status: status, statusLabel: statusLabel, totalChars: totalChars, newCharsCount: newCharsCount, charProgress: charProgress };
      });
      self.setData({ allStories: all, filteredStories: all, loading: false });
      // 如果当前是推荐模式，重新排序
      if (self.data.activeFilter === 'recommended') {
        self.applyRecommended();
      }
    });
  },
  refreshStatus: function() {
    var rs = cache.get('readStatus', {});
    var all = this.data.allStories;
    var changed = false;
    for (var i = 0; i < all.length; i++) {
      var status = rs[all[i].storyId || all[i].id] || '';
      var statusLabel = '未读';
      if (status === 'completed') statusLabel = '已完成';
      if (all[i].statusLabel !== statusLabel) { all[i].status = status; all[i].statusLabel = statusLabel; changed = true; }
    }
    if (changed) {
      this.setData({ allStories: all });
      var filterValue = this.data.filterOptions[this.data.filterIndex].value;
      if (filterValue === 'recommended') {
        this.applyRecommended();
      } else {
        var filtered = all;
        if (filterValue === 'unread') filtered = filtered.filter(function(s) { return s.status !== 'completed'; });
        else filtered = filtered.filter(function(s) { return s.level === filterValue; });
        this.setData({ filteredStories: filtered });
      }
    }
  },
  /**
   * 推荐排序：先用 getTargetLevels 过滤目标等级，再三级排序
   * 排序优先级：未读 > 学过 > 已完成，新字数少>多，级别低>高
   */
  applyRecommended: function() {
    var knownChars = this.data.knownChars;
    var maxNew = getMaxNewChars(knownChars);
    var targetLevels = getTargetLevels(knownChars);
    var all = this.data.allStories;

    // 第一步：按目标等级范围过滤
    var filtered = all.filter(function(s) {
      // 只保留目标等级范围内的绘本
      if (targetLevels.indexOf(s.level) === -1) return false;
      if (s.newCharsCount <= 0) return false;
      if (s.newCharsCount > maxNew) return false;
      return true;
    });

    // 第二步：三级排序
    filtered.sort(function(a, b) {
      // 第1级：学习状态 未读(0) > 学过(1) > 已完成(2)
      var statusOrder = { '未读': 0, '学过': 1, '已完成': 2 };
      var sa = statusOrder[a.statusLabel] !== undefined ? statusOrder[a.statusLabel] : 0;
      var sb = statusOrder[b.statusLabel] !== undefined ? statusOrder[b.statusLabel] : 0;
      if (sa !== sb) return sa - sb;
      // 第2级：新字数从少到多
      if (a.newCharsCount !== b.newCharsCount) return a.newCharsCount - b.newCharsCount;
      // 第3级：级别从低到高（L0 > L1 > ... > L10）
      var la = levelOrder[a.level] !== undefined ? levelOrder[a.level] : 99;
      var lb = levelOrder[b.level] !== undefined ? levelOrder[b.level] : 99;
      if (la !== lb) return la - lb;
      return 0;
    });

    this.setData({ filteredStories: filtered });
  },
  toggleDropdown: function() {
    this.setData({ showDropdown: !this.data.showDropdown });
  },
  onDropdownSelect: function(e) {
    var idx = e.currentTarget.dataset.index;
    var filterValue = this.data.filterOptions[idx].value;
    this.setData({ filterIndex: idx, activeFilter: filterValue, showDropdown: false });
    if (filterValue === 'recommended') {
      this.applyRecommended();
    } else {
      var filtered = this.data.allStories;
      if (filterValue === 'unread') filtered = filtered.filter(function(s) { return s.status !== 'completed'; });
      else filtered = filtered.filter(function(s) { return s.level === filterValue; });
      this.setData({ filteredStories: filtered });
    }
  },
  onStoryTap(e) {
    var id = e.currentTarget.dataset.id || e.currentTarget.dataset.storyId;
    if (!id) return;
    wx.navigateTo({ url: '/pages/story-learn/story-learn?id=' + id });
  }
});
