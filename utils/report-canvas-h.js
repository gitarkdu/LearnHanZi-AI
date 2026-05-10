/**
 * 评测报告Canvas绘制 - 横屏版（精致杂志风）
 * 尺寸：1600x1200 (4:3)，高清横屏比例
 * 左栏(0.382=611px)：深蓝背景，头像/昵称/识字量/排名/阅读量/等级/勋章（均匀分布）
 * 右栏(0.618=989px)：同龄对比(上) + 年级进度(中) + 扫码CTA(下，居中)
 */

var W = 1600, H = 1200;
var GOLDEN = 0.382;
var LW = Math.round(W * GOLDEN); // 611

var C = {
  coral: '#FF6B6B', peach: '#FF8E72', gold: '#FFD166',
  mint: '#06D6A0', sky: '#4ECDC4', ink: '#2D3142',
  cream: '#FFFAF5', cardBg: '#FFFFFF',
  gray: '#888888', lightGray: '#CCCCCC', barBg: '#F0E8E0',
  purple: '#A78BFA', softRed: '#FFF0EE', divider: '#EDE5DD',
  darkBlue: '#1A1A2E', deepCoral: '#E84545', warmGold: '#F5A623'
};

function rr(ctx, x, y, w, h, r) {
  if (typeof r === 'number') r = [r, r, r, r];
  ctx.beginPath();
  ctx.moveTo(x + r[0], y); ctx.lineTo(x + w - r[1], y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r[1]);
  ctx.lineTo(x + w, y + h - r[2]);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r[2], y + h);
  ctx.lineTo(x + r[3], y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r[3]);
  ctx.closePath();
}

function fg(ctx, x, y, w, h, c1, c2, a) {
  var g = a === 135 ? ctx.createLinearGradient(x + w, y, x, y + h) : a === 90 ? ctx.createLinearGradient(x, y, x, y + h) : ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}

function t(ctx, s, x, y, o) {
  o = o || {};
  ctx.font = (o.b ? 'bold ' : '') + (o.s || 28) + 'px sans-serif';
  ctx.fillStyle = o.c || '#333'; ctx.textAlign = o.a || 'left'; ctx.textBaseline = o.bl || 'middle';
  if (o.al !== undefined) ctx.globalAlpha = o.al;
  ctx.fillText(s, x, y);
  if (o.al !== undefined) ctx.globalAlpha = 1;
}

function pill(ctx, x, y, w, h, bg, bd) {
  rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  if (bd) { rr(ctx, x, y, w, h, h / 2); ctx.strokeStyle = bd; ctx.lineWidth = 2; ctx.stroke(); }
}

function pb(ctx, x, y, w, h, pct, f) {
  rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = C.barBg; ctx.fill();
  if (pct > 0) { var fw = Math.max(h, w * Math.min(pct, 100) / 100); rr(ctx, x, y, fw, h, h / 2); ctx.fillStyle = f || C.coral; ctx.fill(); }
}

function getLv(n) {
  if (n >= 2500) return { g: 'S+', t: '识字小博士', d: '可自主阅读绝大多数儿童读物', c: C.coral };
  if (n >= 1800) return { g: 'S', t: '识字大王', d: '可阅读大部分注音版儿童读物', c: C.peach };
  if (n >= 1000) return { g: 'A+', t: '识字小能手', d: '可自主阅读简单绘本', c: C.gold };
  if (n >= 700) return { g: 'A', t: '识字小能手', d: '一年级毕业优秀水平', c: C.gold };
  if (n >= 500) return { g: 'A-', t: '识字小达人', d: '超过同龄大部分小朋友', c: C.mint };
  if (n >= 300) return { g: 'B+', t: '识字小学徒', d: '正在稳步积累中', c: C.sky };
  if (n >= 100) return { g: 'B', t: '识字小萌新', d: '每天10分钟就能看到进步', c: C.purple };
  return { g: 'C', t: '识字小种子', d: '现在就是最好的起步时机', c: C.purple };
}

function diffTxt(d) {
  var v = (d.knownChars || 0) - (d.peerAvg || 0);
  if ((d.knownChars || 0) >= (d.peerTop || 0)) return '超过同龄卓越线，属于最优秀群体！';
  if ((d.knownChars || 0) >= (d.peerGood || 0)) return '领先平均' + (v >= 0 ? '+' : '') + v + '字，表现出色！';
  if (v >= 0) return '领先同龄平均' + (v >= 0 ? '+' : '') + v + '字，继续加油！';
  return '与平均差' + Math.abs(v) + '字，加油追赶中！';
}

function drawCard(ctx, data) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = C.cream;
  ctx.fillRect(0, 0, W, H);

  // ===== 左栏（黄金分割 0.382 = 611px）=====
  fg(ctx, 0, 0, LW, H, C.darkBlue, '#16213E', 90);
  ctx.beginPath(); ctx.arc(-60, H + 60, 180, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
  ctx.beginPath(); ctx.arc(LW, -40, 120, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();

  var cx = LW / 2;

  // 品牌
  pill(ctx, LW - 130, 24, 100, 32, 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.2)');
  t(ctx, 'AI识字', LW - 80, 40, { s: 16, c: 'rgba(255,255,255,0.7)', a: 'center' });

  // --- 左栏元素均匀分布 ---
  var avatarH = 88;
  var nameH = 52;
  var numH = 120;
  var pillH = 42;
  var statsH = 76;
  var levelH = 96;
  var medalTitleH = 24;
  var medalH = 170;
  var totalContentH = avatarH + nameH + numH + pillH + statsH + levelH + medalTitleH + medalH;
  var totalGap = H - 68 - totalContentH;
  var gapCount = 8;
  var gap = Math.max(8, Math.floor(totalGap / gapCount));

  var y = 68;

  // 1. 头像
  var ar = 38;
  ctx.beginPath(); ctx.arc(cx, y + ar, ar, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; ctx.stroke();
  t(ctx, data.avatar || '👦', cx, y + ar + 1, { s: 38, a: 'center' });
  y += avatarH + gap;

  // 2. 昵称+年龄
  t(ctx, data.nickname || '宝宝', cx, y + 10, { s: 26, b: true, c: '#FFF', a: 'center' });
  t(ctx, data.ageDisplay || '', cx, y + 38, { s: 16, c: 'rgba(255,255,255,0.6)', a: 'center' });
  y += nameH + gap;

  // 3. 识字量（居中）
  t(ctx, String(data.knownChars || 0), cx, y + 44, { s: 68, b: true, c: '#FFF', a: 'center' });
  t(ctx, '识 字 量', cx, y + 84, { s: 16, c: 'rgba(255,255,255,0.7)', a: 'center' });
  y += numH + gap;

  // 4. 排名胶囊
  var p1 = '🚀 超越同龄 ' + (data.percentile || 50) + '%';
  var p2 = '🏅 全国前 ' + Math.max(1, 100 - (data.percentile || 50)) + '%';
  ctx.font = 'bold 16px sans-serif';
  var w1 = ctx.measureText(p1).width + 28, w2 = ctx.measureText(p2).width + 28;
  var psx = cx - (w1 + 10 + w2) / 2;
  pill(ctx, psx, y, w1, 34, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.25)');
  t(ctx, p1, psx + w1 / 2, y + 17, { s: 16, b: true, c: '#FFF', a: 'center' });
  pill(ctx, psx + w1 + 10, y, w2, 34, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.25)');
  t(ctx, p2, psx + w1 + 10 + w2 / 2, y + 17, { s: 16, b: true, c: '#FFF', a: 'center' });
  y += pillH + gap;

  // 5. 阅读量 + 学习分钟
  t(ctx, String(data.readWords || 0), cx - 68, y + 22, { s: 40, b: true, c: '#FFF', a: 'center' });
  t(ctx, '阅读量', cx - 68, y + 50, { s: 14, c: 'rgba(255,255,255,0.7)', a: 'center' });
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(cx, y + 4, 2, 56);
  t(ctx, String(data.studyMinutes || 0), cx + 68, y + 22, { s: 40, b: true, c: '#FFF', a: 'center' });
  t(ctx, '学习分钟', cx + 68, y + 50, { s: 14, c: 'rgba(255,255,255,0.7)', a: 'center' });
  y += statsH + gap;

  // 6. 等级卡片
  var cardW = LW - 52;
  rr(ctx, 26, y, cardW, levelH, 14); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  var lv = getLv(data.knownChars || 0);
  ctx.beginPath(); ctx.arc(58, y + levelH / 2, 24, 0, Math.PI * 2); ctx.fillStyle = lv.c; ctx.fill();
  t(ctx, lv.g, 58, y + levelH / 2 - 2, { s: 18, b: true, c: '#FFF', a: 'center' });
  t(ctx, lv.t, 94, y + 22, { s: 20, b: true, c: '#FFF' });
  t(ctx, lv.d, 94, y + 48, { s: 14, c: 'rgba(255,255,255,0.7)' });
  t(ctx, diffTxt(data), 94, y + 72, { s: 13, c: C.gold });
  y += levelH + gap;

  // 7. 勋章墙
  t(ctx, '🏆 勋章墙', 26, y + 10, { s: 16, b: true, c: 'rgba(255,255,255,0.7)' });
  y += medalTitleH;
  var medals = data.medals || [];
  var ms = 56, mg = 8, mpr = Math.floor(cardW / (ms + mg));
  for (var m = 0; m < Math.min(medals.length, 12); m++) {
    var md = medals[m], mr = Math.floor(m / mpr), mc = m % mpr;
    var mx = 26 + mc * (ms + mg), my = y + mr * (ms + 20);
    var isEarned = md.unlocked || md.earned;
    rr(ctx, mx, my, ms, ms, 12);
    if (isEarned) { ctx.fillStyle = 'rgba(255,215,0,0.2)'; ctx.fill(); t(ctx, md.icon, mx + ms / 2, my + ms / 2 - 4, { s: 22, a: 'center' }); t(ctx, md.name, mx + ms / 2, my + ms + 10, { s: 11, c: 'rgba(255,255,255,0.8)', a: 'center' }); }
    else { ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); t(ctx, '🔒', mx + ms / 2, my + ms / 2 - 4, { s: 22, a: 'center', al: 0.3 }); t(ctx, md.name, mx + ms / 2, my + ms + 10, { s: 11, c: 'rgba(255,255,255,0.3)', a: 'center' }); }
  }

  // ===== 右栏（0.618 = 989px）上中下三段式 =====
  var rx = LW + 32, rw = W - LW - 64;
  var rpad = 32;

  // 计算三段高度（精确分配1200px）
  var topH = 240;    // 同龄对比：标题24 + 间距20 + 4行*44=176 + 底部20
  var midH = 360;    // 年级进度：标题24 + 间距20 + 10行*28=280 + 底部36
  var botH = 160;    // CTA：分割线6 + 间距14 + 内容140
  var totalRH = topH + midH + botH;
  var remainR = H - rpad * 2 - totalRH;
  var rGap = Math.max(8, Math.floor(remainR / 4));

  var ry = rpad + rGap;

  // --- 上段：同龄识字力对比 ---
  t(ctx, '同龄识字量对比', rx, ry, { s: 20, b: true, c: C.ink });
  ry += 28;
  var bars = [
    { i: '😊', n: '我的识字量', v: data.knownChars || 0, c: C.coral, f: [C.coral, C.gold] },
    { i: '📊', n: '同龄平均', v: data.peerAvg || 0, c: C.sky, f: [C.mint, C.sky] },
    { i: '🎯', n: '同龄优秀线', v: data.peerGood || 0, c: C.purple, f: [C.purple, '#C4B5FD'] },
    { i: '🏆', n: '同龄卓越线', v: data.peerTop || 0, c: C.gold, f: [C.gold, '#FFE082'] }
  ];
  var mb = Math.max(data.knownChars || 0, data.peerTop || 0, 1) * 1.15;
  for (var b = 0; b < bars.length; b++) {
    var br = bars[b], by = ry + b * 54;
    t(ctx, br.i, rx, by + 10, { s: 24, a: 'center' });
    t(ctx, br.n, rx + 32, by + 4, { s: 18, c: C.ink });
    t(ctx, br.v + '字', rx + rw, by + 4, { s: 20, b: true, c: br.c, a: 'right' });
    var bx = rx + 32, bw = rw - 80, bh = 18;
    rr(ctx, bx, by + 28, bw, bh, 9); ctx.fillStyle = C.barBg; ctx.fill();
    var fw = Math.max(bh, bw * br.v / mb);
    rr(ctx, bx, by + 28, fw, bh, 9); fg(ctx, bx, by + 28, fw, bh, br.f[0], br.f[1]);
  }
  ry += bars.length * 54 + rGap;

  // --- 中段：小学识字进度 ---
  t(ctx, '小学识字进度', rx, ry, { s: 20, b: true, c: C.ink });
  ry += 28;
  var grades = data.gradeProgress || [];
  for (var g = 0; g < Math.min(grades.length, 10); g++) {
    var gr = grades[g], gy2 = ry + g * 34;
    t(ctx, gr.grade, rx, gy2 + 10, { s: 18, c: C.ink });
    var pct = gr.percent || 0, done = pct >= 100;
    pb(ctx, rx + 100, gy2 + 2, rw - 180, 18, done ? 100 : pct > 0 ? pct : 0, done ? C.mint : pct > 0 ? C.coral : '#E0D8D0');
    var ns = done ? '✓ ' + gr.known + '/' + gr.total : gr.known + '/' + gr.total;
    t(ctx, ns, rx + rw, gy2 + 10, { s: 18, c: done ? C.mint : C.gray, a: 'right', b: done });
  }
  ry += grades.length * 34 + rGap;

  // --- 下段：扫码CTA（上下居中，字体增大）---
  ctx.fillStyle = C.divider; ctx.fillRect(rx, ry, rw, 2);

  var qrSize = 110;
  var ctaBlockW = qrSize + 24 + 400;
  var ctaStartX = rx + (rw - ctaBlockW) / 2;
  var ctaContentH = qrSize;
  var ctaTop = ry + 2 + (H - ry - 2 - 32 - ctaContentH) / 2; // 上下居中

  // 二维码（左）
  rr(ctx, ctaStartX, ctaTop, qrSize, qrSize, 16); ctx.fillStyle = '#FFF'; ctx.fill();
  ctx.setLineDash([5, 5]); ctx.strokeStyle = '#DDD0C8'; ctx.lineWidth = 2;
  rr(ctx, ctaStartX, ctaTop, qrSize, qrSize, 16); ctx.stroke(); ctx.setLineDash([]);
  t(ctx, '📷', ctaStartX + qrSize / 2, ctaTop + qrSize / 2 - 8, { s: 36, c: '#CCC', a: 'center' });
  t(ctx, '小程序码', ctaStartX + qrSize / 2, ctaTop + qrSize / 2 + 24, { s: 14, c: '#C5B4AA', a: 'center' });

  // CTA文字（右，垂直居中对齐二维码）
  var tx = ctaStartX + qrSize + 24;
  var textBlockH = 28 + 22 + 22 + 18;
  var textStartY = ctaTop + (qrSize - textBlockH) / 2;
  t(ctx, '扫码免费测评', tx, textStartY + 14, { s: 28, b: true, c: C.ink });
  t(ctx, '想知道宝贝识字量在全国排第几？', tx, textStartY + 14 + 40, { s: 18, c: C.gray });
  t(ctx, '微信扫码 → 立即开始 →', tx, textStartY + 14 + 40 + 30, { s: 18, c: C.coral, b: true });
  t(ctx, 'AI识字 · 家长负责爱，我们负责AI', tx, textStartY + 14 + 40 + 30 + 28, { s: 14, c: '#C5B4AA' });

  // 水印
  t(ctx, '让5000万孩子爱上阅读', W - 32, H - 16, { s: 14, c: 'rgba(255,107,107,0.08)', a: 'right' });
}

module.exports = { W: W, H: H, drawReportCard: drawCard };
