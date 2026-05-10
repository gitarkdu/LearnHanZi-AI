// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openId = wxContext.OPENID

  try {
    // 查询用户是否已存在
    const { data } = await db.collection('users').where({ _openid: openId }).get()

    if (data.length > 0) {
      // 已有用户，更新最后登录时间
      await db.collection('users').doc(data[0]._id).update({
        data: { lastLoginAt: db.serverDate() }
      })
      return { success: true, user: data[0], isNew: false }
    } else {
      // 新用户，创建记录
      const now = db.serverDate()
      const newUser = {
        _openid: openId,
        nickName: '微信用户',
        avatarUrl: '',
        children: [],  // 孩子档案列表
        createdAt: now,
        lastLoginAt: now
      }
      const res = await db.collection('users').add({ data: newUser })
      return { success: true, user: { ...newUser, _id: res._id }, isNew: true }
    }
  } catch (err) {
    return { success: false, error: err.message }
  }
}
