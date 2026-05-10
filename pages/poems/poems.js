const { getGradeList, getPoemsByGrade, getAllPoems, GRADE_MAP } = require('../../data/poems');
const cache = require('../../utils/cache');

// 将诗词内容按换行拆分为数组，方便模板渲染
function splitContent(content) {
  if (!content) return [];
  return content.split('\n');
}

// 去除标点，只保留汉字
function stripPunctuation(text) {
  if (!text) return '';
  return text.replace(/[^\u4e00-\u9fff]/g, '');
}

Page({
  data: {
    activeGrade: '',
    gradeList: [],
    gradePickerRange: [],
    gradePickerIndex: 0,
    gradeKeys: [],
    recommendedGrades: [],
    showDropdown: false,
    allPoems: [],
    filteredPoems: []
  },

  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
    }
  },

  onLoad() {
    // 构建年级筛选列表
    const gradeList = getGradeList();
    // 构建 picker 数据：["全部", "⭐推荐", "一年级上册", "一年级下册", ...]
    var range = ['全部', '⭐推荐'];
    var keys = ['', 'recommended'];
    for (var i = 0; i < gradeList.length; i++) {
      range.push(gradeList[i].label);
      keys.push(gradeList[i].grade);
    }
    const pp = cache.get('poemProgress', {});
    // 获取已识字列表，构建已识字Set
    var knownCharsList = wx.getStorageSync('knownCharsList') || [];
    var knownSet = {};
    for (var k = 0; k < knownCharsList.length; k++) {
      knownSet[knownCharsList[k].char] = true;
    }
    var knownCount = knownCharsList.length;
    // 计算推荐年级
    var recommendedGrades = this.getRecommendedGrades(knownCount);

    const all = getAllPoems().map(function(p) {
      // 找到该诗所属年级
      var gradeKey = '';
      for (var g of Object.keys(GRADE_MAP)) {
        var poems = getPoemsByGrade(g);
        for (var i = 0; i < poems.length; i++) {
          if (poems[i].id === p.id) {
            gradeKey = g;
            break;
          }
        }
        if (gradeKey) break;
      }
      // 计算识字相关数据
      var cleanContent = stripPunctuation(p.content);
      var totalChars = cleanContent.length;
      var newChars = 0;
      for (var c = 0; c < cleanContent.length; c++) {
        if (!knownSet[cleanContent[c]]) {
          newChars++;
        }
      }
      var charProgress = totalChars > 0 ? Math.round((totalChars - newChars) / totalChars * 100) : 0;
      // 状态标签：未读 / 学过 / 掌握
      var status = '未读';
      var progress = pp[p.id];
      if (progress && progress.completed) {
        var accuracy = progress.total > 0 ? progress.score / progress.total : 0;
        status = accuracy >= 0.8 ? '掌握' : '学过';
      }
      var completed = !!progress;

      // 根据年级代码返回颜色
      var gradeColor = '#999';
      if (gradeKey === 'G1上' || gradeKey === 'G1下') gradeColor = '#4ECDC4';
      else if (gradeKey === 'G2上' || gradeKey === 'G2下') gradeColor = '#45B7D1';
      else if (gradeKey === 'G3上' || gradeKey === 'G3下') gradeColor = '#6C5CE7';
      else if (gradeKey === 'G4上' || gradeKey === 'G4下') gradeColor = '#FDCB6E';
      else if (gradeKey === 'G5上' || gradeKey === 'G5下') gradeColor = '#E17055';
      else if (gradeKey === 'G6上' || gradeKey === 'G6下') gradeColor = '#A29BFE';

      return {
        id: p.id,
        title: p.title,
        author: p.author,
        dynasty: p.dynasty,
        content: p.content,
        contentLines: splitContent(p.content),
        type: p.type || '',
        gradeKey: gradeKey,
        gradeName: GRADE_MAP[gradeKey] || '',
        totalChars: totalChars,
        newChars: newChars,
        charProgress: charProgress,
        status: status,
        completed: completed,
        gradeColor: gradeColor
      };
    });
    this.setData({
      gradeList: gradeList,
      gradePickerRange: range,
      gradeKeys: keys,
      gradePickerIndex: 0,
      recommendedGrades: recommendedGrades,
      allPoems: all,
      filteredPoems: all
    });
  },

  toggleDropdown() {
    this.setData({ showDropdown: !this.data.showDropdown });
  },

  onDropdownSelect(e) {
    var idx = parseInt(e.currentTarget.dataset.index);
    this.setData({ showDropdown: false });
    this.onGradePickerChange({ detail: { value: idx } });
  },

  onGradePickerChange(e) {
    var idx = parseInt(e.detail.value);
    var g = this.data.gradeKeys[idx];
    var filtered;
    if (g === '') {
      filtered = this.data.allPoems;
    } else if (g === 'recommended') {
      // 推荐：按生字数从少到多，同生字数按年级从低到高，未读优先于学过优先于掌握，排除无生字的
        filtered = this.data.allPoems.filter(function(p) { return p.newChars > 0; }).sort(function(a, b) {
          // 状态优先级：未读 > 学过 > 掌握
          var statusOrder = { '未读': 0, '学过': 1, '掌握': 2 };
          var sa = statusOrder[a.status] !== undefined ? statusOrder[a.status] : 0;
          var sb = statusOrder[b.status] !== undefined ? statusOrder[b.status] : 0;
          if (sa !== sb) return sa - sb;
          // 生字数从少到多
          if (a.newChars !== b.newChars) return a.newChars - b.newChars;
          // 年级从低到高
          return a.gradeKey < b.gradeKey ? -1 : (a.gradeKey > b.gradeKey ? 1 : 0);
        });
    } else {
      filtered = this.data.allPoems.filter(function(p) { return p.gradeKey === g; });
    }
    this.setData({ gradePickerIndex: idx, activeGrade: g, filteredPoems: filtered });
  },

  getRecommendedGrades(knownCount) {
    if (knownCount <= 100) {
      return ['G1上', 'G1下'];
    } else if (knownCount <= 300) {
      return ['G1上', 'G1下', 'G2上', 'G2下'];
    } else if (knownCount <= 500) {
      return ['G2上', 'G2下', 'G3上', 'G3下'];
    } else if (knownCount <= 800) {
      return ['G3上', 'G3下', 'G4上', 'G4下'];
    } else if (knownCount <= 1200) {
      return ['G4上', 'G4下', 'G5上', 'G5下'];
    } else {
      return ['G5上', 'G5下', 'G6上', 'G6下'];
    }
  },

  onPoemTap(e) {
    wx.navigateTo({ url: '/pages/poem-read/poem-read?id=' + e.currentTarget.dataset.id });
  }
});
