const audioPool = {};
function playSound(type) {
  if (type === 'correct') wx.vibrateShort({ type: 'medium' });
  else if (type === 'wrong') wx.vibrateShort({ type: 'heavy' });
  else wx.vibrateShort({ type: 'light' });
}
module.exports = { playSound };
