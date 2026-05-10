// 云函数：获取绘本列表（V0.93 架构）
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const {
    level,
    category,
    levels,
    knownCharsList,
    page = 1,
    pageSize = 20
  } = event
  const skip = (page - 1) * pageSize

  // 构建查询条件
  let whereCondition = {}

  // 单等级筛选（兼容旧参数）
  if (level && level !== 'all') {
    whereCondition.level = level
  }

  // 多等级数组筛选（优先于单等级）
  if (levels && Array.isArray(levels) && levels.length > 0) {
    whereCondition.level = _.in(levels)
  }

  // category 筛选
  if (category && category !== 'all') {
    whereCondition.category = category
  }

  const { total } = await db.collection('stories').where(whereCondition).count()
  const list = await db.collection('stories')
    .where(whereCondition)
    .orderBy('level', 'asc')
    .orderBy('storyId', 'asc')
    .skip(skip)
    .limit(pageSize)
    .get()

  // 批量转换封面 fileID 为 HTTPS 临时链接
  var coverFileIds = []
  for (var i = 0; i < list.data.length; i++) {
    if (list.data[i].coverFileId) {
      coverFileIds.push(list.data[i].coverFileId)
    }
  }

  var coverUrlMap = {}
  if (coverFileIds.length > 0) {
    try {
      // 分批转换，每批50个
      for (var b = 0; b < coverFileIds.length; b += 50) {
        var batch = coverFileIds.slice(b, b + 50)
        var urlResult = await cloud.getTempFileURL({ fileList: batch })
        if (urlResult.fileList) {
          for (var j = 0; j < urlResult.fileList.length; j++) {
            var item = urlResult.fileList[j]
            if (item.tempFileURL) {
              coverUrlMap[item.fileID] = item.tempFileURL
            }
          }
        }
      }
    } catch (e) {
      console.error('getTempFileURL error:', e)
    }
  }

  // 构建已知字符集合（用于计算 newCharsCount）
  var knownCharsSet = null
  if (knownCharsList && Array.isArray(knownCharsList) && knownCharsList.length > 0) {
    knownCharsSet = new Set(knownCharsList)
  }

  // 将 HTTPS 链接写入每条记录的 cover 字段，并附加新字段
  var result = list.data.map(function (story) {
    story.id = story.storyId
    story.cover = coverUrlMap[story.coverFileId] || ''

    // 计算新字数量：charList 中不在 knownCharsList 中的字符数
    if (knownCharsSet && Array.isArray(story.charList) && story.charList.length > 0) {
      var newCharsCount = 0
      for (var c = 0; c < story.charList.length; c++) {
        if (!knownCharsSet.has(story.charList[c])) {
          newCharsCount++
        }
      }
      story.newCharsCount = newCharsCount
    }

    return story
  })

  return {
    code: 0,
    data: {
      list: result,
      total: total,
      page: page,
      pageSize: pageSize,
      totalPages: Math.ceil(total / pageSize)
    }
  }
}
