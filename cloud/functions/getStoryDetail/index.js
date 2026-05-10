// 云函数：获取绘本详情（V0.93 架构）
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const { storyId } = event

  console.log('[getStoryDetail] storyId:', storyId)

  if (!storyId) {
    return { code: -1, msg: '缺少storyId参数' }
  }

  try {
    // 先查总数，确认数据库可访问
    const countResult = await db.collection('stories').count()
    console.log('[getStoryDetail] stories count:', countResult.total)

    // 查询指定绘本
    const { data } = await db.collection('stories').where({ storyId: storyId }).get()
    console.log('[getStoryDetail] query result length:', data ? data.length : 0)

    if (!data || data.length === 0) {
      // 尝试用 id 字段查（兼容）
      const { data: data2 } = await db.collection('stories').where({ id: storyId }).get()
      console.log('[getStoryDetail] fallback query by id, length:', data2 ? data2.length : 0)
      if (!data2 || data2.length === 0) {
        return { code: -1, msg: '绘本不存在', storyId: storyId, dbCount: countResult.total }
      }
      return await buildResponse(data2[0])
    }

    return await buildResponse(data[0])
  } catch (err) {
    console.error('[getStoryDetail] error:', err)
    return { code: -2, msg: '数据库查询失败: ' + err.message }
  }
}

async function buildResponse(story) {
  // 为每页图片生成临时下载链接
  const pagesWithUrls = []
  for (let i = 0; i < story.pages.length; i++) {
    const page = story.pages[i]
    let imageUrl = ''
    if (page.imageFileId) {
      try {
        const result = await cloud.getTempFileURL({
          fileList: [page.imageFileId]
        })
        imageUrl = result.fileList[0].tempFileURL
      } catch (e) {
        imageUrl = page.imageFileId
      }
    }
    // V0.93: 不再返回 highlightChars 字段（新版数据结构已删除）
    pagesWithUrls.push({
      pageNum: page.pageNum,
      text: page.text,
      imageUrl: imageUrl,
      imageFileId: page.imageFileId || '',
      charPinyinMap: page.charPinyinMap || {}
    })
  }

  // 封面图
  let coverUrl = ''
  if (story.coverFileId) {
    try {
      const result = await cloud.getTempFileURL({
        fileList: [story.coverFileId]
      })
      coverUrl = result.fileList[0].tempFileURL
    } catch (e) {
      coverUrl = story.coverFileId
    }
  }

  return {
    code: 0,
    data: {
      id: story.storyId || story.id,
      storyId: story.storyId || story.id,
      title: story.title,
      level: story.level,
      levelName: story.levelName,
      category: story.category || '',
      tags: story.tags || [],
      stars: story.stars || 0,
      theme: story.theme || '',
      newChars: story.newChars || [],
      newCharsHint: story.newCharsHint || [],
      charList: story.charList || [],
      totalChars: story.totalChars || 0,
      readTime: story.readTime || 0,
      readCount: story.readCount || 0,
      likeCount: story.likeCount || 0,
      cover: coverUrl,
      coverFileId: story.coverFileId || '',
      pages: pagesWithUrls
    }
  }
}
