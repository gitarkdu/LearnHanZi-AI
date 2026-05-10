const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openId = wxContext.OPENID
  const { action, data } = event  // action: 'upload' | 'download'

  try {
    if (action === 'upload') {
      // 上传/更新用户数据
      const { data: existing } = await db.collection('userProgress').where({ _openid: openId }).get()
      if (existing.length > 0) {
        await db.collection('userProgress').doc(existing[0]._id).update({
          data: { ...data, updatedAt: db.serverDate() }
        })
      } else {
        await db.collection('userProgress').add({
          data: { _openid: openId, ...data, createdAt: db.serverDate(), updatedAt: db.serverDate() }
        })
      }
      return { success: true }
    } else if (action === 'download') {
      // 拉取云端数据
      const { data } = await db.collection('userProgress').where({ _openid: openId }).get()
      if (data.length > 0) {
        return { success: true, data: data[0] }
      }
      return { success: true, data: null }
    }
    return { success: false, error: 'invalid action' }
  } catch (err) {
    return { success: false, error: err.message }
  }
}
