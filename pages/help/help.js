Page({
  data: {
    sections: [
      {
        title: '🚀 快速开始',
        icon: '🚀',
        items: [
          { text: '首次使用，点击首页「识字测评」了解宝宝当前识字量', emoji: '📊' },
          { text: '根据测评结果，系统会智能推荐适合的绘本和古诗', emoji: '🤖' },
          { text: '每本绘本分三步：阅读 → 识字 → 闯关', emoji: '📖' },
          { text: '闯关答对会自动标记为"已认识"，答错会加入复习', emoji: '✅' }
        ]
      },
      {
        title: '📚 绘本阅读',
        icon: '📚',
        items: [
          { text: '点击底部「绘本」标签进入绘本列表', emoji: '📖' },
          { text: '根据识字量推荐绘本，也可按分类下拉选择等级浏览', emoji: '🔍' },
          { text: '绘本分11个等级：L0认物级 → L10大师级，循序渐进', emoji: '📈' },
          { text: '翻页时自动朗读，点击🔊可重复朗读', emoji: '🔊' },
          { text: '蓝色字 = 已认识，红色下划线字 = 生字，点击可查看详情', emoji: '🔤' },
          { text: '识字页翻转字卡学习拼音和组词', emoji: '🃏' },
          { text: '闯关答对自动标记已认识，完成获得星星奖励', emoji: '⭐' }
        ]
      },
      {
        title: '🏮 古诗学习',
        icon: '🏮',
        items: [
          { text: '点击底部「古诗」标签进入古诗列表', emoji: '🏮' },
          { text: '古诗分三步：读诗 → 识字 → 闯关', emoji: '📝' },
          { text: '读诗页点击任意汉字可发音，长按查看详情', emoji: '👆' },
          { text: '闯关为诗句填空题，听语音选正确的字', emoji: '🧩' },
          { text: '全部认识后进入「玩诗」模式，轻松复习', emoji: '🎵' }
        ]
      },
      {
        title: '🔤 多音字学习',
        icon: '🔤',
        items: [
          { text: '点击底部「多音字」标签进入多音字列表', emoji: '🔤' },
          { text: '每个多音字配有趣味绘本故事，在故事中学习不同读音', emoji: '📖' },
          { text: '朗读时，含多音字的词语会高亮提醒注意发音', emoji: '✨' },
          { text: '读音卡片展示每个读音的含义、组词和例句', emoji: '🃏' },
          { text: '辨音闯关：听句子选正确读音，巩固多音字学习', emoji: '🧩' }
        ]
      },
      {
        title: '📊 识字测评',
        icon: '📊',
        items: [
          { text: '点击首页「识字测评」开始测试', emoji: '📝' },
          { text: '选择宝宝年级，系统会列出该年级全部汉字', emoji: '📋' },
          { text: '逐个勾选宝宝已认识的字，支持按拼音/笔画浏览', emoji: '✅' },
          { text: '全部勾选完成后生成测评报告，智能推荐合适内容', emoji: '🤖' },
          { text: '建议每1-2个月重新测评一次', emoji: '📅' }
        ]
      },
      {
        title: '👾 打打小怪兽',
        icon: '👾',
        items: [
          { text: '系统根据遗忘曲线自动安排"小怪兽"来挑战你', emoji: '🧠' },
          { text: '首页出现小怪兽提醒时点击进入', emoji: '⏰' },
          { text: '打败小怪兽（答对）巩固记忆，打不过（答错）它还会再来', emoji: '🔁' },
          { text: '每天花3-5分钟打怪兽，识字量稳步提升', emoji: '⏱️' }
        ]
      },
      {
        title: '🏆 个人中心',
        icon: '🏆',
        items: [
          { text: '点击底部「我的」标签进入个人中心', emoji: '👤' },
          { text: '查看学习数据、识字进度、勋章墙', emoji: '📈' },
          { text: '可修改宝宝档案（姓名、年级、生日）', emoji: '✏️' },
          { text: '声音设置：可选童声、女声、男声，调节语速和语调', emoji: '🔊' },
          { text: '支持导出评测报告，记录学习成果', emoji: '📄' }
        ]
      },
      {
        title: '💡 小贴士',
        icon: '💡',
        items: [
          { text: '每天坚持15-20分钟，效果最好', emoji: '⏰' },
          { text: '0基础宝宝从L0认物级开始，循序渐进', emoji: '👶' },
          { text: '闯关答错不要紧，系统会安排复习加深记忆', emoji: '💪' },
          { text: '家长可陪伴学习，点击汉字教宝宝认读', emoji: '👨‍👩‍👧' }
        ]
      }
    ],
    expandedIndex: -1
  },
  toggleSection: function(e) {
    var idx = e.currentTarget.dataset.index;
    this.setData({ expandedIndex: this.data.expandedIndex === idx ? -1 : idx });
  },
  goBack: function() {
    wx.navigateBack();
  }
});
