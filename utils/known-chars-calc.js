/**
 * 爱宝贝 AI识字 - 识字量计算工具模块
 * 统一识字量计算逻辑，确保首页、个人中心、识字清单数据一致
 * 以 knownCharsList 为唯一数据源，按 字+读音 去重统计
 */

/**
 * 计算真实识字量
 * 直接使用 knownCharsList 的长度（已按字+拼音去重）
 * 
 * @returns {{ knownChars: number }}
 */
function calcKnownChars() {
  var knownList = [];
  try { knownList = wx.getStorageSync('knownCharsList') || []; } catch(e) {}

  return {
    knownChars: knownList.length
  };
}

module.exports = {
  calcKnownChars: calcKnownChars
};
