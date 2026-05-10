Component({
  data: {
    selected: 0
  },
  methods: {
    switchTab: function(e) {
      var index = e.currentTarget.dataset.index;
      var path = e.currentTarget.dataset.path;
      this.setData({ selected: index });
      wx.switchTab({ url: path });
    }
  }
});
