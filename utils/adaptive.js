function getDeviceInfo() {
  const sysInfo = wx.getSystemInfoSync();
  return {
    screenWidth: sysInfo.windowWidth, screenHeight: sysInfo.windowHeight,
    pixelRatio: sysInfo.pixelRatio,
    deviceType: sysInfo.windowWidth >= 600 ? 'tablet' : 'phone',
    orientation: sysInfo.windowWidth > sysInfo.windowHeight ? 'landscape' : 'portrait',
    rpxRatio: sysInfo.windowWidth / 750
  };
}
function getLayoutClass() {
  const info = getDeviceInfo();
  return `${info.deviceType}-${info.orientation}`;
}
function getGridColumns(scene) {
  const info = getDeviceInfo();
  const configs = {
    'assess-grid': { 'phone-portrait': 5, 'phone-landscape': 5, 'tablet-portrait': 5, 'tablet-landscape': 5 },
    'story-list': { 'phone-portrait': 1, 'phone-landscape': 2, 'tablet-portrait': 2, 'tablet-landscape': 3 },
    'char-cards': { 'phone-portrait': 2, 'phone-landscape': 3, 'tablet-portrait': 3, 'tablet-landscape': 4 },
    'medals-grid': { 'phone-portrait': 3, 'phone-landscape': 4, 'tablet-portrait': 4, 'tablet-landscape': 5 }
  };
  const layout = getLayoutClass();
  return (configs[scene] && configs[scene][layout]) || 2;
}
module.exports = { getDeviceInfo, getLayoutClass, getGridColumns };
