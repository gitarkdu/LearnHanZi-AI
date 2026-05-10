// 云函数：按等级删除绘本（临时使用，用完可删除）
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const { levels, batchSize = 20 } = event

  if (!levels || !Array.isArray(levels) || levels.length === 0) {
    return { code: -1, msg: '缺少 levels 参数，如 ["L4","L5","L6","L7","L8","L9","L10"]' }
  }

  let totalDeleted = 0
  const results = []

  for (let i = 0; i < levels.length; i++) {
    const level = levels[i]
    let deleted = 0
    let hasMore = true

    while (hasMore) {
      // 先查出符合条件的记录
      const { data } = await db.collection('stories')
        .where({ level: level })
        .limit(batchSize)
        .get()

      if (data.length === 0) {
        hasMore = false
        break
      }

      // 逐条删除
      for (let j = 0; j < data.length; j++) {
        try {
          await db.collection('stories').doc(data[j]._id).remove()
          deleted++
        } catch (err) {
          results.push({ level: level, storyId: data[j].storyId, error: err.message })
        }
      }

      // 如果查不到数据了就退出
      if (data.length < batchSize) {
        hasMore = false
      }
    }

    totalDeleted += deleted
    results.push({ level: level, deleted: deleted })
  }

  return {
    code: 0,
    data: {
      totalDeleted: totalDeleted,
      details: results
    }
  }
}
