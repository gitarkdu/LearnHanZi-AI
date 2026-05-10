var app = getApp();
var charsModule = require('../../data/chars');
var TOTAL_CHARS = charsModule.TOTAL_CHARS;

Page({
  data: {
    totalKnown: 0,
    totalAll: TOTAL_CHARS,
    percentText: '',
    pinyinGroups: [],
    scrollTop: 0
  },

  onLoad: function () {
    this.loadKnownChars();
  },

  onShow: function () {
    this.loadKnownChars();
  },

  loadKnownChars: function () {
    var knownList = wx.getStorageSync('knownCharsList') || [];
    var totalKnown = knownList.length;
    var totalAll = TOTAL_CHARS;
    var percent = totalAll > 0 ? Math.round(totalKnown / totalAll * 100) : 0;

    // 按拼音首字母分组
    var groups = {};
    var groupOrder = [];
    knownList.forEach(function (item) {
      var initial = item.pinyin ? item.pinyin.charAt(0).toLowerCase() : '#';
      if (!groups[initial]) {
        groups[initial] = { initial: initial, chars: [] };
        groupOrder.push(initial);
      }
      groups[initial].chars.push(item);
    });

    // 排序：字母顺序
    groupOrder.sort(function (a, b) {
      if (a === '#') return 1;
      if (b === '#') return -1;
      return a.localeCompare(b);
    });

    // 每组内按拼音排序
    var pinyinGroups = [];
    groupOrder.forEach(function (key) {
      var g = groups[key];
      g.chars.sort(function (a, b) {
        return (a.pinyin || '').localeCompare(b.pinyin || '');
      });
      pinyinGroups.push(g);
    });

    this.setData({
      totalKnown: totalKnown,
      percentText: percent + '%',
      pinyinGroups: pinyinGroups
    });
  },

  onCharTap: function (e) {
    var char = e.currentTarget.dataset.char;
    var pinyin = e.currentTarget.dataset.pinyin;
    var grade = e.currentTarget.dataset.grade;
    wx.showModal({
      title: char,
      content: '拼音：' + pinyin + '\n出自：' + grade,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  onShareAppMessage: function () {
    var stats = app.globalData.stats;
    return {
      title: '我已经认识了' + (stats.knownChars || 0) + '个汉字，来比比谁认识的更多！',
      path: '/pages/home/home'
    };
  }
});
