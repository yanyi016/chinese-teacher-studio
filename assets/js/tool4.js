/* ==========================================================================
   TOOL 04｜教材比對資料庫 × TBCL 國教院分級分析儀 × 雙版本深度比對儀
   ========================================================================== */
(function () {
  'use strict';

  var SIMPLIFIED_SAMPLES = {
    'study-plan': [
      '田中：安同，你在臺灣學多久中文？',
      '安同：五年。',
      '田中：為什麼要五年？',
      '安同：我先念一年中文，再念四年大學，所以一共五年。',
      '田中：哇，這要花很多錢吧！',
      '安同：對，可是我有獎學金，成績好就可以。你呢？',
      '田中：公司幫我付學費，我只要念兩年。白天上班，晚上念書，很累！',
      '安同：我們一起加油！'
    ].join('\n'),
    'night-market': [
      '如玉：這個黃色的水果是什麼？',
      '月美：是芒果，很香也很甜，給妳吃一塊。',
      '如玉：很好吃！那家店為什麼有很多人？',
      '月美：他們在買木瓜牛奶，很好喝又不貴。我們也買兩杯吧！'
    ].join('\n'),
    'eco-shopping': [
      '現在大家喜歡在網路上買東西，非常方便。可是這樣每天都有很多紙箱跟塑膠袋，對地球不太好。',
      '大為以前每個星期都買很多次，現在他改了習慣，出門自己帶杯子跟袋子，覺得更開心。'
    ].join('\n'),
    'clinic-visit': [
      '小林：你好，我今天喉嚨痛，也有一點發燒，請問怎麼看醫生？',
      '櫃檯：請給我你的健保卡，寫這張紙，等十五分鐘。',
      '醫生：你感冒了。記得早飯和晚飯以後吃藥，多喝水、多休息。'
    ].join('\n'),
    'hsr-travel': [
      '今天早上我買了悠遊卡，再去台北車站坐高鐵去臺南玩。',
      '高鐵車票比較貴，可是又快又好坐，不到兩個小時就到了。我們吃到了牛肉湯，真的很開心！'
    ].join('\n')
  };

  var state = {
    targetLevel: 2,
    cmpA: '',
    cmpB: '',
    cmpOpen: false,
    latestReport: ''
  };

  function getDefaultCompareB(lesson) {
    if (lesson.mode === 'preset' && SIMPLIFIED_SAMPLES[lesson.presetId]) {
      return SIMPLIFIED_SAMPLES[lesson.presetId];
    }
    return '今天天氣很好，我跟朋友去公園散步喝茶，雖然有點累，可是大家都很開心。';
  }

  function syncLevel() {
    var lesson = YJ.getActiveLessonDetail();
    state.targetLevel = lesson.targetLevel || 2;
    state.cmpA = lesson.text || '';
    state.cmpB = getDefaultCompareB(lesson);
  }

  function showInspector(word, lvl, tb, freqLabel) {
    var py = YJ.lookupWordPinyin(word);
    var box = document.getElementById('t4-inspector');
    if (!box) return;
    var fStr = typeof freqLabel === 'number' ? ('出現 ' + freqLabel + ' 次') : String(freqLabel || '詞彙檢視');
    box.innerHTML = '' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<div><strong class="serif" style="font-size:22px">' + YJ.escapeHtml(word) + '</strong> ' +
        '<span class="mono small muted">' + YJ.escapeHtml(py) + '</span> ' +
        '<span class="tbcl-badge tbcl-' + lvl + '">' + (lvl ? 'TBCL 第 ' + lvl + ' 級' : '未收錄/專名') + '</span> ' +
        '<span class="small muted">' + YJ.escapeHtml(fStr) + ' · ' + YJ.escapeHtml(tb || '通用詞彙') + '</span></div>' +
        '<div style="display:flex;gap:8px">' +
          '<button type="button" class="btn btn-xs btn-primary" id="t4-w-say">🔊 朗讀</button>' +
          '<a class="btn btn-xs" target="_blank" rel="noopener" href="https://dict.revised.moe.edu.tw/search.jsp?md=1&word=' + encodeURIComponent(word) + '">教育部辭典 ↗</a>' +
        '</div>' +
      '</div>';
    document.getElementById('t4-w-say').addEventListener('click', function () { YJ.speak(word); });
  }

  function buildStackedBar(title, sa, tgt) {
    var segs = [1, 2, 3, 4, 5, 0].map(function (lv) {
      var pct = lv === 5
        ? ((sa.levelPercents[5] || 0) + (sa.levelPercents[6] || 0) + (sa.levelPercents[7] || 0))
        : (sa.levelPercents[lv] || 0);
      if (pct <= 0) return '';
      var label = lv === 0 ? '未收錄/專名' : (lv === 5 ? '5–7 級' : (lv + ' 級'));
      return '<div class="cmp-bar-seg seg-' + lv + '" style="width:' + pct + '%" title="' + label + '：' + pct + '%"></div>';
    }).join('');

    var legend = [1, 2, 3, 4, 5].map(function (lv) {
      var pct = lv === 5
        ? ((sa.levelPercents[5] || 0) + (sa.levelPercents[6] || 0) + (sa.levelPercents[7] || 0))
        : (sa.levelPercents[lv] || 0);
      return 'L' + (lv === 5 ? '5+' : lv) + ':' + pct + '%';
    }).join(' · ');

    return '<div class="cmp-bar-group">' +
      '<div class="cmp-bar-head"><span>' + YJ.escapeHtml(title) + '（推估第 ' + sa.estimatedLevel + ' 級 · 超綱 ' + sa.overLevelWords.length + ' 詞）</span>' +
      '<span class="small muted">' + legend + '</span></div>' +
      '<div class="cmp-bar-track">' + (segs || '<div class="cmp-bar-seg seg-0" style="width:100%"></div>') + '</div>' +
      '<div class="small muted" style="margin-top:2px">目標基準（TBCL 第 ' + tgt + ' 級）符合度：<strong>' +
        ([1, 2, 3, 4, 5, 6, 7].reduce(function (acc, l) { return acc + (l <= tgt ? (sa.levelPercents[l] || 0) : 0); }, 0)) + '%</strong></div>' +
    '</div>';
  }

  function buildComparisonReport(sa, sb, shared, onlyA, onlyB, jaccard, reuseA, gShared, gOnlyA, gOnlyB, tgt) {
    return [
      '【語境工坊 · 雙版本文本 TBCL 比對報告】',
      '- 設定目標基準：TBCL 第 ' + tgt + ' 級',
      '- 難度等級：文本 A（第 ' + sa.estimatedLevel + ' 級） vs 文本 B（第 ' + sb.estimatedLevel + ' 級）',
      '- 字詞規模：文本 A（' + sa.cjkChars + ' 字 / 相異詞 ' + sa.uniqueCount + ' / TTR ' + sa.ttr + '%） vs 文本 B（' + sb.cjkChars + ' 字 / 相異詞 ' + sb.uniqueCount + ' / TTR ' + sb.ttr + '%）',
      '- 詞彙重疊度：Jaccard 重疊率 ' + jaccard + '%（文本 A 詞彙於 B 復現率 ' + reuseA + '%）',
      '- 超綱詞數量：文本 A ' + sa.overLevelWords.length + ' 詞 vs 文本 B ' + sb.overLevelWords.length + ' 詞',
      '- 共同詞彙（' + shared.length + '）：' + (shared.join('、') || '無'),
      '- 文本 A 獨有詞（' + onlyA.length + '）：' + (onlyA.join('、') || '無'),
      '- 文本 B 新增詞（' + onlyB.length + '）：' + (onlyB.join('、') || '無'),
      '- 共同語法：' + (gShared.join('、') || '無') + '｜A 獨有：' + (gOnlyA.join('、') || '無') + '｜B 新增：' + (gOnlyB.join('、') || '無')
    ].join('\n');
  }

  function render() {
    var root = document.getElementById('t4-root');
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, state.targetLevel);
    var lessons = window.YJ_LESSONS || {};

    var annotatedHtml = stats.tokens.map(function (tk, idx) {
      if (tk.isNewline) return '<br>';
      if (!tk.isWord) return YJ.escapeHtml(tk.text);
      var isOver = tk.level > state.targetLevel;
      return '<span class="tok-word tok-lvl-' + tk.level + (isOver ? ' tok-over' : '') + '" data-tok-idx="' + idx + '">' +
        YJ.escapeHtml(tk.text) +
      '</span>';
    }).join('');

    var overHtml = stats.overLevelWords.length
      ? stats.overLevelWords.map(function (o) {
          return '<button type="button" class="nav-chip" style="border-color:var(--orange);color:#C2410C;background:var(--orange-soft)" data-inspect-w="' + YJ.escapeHtml(o.word) + '">' +
            YJ.escapeHtml(o.word) + ' · L' + o.level +
          '</button>';
        }).join('')
      : '<span class="small" style="color:var(--ok);font-weight:700">✓ 全部詞彙皆符合 TBCL 第 ' + state.targetLevel + ' 級範圍</span>';

    var tbRows = Object.keys(window.YJ_DATA.TEXTBOOK_MAP || {}).map(function (w) {
      var lvl = window.YJ_DATA.TBCL_MAP[w] || 0;
      return '<tr><td><strong>' + YJ.escapeHtml(w) + '</strong></td><td class="mono small">' + YJ.escapeHtml(YJ.lookupWordPinyin(w)) + '</td><td>第 ' + lvl + ' 級</td><td class="small">' + YJ.escapeHtml(window.YJ_DATA.TEXTBOOK_MAP[w]) + '</td></tr>';
    }).join('');

    var presetOptions = '<option value="">快速載入文本 B 對照範本 ▾</option>' +
      '<option value="__simplified__">✨ 載入本課簡易降階改寫示範</option>' +
      Object.keys(lessons).map(function (id) {
        return '<option value="' + id + '">📖 載入課文：' + YJ.escapeHtml(lessons[id].title.split('（')[0]) + '</option>';
      }).join('');

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head">' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<span class="tbcl-badge">推估難度：第 ' + stats.estimatedLevel + ' 級</span>' +
            '<span class="small muted">中文字數 <strong>' + stats.cjkChars + '</strong> · 相異詞 <strong>' + stats.uniqueCount + '</strong> · 多樣性 <strong>' + stats.ttr + '%</strong></span>' +
          '</div>' +
          '<select id="t4-lvl-pick" style="width:auto;padding:5px 10px">' +
            [1, 2, 3, 4, 5, 6].map(function (l) {
              return '<option value="' + l + '"' + (state.targetLevel === l ? ' selected' : '') + '>目標基準：TBCL 第 ' + l + ' 級</option>';
            }).join('') +
          '</select>' +
        '</div>' +

        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;font-size:12px">' +
          '<span class="tok-word tok-lvl-1">1 級</span>' +
          '<span class="tok-word tok-lvl-2">2 級</span>' +
          '<span class="tok-word tok-lvl-3">3 級</span>' +
          '<span class="tok-word tok-lvl-4">4 級</span>' +
          '<span class="tok-word tok-lvl-5">5–7 級</span>' +
          '<span class="tok-word tok-lvl-3 tok-over">橘框＝超綱詞</span>' +
        '</div>' +

        '<div class="annotated-text" id="t4-annotated">' + annotatedHtml + '</div>' +

        '<div id="t4-inspector" class="card-soft" style="margin-top:14px">' +
          '<span class="small muted">👆 點擊上方語篇（或下方比對儀）中任意詞彙，立即顯示 TBCL 等級、教材冊別與教育部辭典查詢連結。</span>' +
        '</div>' +

        '<div style="margin-top:14px">' +
          '<label class="field-label" style="margin-top:0">超綱詞清單（高於 TBCL 第 ' + state.targetLevel + ' 級）</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px">' + overHtml + '</div>' +
        '</div>' +

        '<details class="adv-drawer" id="t4-cmp-drawer"' + (state.cmpOpen ? ' open' : '') + '>' +
          '<summary>⚖️ 雙版本文本深度比對儀（難度分布 · 詞彙覆蓋 · 逐詞差異 · 語法對比） ▾</summary>' +
          '<div class="cmp-toolbar">' +
            '<select id="t4-cmp-load-b" style="width:auto;max-width:100%;padding:5px 10px">' + presetOptions + '</select>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-xs" id="t4-cmp-swap">⇄ 互換 A / B</button>' +
              '<button type="button" class="btn btn-xs btn-primary" id="t4-cmp-go">⚡ 立即比對</button>' +
              '<button type="button" class="btn btn-xs btn-soft" id="t4-cmp-copy">📋 複製比對報告</button>' +
            '</div>' +
          '</div>' +
          '<div class="row-2">' +
            '<div><label class="field-label" style="margin-top:0">🅰️ 文本 A（原版課文／基準版本）</label><textarea id="t4-cmp-a" rows="4">' + YJ.escapeHtml(state.cmpA) + '</textarea></div>' +
            '<div><label class="field-label" style="margin-top:0">🅱️ 文本 B（降階改寫／對照教材）</label><textarea id="t4-cmp-b" rows="4">' + YJ.escapeHtml(state.cmpB) + '</textarea></div>' +
          '</div>' +
          '<div id="t4-cmp-res" style="margin-top:10px"></div>' +
        '</details>' +

        '<details class="adv-drawer">' +
          '<summary>📚 教材冊別速查 & 官方語料庫資源 ▾</summary>' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;margin:10px 0;font-size:13px">' +
            '<a target="_blank" rel="noopener" href="https://coct.naer.edu.tw/">COCT 語料庫 ↗</a>' +
            '<a target="_blank" rel="noopener" href="https://tocfl.edu.tw/tocfl/">TOCFL 官網 ↗</a>' +
            '<a target="_blank" rel="noopener" href="https://dict.revised.moe.edu.tw/">教育部重編辭典 ↗</a>' +
            '<a target="_blank" rel="noopener" href="https://www.huayuworld.org/">全球華文網 ↗</a>' +
          '</div>' +
          '<div class="table-scroll" style="max-height:240px;overflow-y:auto"><table class="gap-table"><thead><tr><th>詞彙</th><th>拼音</th><th>TBCL</th><th>教材參考</th></tr></thead><tbody>' + tbRows + '</tbody></table></div>' +
        '</details>' +
      '</div>';

    bindEvents(stats);
  }

  function bindEvents(stats) {
    document.getElementById('t4-lvl-pick').addEventListener('change', function () {
      state.targetLevel = parseInt(this.value, 10);
      render();
    });

    document.querySelectorAll('#t4-annotated .tok-word').forEach(function (sp) {
      sp.addEventListener('click', function () {
        var tk = stats.tokens[parseInt(sp.getAttribute('data-tok-idx'), 10)];
        if (tk) showInspector(tk.text, tk.level, tk.textbook, stats.wordFreq[tk.text] || 1);
      });
    });

    document.querySelectorAll('[data-inspect-w]').forEach(function (b) {
      b.addEventListener('click', function () {
        var w = b.getAttribute('data-inspect-w');
        var lvl = (window.YJ_DATA && window.YJ_DATA.TBCL_MAP[w]) || 0;
        var tb = (window.YJ_DATA && window.YJ_DATA.TEXTBOOK_MAP[w]) || '';
        showInspector(w, lvl, tb, stats.wordFreq[w] || 1);
      });
    });

    var cmpDrawer = document.getElementById('t4-cmp-drawer');
    if (cmpDrawer) {
      cmpDrawer.addEventListener('toggle', function () {
        state.cmpOpen = cmpDrawer.open;
      });
    }

    var inpA = document.getElementById('t4-cmp-a');
    var inpB = document.getElementById('t4-cmp-b');
    inpA.addEventListener('input', function () { state.cmpA = inpA.value; });
    inpB.addEventListener('input', function () { state.cmpB = inpB.value; });

    function runCmp() {
      var txtA = inpA.value;
      var txtB = inpB.value;
      state.cmpA = txtA;
      state.cmpB = txtB;
      var sa = YJ.analyzeText(txtA, state.targetLevel);
      var sb = YJ.analyzeText(txtB, state.targetLevel);
      var keysA = Object.keys(sa.wordFreq);
      var keysB = Object.keys(sb.wordFreq);

      var shared = keysA.filter(function (k) { return sb.wordFreq[k]; });
      var onlyA = keysA.filter(function (k) { return !sb.wordFreq[k]; });
      var onlyB = keysB.filter(function (k) { return !sa.wordFreq[k]; });

      var sortByLvl = function (list, freqObj) {
        return list.slice().sort(function (x, y) {
          var lx = (window.YJ_DATA && window.YJ_DATA.TBCL_MAP[x]) || 0;
          var ly = (window.YJ_DATA && window.YJ_DATA.TBCL_MAP[y]) || 0;
          return (ly - lx) || ((freqObj[y] || 0) - (freqObj[x] || 0));
        });
      };
      shared = sortByLvl(shared, sa.wordFreq);
      onlyA = sortByLvl(onlyA, sa.wordFreq);
      onlyB = sortByLvl(onlyB, sb.wordFreq);

      var unionCount = keysA.length + onlyB.length;
      var jaccard = unionCount > 0 ? Math.round((shared.length / unionCount) * 100) : 0;
      var reuseA = keysA.length > 0 ? Math.round((shared.length / keysA.length) * 100) : 0;

      var lvlDiff = sb.estimatedLevel - sa.estimatedLevel;
      var lvlTag = lvlDiff < 0
        ? '<span class="cmp-delta down">↓ B 難度降 ' + Math.abs(lvlDiff) + ' 級</span>'
        : (lvlDiff > 0 ? '<span class="cmp-delta up">↑ B 難度升 ' + lvlDiff + ' 級</span>' : '<span class="cmp-delta eq">＝ 兩篇同級</span>');

      var charDiff = sb.cjkChars - sa.cjkChars;
      var charTag = charDiff < 0
        ? '<span class="cmp-delta down">↓ 篇幅精簡 ' + Math.abs(charDiff) + ' 字</span>'
        : (charDiff > 0 ? '<span class="cmp-delta up">↑ B 多 ' + charDiff + ' 字</span>' : '<span class="cmp-delta eq">字數相同</span>');

      var overDiff = sb.overLevelWords.length - sa.overLevelWords.length;
      var overTag = overDiff < 0
        ? '<span class="cmp-delta down">✓ 超綱詞減少 ' + Math.abs(overDiff) + ' 個</span>'
        : (overDiff > 0 ? '<span class="cmp-delta up">⚠️ B 多 ' + overDiff + ' 個超綱詞</span>' : '<span class="cmp-delta eq">超綱詞數相同</span>');

      var ga = YJ.detectGrammar(txtA).matched.map(function (g) { return g.name; });
      var gb = YJ.detectGrammar(txtB).matched.map(function (g) { return g.name; });
      var gShared = ga.filter(function (n) { return gb.indexOf(n) !== -1; });
      var gOnlyA = ga.filter(function (n) { return gb.indexOf(n) === -1; });
      var gOnlyB = gb.filter(function (n) { return ga.indexOf(n) === -1; });

      state.latestReport = buildComparisonReport(sa, sb, shared, onlyA, onlyB, jaccard, reuseA, gShared, gOnlyA, gOnlyB, state.targetLevel);

      function makeChips(arr, emptyMsg) {
        if (!arr.length) return '<span class="small muted">' + emptyMsg + '</span>';
        return arr.map(function (w) {
          var lv = (window.YJ_DATA && window.YJ_DATA.TBCL_MAP[w]) || 0;
          var isOver = lv > state.targetLevel;
          return '<button type="button" class="cmp-word-chip' + (isOver ? ' is-over' : '') + '" data-cmp-w="' + YJ.escapeHtml(w) + '">' +
            YJ.escapeHtml(w) + (lv ? '<span class="muted">·L' + lv + '</span>' : '') +
          '</button>';
        }).join('');
      }

      function renderDiffTokens(tokens, otherFreqMap, uniqCls) {
        return tokens.map(function (tk) {
          if (tk.isNewline) return '<br>';
          if (!tk.isWord) return YJ.escapeHtml(tk.text);
          var isShared = Boolean(otherFreqMap[tk.text]);
          var isOver = tk.level > state.targetLevel;
          return '<span class="diff-tok ' + (isShared ? 'diff-shared' : uniqCls) + (isOver ? ' diff-over' : '') + '" data-cmp-w="' + YJ.escapeHtml(tk.text) + '">' +
            YJ.escapeHtml(tk.text) +
          '</span>';
        }).join('');
      }

      var resEl = document.getElementById('t4-cmp-res');
      resEl.innerHTML = '' +
        '<div class="cmp-kpi-grid">' +
          '<div class="cmp-kpi-card"><div class="cmp-kpi-label">推估 TBCL 等級</div><div class="cmp-kpi-val">L' + sa.estimatedLevel + ' vs L' + sb.estimatedLevel + '</div>' + lvlTag + '</div>' +
          '<div class="cmp-kpi-card"><div class="cmp-kpi-label">字數與相異詞</div><div class="cmp-kpi-val">' + sa.cjkChars + ' 字 vs ' + sb.cjkChars + ' 字</div>' + charTag + '</div>' +
          '<div class="cmp-kpi-card"><div class="cmp-kpi-label">詞彙重疊率 (Jaccard)</div><div class="cmp-kpi-val">' + jaccard + '% <span class="small muted">(' + shared.length + '詞)</span></div><span class="cmp-delta eq">A 詞於 B 復現 ' + reuseA + '%</span></div>' +
          '<div class="cmp-kpi-card"><div class="cmp-kpi-label">超綱詞（&gt; L' + state.targetLevel + '）</div><div class="cmp-kpi-val">' + sa.overLevelWords.length + ' 詞 vs ' + sb.overLevelWords.length + ' 詞</div>' + overTag + '</div>' +
        '</div>' +

        '<div class="cmp-bars-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;flex-wrap:wrap;gap:6px">' +
            '<strong class="small" style="color:var(--primary-dark)">📊 TBCL 各級詞彙分佈比例對照</strong>' +
            '<span class="small muted">青：L1 · 藍：L2 · 紫：L3 · 黃：L4 · 紅：L5+</span>' +
          '</div>' +
          buildStackedBar('🅰️ 文本 A', sa, state.targetLevel) +
          buildStackedBar('🅱️ 文本 B', sb, state.targetLevel) +
        '</div>' +

        '<div class="cmp-vocab-grid">' +
          '<div class="cmp-vocab-col"><h4>🤝 兩文共同詞 (' + shared.length + ')</h4><div class="cmp-chip-box">' + makeChips(shared, '無共同詞彙') + '</div></div>' +
          '<div class="cmp-vocab-col"><h4>🅰️ 僅文本 A 出現 (' + onlyA.length + ')</h4><div class="cmp-chip-box">' + makeChips(onlyA, 'A 詞彙已全部涵蓋') + '</div></div>' +
          '<div class="cmp-vocab-col"><h4>🅱️ 僅文本 B 新增 (' + onlyB.length + ')</h4><div class="cmp-chip-box">' + makeChips(onlyB, '無額外新增詞彙') + '</div></div>' +
        '</div>' +

        '<div class="cmp-diff-grid">' +
          '<div class="cmp-diff-pane"><h4>🅰️ 文本 A 原文差異標記（紅虛線＝僅 A 獨有）</h4><div class="cmp-diff-body">' + renderDiffTokens(sa.tokens, sb.wordFreq, 'diff-only-a') + '</div></div>' +
          '<div class="cmp-diff-pane"><h4>🅱️ 文本 B 原文差異標記（綠實線＝B 新增/替換）</h4><div class="cmp-diff-body">' + renderDiffTokens(sb.tokens, sa.wordFreq, 'diff-only-b') + '</div></div>' +
        '</div>' +

        '<div class="cmp-grammar-box">' +
          '<strong>🧩 偵測語法結構對比：</strong>' +
          '共同出現（' + (gShared.join('、') || '無') + '） · ' +
          '僅文本 A（' + (gOnlyA.join('、') || '無') + '） · ' +
          '僅文本 B（' + (gOnlyB.join('、') || '無') + '）' +
        '</div>';

      resEl.querySelectorAll('[data-cmp-w]').forEach(function (el) {
        el.addEventListener('click', function () {
          var w = el.getAttribute('data-cmp-w');
          var lv = (window.YJ_DATA && window.YJ_DATA.TBCL_MAP[w]) || 0;
          var tb = (window.YJ_DATA && window.YJ_DATA.TEXTBOOK_MAP[w]) || '';
          var fLabel = 'A 出現 ' + (sa.wordFreq[w] || 0) + ' 次 · B 出現 ' + (sb.wordFreq[w] || 0) + ' 次';
          showInspector(w, lv, tb, fLabel);
          YJ.showToast('已顯示「' + w + '」詞彙詳情於上方檢視卡', 'ok');
        });
      });
    }

    runCmp();
    document.getElementById('t4-cmp-go').addEventListener('click', function () {
      runCmp();
      YJ.showToast('已完成雙版本比對', 'ok');
    });

    document.getElementById('t4-cmp-swap').addEventListener('click', function () {
      var tmp = inpA.value;
      inpA.value = inpB.value;
      inpB.value = tmp;
      runCmp();
      YJ.showToast('已互換文本 A 與文本 B', 'ok');
    });

    document.getElementById('t4-cmp-load-b').addEventListener('change', function () {
      var val = this.value;
      if (!val) return;
      if (val === '__simplified__') {
        inpB.value = getDefaultCompareB(YJ.getActiveLessonDetail());
      } else if (window.YJ_LESSONS && window.YJ_LESSONS[val]) {
        inpB.value = window.YJ_LESSONS[val].text;
      }
      runCmp();
      this.value = '';
      YJ.showToast('已載入對照版本至文本 B', 'ok');
    });

    document.getElementById('t4-cmp-copy').addEventListener('click', function () {
      if (state.latestReport) YJ.copyText(state.latestReport, '雙文本比對報告');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool4', function () { syncLevel(); render(); });
    syncLevel();
    render();

    document.getElementById('t4-random-btn').addEventListener('click', function () {
      var ids = Object.keys(window.YJ_LESSONS || {});
      var pick = YJ.pickRandom(ids, YJ.getLessonState().presetId);
      if (pick) {
        YJ.loadPresetLesson(pick);
        YJ.updateNavAndSyncBar();
        syncLevel();
        render();
        YJ.showToast('已隨機切換課文並重新分析', 'ok');
      }
    });
  });
})();
