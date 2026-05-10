/**
 * 爱宝贝 AI识字 - TTS语音合成模块
 * 使用腾讯云TTS（通过云函数调用）
 *
 * 支持参数：
 *   - voice: 声音类型 'child'(童声) | 'female'(女声) | 'male'(男声)，默认 'child'
 *   - speed: 语速 -2~2，默认 0（0=正常，-2=最慢，2=最快）
 *   - pitch: 语调 -2~2，默认 0（0=正常，-2=最低，2=最高）
 *
 * 腾讯云TTS声音类型映射：
 *   child  → 107 (智娇，甜美女声，接近童声)
 *   female → 105 (智芸，温柔女声)
 *   male   → 101 (智瑜，标准男声)
 *
 * 配置说明：
 *   本模块通过调用云函数 'tts' 来使用腾讯云TTS服务。
 *   请先在 cloud/functions/tts/index.js 中配置腾讯云密钥。
 *   详见该文件顶部的配置说明注释。
 */

var innerAudioContext = null;
var highlightTimer = null;

// 声音类型说明
var VOICE_MAP = {
  child:  { voiceType: 107, name: '童声（智娇）', desc: '甜美女声，接近童声' },
  female: { voiceType: 105, name: '女声（智芸）', desc: '温柔女声' },
  male:   { voiceType: 101, name: '男声（智瑜）', desc: '标准男声' }
};

/**
 * 从 profile 获取 TTS 默认设置
 */
function _getProfileSettings() {
  try {
    var app = getApp();
    var p = app.globalData.profile || {};
    return {
      voice: p.voiceType || 'child',
      speed: p.ttsSpeed != null ? p.ttsSpeed : 0,
      pitch: p.ttsPitch != null ? p.ttsPitch : 0
    };
  } catch (e) {
    return { voice: 'child', speed: 0, pitch: 0 };
  }
}

/**
 * 合并 TTS 参数：调用者传入 > profile 默认
 */
function _mergeOptions(options) {
  var profile = _getProfileSettings();
  return {
    voice: options.voice || profile.voice || 'child',
    speed: options.speed != null ? options.speed : profile.speed,
    pitch: options.pitch != null ? options.pitch : profile.pitch
  };
}

/**
 * 将 base64 音频写入临时文件并播放
 * @returns {object} { stop: function, getAudioContext: function }
 */
function _playBase64Audio(base64, onComplete, onError) {
  // 先停止之前的播放
  stopSpeak();

  var fs = wx.getFileSystemManager();
  var tempPath = wx.env.USER_DATA_PATH + '/tts_' + Date.now() + '.mp3';

  fs.writeFile({
    filePath: tempPath,
    data: base64,
    encoding: 'base64',
    success: function() {
      innerAudioContext = wx.createInnerAudioContext();
      innerAudioContext.src = tempPath;
      innerAudioContext.obeyMuteSwitch = false;

      innerAudioContext.onPlay(function() {
        console.log('[TTS] 开始播放');
      });

      innerAudioContext.onEnded(function() {
        console.log('[TTS] 播放完成');
        _cleanup(tempPath);
        if (onComplete) onComplete();
      });

      innerAudioContext.onError(function(err) {
        console.error('[TTS] 播放出错:', err);
        _cleanup(tempPath);
        if (onError) onError(err);
        else if (onComplete) onComplete();
      });

      innerAudioContext.play();
    },
    fail: function(err) {
      console.error('[TTS] 写入临时文件失败:', err);
      if (onError) onError(err);
      else if (onComplete) onComplete();
    }
  });
}

function _cleanup(filePath) {
  try {
    var fs = wx.getFileSystemManager();
    fs.unlinkSync(filePath);
  } catch (e) {
    // 忽略清理错误
  }
}

/**
 * 文本转语音朗读
 * @param {string} text - 要朗读的文本（最长150字）
 * @param {object} options - 可选参数
 *   - speed {number} 语速 -2~2，默认0
 *   - pitch {number} 语调 -2~2，默认0
 *   - voice {string} 声音类型 'child'|'female'|'male'，默认 'child'
 *   - onComplete {function} 朗读完成回调
 *   - onError {function} 错误回调
 */
function speak(text, options) {
  options = options || {};
  var opts = _mergeOptions(options);
  var onComplete = options.onComplete;
  var onError = options.onError;

  if (!text || !text.trim()) {
    console.log('[TTS] 空文本，跳过朗读');
    if (onComplete) onComplete();
    return;
  }

  // 截断超长文本（腾讯云TTS限制150字）
  if (text.length > 150) {
    text = text.substring(0, 150);
    console.log('[TTS] 文本超过150字，已截断');
  }

  console.log('[TTS] 合成请求 voice=' + opts.voice + ' speed=' + opts.speed + ' pitch=' + opts.pitch + ':', text.substring(0, 30));

  // 调用云函数
  wx.cloud.callFunction({
    name: 'tts',
    data: {
      text: text,
      voiceType: opts.voice,
      speed: opts.speed,
      pitch: opts.pitch
    },
    success: function(res) {
      if (res.result && res.result.code === 0 && res.result.audioBase64) {
        console.log('[TTS] 合成成功');
        _playBase64Audio(res.result.audioBase64, onComplete, onError);
      } else {
        var errMsg = (res.result && res.result.msg) || '未知错误';
        console.error('[TTS] 合成失败:', errMsg);
        if (onError) onError({ message: errMsg });
        else if (onComplete) onComplete();
      }
    },
    fail: function(err) {
      console.error('[TTS] 云函数调用失败:', err);
      if (onError) onError(err);
      else if (onComplete) onComplete();
    }
  });
}

/**
 * 停止朗读
 */
function stopSpeak() {
  if (innerAudioContext) {
    try {
      innerAudioContext.stop();
      innerAudioContext.destroy();
    } catch (e) {
      // 忽略销毁错误
    }
    innerAudioContext = null;
  }
}

/**
 * 朗读单个汉字（语速较慢，适合识字场景）
 * 格式统一为："组词的字，字"（如"小鸟的鸟，鸟"）
 * 支持pinyin参数：根据拼音从chars.js查找对应读音的组词，确保多音字发音正确
 * @param {string} char - 单个汉字
 * @param {object} options - 可选参数（speed/pitch/voice/word/pinyin）
 */
function speakChar(char, options) {
  if (!char) return;
  var opts = options || {};
  try {
    var charData = require('../data/chars.js');
    var word = '';
    // 最高优先级：如果有拼音标注，从chars.js中查找该读音对应的组词
    if (opts.pinyin) {
      word = _findWordByPinyin(char, opts.pinyin, charData);
      console.log('[speakChar] pinyin=' + opts.pinyin + ' -> word=' + word);
    }
    // 其次：用上下文词在chars.js中查找匹配的组词
    if (!word && opts.word) {
      word = _findWordByContext(char, opts.word, charData);
    }
    // 兜底：用chars.js默认组词
    if (!word) {
      var info = charData.getCharInfo(char);
      if (info && info.words && info.words.length > 0) {
        word = info.words[0];
      }
    }
    if (word) {
      // 多音字（有拼音标注）只读"组词的字"，避免末尾单字被TTS读错
      // 非多音字读"组词的字，字"
      var text = word + '的' + char;
      if (!opts.pinyin) {
        text = text + '，' + char;
      }
      speak(text, {
        speed: opts.speed != null ? opts.speed : -1,
        pitch: opts.pitch,
        voice: opts.voice
      });
      return;
    }
  } catch (e) {
    // chars.js加载失败时降级为单字发音
  }
  speak(char, {
    speed: opts.speed != null ? opts.speed : -1,
    pitch: opts.pitch,
    voice: opts.voice
  });
}

/**
 * 根据拼音从chars.js中查找对应读音的组词
 * @param {string} char - 汉字
 * @param {string} pinyin - 目标拼音（不带声调）
 * @param {object} charData - chars.js模块
 * @returns {string} 组词，未找到返回空字符串
 */
function _findWordByPinyin(char, pinyin, charData) {
  var allChars = charData.getAllChars ? charData.getAllChars() : [];

  // 第一轮：精确匹配拼音（带声调）
  for (var i = 0; i < allChars.length; i++) {
    var c = allChars[i];
    if (c.char === char && c.words && c.words.length > 0) {
      if (c.pinyin === pinyin) {
        return c.words[0];
      }
    }
  }

  // 第二轮：忽略声调匹配
  var pyBase = _removeTone(pinyin);
  for (var i = 0; i < allChars.length; i++) {
    var c = allChars[i];
    if (c.char === char && c.words && c.words.length > 0) {
      var cPyBase = _removeTone(c.pinyin || '');
      if (cPyBase === pyBase) {
        return c.words[0];
      }
    }
  }
  return '';
}

function _removeTone(str) {
  return str.replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, function(m) {
    var map = {'ā':'a','á':'a','ǎ':'a','à':'a','ē':'e','é':'e','ě':'e','è':'e',
               'ī':'i','í':'i','ǐ':'i','ì':'i','ō':'o','ó':'o','ǒ':'o','ò':'o',
               'ū':'u','ú':'u','ǔ':'u','ù':'u','ǖ':'v','ǘ':'v','ǚ':'v','ǜ':'v'};
    return map[m] || m;
  });
}

/**
 * 根据上下文词从chars.js中查找匹配的组词
 * 例如：上下文词"还有"，在chars.js中找到"还有"这个word对应的条目，返回该条目的第一个word
 * 这样TTS会读"还有的还，还"，通过"还有"这个词的语境来确定"还"读hái
 * @param {string} char - 汉字
 * @param {string} contextWord - 上下文词（如"还有"、"得好"）
 * @param {object} charData - chars.js模块
 * @returns {string} 组词，未找到返回上下文词本身
 */
function _findWordByContext(char, contextWord, charData) {
  if (!contextWord) return '';
  var allChars = charData.getAllChars ? charData.getAllChars() : [];
  for (var i = 0; i < allChars.length; i++) {
    var c = allChars[i];
    if (c.char === char && c.words && c.words.length > 0) {
      // 检查该条目的words中是否有与上下文词匹配的
      for (var j = 0; j < c.words.length; j++) {
        // 上下文词包含该word，或该word包含上下文词
        if (contextWord.indexOf(c.words[j]) >= 0 || c.words[j].indexOf(contextWord) >= 0) {
          return c.words[j];
        }
      }
    }
  }
  // 没有匹配到chars.js中的任何word，返回空字符串，让兜底逻辑使用chars.js默认组词
  return '';
}

/**
 * 朗读文本（正常语速）
 * @param {string} text - 要朗读的文本
 * @param {function} onComplete - 完成回调
 * @param {object} options - 可选参数（speed/pitch/voice）
 */
function speakText(text, onComplete, options) {
  speak(text, {
    speed: options && options.speed != null ? options.speed : 0,
    pitch: options && options.pitch != null ? options.pitch : 0,
    voice: options && options.voice ? options.voice : undefined,
    onComplete: onComplete
  });
}

module.exports = {
  speak: speak,
  stopSpeak: stopSpeak,
  speakChar: speakChar,
  speakText: speakText,
  speakWithHighlight: speakWithHighlight,
  VOICE_MAP: VOICE_MAP
};

/**
 * 逐句高亮朗读（方案C改进版：按标点分句，逐句高亮）
 * TTS整段合成（发音完全正确），通过音频时长估算逐句高亮节奏
 *
 * @param {string} text - 要朗读的文本
 * @param {object} options - 参数
 *   - onHighlight {function(startIdx, endIdx)} 当前高亮句子范围回调（-1,-1表示清除高亮）
 *   - onStart {function()} 开始朗读回调
 *   - onComplete {function()} 全部朗读完成回调
 *   - onError {function(err)} 错误回调
 *   - speed/pitch/voice - TTS参数
 * @returns {function} 停止函数
 */
function speakWithHighlight(text, options) {
  options = options || {};
  var onHighlight = options.onHighlight;
  var onStart = options.onStart;
  var onComplete = options.onComplete;
  var onError = options.onError;

  if (!text || !text.trim()) {
    if (onComplete) onComplete();
    return function() {};
  }

  if (onStart) onStart();

  var stopped = false;
  stopped_global = false;

  // 按标点符号分句
  var sentences = _splitSentences(text);

  // 清理函数
  function cleanup() {
    stopped = true;
    stopped_global = true;
    if (highlightTimer) {
      clearTimeout(highlightTimer);
      highlightTimer = null;
    }
  }

  // 调用TTS合成
  var opts = _mergeOptions(options);
  var truncated = text.length > 150 ? text.substring(0, 150) : text;

  wx.cloud.callFunction({
    name: 'tts',
    data: {
      text: truncated,
      voiceType: opts.voice,
      speed: opts.speed,
      pitch: opts.pitch
    },
    success: function(res) {
      if (stopped) return;
      if (res.result && res.result.code === 0 && res.result.audioBase64) {
        stopSpeak();
        var fs = wx.getFileSystemManager();
        var tempPath = wx.env.USER_DATA_PATH + '/tts_' + Date.now() + '.mp3';

        fs.writeFile({
          filePath: tempPath,
          data: res.result.audioBase64,
          encoding: 'base64',
          success: function() {
            if (stopped) return;
            innerAudioContext = wx.createInnerAudioContext();
            innerAudioContext.src = tempPath;
            innerAudioContext.obeyMuteSwitch = false;

            innerAudioContext.onPlay(function() {
              if (stopped) return;
              console.log('[TTS Highlight] 开始播放，共' + sentences.length + '句');

              // 多次尝试获取duration（最多等1秒）
              var attempts = 0;
              var maxAttempts = 10;
              var checkDuration = function() {
                if (stopped) return;
                attempts++;
                var dur = innerAudioContext.duration;
                if (dur && dur > 0 && isFinite(dur)) {
                  _startSentenceHighlightTimer(dur, sentences, onHighlight);
                } else if (attempts < maxAttempts) {
                  setTimeout(checkDuration, 100);
                } else {
                  // duration始终不可用，用估算时长（考虑语速）
                  var totalHanzi = 0;
                  for (var i = 0; i < sentences.length; i++) {
                    totalHanzi += sentences[i].hanziCount;
                  }
                  // speed: -2~2，0=正常。speed越大语速越快，时长越短
                  // 经验公式：正常语速约0.3秒/字，speed每+1约快25%
                  var speedFactor = opts.speed != null ? (1 / (1 + opts.speed * 0.25)) : 1;
                  var estimatedDur = totalHanzi * 0.3 * speedFactor + 1;
                  console.log('[TTS Highlight] duration不可用，估算: totalHanzi=' + totalHanzi + ' speed=' + opts.speed + ' factor=' + speedFactor.toFixed(2) + ' est=' + estimatedDur.toFixed(1) + 's');
                  _startSentenceHighlightTimer(estimatedDur, sentences, onHighlight);
                }
              };

              setTimeout(checkDuration, 100);
            });

            innerAudioContext.onEnded(function() {
              if (stopped) return;
              if (highlightTimer) { clearTimeout(highlightTimer); highlightTimer = null; }
              if (onHighlight) onHighlight(-1, -1);
              _cleanup(tempPath);
              if (onComplete) onComplete();
            });

            innerAudioContext.onError(function(err) {
              if (stopped) return;
              if (highlightTimer) { clearTimeout(highlightTimer); highlightTimer = null; }
              if (onHighlight) onHighlight(-1, -1);
              _cleanup(tempPath);
              if (onError) onError(err);
              else if (onComplete) onComplete();
            });

            innerAudioContext.play();
          },
          fail: function(err) {
            if (onError) onError(err);
            else if (onComplete) onComplete();
          }
        });
      } else {
        var errMsg = (res.result && res.result.msg) || '未知错误';
        if (onError) onError({ message: errMsg });
        else if (onComplete) onComplete();
      }
    },
    fail: function(err) {
      if (stopped) return;
      if (onError) onError(err);
      else if (onComplete) onComplete();
    }
  });

  return cleanup;
}

/**
 * 按标点符号分句
 * @param {string} text
 * @returns {Array<{text: string, startIdx: number, endIdx: number, hanziCount: number}>}
 */
function _splitSentences(text) {
  if (!text) return [];
  var sentences = [];
  var start = 0;
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (/[，。！？；：\n]/.test(ch)) {
      // 标点作为句子结尾，包含标点；endIdx指向标点之后的位置
      var sentText = text.substring(start, i + 1);
      var hanziCount = 0;
      for (var j = 0; j < sentText.length; j++) {
        if (/[\u4e00-\u9fff]/.test(sentText[j])) hanziCount++;
      }
      sentences.push({ text: sentText, startIdx: start, endIdx: i + 1, hanziCount: hanziCount });
      start = i + 1;
    }
  }
  // 处理最后一段（没有标点结尾的）
  if (start < text.length) {
    var lastText = text.substring(start);
    var hanziCount = 0;
    for (var j = 0; j < lastText.length; j++) {
      if (/[\u4e00-\u9fff]/.test(lastText[j])) hanziCount++;
    }
    sentences.push({ text: lastText, startIdx: start, endIdx: text.length, hanziCount: hanziCount });
  }
  return sentences;
}

/**
 * 启动逐句高亮定时器（简洁版：setTimeout链式调用）
 * @param {number} duration - 音频总时长（秒）
 * @param {Array} sentences - 分句数组
 * @param {function} onHighlight - 高亮回调 (startIdx, endIdx)
 */
function _startSentenceHighlightTimer(duration, sentences, onHighlight) {
  if (sentences.length === 0) return;

  // 计算总汉字数
  var totalHanzi = 0;
  for (var i = 0; i < sentences.length; i++) {
    totalHanzi += sentences[i].hanziCount;
  }
  if (totalHanzi === 0) totalHanzi = 1;

  var currentIdx = 0;

  function highlightNext() {
    if (stopped_global) return;
    if (currentIdx >= sentences.length) return;

    var sent = sentences[currentIdx];
    // 高亮当前句
    if (onHighlight) onHighlight(sent.startIdx, sent.endIdx);

    currentIdx++;

    if (currentIdx < sentences.length) {
      // 按当前句汉字数占比计算等待时间
      var sentDuration = (sent.hanziCount / totalHanzi) * duration * 1000;
      // 0汉字的句子（如换行符）只需短暂停顿，不要"偷"内容句的时间
      sentDuration = sent.hanziCount === 0 ? 100 : Math.max(600, sentDuration);
      highlightTimer = setTimeout(function() {
        // 先清除当前高亮，再高亮下一句
        if (onHighlight) onHighlight(-1, -1);
        highlightNext();
      }, sentDuration);
    }
  }

  // 立即高亮第一句
  highlightNext();
}

// 模块级停止标志，供highlightNext检查
var stopped_global = false;
