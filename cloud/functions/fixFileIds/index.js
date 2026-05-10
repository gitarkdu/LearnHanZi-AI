// 一次性云函数：探测云存储中图片的真实fileID格式
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  var results = { test1: '', test2: '', test3: '', uploadTest: '' }

  // 方法1: 上传一个测试文件来获取真实fileID格式
  try {
    var uploadResult = await cloud.uploadFile({
      cloudPath: 'stories/_test_probe.txt',
      fileContent: Buffer.from('format probe')
    })
    results.uploadTest = uploadResult.fileID
    // 清理
    try { await cloud.deleteFile({ fileList: [uploadResult.fileID] }) } catch(e) {}
  } catch (err) {
    results.uploadTestError = err.message
  }

  // 方法2: 用数据库中已有的coverFileId尝试getTempFileURL
  try {
    var snap = await db.collection('stories').limit(1).get()
    if (snap.data && snap.data.length > 0) {
      var sample = snap.data[0]
      results.dbSample = {
        storyId: sample.storyId,
        coverFileId: sample.coverFileId,
        firstImageFileId: sample.pages && sample.pages[0] ? sample.pages[0].imageFileId : ''
      }
      // 尝试获取临时链接
      var fileIds = [sample.coverFileId]
      if (sample.pages && sample.pages[0] && sample.pages[0].imageFileId) {
        fileIds.push(sample.pages[0].imageFileId)
      }
      var urlResult = await cloud.getTempFileURL({ fileList: fileIds })
      results.urlResult = urlResult.fileList.map(function(f) {
        return { fileID: f.fileID, status: f.status, tempFileURL: f.tempFileURL || '', errMsg: f.errMsg || '' }
      })
    }
  } catch (err) {
    results.dbTestError = err.message
  }

  return results
}
