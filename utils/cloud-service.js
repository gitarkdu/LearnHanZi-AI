var localStories = require('../data/mock-stories');
var CACHE_KEY = 'hz_cloudStories';

// L2的037~052用.jpg，其余用.png
function getImageExt(storyId) {
  if (!storyId) return '.png';
  var num = parseInt(storyId.replace(/\D/g, ''));
  if (storyId.indexOf('L2') !== -1 && num >= 37 && num <= 52) return '.jpg';
  return '.png';
}

/**
 * 分页获取绘本列表（云优先+本地兜底）
 * @param {Object} options
 * @param {string} options.level - 单个等级筛选，如 'L1'
 * @param {Array}  options.levels - 多等级筛选，如 ['L1','L2']
 * @param {string} options.category - 分类筛选，如 '自然'
 * @param {number} options.page - 页码，从1开始
 * @param {number} options.pageSize - 每页数量
 * @param {Array}  options.knownCharsList - 已知汉字列表（用于云端新字数计算）
 */
function getStoryListPaged(options) {
  options = options || {};
  var level = options.level || '';
  var levels = options.levels || [];
  var category = options.category || '';
  var page = options.page || 1;
  var pageSize = options.pageSize || 20;
  var knownCharsList = options.knownCharsList || [];

  // 云端参数：优先用 levels，否则用 level
  var cloudLevel = levels.length > 0 ? levels.join(',') : level;

  return new Promise(function(resolve) {
    if (!wx.cloud || !wx.cloud.callFunction) {
      return resolve(getLocalStoryList(options));
    }
    wx.cloud.callFunction({
      name: 'getStoryList',
      data: {
        level: cloudLevel,
        category: category || undefined,
        page: page,
        pageSize: pageSize,
        knownCharsList: knownCharsList
      }
    }).then(function(res) {
      if (res.result && res.result.code === 0) {
        resolve({ list: res.result.data.list, total: res.result.data.total });
      } else {
        resolve(getLocalStoryList(options));
      }
    }).catch(function() {
      resolve(getLocalStoryList(options));
    });
  });
}

function getStoryList(options) {
  options = options || {};
  var level = options.level || 'all';
  return new Promise(function(resolve) {
    if (!wx.cloud || !wx.cloud.callFunction) {
      return resolve(getLocalStoryList(options));
    }
    wx.cloud.callFunction({
      name: 'getStoryList',
      data: { level: level, page: options.page || 1, pageSize: options.pageSize || 78 }
    }).then(function(res) {
      if (res.result && res.result.code === 0) {
        resolve({ list: res.result.data.list, total: res.result.data.total });
      } else {
        resolve(getLocalStoryList(options));
      }
    }).catch(function() {
      resolve(getLocalStoryList(options));
    });
  });
}

function getStoryDetail(storyId) {
  return new Promise(function(resolve) {
    if (!wx.cloud || !wx.cloud.callFunction) {
      return resolve(getLocalStoryDetail(storyId));
    }
    wx.cloud.callFunction({
      name: 'getStoryDetail',
      data: { storyId: storyId }
    }).then(function(res) {
      if (res.result && res.result.code === 0) {
        // 云端返回的 imageUrl 映射为 illustration（与wxml模板一致）
        var data = res.result.data;
        data.id = data.storyId || data.id;  // 兼容 id 和 storyId
        if (data.pages) {
          for (var i = 0; i < data.pages.length; i++) {
            data.pages[i].illustration = data.pages[i].imageUrl || '';
          }
        }
        resolve(data);
      } else {
        resolve(getLocalStoryDetail(storyId));
      }
    }).catch(function() {
      resolve(getLocalStoryDetail(storyId));
    });
  });
}

/**
 * 获取全部绘本（兼容现有调用，内部循环分页获取）
 */
function getAllStories() {
  var allList = [];
  var currentPage = 1;
  var pageSize = 100;

  function fetchPage() {
    return getStoryListPaged({ page: currentPage, pageSize: pageSize }).then(function(res) {
      allList = allList.concat(res.list);
      if (res.list.length >= pageSize && allList.length < res.total) {
        currentPage++;
        return fetchPage();
      }
      return allList;
    });
  }

  return fetchPage();
}

/**
 * 本地绘本列表筛选（支持 level/levels/category）
 */
function getLocalStoryList(options) {
  options = options || {};
  var level = options.level || 'all';
  var levels = options.levels || [];
  var category = options.category || '';
  var list = localStories;

  // 等级筛选
  if (level !== 'all') {
    list = list.filter(function(s) { return s.level === level; });
  }
  if (levels.length > 0) {
    list = list.filter(function(s) { return levels.indexOf(s.level) !== -1; });
  }

  // 分类筛选
  if (category) {
    list = list.filter(function(s) { return s.category === category; });
  }

  return { list: list, total: list.length };
}

/**
 * 本地绘本详情（适配新数据结构）
 * - 新数据没有 highlightChars，不再需要推导 illustration 路径
 * - 直接返回 pages 中的 pageNum 和 text
 * - 新增返回 category、charList 字段
 * - 向后兼容：旧数据（有 highlightChars）仍正常工作
 */
function getLocalStoryDetail(storyId) {
  for (var i = 0; i < localStories.length; i++) {
    if (localStories[i].id === storyId || localStories[i].storyId === storyId) {
      var s = localStories[i];
      // 判断是否为新数据结构（有 illustration 字段或没有 highlightChars）
      var isNewFormat = !s.pages[0] || !s.pages[0].highlightChars;
      var pages;

      if (isNewFormat) {
        // 新数据结构：直接返回 pageNum、text、illustration
        pages = s.pages.map(function(p) {
          return {
            pageNum: p.pageNum,
            text: p.text,
            illustration: p.illustration || p.imageUrl || ''
          };
        });
      } else {
        // 旧数据结构：根据 cover 路径推导每页的 illustration 路径
        var ext = getImageExt(storyId);
        var baseCover = s.cover || '';
        pages = s.pages.map(function(p) {
          return {
            pageNum: p.pageNum,
            text: p.text,
            highlightChars: p.highlightChars || [],
            illustration: baseCover.replace(/p1\.\w+$/, 'p' + p.pageNum + ext)
          };
        });
      }

      return {
        id: s.storyId || s.id,
        storyId: s.storyId || s.id,
        title: s.title,
        level: s.level,
        levelName: s.levelName,
        stars: s.stars,
        theme: s.theme || '',
        category: s.category || '',
        charList: s.charList || [],
        newChars: s.newChars || [],
        totalChars: s.totalChars || 0,
        readTime: s.readTime || 0,
        cover: s.cover || '',
        pages: pages
      };
    }
  }
  return null;
}

module.exports = {
  getStoryList: getStoryList,
  getStoryListPaged: getStoryListPaged,
  getStoryDetail: getStoryDetail,
  getAllStories: getAllStories
};
