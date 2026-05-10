var polyphoneData = require('../../data/polyphone-stories.js');
Page({
  data: { stories: [], levels: [], currentLevel: 'all' },
  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 });
    }
  },
  onLoad: function() {
    var levels = [{ level: 'all', name: '全部' }].concat(polyphoneData.getPolyphoneLevels());
    this.setData({ levels: levels, stories: polyphoneData.getPolyphoneStories() });
  },
  onLevelTap: function(e) {
    var level = e.currentTarget.dataset.level;
    this.setData({ currentLevel: level, stories: polyphoneData.getPolyphoneStoriesByLevel(level) });
  },
  onStoryTap: function(e) {
    var id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/polyphone-learn/polyphone-learn?id=' + id });
  }
});
