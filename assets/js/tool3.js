/* ==========================================================================
   TOOL 03｜生詞示意表徵圖／影片生成器（活力單欄舞台版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var SVG_LIBRARY = {
    '獎學金': {
      tip: '學士帽＋金色獎盃＋獎勵金，一眼區分「獎學金(獎勵獲得)」與「學費(支付)」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<path d="M165 78 L210 58 L255 78 L210 98 Z" fill="#1E3A8A"/>' +
          '<rect x="184" y="86" width="52" height="12" rx="3" fill="#2563EB"/>' +
          '<path d="M180 110 H240 V142 C240 160 225 172 210 172 C195 172 180 160 180 142 Z" fill="#F59E0B"/>' +
          '<rect x="203" y="172" width="14" height="16" fill="#D97706"/><rect x="186" y="188" width="48" height="9" rx="4" fill="#B45309"/>' +
          '<circle cx="278" cy="152" r="21" fill="#E11D48"/><text x="278" y="159" text-anchor="middle" fill="#FFF" font-size="20" font-weight="bold">$</text>' +
          '<text x="210" y="222" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">成績優秀 → 獲得助學獎勵金</text>';
      }
    },
    '替': {
      tip: 'A 站在 B 的位置代為撐傘或付款，清楚呈現「A 替 B 做某事」的方向性。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<circle cx="135" cy="128" r="24" fill="#2563EB"/><rect x="114" y="156" width="42" height="44" rx="12" fill="#2563EB"/>' +
          '<circle cx="265" cy="136" r="22" fill="#059669"/><rect x="246" y="162" width="38" height="38" rx="10" fill="#059669"/>' +
          '<path d="M165 96 C205 50 285 50 315 96 Z" fill="#EA580C"/>' +
          '<line x1="240" y1="96" x2="180" y2="155" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="135" y="134" text-anchor="middle" fill="#FFF" font-size="15" font-weight="bold">A</text>' +
          '<text x="265" y="142" text-anchor="middle" fill="#FFF" font-size="15" font-weight="bold">B</text>' +
          '<text x="210" y="224" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">A 代替 B 完成動作</text>';
      }
    },
    '學費': {
      tip: '校門與繳費單、錢幣流向學校，對比「上學要支付的教育費用」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<polygon points="120,76 72,114 168,114" fill="#1E3A8A"/>' +
          '<rect x="84" y="114" width="72" height="66" fill="#FFF" stroke="#1E3A8A" stroke-width="2.5"/>' +
          '<rect x="108" y="144" width="24" height="36" fill="#2563EB"/>' +
          '<path d="M185 146 L240 146" stroke="#EA580C" stroke-width="3.5"/>' +
          '<rect x="255" y="96" width="96" height="84" rx="8" fill="#FFF" stroke="#93C5FD" stroke-width="2"/>' +
          '<circle cx="303" cy="154" r="15" fill="#F59E0B"/><text x="303" y="160" text-anchor="middle" fill="#FFF" font-size="15" font-weight="bold">$</text>' +
          '<text x="210" y="220" text-anchor="middle" fill="#059669" font-size="13" font-weight="bold">繳交給學校的教育費用</text>';
      }
    },
    '累': {
      tip: '低電量 10% 紅格電池加上白天上班、晚上念書的工作負荷，讓學習者秒懂身心疲憊。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFE4E6"/>' +
          '<rect x="140" y="62" width="140" height="66" rx="10" fill="#FFF" stroke="#0F172A" stroke-width="3.5"/>' +
          '<rect x="280" y="81" width="10" height="28" rx="3" fill="#0F172A"/>' +
          '<rect x="149" y="71" width="24" height="48" rx="4" fill="#E11D48"/>' +
          '<text x="225" y="104" text-anchor="middle" fill="#E11D48" font-size="20" font-weight="bold">10%</text>' +
          '<rect x="112" y="152" width="88" height="24" rx="4" fill="#2563EB"/><rect x="220" y="152" width="88" height="24" rx="4" fill="#F59E0B"/>' +
          '<text x="156" y="168" text-anchor="middle" fill="#FFF" font-size="12">白天上班</text>' +
          '<text x="264" y="168" text-anchor="middle" fill="#FFF" font-size="12">晚上念書</text>' +
          '<text x="210" y="218" text-anchor="middle" fill="#BE123C" font-size="13" font-weight="bold">精力耗盡、想休息</text>';
      }
    },
    '加油': {
      tip: '火箭升空能量意象，表達互相打氣、繼續努力的鼓勵語氣。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<polygon points="210,42 230,112 190,112" fill="#E11D48"/>' +
          '<rect x="193" y="112" width="34" height="52" rx="5" fill="#2563EB"/>' +
          '<path d="M196 170 L210 198 L224 170 Z" fill="#F59E0B"/>' +
          '<text x="210" y="224" text-anchor="middle" fill="#92400E" font-size="13" font-weight="bold">補滿能量、繼續努力！</text>';
      }
    },
    '芒果': {
      tip: '金黃果肉與切塊插牙籤，對應「黃色、香香的、甜甜的」感官記憶。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<ellipse cx="192" cy="126" rx="70" ry="46" transform="rotate(-16 192 126)" fill="#F59E0B" stroke="#D97706" stroke-width="2.5"/>' +
          '<path d="M238 72 Q262 52 280 74 Q256 84 238 72 Z" fill="#059669"/>' +
          '<rect x="282" y="130" width="40" height="40" rx="6" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>' +
          '<line x1="302" y1="104" x2="302" y2="136" stroke="#78350F" stroke-width="2.5"/>' +
          '<text x="210" y="218" text-anchor="middle" fill="#92400E" font-size="13" font-weight="bold">香香的、甜甜的夏季水果</text>';
      }
    },
    '環保杯': {
      tip: '打叉的一次性塑膠袋對比可重複使用的環保杯，突顯減塑行為。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#DCFCE7"/>' +
          '<rect x="86" y="80" width="66" height="82" rx="6" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>' +
          '<line x1="82" y1="76" x2="156" y2="166" stroke="#E11D48" stroke-width="4"/>' +
          '<line x1="156" y1="76" x2="82" y2="166" stroke="#E11D48" stroke-width="4"/>' +
          '<path d="M178 122 L222 122" stroke="#059669" stroke-width="3.5"/>' +
          '<polygon points="254,80 322,80 312,172 264,172" fill="#059669"/>' +
          '<rect x="247" y="68" width="82" height="13" rx="4" fill="#1E3A8A"/>' +
          '<text x="210" y="216" text-anchor="middle" fill="#059669" font-size="13" font-weight="bold">自備環保杯 · 減少塑膠垃圾</text>';
      }
    },
    '計畫': {
      tip: '日曆＋五年時間軸與步驟旗幟，清楚呈現「對未來的安排」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="75" y="54" width="270" height="126" rx="12" fill="#FFF" stroke="#93C5FD" stroke-width="2.5"/>' +
          '<line x1="115" y1="120" x2="305" y2="120" stroke="#2563EB" stroke-width="4" stroke-dasharray="6,4"/>' +
          '<circle cx="120" cy="120" r="14" fill="#2563EB"/><circle cx="210" cy="120" r="14" fill="#F59E0B"/><circle cx="300" cy="120" r="14" fill="#059669"/>' +
          '<text x="120" y="156" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="bold">第1年</text>' +
          '<text x="210" y="156" text-anchor="middle" fill="#92400E" font-size="12" font-weight="bold">進修</text>' +
          '<text x="300" y="156" text-anchor="middle" fill="#059669" font-size="12" font-weight="bold">完成目標</text>' +
          '<text x="210" y="216" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">事先想好未來的步驟與目標</text>';
      }
    },
    '語言中心': {
      tip: '綠色黑板與四聲符號，代表外籍學生學習華語的大學教室。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EEF2FF"/>' +
          '<rect x="95" y="42" width="230" height="106" rx="10" fill="#059669" stroke="#92400E" stroke-width="5"/>' +
          '<text x="210" y="90" text-anchor="middle" fill="#FFF" font-size="24" font-weight="bold">你好！臺灣</text>' +
          '<text x="210" y="122" text-anchor="middle" fill="#D1FAE5" font-size="14">ā  á  ǎ  à  ·  學華語</text>' +
          '<circle cx="155" cy="180" r="16" fill="#F59E0B"/><circle cx="210" cy="180" r="16" fill="#2563EB"/><circle cx="265" cy="180" r="16" fill="#E11D48"/>' +
          '<text x="210" y="224" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">外國學生學中文的學校機構</text>';
      }
    },
    '高鐵': {
      tip: '橘白流線型列車與高速線條，傳達「又快又舒服」的長途交通工具。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFF7ED"/>' +
          '<line x1="40" y1="158" x2="380" y2="158" stroke="#64748B" stroke-width="4"/>' +
          '<path d="M90 152 L130 92 Q150 82 280 82 L320 82 Q355 82 360 152 Z" fill="#FFF" stroke="#EA580C" stroke-width="3"/>' +
          '<rect x="145" y="102" width="160" height="22" rx="6" fill="#1E3A8A"/>' +
          '<line x1="95" y1="138" x2="355" y2="138" stroke="#EA580C" stroke-width="6"/>' +
          '<text x="210" y="210" text-anchor="middle" fill="#C2410C" font-size="13" font-weight="bold">臺灣西部高速鐵路：又快又舒服</text>';
      }
    },
    '掛號': {
      tip: '拿著藍綠色健保卡到診所櫃檯領取號碼牌，建立就醫第一步流程。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<rect x="85" y="72" width="120" height="76" rx="10" fill="#0284C7"/>' +
          '<rect x="98" y="88" width="28" height="22" rx="4" fill="#FBBF24"/>' +
          '<text x="145" y="132" text-anchor="middle" fill="#FFF" font-size="14" font-weight="bold">健保卡</text>' +
          '<path d="M218 110 L256 110" stroke="#059669" stroke-width="4"/>' +
          '<rect x="266" y="72" width="84" height="76" rx="10" fill="#FFF" stroke="#059669" stroke-width="3"/>' +
          '<text x="308" y="106" text-anchor="middle" fill="#059669" font-size="12" font-weight="bold">候診號碼</text>' +
          '<text x="308" y="134" text-anchor="middle" fill="#E11D48" font-size="22" font-weight="bold">018</text>' +
          '<text x="210" y="212" text-anchor="middle" fill="#059669" font-size="13" font-weight="bold">看病第一步：櫃檯登記領號碼牌</text>';
      }
    }
  };

  var STYLES = [
    { key: 'warm watercolor textbook illustration in bright Taiwan daylight', label: '溫馨水彩插畫' },
    { key: 'clean vibrant flat vector illustration, high contrast', label: '鮮明扁平向量' },
    { key: 'warm hand-drawn anime style, expressive facial emotion', label: '手繪動畫風' },
    { key: 'candid lifestyle photography in Taiwan, 50mm lens, natural light', label: '臺灣生活攝影' }
  ];

  var state = {
    mode: 'image',
    word: '',
    scene: '',
    styleIdx: 0,
    ratio: '16:9',
    engine: 'Nano Banana / Gemini'
  };

  function getLessonWords() {
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
    return (lesson.vocab && lesson.vocab.length) ? lesson.vocab : stats.suggestedVocab;
  }

  function syncFromLesson() {
    var list = getLessonWords();
    var first = list[0] || { word: '計畫', visualHint: '看著地圖與行事曆規劃未來' };
    state.word = first.word;
    state.scene = first.visualHint || ('在臺灣日常生活中呈現「' + first.word + '」的清楚畫面');
  }

  function buildPrompt() {
    var style = STYLES[state.styleIdx].key;
    var w = state.word.trim() || '目標詞彙';
    var sc = state.scene.trim() || ('everyday Taiwan scene illustrating "' + w + '"');

    if (state.mode === 'image') {
      return [
        '[AI 生圖指令 · 建議貼至 ' + state.engine + ']',
        'A clear educational flashcard illustration representing the Mandarin Chinese word "' + w + '".',
        'Scene: ' + sc + ', set in modern everyday Taiwan with expressive body language and clear single focal point.',
        'Style: ' + style + '. Aspect ratio: ' + state.ratio + '.',
        'STRICT NEGATIVE: NO text, NO Chinese characters, NO letters, NO watermarks, NO speech bubbles.',
        '',
        '[課堂引導提問]',
        '1. 你在圖裡看到誰？他正在做什麼？',
        '2. 猜猜看這個動作或物品在中文裡叫什麼？'
      ].join('\n');
    }
    return [
      '[AI 短片指令 · 建議貼至 Veo / Sora / Runway]',
      'A 6-second continuous educational video clip (' + state.ratio + ') visually demonstrating the Mandarin word "' + w + '".',
      'Style: ' + style + ', natural daylight.',
      '3-Shot Storyboard:',
      '  - 0-2s: Wide establishing shot of ' + sc + '.',
      '  - 2-4s: Clear close-up on the key gesture or object interaction expressing "' + w + '".',
      '  - 4-6s: Expressive facial reaction confirming the meaning.',
      'STRICT NEGATIVE: NO on-screen subtitles, NO embedded text or signage.'
    ].join('\n');
  }

  function render() {
    var root = document.getElementById('t3-root');
    var words = getLessonWords();
    var svgItem = SVG_LIBRARY[state.word];

    var wordChips = words.slice(0, 10).map(function (v) {
      return '<button type="button" class="nav-chip' + (v.word === state.word ? ' active' : '') + '" data-pick-v="' + YJ.escapeHtml(v.word) + '" data-pick-s="' + YJ.escapeHtml(v.visualHint || '') + '">' +
        YJ.escapeHtml(v.word) +
      '</button>';
    }).join('');

    var previewHtml = svgItem
      ? '<div style="text-align:center"><svg id="t3-svg-el" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" style="width:100%;max-width:440px;border-radius:12px">' + svgItem.draw() + '</svg></div>' +
        '<p class="small" style="margin:10px 0 0;text-align:center;color:#E0F2FE">' + YJ.escapeHtml(svgItem.tip) + '</p>'
      : '<div class="stage-detail">' +
          '<div style="display:flex;align-items:baseline;gap:10px">' +
            '<strong class="serif" style="font-size:28px">' + YJ.escapeHtml(state.word) + '</strong>' +
            '<span class="mono" style="color:#BFDBFE">' + YJ.escapeHtml(YJ.lookupWordPinyin(state.word)) + '</span>' +
          '</div>' +
          '<p style="margin:8px 0 4px"><strong>構圖畫面：</strong>' + YJ.escapeHtml(state.scene) + '</p>' +
          '<p class="small" style="margin:0;color:#FDE047">畫風：' + YJ.escapeHtml(STYLES[state.styleIdx].label) + ' · 嚴格禁止生成亂碼文字與浮水印</p>' +
        '</div>';

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head">' +
          '<div class="seg-control">' +
            '<button type="button" class="seg-btn' + (state.mode === 'image' ? ' active' : '') + '" data-t3-mode="image">🖼️ 示意表徵圖</button>' +
            '<button type="button" class="seg-btn' + (state.mode === 'video' ? ' active' : '') + '" data-t3-mode="video">🎬 動作短片（6秒分鏡）</button>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            STYLES.map(function (st, idx) {
              return '<button type="button" class="btn btn-xs ' + (state.styleIdx === idx ? 'btn-primary' : '') + '" data-t3-style="' + idx + '">' + st.label + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<label class="field-label" style="margin-top:0">快選課文生詞（或自行輸入）</label>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px">' + wordChips + '</div>' +
        '<div class="row-2">' +
          '<div><label class="field-label" style="margin-top:0">目標生詞</label><input type="text" id="t3-word" value="' + YJ.escapeHtml(state.word) + '"></div>' +
          '<div><label class="field-label" style="margin-top:0">生活情境畫面描述</label><input type="text" id="t3-scene" value="' + YJ.escapeHtml(state.scene) + '"></div>' +
        '</div>' +
      '</div>' +

      '<div class="teach-stage-single">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">' +
          '<h2 style="margin:0;font-size:19px">🎨 示意視覺預覽</h2>' +
          (svgItem ? '<button type="button" class="speak-pill" id="t3-png-btn">⬇️ 存成 PNG 圖片</button>' : '') +
        '</div>' +
        previewHtml +
      '</div>' +

      '<div class="card">' +
        '<div id="t3-prompt-bar"></div>' +
        '<details class="adv-drawer">' +
          '<summary>進階設定（畫面比例與生成工具） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">畫面比例</label><select id="t3-ratio">' +
              ['16:9', '4:3', '1:1'].map(function (r) { return '<option' + (state.ratio === r ? ' selected' : '') + '>' + r + '</option>'; }).join('') +
            '</select></div>' +
            '<div><label class="field-label">目標模型</label><select id="t3-engine">' +
              ['Nano Banana / Gemini', 'Midjourney v6', 'DALL-E 3', 'Veo 3 / Sora'].map(function (e) { return '<option' + (state.engine === e ? ' selected' : '') + '>' + e + '</option>'; }).join('') +
            '</select></div>' +
          '</div>' +
        '</details>' +
      '</div>';

    bindEvents();
  }

  function exportSvgPng() {
    var svgEl = document.getElementById('t3-svg-el');
    if (!svgEl) return;
    var xml = new XMLSerializer().serializeToString(svgEl);
    var url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
    var img = new Image();
    img.onload = function () {
      var canvas = document.createElement('canvas');
      canvas.width = 840; canvas.height = 480;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob(function (blob) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = state.word + '-示意圖.png';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 200);
        YJ.showToast('已匯出 PNG 圖片', 'ok');
      }, 'image/png');
    };
    img.src = url;
  }

  function bindEvents() {
    document.querySelectorAll('[data-t3-mode]').forEach(function (b) {
      b.addEventListener('click', function () { state.mode = b.getAttribute('data-t3-mode'); render(); });
    });
    document.querySelectorAll('[data-pick-v]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.word = b.getAttribute('data-pick-v');
        state.scene = b.getAttribute('data-pick-s') || ('在臺灣日常生活中呈現「' + state.word + '」');
        render();
      });
    });
    document.querySelectorAll('[data-t3-style]').forEach(function (b) {
      b.addEventListener('click', function () { state.styleIdx = parseInt(b.getAttribute('data-t3-style'), 10); render(); });
    });
    document.getElementById('t3-word').addEventListener('input', function () { state.word = this.value; });
    document.getElementById('t3-scene').addEventListener('input', function () { state.scene = this.value; });
    ['t3-ratio', 't3-engine'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', function () {
        state.ratio = document.getElementById('t3-ratio').value;
        state.engine = document.getElementById('t3-engine').value;
      });
    });
    var pngBtn = document.getElementById('t3-png-btn');
    if (pngBtn) pngBtn.addEventListener('click', exportSvgPng);

    YJ.renderPromptActionBar('t3-prompt-bar', '生詞示意表徵圖／影片 AI 提示詞', buildPrompt);
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool3', function () { syncFromLesson(); render(); });
    syncFromLesson();
    render();

    document.getElementById('t3-random-btn').addEventListener('click', function () {
      var list = getLessonWords();
      var pick = YJ.pickRandom(list, list.find(function (x) { return x.word === state.word; }));
      if (pick) {
        state.word = pick.word;
        state.scene = pick.visualHint || ('在臺灣日常生活中呈現「' + pick.word + '」');
        state.styleIdx = Math.floor(Math.random() * STYLES.length);
        render();
        YJ.showToast('已隨機挑選「' + pick.word + '」', 'ok');
      }
    });
  });
})();
