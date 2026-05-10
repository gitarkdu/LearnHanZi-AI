const CACHE_PREFIX = 'hz_';
function set(key, data, expireSeconds = 0) {
  try {
    const fullKey = CACHE_PREFIX + key;
    wx.setStorageSync(fullKey, data);
    if (expireSeconds > 0) wx.setStorageSync(fullKey + '_expire', Date.now() + expireSeconds * 1000);
  } catch (e) { console.error('缓存写入失败:', key, e); }
}
function get(key, defaultValue = null) {
  try {
    const fullKey = CACHE_PREFIX + key;
    const expireTime = wx.getStorageSync(fullKey + '_expire');
    if (expireTime && Date.now() > expireTime) { remove(key); return defaultValue; }
    const data = wx.getStorageSync(fullKey);
    return data !== '' ? data : defaultValue;
  } catch (e) { return defaultValue; }
}
function remove(key) {
  try { wx.removeStorageSync(CACHE_PREFIX + key); wx.removeStorageSync(CACHE_PREFIX + key + '_expire'); } catch (e) {}
}
function clear() { try { wx.clearStorageSync(); } catch (e) {} }
module.exports = { set, get, remove, clear };
