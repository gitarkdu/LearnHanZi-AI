// 云函数：批量导入绘本（V0.93 架构）
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { stories, batchIndex = 0, batchSize = 20 } = event

  if (!stories || !Array.isArray(stories) || stories.length === 0) {
    return { code: -1, msg: '缺少 stories 数组参数' }
  }

  // 限制每批最多 20 条
  const maxBatch = Math.min(stories.length, batchSize, 20)
  const batch = stories.slice(0, maxBatch)
  const now = new Date().toISOString()

  const results = []

  for (let i = 0; i < batch.length; i++) {
    const story = batch[i]
    try {
      // 补充时间戳
      const record = {
        ...story,
        createdAt: story.createdAt || now,
        updatedAt: story.updatedAt || now,
        readCount: story.readCount || 0,
        likeCount: story.likeCount || 0
      }

      const res = await db.collection('stories').add({ data: record })

      results.push({
        index: batchIndex * batchSize + i,
        storyId: story.storyId || story.id,
        success: true,
        _id: res._id
      })
    } catch (err) {
      console.error('[importStories] 导入失败:', story.storyId || story.id, err)
      results.push({
        index: batchIndex * batchSize + i,
        storyId: story.storyId || story.id,
        success: false,
        error: err.message || String(err)
      })
    }
  }

  const successCount = results.filter(function (r) { return r.success }).length
  const failCount = results.length - successCount

  return {
    code: 0,
    data: {
      batchIndex: batchIndex,
      totalInBatch: batch.length,
      successCount: successCount,
      failCount: failCount,
      results: results
    }
  }
}
