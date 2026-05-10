/**
 * 腾讯云TTS云函数（轻量版，直接HTTP调用，无需SDK）
 * 文档：https://cloud.tencent.com/document/product/1073/34125
 * 签名文档：https://cloud.tencent.com/document/api/1093/35640
 *
 * ============================================
 * 配置说明：腾讯云TTS密钥设置
 * ============================================
 *
 * 方式一：云函数环境变量（推荐）
 *   在微信开发者工具中：
 *   1. 右键 cloud/functions/tts 文件夹
 *   2. 选择"创建并部署：云端安装依赖"
 *   3. 在腾讯云云开发控制台 -> 云函数 -> tts -> 函数配置 -> 环境变量
 *   4. 添加以下环境变量：
 *      - TENCENT_SECRET_ID: 你的腾讯云SecretId
 *      - TENCENT_SECRET_KEY: 你的腾讯云SecretKey
 *
 * 方式二：数据库配置（备用）
 *   在云数据库 appConfig 集合中创建文档：
 *   {
 *     "_id": "ttsConfig",
 *     "secretId": "你的腾讯云SecretId",
 *     "secretKey": "你的腾讯云SecretKey"
 *   }
 *
 * 获取腾讯云密钥：
 *   https://console.cloud.tencent.com/cam/capi
 * 注意：SecretKey 只显示一次，请妥善保存！
 * ============================================
 */

const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const crypto = require('crypto');

const VOICE_TYPE_MAP = {
  child:  101016,  // 智甜 - 女童声（精品音色）
  female: 101001,  // 智瑜 - 情感女声（精品音色）
  male:   101004   // 智云 - 通用男声（精品音色）
};

const TTS_HOST = 'tts.tencentcloudapi.com';
const TTS_SERVICE = 'tts';
const TTS_ACTION = 'TextToVoice';
const TTS_VERSION = '2019-08-23';
const TTS_REGION = 'ap-beijing';

function sha256Hex(message) {
  return crypto.createHash('sha256').update(message, 'utf8').digest('hex');
}

function hmacSha256(key, message) {
  return crypto.createHmac('sha256', key).update(message, 'utf8').digest();
}

function buildAuthorization(secretId, secretKey, payload) {
  const now = new Date();
  const timestamp = Math.floor(now.getTime() / 1000);
  const date = now.toISOString().split('T')[0]; // YYYY-MM-DD

  const algorithm = 'TC3-HMAC-SHA256';
  // 修复：credentialScope 格式为 {date}/{service}/tc3_request，不含 region
  const credentialScope = date + '/' + TTS_SERVICE + '/tc3_request';

  // Step 1: 拼接规范请求串
  const httpRequestMethod = 'POST';
  const canonicalUri = '/';
  const canonicalQueryString = '';
  const contentType = 'application/json; charset=utf-8';
  // 注意：TTS API (2019-08-23) 不需要 x-tc-action 参与签名
  const canonicalHeaders =
    'content-type:' + contentType + '\n' +
    'host:' + TTS_HOST + '\n';
  const signedHeaders = 'content-type;host';
  const hashedPayload = sha256Hex(payload);
  const canonicalRequest =
    httpRequestMethod + '\n' +
    canonicalUri + '\n' +
    canonicalQueryString + '\n' +
    canonicalHeaders + '\n' +
    signedHeaders + '\n' +
    hashedPayload;

  console.log('[TTS] canonicalRequest:', JSON.stringify(canonicalRequest));

  // Step 2: 拼接待签名字符串
  const hashedCanonicalRequest = sha256Hex(canonicalRequest);
  const stringToSign =
    algorithm + '\n' +
    String(timestamp) + '\n' +
    credentialScope + '\n' +
    hashedCanonicalRequest;

  console.log('[TTS] stringToSign:', JSON.stringify(stringToSign));
  console.log('[TTS] credentialScope:', credentialScope);

  // Step 3: 计算签名
  const secretDate = hmacSha256('TC3' + secretKey, date);
  const secretService = hmacSha256(secretDate, TTS_SERVICE);
  const secretSigning = hmacSha256(secretService, 'tc3_request');
  const signature = crypto.createHmac('sha256', secretSigning).update(stringToSign, 'utf8').digest('hex');

  // Step 4: 拼接 Authorization
  const authorization =
    algorithm + ' ' +
    'Credential=' + secretId + '/' + credentialScope + ', ' +
    'SignedHeaders=' + signedHeaders + ', ' +
    'Signature=' + signature;

  return { authorization, timestamp, date };
}

exports.main = async (event, context) => {
  // 兼容多种参数传递方式
  const params = event.data || event;
  const text = params.text || '';
  const voiceType = params.voiceType;
  const speed = params.speed;
  const pitch = params.pitch;
  const volume = params.volume;

  console.log('[TTS] 收到请求 event keys:', Object.keys(event));
  console.log('[TTS] params.text:', text ? text.substring(0, 30) : '(empty)');

  // 诊断模式：text为空时返回密钥和服务状态
  if (!text || !text.trim()) {
    // 尝试调用一次TTS API来检测服务是否开通
    try {
      const testBody = JSON.stringify({
        Text: '测试',
        VoiceType: 101004,
        SessionId: 'diag-' + Date.now()
      });
      const { authorization, timestamp } = buildAuthorization(secretId, secretKey, testBody);
      const https = require('https');
      const diagResult = await new Promise((resolve) => {
        const req = https.request({
          hostname: TTS_HOST, path: '/', method: 'POST',
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Host': TTS_HOST,
            'X-TC-Action': TTS_ACTION,
            'X-TC-Version': TTS_VERSION,
            'X-TC-Timestamp': String(timestamp),
            'X-TC-Region': TTS_REGION,
            'Authorization': authorization
          }
        }, (res) => {
          const chunks = [];
          res.on('data', chunk => chunks.push(chunk));
          res.on('end', () => resolve(Buffer.concat(chunks).toString()));
        });
        req.on('error', (e) => resolve('网络错误: ' + e.message));
        req.write(testBody);
        req.end();
      });
      return {
        code: -1,
        msg: '诊断模式',
        diag: {
          secretId: secretId.substring(0, 10) + '...',
          secretKeyLen: secretKey.length,
          region: TTS_REGION,
          ttsApiResponse: diagResult.substring(0, 300)
        }
      };
    } catch (e) {
      return { code: -1, msg: '诊断失败: ' + e.message };
    }
  }

  // 获取密钥（清理可能的空格和引号）
  let secretId = (process.env.TENCENT_SECRET_ID || '').trim().replace(/^["']|["']$/g, '');
  let secretKey = (process.env.TENCENT_SECRET_KEY || '').trim().replace(/^["']|["']$/g, '');

  if (!secretId || !secretKey) {
    try {
      const configRes = await db.collection('appConfig').doc('ttsConfig').get();
      if (configRes.data) {
        secretId = (configRes.data.secretId || secretId).trim().replace(/^["']|["']$/g, '');
        secretKey = (configRes.data.secretKey || secretKey).trim().replace(/^["']|["']$/g, '');
      }
    } catch (e) {
      // 配置不存在
    }
  }

  if (!secretId || !secretKey) {
    return { code: -2, msg: 'TTS密钥未配置，请在云函数环境变量中设置TENCENT_SECRET_ID和TENCENT_SECRET_KEY' };
  }

  console.log('[TTS] secretId:', secretId.substring(0, 8) + '... len=' + secretId.length);
  console.log('[TTS] secretKey first char code:', secretKey.charCodeAt(0), 'last char code:', secretKey.charCodeAt(secretKey.length - 1), 'len=' + secretKey.length);

  try {
    const mappedVoiceType = VOICE_TYPE_MAP[voiceType] || 107;
    const sessionId = 'tts-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8);
    const body = JSON.stringify({
      Text: text,
      VoiceType: mappedVoiceType,
      Speed: speed != null ? Number(speed) : 0,
      Volume: volume != null ? Number(volume) : 0,
      Codec: 'mp3',
      SampleRate: 16000,
      SessionId: sessionId
    });

    const { authorization, timestamp } = buildAuthorization(secretId, secretKey, body);

    console.log('[TTS] Authorization header:', authorization.substring(0, 80) + '...');

    const https = require('https');

    const responseData = await new Promise((resolve, reject) => {
      const req = https.request({
        hostname: TTS_HOST,
        path: '/',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Host': TTS_HOST,
          'X-TC-Action': TTS_ACTION,
          'X-TC-Version': TTS_VERSION,
          'X-TC-Timestamp': String(timestamp),
          'X-TC-Region': TTS_REGION,
          'Authorization': authorization
        }
      }, (res) => {
        const chunks = [];
        res.on('data', chunk => chunks.push(chunk));
        res.on('end', () => resolve(Buffer.concat(chunks).toString()));
      });
      req.on('error', reject);
      req.write(body);
      req.end();
    });

    console.log('[TTS] API response:', responseData.substring(0, 200));

    const result = JSON.parse(responseData);

    if (result.Response && result.Response.Audio) {
      // 修复：Audio 本身已是 base64 字符串，直接返回，无需再转
      return {
        code: 0,
        audioBase64: result.Response.Audio,
        contentType: 'audio/mp3'
      };
    } else {
      const errMsg = result.Response && result.Response.Error ? result.Response.Error.Message : '未知错误';
      return { code: -3, msg: 'TTS合成失败: ' + errMsg };
    }
  } catch (err) {
    console.error('[TTS云函数] 调用失败:', err);
    return { code: -4, msg: 'TTS合成失败: ' + (err.message || '未知错误') };
  }
};
