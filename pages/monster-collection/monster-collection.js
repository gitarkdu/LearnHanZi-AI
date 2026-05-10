const cache = require('../../utils/cache');
const ALL_MONSTERS = [{ name: '小火龙', icon: '🐉' }, { name: '蓝精灵', icon: '👻' }, { name: '粉嘟嘟', icon: '🐷' }, { name: '绿芽芽', icon: '🦎' }, { name: '金闪闪', icon: '⭐' }, { name: '紫水晶', icon: '💎' }, { name: '橙果果', icon: '🦊' }, { name: '彩虹鱼', icon: '🐠' }];
Page({
  data: { monsters: [], collectedCount: 0, totalCount: ALL_MONSTERS.length },
  onLoad() { const c = cache.get('collectedMonsters', []); this.setData({ monsters: ALL_MONSTERS.map((m, i) => ({ ...m, collected: c.includes(i), date: c.includes(i) ? '2026-04-14' : '' })), collectedCount: c.length }); }
});