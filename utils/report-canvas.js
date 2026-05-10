/**
 * 评测报告Canvas绘制 - 竖屏版（精致海报风）
 * 尺寸：1200x1600 (3:4)，高清海报比例
 * 设计：温暖奶油色调，卡片式布局，底部扫码CTA
 *
 * 高度分配（精确计算，总高1600）：
 *   pad=40, 底部pad=20
 *   Hero: 310px
 *   gap: 16
 *   统计栏: 80px
 *   gap: 16
 *   等级+对比: 280px (双列卡片，对比行距56)
 *   gap: 16
 *   年级进度: 380px (10行进度条，行距32)
 *   gap: 16
 *   勋章墙: 190px (2行6列)
 *   gap: 12
 *   CTA: 160px (二维码+文字，居中)
 *   总计: 40+310+16+80+16+280+16+380+16+190+12+160+20 = 1536 ✓ (余64px)
 */

var W = 1200, H = 1600;

var C = {
  coral: '#FF6B6B', peach: '#FF8E72', gold: '#FFD166',
  mint: '#06D6A0', sky: '#4ECDC4', ink: '#2D3142',
  cream: '#FFFAF5', cardBg: '#FFFFFF',
  gray: '#888888', lightGray: '#CCCCCC', barBg: '#F0E8E0',
  purple: '#A78BFA', softRed: '#FFF0EE', divider: '#EDE5DD',
  tagGreen: '#E0F8F0', tagOrange: '#FFF3D6', tagBlue: '#EDE7F6'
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
  if (n >= 2500) return { g: 'S+', t: '识字小博士', d: '可自主阅读绝大多数儿童读物', c: C.coral, tags: [{ l: '自主阅读', c: C.tagGreen, tc: C.mint }, { l: '全年级达标', c: C.tagBlue, tc: C.purple }] };
  if (n >= 1800) return { g: 'S', t: '识字大王', d: '可阅读大部分注音版儿童读物', c: C.peach, tags: [{ l: '自主阅读', c: C.tagGreen, tc: C.mint }, { l: '三年级+', c: C.tagBlue, tc: C.purple }] };
  if (n >= 1000) return { g: 'A+', t: '识字小能手', d: '可自主阅读简单绘本', c: C.gold, tags: [{ l: '可读绘本', c: C.tagGreen, tc: C.mint }, { l: '桥梁书入门', c: C.tagOrange, tc: '#F5A623' }, { l: '二年级+', c: C.tagBlue, tc: C.purple }] };
  if (n >= 700) return { g: 'A', t: '识字小能手', d: '一年级毕业优秀水平', c: C.gold, tags: [{ l: '可读绘本', c: C.tagGreen, tc: C.mint }, { l: '一年级达标', c: C.tagBlue, tc: C.purple }] };
  if (n >= 500) return { g: 'A-', t: '识字小达人', d: '超过同龄大部分小朋友', c: C.mint, tags: [{ l: '绘本阅读', c: C.tagGreen, tc: C.mint }, { l: '进步明显', c: C.tagOrange, tc: '#F5A623' }] };
  if (n >= 300) return { g: 'B+', t: '识字小学徒', d: '正在稳步积累中', c: C.sky, tags: [{ l: '拼音辅助', c: C.tagBlue, tc: C.purple }, { l: '稳步积累', c: C.tagOrange, tc: '#F5A623' }] };
  if (n >= 100) return { g: 'B', t: '识字小萌新', d: '每天10分钟就能看到进步', c: C.purple, tags: [{ l: '刚刚起步', c: C.tagBlue, tc: C.purple }, { l: '潜力无限', c: C.tagGreen, tc: C.mint }] };
  return { g: 'C', t: '识字小种子', d: '现在就是最好的起步时机', c: C.purple, tags: [{ l: '启蒙阶段', c: '#FFE8E8', tc: C.coral }, { l: '未来可期', c: C.tagGreen, tc: C.mint }] };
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

  var pad = 40, cw = W - pad * 2;

  // ===== Hero区域（渐变卡片）310px =====
  var heroH = 310;
  rr(ctx, pad, pad, cw, heroH, 28);
  fg(ctx, pad, pad, cw, heroH, C.coral, C.gold, 135);
  ctx.save(); rr(ctx, pad, pad, cw, heroH, 28); ctx.clip();

  // 装饰圆
  ctx.beginPath(); ctx.arc(W - 20, pad - 50, 140, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  ctx.beginPath(); ctx.arc(pad + 100, pad + heroH, 80, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();

  // 品牌
  pill(ctx, W - pad - 130, pad + 18, 100, 32, 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)');
  t(ctx, 'AI识字', W - pad - 80, pad + 34, { s: 16, c: '#FFF', a: 'center' });

  // 头像
  var ax = pad + 30, ay = pad + 24, ar = 40;
  ctx.beginPath(); ctx.arc(ax + ar, ay + ar, ar, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  t(ctx, data.avatar || '👦', ax + ar, ay + ar + 1, { s: 36, a: 'center' });

  // 昵称+年龄
  t(ctx, data.nickname || '宝宝', ax + ar * 2 + 22, pad + 42, { s: 28, b: true, c: '#FFF' });
  t(ctx, (data.ageDisplay || '') + ' · 加油学习中', ax + ar * 2 + 22, pad + 72, { s: 16, c: 'rgba(255,255,255,0.85)' });

  // 识字量（居中）
  var numY = pad + 130;
  t(ctx, String(data.knownChars || 0), W / 2, numY, { s: 88, b: true, c: '#FFF', a: 'center' });
  t(ctx, '识 字 量', W / 2, numY + 52, { s: 20, c: 'rgba(255,255,255,0.9)', a: 'center' });

  // 排名胶囊（识字量下方居中）
  var py = numY + 80;
  var p1 = '🚀 超越同龄 ' + (data.percentile || 50) + '%';
  var p2 = '🏅 全国前 ' + Math.max(1, 100 - (data.percentile || 50)) + '%';
  ctx.font = 'bold 16px sans-serif';
  var w1 = ctx.measureText(p1).width + 32, w2 = ctx.measureText(p2).width + 32;
  var psx = W / 2 - (w1 + 10 + w2) / 2;
  pill(ctx, psx, py, w1, 32, 'rgba(255,255,255,0.25)', 'rgba(255,255,255,0.5)');
  t(ctx, p1, psx + w1 / 2, py + 16, { s: 16, b: true, c: '#FFF', a: 'center' });
  pill(ctx, psx + w1 + 10, py, w2, 32, 'rgba(255,255,255,0.25)', 'rgba(255,255,255,0.5)');
  t(ctx, p2, psx + w1 + 10 + w2 / 2, py + 16, { s: 16, b: true, c: '#FFF', a: 'center' });

  ctx.restore(); // hero clip

  // ===== 统计栏（阅读字数/学习分钟/星星）80px =====
  var sy = pad + heroH + 16;
  rr(ctx, pad, sy, cw, 80, 18); ctx.fillStyle = C.cardBg; ctx.fill();
  var stats = [
    { icon: '📚', val: (data.readWords || 0) + '', label: '阅读字数' },
    { icon: '⏱️', val: (data.studyMinutes || 0) + '', label: '学习分钟' },
    { icon: '🌟', val: (data.stars || 0) + '', label: '星星' }
  ];
  for (var si = 0; si < stats.length; si++) {
    var st = stats[si], sx = pad + (cw / 3) * si + cw / 6;
    t(ctx, st.icon, sx - 52, sy + 32, { s: 28, a: 'center' });
    t(ctx, st.val, sx + 4, sy + 30, { s: 28, b: true, c: C.ink, a: 'center' });
    t(ctx, st.label, sx + 4, sy + 58, { s: 14, c: C.gray, a: 'center' });
  }

  // ===== 识字等级 + 同龄识字量对比（两列）280px =====
  var iy = sy + 80 + 16;
  var colW = (cw - 16) / 2;

  // 左：识字等级
  rr(ctx, pad, iy, colW, 280, 18); ctx.fillStyle = C.cardBg; ctx.fill();
  var lv = getLv(data.knownChars || 0);
  rr(ctx, pad + 18, iy + 18, 60, 60, 16); fg(ctx, pad + 18, iy + 18, 60, 60, lv.c, C.peach, 135);
  t(ctx, lv.g, pad + 48, iy + 42, { s: 24, b: true, c: '#FFF', a: 'center' });
  t(ctx, lv.t, pad + 92, iy + 34, { s: 22, b: true, c: C.ink });
  t(ctx, lv.d, pad + 18, iy + 92, { s: 15, c: C.gray });
  // 标签
  var tagX = pad + 18;
  for (var ti = 0; ti < lv.tags.length; ti++) {
    var tg = lv.tags[ti];
    ctx.font = '15px sans-serif';
    var tw = ctx.measureText(tg.l).width + 20;
    rr(ctx, tagX, iy + 118, tw, 28, 14); ctx.fillStyle = tg.c; ctx.fill();
    t(ctx, tg.l, tagX + tw / 2, iy + 132, { s: 14, c: tg.tc, a: 'center' });
    tagX += tw + 8;
  }
  // 对比总结
  rr(ctx, pad + 14, iy + 162, colW - 28, 100, 12); ctx.fillStyle = C.softRed; ctx.fill();
  ctx.fillStyle = C.coral; ctx.fillRect(pad + 14, iy + 162, 4, 100);
  t(ctx, diffTxt(data), pad + 30, iy + 212, { s: 15, c: C.ink });

  // 右：同龄识字量对比（行距56，不重叠）
  var cx = pad + colW + 16;
  rr(ctx, cx, iy, colW, 280, 18); ctx.fillStyle = C.cardBg; ctx.fill();
  t(ctx, '同龄识字量对比', cx + 18, iy + 18, { s: 16, c: C.lightGray });
  var bars = [
    { i: '😊', n: '我的', v: data.knownChars || 0, c: C.coral, f: [C.coral, C.gold] },
    { i: '📊', n: '平均', v: data.peerAvg || 0, c: C.sky, f: [C.mint, C.sky] },
    { i: '🎯', n: '优秀', v: data.peerGood || 0, c: C.purple, f: [C.purple, '#C4B5FD'] },
    { i: '🏆', n: '卓越', v: data.peerTop || 0, c: C.gold, f: [C.gold, '#FFE082'] }
  ];
  var mb = Math.max(data.knownChars || 0, data.peerTop || 0, 1) * 1.15;
  var baw = colW - 100;
  for (var bi = 0; bi < bars.length; bi++) {
    var br = bars[bi], by = iy + 50 + bi * 56;
    t(ctx, br.i, cx + 14, by + 10, { s: 22, a: 'center' });
    t(ctx, br.n, cx + 36, by + 4, { s: 16, c: C.ink });
    t(ctx, br.v + '字', cx + colW - 14, by + 4, { s: 18, b: true, c: br.c, a: 'right' });
    pb(ctx, cx + 36, by + 26, baw, 18, br.v / mb * 100);
    rr(ctx, cx + 36, by + 26, Math.max(18, baw * br.v / mb), 18, 9);
    fg(ctx, cx + 36, by + 26, Math.max(18, baw * br.v / mb), 18, br.f[0], br.f[1]);
  }

  // ===== 小学识字进度 380px（行距32，更舒适）=====
  var gy = iy + 280 + 16;
  rr(ctx, pad, gy, cw, 380, 18); ctx.fillStyle = C.cardBg; ctx.fill();
  t(ctx, '小学识字进度', pad + 20, gy + 20, { s: 18, b: true, c: C.ink });
  var grades = data.gradeProgress || [];
  for (var gi = 0; gi < Math.min(grades.length, 10); gi++) {
    var gr = grades[gi], gy2 = gy + 48 + gi * 32;
    t(ctx, gr.grade, pad + 20, gy2 + 10, { s: 16, c: C.ink });
    var pct = gr.percent || 0, done = pct >= 100;
    pb(ctx, pad + 110, gy2 + 2, cw - 240, 16, done ? 100 : pct > 0 ? pct : 0, done ? C.mint : pct > 0 ? C.coral : '#E0D8D0');
    var ns = done ? '✓ ' + gr.known + '/' + gr.total : gr.known + '/' + gr.total;
    t(ctx, ns, pad + cw - 18, gy2 + 10, { s: 16, c: done ? C.mint : C.gray, a: 'right', b: done });
  }

  // ===== 已获勋章（2行6列）190px =====
  var my = gy + 380 + 16;
  rr(ctx, pad, my, cw, 190, 18); ctx.fillStyle = C.cardBg; ctx.fill();
  t(ctx, '🏆 勋章墙', pad + 20, my + 18, { s: 18, b: true, c: C.ink });
  var medals = data.medals || [];
  var ms = 76, mg = 12, mpr = 6;
  var totalMW = mpr * ms + (mpr - 1) * mg;
  var mStartX = pad + (cw - totalMW) / 2;
  for (var mi = 0; mi < Math.min(medals.length, 12); mi++) {
    var md = medals[mi], mrow = Math.floor(mi / mpr), mcol = mi % mpr;
    var isEarned = md.unlocked || md.earned;
    var mx = mStartX + mcol * (ms + mg), my2 = my + 40 + mrow * (ms + 18);
    rr(ctx, mx, my2, ms, ms, 16);
    if (isEarned) { ctx.fillStyle = '#FFF8E1'; ctx.fill(); t(ctx, md.icon, mx + ms / 2, my2 + ms / 2 - 4, { s: 30, a: 'center' }); t(ctx, md.name, mx + ms / 2, my2 + ms + 12, { s: 12, c: '#C8860A', a: 'center', b: true }); }
    else { ctx.fillStyle = '#F0EAE4'; ctx.fill(); t(ctx, '🔒', mx + ms / 2, my2 + ms / 2 - 4, { s: 30, a: 'center', al: 0.35 }); t(ctx, md.name, mx + ms / 2, my2 + ms + 12, { s: 12, c: '#CCC', a: 'center' }); }
  }

  // ===== 底部扫码CTA =====
  var fy = my + 240 + 12;
  ctx.fillStyle = C.divider; ctx.fillRect(pad, fy, cw, 2);

  var qrSize = 110;
  var ctaBlockW = qrSize + 24 + 440;
  var ctaStartX = pad + (cw - ctaBlockW) / 2;
  var ctaTop = fy + 16; // 从分割线下方开始，不向上侵入勋章墙

  // 二维码（左）
  rr(ctx, ctaStartX, ctaTop, qrSize, qrSize, 16); ctx.fillStyle = '#FFF'; ctx.fill();
  ctx.setLineDash([5, 5]); ctx.strokeStyle = '#DDD0C8'; ctx.lineWidth = 2;
  rr(ctx, ctaStartX, ctaTop, qrSize, qrSize, 16); ctx.stroke(); ctx.setLineDash([]);
  t(ctx, '📷', ctaStartX + qrSize / 2, ctaTop + qrSize / 2 - 8, { s: 36, c: '#CCC', a: 'center' });
  t(ctx, '小程序码', ctaStartX + qrSize / 2, ctaTop + qrSize / 2 + 24, { s: 14, c: '#C5B4AA', a: 'center' });

  // CTA文字（右，垂直居中对齐二维码）
  var tx = ctaStartX + qrSize + 24;
  var textBlockH = 28 + 20 + 20 + 20;
  var textStartY = ctaTop + (qrSize - textBlockH) / 2;
  t(ctx, '扫码免费测评', tx, textStartY + 14, { s: 28, b: true, c: C.ink });
  t(ctx, '想知道宝贝识字量在全国排第几？', tx, textStartY + 14 + 36, { s: 18, c: C.gray });
  t(ctx, '微信扫码 → 立即开始 →', tx, textStartY + 14 + 36 + 28, { s: 18, c: C.coral, b: true });
  t(ctx, 'AI识字 · 家长负责爱，我们负责AI', tx, textStartY + 14 + 36 + 28 + 28, { s: 14, c: '#C5B4AA' });

  // 水印
  t(ctx, '让5000万孩子爱上阅读', W - pad, H - 14, { s: 13, c: 'rgba(255,107,107,0.08)', a: 'right' });
}

module.exports = { W: W, H: H, drawReportCard: drawCard };
