/* Find Your Lane: original illustrations and icons, drawn as inline SVG.
   Colours come from CSS variables, so every drawing follows light and dark mode. */
var SKY = 'var(--art-sky)', MID = 'var(--art-mid)', LOW = 'var(--art-low)', DEEP = 'var(--art-deep)',
    INK = 'var(--art-ink)', PAPER = 'var(--art-paper)', SUN = 'var(--art-sun)',
    ROAD = 'var(--art-road)', MARK = 'var(--art-mark)';

function svg(vb, body, extra) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" ' + (extra || '') + ' aria-hidden="true" focusable="false">' + body + '</svg>';
}
function r(x, y, w, h, fill, rx, more) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' + (more || '') + '/>';
}
function c(x, y, rad, fill, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + fill + '"' + (more || '') + '/>'; }
function txt(x, y, s, size, fill, more) {
  return '<text x="' + x + '" y="' + y + '" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800" font-size="' + size + '" fill="' + fill + '"' + (more || '') + '>' + s + '</text>';
}

/* ---------- Welcome hero: Nairobi skyline growing out of a chart, and three lanes ---------- */
function hero() {
  var far = [[8, 204, 44, 60], [58, 184, 36, 80], [100, 216, 50, 48], [332, 196, 40, 68], [378, 210, 52, 54], [436, 176, 38, 88]]
    .map(function (b) { return r(b[0], b[1], b[2], b[3], LOW, 4); }).join('');
  var bars = [[112, 226, 30, 38], [150, 200, 30, 64], [188, 172, 30, 92], [280, 140, 30, 124], [318, 108, 30, 156]]
    .map(function (b) {
      var win = '';
      for (var y = b[1] + 12; y < 252; y += 16) win += r(b[0] + 7, y, 16, 4, PAPER, 2, ' opacity=".45"');
      return r(b[0], b[1], b[2], b[3], DEEP, 5) + win;
    }).join('');
  // the round tower with its saucer top
  var tower = r(228, 122, 26, 142, INK, 3) +
    [138, 154, 170, 186, 202, 218, 234, 250].map(function (y) { return r(228, y, 26, 3, SKY, 0, ' opacity=".28"'); }).join('') +
    '<ellipse cx="241" cy="120" rx="27" ry="7" fill="' + INK + '"/>' + r(235, 100, 12, 16, INK, 3) +
    '<path d="M241 100V80" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  var pts = [[24, 240], [127, 212], [165, 186], [203, 158], [295, 126], [333, 94], [404, 58]];
  var line = '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    pts.slice(0, -1).map(function (p) { return c(p[0], p[1], 5.5, PAPER, ' stroke="' + INK + '" stroke-width="3"'); }).join('');
  var road = '<polygon points="40,360 440,360 262,264 218,264" fill="' + ROAD + '"/>' +
    '<polygon points="173,360 307,360 247,264 233,264" fill="' + DEEP + '"/>' +
    '<path d="M173 360L233 264M307 360L247 264" stroke="' + MARK + '" stroke-width="3" stroke-dasharray="14 12" opacity=".85"/>';
  return svg('0 0 480 360',
    '<g class="layer">' + c(404, 58, 30, SUN) + far + '</g>' +
    '<g class="layer">' + r(0, 264, 480, 96, MID) + bars + '</g>' +
    '<g class="layer">' + tower + '</g>' +
    '<g class="layer">' + line + '</g>' +
    '<g class="layer">' + road + '</g>',
    'preserveAspectRatio="xMidYMax slice"');
}

/* ---------- Seven mission scenes ---------- */
function shelfRow(y, items) {
  var x = 44, out = '';
  items.forEach(function (it) {
    if (it[2] === 'gap') out += '<rect x="' + x + '" y="' + (y - it[1]) + '" width="' + it[0] + '" height="' + it[1] + '" rx="3" fill="none" stroke="' + SUN + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    else out += r(x, y - it[1], it[0], it[1], it[2], 3);
    x += it[0] + 5;
  });
  return out;
}
var scenes = {
  // Supermarket aisle with one empty slot, and a small dashboard on the wall
  BI: function () {
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) + r(0, 180, 400, 40, LOW) +
      r(30, 26, 236, 158, PAPER, 8) +
      shelfRow(72, [[20, 30, DEEP], [20, 30, DEEP], [16, 22, MID], [16, 22, MID], [16, 22, MID], [24, 34, INK], [24, 34, INK], [18, 26, MID], [18, 26, DEEP]]) +
      shelfRow(122, [[26, 28, MID], [26, 28, MID], [44, 32, 'gap'], [18, 36, DEEP], [18, 36, DEEP], [18, 36, DEEP], [22, 24, INK], [22, 24, MID]]) +
      shelfRow(172, [[30, 34, INK], [30, 34, DEEP], [30, 34, DEEP], [22, 26, MID], [22, 26, MID], [22, 26, MID], [26, 30, DEEP]]) +
      r(30, 72, 236, 5, INK) + r(30, 122, 236, 5, INK) + r(30, 172, 236, 5, INK) +
      r(288, 26, 90, 62, INK, 8) + r(300, 62, 10, 16, MID, 2) + r(316, 52, 10, 26, MID, 2) + r(332, 44, 10, 34, DEEP, 2) + r(348, 56, 10, 22, MID, 2) +
      '<path d="M300 40h34" stroke="' + PAPER + '" stroke-width="3" stroke-linecap="round" opacity=".6"/>' +
      // trolley
      '<path d="M286 122h14l10 44h54l8-32h-66" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      r(318, 118, 22, 18, DEEP, 3) + r(344, 124, 18, 12, SUN, 3) +
      c(318, 184, 7, INK) + c(358, 184, 7, INK));
  },
  // A phone showing a loan offer, with borrowers plotted on either side of a cut-off
  DS: function () {
    var dots = [[40, 60, MID], [68, 96, MID], [50, 140, DEEP], [92, 58, DEEP], [104, 126, MID], [78, 170, DEEP], [118, 88, DEEP], [32, 104, MID], [112, 168, MID]]
      .map(function (d) { return c(d[0], d[1], 6, d[2]); }).join('');
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) + dots +
      '<path d="M22 186C60 150 84 110 130 40" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>' +
      r(150, 16, 100, 188, INK, 18) + r(157, 24, 86, 172, PAPER, 12) +
      r(186, 30, 28, 5, INK, 2.5) +
      c(200, 62, 12, LOW) + c(200, 58, 4.5, DEEP) + '<path d="M192 68a8 6 0 0 1 16 0" fill="' + DEEP + '"/>' +
      txt(200, 96, 'Loan offer', 8.5, INK, ' text-anchor="middle" opacity=".6" font-weight="600"') +
      txt(200, 116, 'KSh 5,000', 14, INK, ' text-anchor="middle"') +
      r(170, 128, 60, 6, LOW, 3) + r(170, 128, 38, 6, DEEP, 3) +
      r(168, 150, 64, 20, DEEP, 7) + '<path d="M193 160l5 5 9-10" fill="none" stroke="' + PAPER + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      r(168, 174, 64, 14, LOW, 6) +
      // gauge
      '<path d="M282 150a44 44 0 0 1 88 0" fill="none" stroke="' + MID + '" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M282 150a44 44 0 0 1 22-38" fill="none" stroke="' + DEEP + '" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M326 150l22-30" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + c(326, 150, 7, INK) +
      c(300, 60, 14, SUN) + txt(300, 64.5, '?', 13, INK, ' text-anchor="middle"'));
  },
  // A boda with a delivery box on a Nairobi road
  DA: function () {
    var city = [[10, 96, 34, 76], [50, 70, 28, 102], [84, 110, 44, 62], [290, 84, 32, 88], [328, 104, 40, 68], [372, 62, 26, 110]]
      .map(function (b) { return r(b[0], b[1], b[2], b[3], LOW, 4); }).join('');
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) + city + r(0, 172, 400, 48, ROAD) +
      '<path d="M0 198h400" stroke="' + MARK + '" stroke-width="3" stroke-dasharray="22 16" opacity=".8"/>' +
      '<path d="M52 130h34M40 146h30M60 114h22" stroke="' + MID + '" stroke-width="4" stroke-linecap="round"/>' +
      // delivery box and bike
      r(112, 90, 48, 42, DEEP, 6) + '<path d="M126 111l7 7 13-14" fill="none" stroke="' + PAPER + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M148 166l34-22h52M236 118l18 48M228 112l18 6" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      r(146, 130, 70, 13, INK, 6.5) + r(196, 126, 40, 18, DEEP, 9) +
      c(148, 166, 21, SKY, ' stroke="' + INK + '" stroke-width="7"') + c(254, 166, 21, SKY, ' stroke="' + INK + '" stroke-width="7"') + c(148, 166, 4, INK) + c(254, 166, 4, INK) +
      // rider
      '<path d="M178 130c0-22 8-40 24-46l12 10c-8 10-10 22-10 36z" fill="' + SUN + '"/>' +
      '<path d="M206 92l28 24" stroke="' + SUN + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M186 134l28 14-4 20" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
      c(214, 68, 15, INK) + '<path d="M216 66h13" stroke="' + SKY + '" stroke-width="5" stroke-linecap="round"/>' +
      // destination pin
      '<path d="M262 150C290 140 316 120 334 96" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round"/>' +
      '<path d="M344 40a20 20 0 0 1 20 20c0 15-20 34-20 34s-20-19-20-34a20 20 0 0 1 20-20z" fill="' + DEEP + '"/>' + c(344, 60, 7.5, PAPER));
  },
  // A SACCO counter, and one member's three different IDs
  DE: function () {
    function idcard(x, y, s, rot) {
      return '<g transform="rotate(' + rot + ' ' + (x + 44) + ' ' + (y + 15) + ')">' + r(x, y, 88, 30, PAPER, 6) + c(x + 15, y + 15, 7, MID) + txt(x + 28, y + 19.5, s, 10.5, INK) + '</g>';
    }
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) +
      r(148, 12, 104, 24, INK, 7) + txt(200, 29, 'SACCO', 12.5, PAPER, ' text-anchor="middle" letter-spacing="1.5"') +
      r(104, 46, 192, 100, PAPER, 8, ' stroke="' + INK + '" stroke-width="4"') +
      c(200, 86, 17, MID) + '<path d="M166 146c0-24 14-38 34-38s34 14 34 38z" fill="' + DEEP + '"/>' +
      '<path d="M184 146h32" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>' +
      // ledgers
      r(22, 108, 62, 12, DEEP, 3) + r(28, 94, 56, 12, INK, 3) + r(20, 80, 60, 12, MID, 3) + r(26, 122, 58, 12, MID, 3) +
      // database
      r(320, 78, 56, 58, DEEP) + '<ellipse cx="348" cy="136" rx="28" ry="9" fill="' + DEEP + '"/>' +
      '<ellipse cx="348" cy="78" rx="28" ry="9" fill="' + MID + '"/>' +
      '<path d="M320 98a28 9 0 0 0 56 0M320 117a28 9 0 0 0 56 0" fill="none" stroke="' + SKY + '" stroke-width="2.5"/>' +
      r(0, 144, 400, 12, INK) + r(0, 156, 400, 64, DEEP) +
      idcard(26, 172, 'M-00412', -4) + idcard(156, 176, '412/NKR', 3) + idcard(286, 170, '0412', -2));
  },
  // A boardroom, a chart on the wall and someone presenting
  ST: function () {
    var heads = [86, 142, 258, 314].map(function (x) {
      return '<path d="M' + (x - 20) + ' 158c0-18 8-26 20-26s20 8 20 26z" fill="' + MID + '"/>' + c(x, 118, 12, MID);
    }).join('');
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) + r(0, 190, 400, 30, LOW) +
      r(118, 18, 150, 80, INK, 8) +
      r(136, 70, 14, 16, MID, 2) + r(158, 60, 14, 26, MID, 2) + r(180, 50, 14, 36, MID, 2) + r(202, 40, 14, 46, DEEP, 2) +
      '<path d="M132 60l26-12 22-6 24-14" fill="none" stroke="' + SUN + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M230 36h24M230 46h18" stroke="' + PAPER + '" stroke-width="3" stroke-linecap="round" opacity=".55"/>' +
      // presenter
      c(304, 52, 12, INK) + r(292, 68, 24, 64, INK, 11) + '<path d="M296 80l-24-16" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>' +
      heads +
      '<ellipse cx="200" cy="170" rx="168" ry="34" fill="' + DEEP + '"/>' + '<ellipse cx="200" cy="165" rx="168" ry="30" fill="' + DEEP + '"/>' +
      '<ellipse cx="200" cy="164" rx="150" ry="22" fill="' + PAPER + '" opacity=".12"/>' +
      r(120, 156, 36, 22, PAPER, 3, ' opacity=".9" transform="skewX(-12)"') + r(244, 156, 36, 22, PAPER, 3, ' opacity=".9" transform="skewX(12)"') +
      r(186, 160, 28, 5, SUN, 2.5));
  },
  // Water pipes, a leak, a meter and a jerrycan at the tap
  SY: function () {
    function drop(x, y, s, fill) {
      return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-10C5-3 7 1 7 4.5a7 7 0 0 1-14 0C-7 1-5-3 0-10z" fill="' + fill + '"/>';
    }
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) + r(0, 192, 400, 28, LOW) +
      r(0, 32, 400, 28, DEEP) +
      [70, 200, 316].map(function (x) { return r(x, 24, 13, 44, INK, 3); }).join('') +
      // branch to the tap
      r(120, 58, 22, 54, DEEP) + r(114, 66, 34, 10, INK, 3) + r(112, 106, 38, 12, INK, 4) +
      '<path d="M131 100h-34M97 92v16" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      r(125, 118, 12, 12, INK, 2) + drop(131, 144, 0.7, DEEP) +
      // jerrycan
      r(108, 154, 46, 44, SUN, 7) + '<path d="M118 154v-8h16l8 8" fill="none" stroke="' + SUN + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M118 170l26 20M144 170l-26 20" stroke="' + INK + '" stroke-width="2.5" opacity=".35" stroke-linecap="round"/>' +
      // the leak
      '<path d="M250 60l5-9 5 7 6-8 4 10" fill="' + SKY + '"/>' +
      drop(256, 84, 1, DEEP) + drop(270, 112, 0.8, MID) + drop(252, 132, 0.9, DEEP) + drop(266, 160, 0.7, MID) + drop(280, 80, 0.6, MID) + drop(244, 108, 0.6, MID) +
      '<ellipse cx="260" cy="198" rx="46" ry="9" fill="' + MID + '"/>' + '<ellipse cx="256" cy="198" rx="24" ry="4.5" fill="' + DEEP + '" opacity=".5"/>' +
      // meter
      c(352, 104, 28, PAPER, ' stroke="' + INK + '" stroke-width="5"') + r(346, 58, 12, 20, INK) +
      '<path d="M334 110a18 18 0 0 1 36 0" fill="none" stroke="' + MID + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M352 110l-11-12" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' + c(352, 110, 4, INK) +
      txt(352, 124, '42%', 9, INK, ' text-anchor="middle"'));
  },
  // A community clinic, patient files, a phone app with a lock, and a shield over it all
  DG: function () {
    var clinic = '<path d="M18 98l74-42 74 42z" fill="' + INK + '"/>' + r(28, 96, 128, 94, PAPER) +
      r(38, 110, 26, 20, SKY, 3) + r(120, 110, 26, 20, SKY, 3) + r(76, 140, 32, 50, MID, 3) +
      r(88, 104, 8, 26, DEEP, 2) + r(79, 113, 26, 8, DEEP, 2);
    var files = r(178, 150, 66, 40, SUN, 5) + r(182, 141, 26, 12, SUN, 3) +
      '<path d="M190 166h42M190 176h30" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" opacity=".35"/>';
    var phone = r(194, 52, 44, 80, INK, 8) + r(200, 62, 32, 58, SKY, 3) +
      '<path d="M210 92v-5a6 6 0 0 1 12 0v5" fill="none" stroke="' + DEEP + '" stroke-width="3"/>' + r(206, 91, 20, 16, DEEP, 3) +
      c(216, 99, 2.5, PAPER);
    var shield = '<path d="M310 38l54 19v41c0 37-25 62-54 74-29-12-54-37-54-74V57z" fill="' + DEEP + '"/>' +
      '<path d="M310 54l40 14v30c0 27-18 46-40 55-22-9-40-28-40-55V68z" fill="' + PAPER + '" opacity=".14"/>' +
      '<path d="M292 100l12 12 24-26" fill="none" stroke="' + PAPER + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    return svg('0 0 400 220',
      r(0, 0, 400, 220, SKY) + r(0, 190, 400, 30, LOW) +
      '<path d="M160 120h30M242 100h12" stroke="' + MID + '" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>' +
      clinic + files + phone + shield);
  }
};

/* ---------- Icons (24px, stroke) ---------- */
function icon(body, more) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (more || '') + '>' + body + '</svg>';
}
var icons = {
  BI: icon('<path d="M3.5 20.5h17" /><path d="M7 17v-5M12 17V6M17 17v-8" stroke-width="3"/>'),
  DS: icon('<circle cx="6" cy="7" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="12" cy="17.5" r="2.6"/><path d="M8.5 7.3l7-.9M7.3 9.3l3.4 6M16.7 8.3l-3.5 7"/>'),
  DA: icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20.5 20.5M8 12.5v-2M10.5 12.5V8M13 12.5v-3"/>'),
  DE: icon('<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>'),
  ST: icon('<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>'),
  SY: icon('<path d="M4 4.5h16v11.5H11l-4.5 4v-4H4z"/><path d="M7.5 12.5l3-3 2.5 2 3.5-4"/>'),
  DG: icon('<path d="M12 3l7.5 2.8v5.7c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V5.8z"/><path d="M8.8 12.2l2.3 2.3 4.2-4.6"/>'),
  back: icon('<path d="M14.5 5l-7 7 7 7"/>', ' stroke-width="2.2"'),
  close: icon('<path d="M6 6l12 12M18 6L6 18"/>', ' stroke-width="2.2"'),
  check: icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>', ' stroke-width="2.6"'),
  checkCircle: '<svg viewBox="0 0 26 26" fill="none" aria-hidden="true"><circle cx="13" cy="13" r="12"/><path d="M7.5 13.5l3.7 3.7 7.3-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevron: icon('<path d="M6 9l6 6 6-6"/>', ' stroke-width="2.2"'),
  bulb: icon('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'),
  clock: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  offline: icon('<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4-2.5M19 13a10 10 0 0 0-5.5-2.8M2 9.5a15 15 0 0 1 4.2-2.7M22 9.5a15 15 0 0 0-11-3.9"/>'),
  people: icon('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.2c2.6.2 4.5 2.4 4.5 5.3"/>'),
  mic: icon('<path d="M5 9v6h3l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),
  eye: icon('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  lock: icon('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  target: icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>',
  copy: icon('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>'),
  print: icon('<path d="M7 8V3.5h10V8M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="6.5" rx="1"/>'),
  download: icon('<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14"/>')
};

var padlock = '<svg viewBox="0 0 92 108" aria-hidden="true">' +
  '<path class="shackle" d="M26 52V34a20 20 0 0 1 40 0v18" fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round"/>' +
  '<rect x="10" y="48" width="72" height="54" rx="15" fill="var(--accent)"/>' +
  '<circle cx="46" cy="70" r="7.5" fill="var(--on-accent)"/><rect x="42.5" y="72" width="7" height="15" rx="3.5" fill="var(--on-accent)"/></svg>';

var spotOk = '<svg class="spot-ok" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="26"/><path d="M15 27l7.5 7.5L37.5 18" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// a detour sign for a wrong turn
var spotNo = '<svg class="spot-no" viewBox="0 0 52 52" aria-hidden="true"><rect x="8" y="8" width="36" height="36" rx="8" transform="rotate(45 26 26)"/><path d="M19 34v-9a5 5 0 0 1 5-5h9M29 15.5l4.5 4.5-4.5 4.5" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ART = { hero: hero, scene: function (t) { return scenes[t](); }, icons: icons, padlock: padlock, spotOk: spotOk, spotNo: spotNo };

export default ART;
