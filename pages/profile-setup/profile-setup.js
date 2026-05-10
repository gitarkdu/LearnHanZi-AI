const app = getApp();
var tts = require('../../utils/tts');

Page({
  data: {
    loginStatus: 'loading', // loading / success / fail
    avatarList: ['👦','👧','🧒','👶','🐵','🐱','🦊','🐰','🦁','🐯','🐼','🐸'],
    selectedAvatar: '👦',
    nickname: '',
    gender: 'boy',
    birthday: '',
    today: '',
    // TTS设置
    voiceTypes: [
      { value: 'child', name: '童声', icon: '👶' },
      { value: 'female', name: '女声', icon: '👩' },
      { value: 'male', name: '男声', icon: '👨' }
    ],
    voiceType: 'child',
    ttsSpeed: 0,
    ttsPitch: 0
  },

  onLoad() {
    var t = new Date();
    this.setData({
      today: t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0')
    });
    // 监听登录状态
    this.checkLoginStatus();
  },

  checkLoginStatus() {
    var self = this;
    // 等待 app.js 的 cloudLogin 完成
    var timer = setInterval(function() {
      if (app.globalData.openId) {
        clearInterval(timer);
        self.setData({ loginStatus: 'success' });
      }
    }, 500);
    // 5秒超时
    setTimeout(function() {
      clearInterval(timer);
      if (self.data.loginStatus === 'loading') {
        self.setData({ loginStatus: app.globalData.openId ? 'success' : 'fail' });
      }
    }, 5000);
  },

  selectAvatar(e) { this.setData({ selectedAvatar: e.currentTarget.dataset.avatar }); },
  onNicknameInput(e) { this.setData({ nickname: e.detail.value }); },
  selectGender(e) { this.setData({ gender: e.currentTarget.dataset.gender }); },
  onBirthdayChange(e) { this.setData({ birthday: e.detail.value }); },

  selectVoiceType(e) {
    this.setData({ voiceType: e.currentTarget.dataset.voice });
  },

  onSpeedChange(e) {
    this.setData({ ttsSpeed: e.detail.value });
  },

  onPitchChange(e) {
    this.setData({ ttsPitch: e.detail.value });
  },

  previewVoice() {
    var sampleTexts = {
      child: '你好呀，我是小助手，今天我们一起学识字吧！',
      female: '你好，欢迎来到识字乐园，让我们一起开始学习吧。',
      male: '你好，我是学习伙伴，今天要认识的汉字很有趣哦。'
    };
    tts.speak(sampleTexts[this.data.voiceType] || sampleTexts.child, {
      speed: this.data.ttsSpeed,
      pitch: this.data.ttsPitch,
      voice: this.data.voiceType
    });
  },

  saveProfile() {
    if (!this.data.nickname.trim()) {
      wx.showToast({ title: '请输入昵称', icon: 'none' });
      return;
    }
    tts.stopSpeak();
    var profile = {
      avatar: this.data.selectedAvatar,
      nickname: this.data.nickname.trim(),
      gender: this.data.gender,
      birthday: this.data.birthday,
      voiceType: this.data.voiceType,
      ttsSpeed: this.data.ttsSpeed,
      ttsPitch: this.data.ttsPitch,
      createdAt: Date.now()
    };
    app.saveProfile(profile);
    // 同步到云端
    if (app.globalData.openId) {
      wx.cloud.callFunction({
        name: 'syncUserData',
        data: { action: 'upload', data: { profile: profile } },
        fail: function(err) { console.error('[syncUserData] failed:', err); }
      });
    }
    wx.reLaunch({ url: '/pages/home/home' });
  }
});
