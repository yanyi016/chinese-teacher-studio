/* ==========================================================================
   TOOL 02｜語法點簡報製作提示詞生成器（活力寶藍單欄舞台版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    activeId: '',
    matched: [],
    all: [],
    customExample: '',
    pedagogy: '引導發現法（先看對話例句再歸納公式）',
    l1: 'en',
    format: 'Gamma.app 逐頁簡報大綱'
  };

  function getActive() {
    return state.all.find(function (g) { return g.id === state.activeId; }) || state.all[0];
  }

  function syncFromLesson() {
    var lesson = YJ.getActiveLessonDetail();
    var det = YJ.detectGrammar(lesson.text);
    state.matched = det.matched;
    state.all = (window.YJ_DATA && window.YJ_DATA.GRAMMAR_PATTERNS) || [];
    if (lesson.grammarIds && lesson.grammarIds.length) state.activeId = lesson.grammarIds[0];
    else if (det.matched.length) state.activeId = det.matched[0].id;
    else if (state.all.length) state.activeId = state.all[0].id;
    updateExampleDefault();
  }

  function updateExampleDefault() {
    var gp = getActive();
    var hit = state.matched.find(function (m) { return m.id === gp.id; });
    state.customExample = (hit && hit.hitSentences[0]) || (gp.examples && gp.examples[0]) || '';
  }

  function buildPrompt() {
    var lesson = YJ.getActiveLessonDetail();
    var gp = getActive();
    var l1Note = state.l1 === 'mix'
      ? '綜整英／日／韓語母語常見遷移偏誤'
      : ((gp.l1Notes && gp.l1Notes[state.l1]) || '說明母語負遷移風險');

    return [
      '你是一位專精對外華語語法教學（TCSL）與簡報設計的教師。',
      '',
      '【教學目標】',
      '- 基準課文：' + lesson.title + '（TBCL 第 ' + lesson.targetLevel + ' 級）',
      '- 目標語法：' + gp.name + '（' + gp.level + '）',
      '- 結構公式：' + gp.form,
      '- 核心語意與語用：' + gp.meaning + ' ' + gp.pragmatics,
      '- 課文例句：「' + state.customExample + '」',
      '- L1 偏誤防雷：' + l1Note + '（典型錯句：' + gp.commonError + '）',
      '',
      '【簡報製作要求】',
      '- 教學流程：' + state.pedagogy,
      '- 簡報格式：' + state.format,
      '1. 用淺顯色塊標出句型公式（不講艱深語法術語）。',
      '2. 設計「何時該用 / 何時不能用」情境對比頁，以及 2 題「抓錯句」互動練習。',
      '3. 所有例句與練習須使用臺灣繁體字，且不超過 TBCL 第 ' + lesson.targetLevel + ' 級詞彙。'
    ].join('\n');
  }

  function render() {
    var root = document.getElementById('t2-root');
    var gp = getActive();
    var matchedIds = {};
    state.matched.forEach(function (m) { matchedIds[m.id] = true; });

    var hitBtns = state.matched.map(function (g) {
      return '<button type="button" class="nav-chip' + (g.id === gp.id ? ' active' : '') + '" data-pick-gp="' + g.id + '">' +
        YJ.escapeHtml(g.name) +
      '</button>';
    }).join('');

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head">' +
          '<h2 class="card-title">選擇目標語法點</h2>' +
          '<span class="tbcl-badge">' + YJ.escapeHtml(gp.level) + '</span>' +
        '</div>' +
        (state.matched.length ? (
          '<label class="field-label" style="margin-top:0">本課自動偵測到的語法</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">' + hitBtns + '</div>'
        ) : '') +
        '<div class="row-2">' +
          '<div>' +
            '<label class="field-label" style="margin-top:0">完整語法庫（26 項）</label>' +
            '<select id="t2-gp-select">' +
              state.all.map(function (g) {
                return '<option value="' + g.id + '"' + (g.id === gp.id ? ' selected' : '') + '>' +
                  (matchedIds[g.id] ? '[課文出現] ' : '') + g.name + '（' + g.level + '）' +
                '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="field-label" style="margin-top:0">課文示範例句（可修改）</label>' +
            '<input type="text" id="t2-example" value="' + YJ.escapeHtml(state.customExample) + '">' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="teach-stage-single">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">' +
          '<h2 style="margin:0;font-size:22px">🧩 ' + YJ.escapeHtml(gp.name) + '</h2>' +
          '<button type="button" class="speak-pill" id="t2-speak-ex">🔊 朗讀示範例句</button>' +
        '</div>' +
        '<div style="background:#FFFFFF;color:var(--primary-dark);padding:12px 16px;border-radius:10px;font-weight:800;font-size:16px;margin-bottom:14px">' +
          '結構公式：' + YJ.escapeHtml(gp.form) +
        '</div>' +
        '<div class="stage-detail">' +
          '<p style="margin:0 0 8px"><strong>💡 語意與語用：</strong>' + YJ.escapeHtml(gp.meaning + ' ' + gp.pragmatics) + '</p>' +
          '<p style="margin:8px 0"><strong>📖 情境例句：</strong><span style="color:#FDE047;font-size:16.5px;font-weight:700">' + YJ.escapeHtml(state.customExample) + '</span></p>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">' +
            '<div style="background:rgba(225,29,72,0.25);padding:10px 12px;border-radius:8px;font-size:13.5px"><strong>✕ 常見偏誤：</strong><br>' + YJ.escapeHtml(gp.commonError) + '</div>' +
            '<div style="background:rgba(5,150,105,0.28);padding:10px 12px;border-radius:8px;font-size:13.5px"><strong>✓ 教學提醒：</strong><br>' + YJ.escapeHtml(gp.correction) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div id="t2-prompt-bar"></div>' +
        '<details class="adv-drawer">' +
          '<summary>進階簡報設定（教學法、L1 偏誤對象、簡報格式） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">教學流程</label><select id="t2-pedagogy">' +
              ['引導發現法（先看對話例句再歸納公式）', 'PPP 教學法（呈現→練習→產出）', 'TBLT 任務型教學'].map(function (o) {
                return '<option' + (state.pedagogy === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">主要學習者母語</label><select id="t2-l1">' +
              '<option value="en"' + (state.l1 === 'en' ? ' selected' : '') + '>英語母語者</option>' +
              '<option value="ja"' + (state.l1 === 'ja' ? ' selected' : '') + '>日語母語者</option>' +
              '<option value="ko"' + (state.l1 === 'ko' ? ' selected' : '') + '>韓語母語者</option>' +
              '<option value="vi"' + (state.l1 === 'vi' ? ' selected' : '') + '>越南語母語者</option>' +
              '<option value="mix"' + (state.l1 === 'mix' ? ' selected' : '') + '>跨國混班</option>' +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">目標簡報格式</label>' +
          '<select id="t2-format">' +
            ['Gamma.app 逐頁簡報大綱', 'Canva / Google Slides 逐頁文案', 'PowerPoint 投影片腳本'].map(function (o) {
              return '<option' + (state.format === o ? ' selected' : '') + '>' + o + '</option>';
            }).join('') +
          '</select>' +
        '</details>' +
      '</div>';

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('[data-pick-gp]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.activeId = b.getAttribute('data-pick-gp');
        updateExampleDefault();
        render();
      });
    });

    document.getElementById('t2-gp-select').addEventListener('change', function () {
      state.activeId = this.value;
      updateExampleDefault();
      render();
    });

    document.getElementById('t2-example').addEventListener('input', function () {
      state.customExample = this.value;
    });

    ['t2-pedagogy', 't2-l1', 't2-format'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', function () {
        state.pedagogy = document.getElementById('t2-pedagogy').value;
        state.l1 = document.getElementById('t2-l1').value;
        state.format = document.getElementById('t2-format').value;
      });
    });

    document.getElementById('t2-speak-ex').addEventListener('click', function () {
      YJ.speak(state.customExample || getActive().name);
    });

    YJ.renderPromptActionBar('t2-prompt-bar', '語法點簡報製作 AI 提示詞', buildPrompt);
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool2', function () { syncFromLesson(); render(); });
    syncFromLesson();
    render();

    document.getElementById('t2-random-btn').addEventListener('click', function () {
      var pick = YJ.pickRandom(state.all, getActive());
      if (pick) {
        state.activeId = pick.id;
        updateExampleDefault();
        render();
        YJ.showToast('已隨機切換語法：' + pick.name, 'ok');
      }
    });
  });
})();
