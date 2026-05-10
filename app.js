App({
  globalData: {
    userInfo: null,
    orientation: 'portrait',
    screenWidth: 375,
    screenHeight: 667,
    deviceType: 'phone',
    profile: null,
    openId: null,
    stats: { knownChars: 0, readWords: 0, studyMinutes: 0, stars: 0 }
  },
  onLaunch() {
    // 初始化云开发（必须在调用云函数之前）
    if (wx.cloud) {
      wx.cloud.init({
        env: 'cloud1-d9gqy2zmqd047c267',
        traceUser: true
      });
    }
    // 微信登录（依赖云开发初始化）
    this.cloudLogin();
    const sysInfo = wx.getSystemInfoSync();
    this.globalData.screenWidth = sysInfo.windowWidth;
    this.globalData.screenHeight = sysInfo.windowHeight;
    this.globalData.deviceType = sysInfo.windowWidth >= 600 ? 'tablet' : 'phone';
    this.globalData.orientation = sysInfo.windowWidth > sysInfo.windowHeight ? 'landscape' : 'portrait';
    if (wx.onWindowResize) {
      wx.onWindowResize((res) => {
        const { windowWidth, windowHeight } = res.size;
        this.globalData.orientation = windowWidth > windowHeight ? 'landscape' : 'portrait';
        this.globalData.screenWidth = windowWidth;
        this.globalData.screenHeight = windowHeight;
      });
    }
    this.loadProfile();
    this.loadStats();
  },
  loadProfile() {
    const profile = wx.getStorageSync('userProfile');
    if (profile) this.globalData.profile = profile;
  },
  saveProfile(profile) {
    this.globalData.profile = profile;
    wx.setStorageSync('userProfile', profile);
    this.syncToCloud({ profile: profile });
  },
  loadStats() {
    const stats = wx.getStorageSync('userStats');
    if (stats) this.globalData.stats = stats;
  },
  updateStats(updates) {
    Object.assign(this.globalData.stats, updates);
    wx.setStorageSync('userStats', this.globalData.stats);
    this.syncToCloud({ stats: this.globalData.stats });
  },
  isFirstTime() { return !this.globalData.profile; },
  cloudLogin: function() {
    var self = this;
    wx.cloud.callFunction({
      name: 'login',
      success: function(res) {
        if (res.result && res.result.success) {
          self.globalData.openId = res.result.user._openid;
          self.globalData.userInfo = res.result.user;
          console.log('[login] success, openId=', self.globalData.openId, 'isNew=', res.result.isNew);
          // 登录成功后尝试从云端恢复数据
          self.restoreFromCloud();
        }
      },
      fail: function(err) {
        console.error('[login] failed:', err);
      }
    });
  },
  // 同步数据到云端（防抖，避免频繁调用）
  _syncTimer: null,
  syncToCloud: function(data) {
    if (!this.globalData.openId) return;
    var self = this;
    clearTimeout(this._syncTimer);
    this._syncTimer = setTimeout(function() {
      wx.cloud.callFunction({
        name: 'syncUserData',
        data: { action: 'upload', data: data },
        fail: function(err) { console.error('[syncToCloud] failed:', err); }
      });
    }, 3000);
  },
  // 从云端恢复数据（换设备登录时）
  restoreFromCloud: function() {
    var self = this;
    // 如果本地已有数据，不覆盖
    if (this.globalData.profile) return;
    wx.cloud.callFunction({
      name: 'syncUserData',
      data: { action: 'download' },
      success: function(res) {
        if (res.result && res.result.success && res.result.data) {
          var cloudData = res.result.data;
          if (cloudData.profile) {
            self.saveProfile(cloudData.profile);
            console.log('[restoreFromCloud] profile restored');
          }
          if (cloudData.stats) {
            self.updateStats(cloudData.stats);
            console.log('[restoreFromCloud] stats restored');
          }
        }
      },
      fail: function(err) { console.error('[restoreFromCloud] failed:', err); }
    });
  }
});
