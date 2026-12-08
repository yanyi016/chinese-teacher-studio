/* ==========================================================================
   TOOL 04｜教材比對資料庫 × TBCL 國教院分級分析儀（活力單欄版）
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    targetLevel: 2,
    selectedWord: null
  };

  function syncLevel() {
    state.targetLevel = YJ.getActiveLessonDetail().targetLevel || 2;
    state.selectedWord = null;
  }

  function render() {
    var root = document.getElementById('t4-root');
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, state.targetLevel);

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
          '<span class="small muted">👆 點擊上方語篇中任意詞彙，立即顯示 TBCL 等級、教材冊別與教育部辭典查詢連結。</span>' +
        '</div>' +

        '<div style="margin-top:14px">' +
          '<label class="field-label" style="margin-top:0">超綱詞清單（高於 TBCL 第 ' + state.targetLevel + ' 級）</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px">' + overHtml + '</div>' +
        '</div>' +

        '<details class="adv-drawer">' +
          '<summary>⚖️ 雙版本文本比對、教材冊別速查 & 官方資源庫 ▾</summary>' +
          '<div class="row-2" style="margin-top:10px">' +
            '<div><label class="field-label" style="margin-top:0">文本 A</label><textarea id="t4-cmp-a" rows="3">' + YJ.escapeHtml(lesson.text) + '</textarea></div>' +
            '<div><label class="field-label" style="margin-top:0">文本 B（貼上對照版本）</label><textarea id="t4-cmp-b" rows="3">我每天都在網路上買東西，雖然很方便，但是紙箱太多不環保。</textarea></div>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;flex-wrap:wrap;gap:8px">' +
            '<span class="small" id="t4-cmp-res"></span>' +
            '<button type="button" class="btn btn-xs btn-primary" id="t4-cmp-go">比對兩段文本</button>' +
          '</div>' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;margin:10px 0;font-size:13px">' +
            '<a target="_blank" rel="noopener" href="https://coct.naer.edu.tw/">COCT 語料庫 ↗</a>' +
            '<a target="_blank" rel="noopener" href="https://tocfl.edu.tw/">TOCFL 官網 ↗</a>' +
            '<a target="_blank" rel="noopener" href="https://dict.revised.moe.edu.tw/">教育部重編辭典 ↗</a>' +
            '<a target="_blank" rel="noopener" href="https://www.huayuworld.org/">全球華文網 ↗</a>' +
          '</div>' +
          '<div style="max-height:240px;overflow-y:auto"><table class="gap-table"><thead><tr><th>詞彙</th><th>拼音</th><th>TBCL</th><th>教材參考</th></tr></thead><tbody>' + tbRows + '</tbody></table></div>' +
        '</details>' +
      '</div>';

    bindEvents(stats);
  }

  function showInspector(word, lvl, tb, freq) {
    var py = YJ.lookupWordPinyin(word);
    var box = document.getElementById('t4-inspector');
    box.innerHTML = '' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<div><strong class="serif" style="font-size:22px">' + YJ.escapeHtml(word) + '</strong> ' +
        '<span class="mono small muted">' + YJ.escapeHtml(py) + '</span> ' +
        '<span class="tbcl-badge tbcl-' + lvl + '">' + (lvl ? 'TBCL 第 ' + lvl + ' 級' : '未收錄/專名') + '</span> ' +
        '<span class="small muted">出現 ' + freq + ' 次 · ' + YJ.escapeHtml(tb || '通用詞彙') + '</span></div>' +
        '<div style="display:flex;gap:8px">' +
          '<button type="button" class="btn btn-xs btn-primary" id="t4-w-say">🔊 朗讀</button>' +
          '<a class="btn btn-xs" target="_blank" rel="noopener" href="https://dict.revised.moe.edu.tw/search.jsp?md=1&word=' + encodeURIComponent(word) + '">教育部辭典 ↗</a>' +
        '</div>' +
      '</div>';
    document.getElementById('t4-w-say').addEventListener('click', function () { YJ.speak(word); });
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

    function runCmp() {
      var sa = YJ.analyzeText(document.getElementById('t4-cmp-a').value, state.targetLevel);
      var sb = YJ.analyzeText(document.getElementById('t4-cmp-b').value, state.targetLevel);
      var shared = Object.keys(sa.wordFreq).filter(function (k) { return sb.wordFreq[k]; });
      document.getElementById('t4-cmp-res').textContent =
        '文本 A：第 ' + sa.estimatedLevel + ' 級（' + sa.cjkChars + '字） vs 文本 B：第 ' + sb.estimatedLevel + ' 級（' + sb.cjkChars + '字） · 共同詞 ' + shared.length + ' 個';
    }
    runCmp();
    document.getElementById('t4-cmp-go').addEventListener('click', runCmp);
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
