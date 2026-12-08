/* ==========================================================================
   TOOL 01｜生詞簡報製作提示詞生成器（活力寶藍單欄舞台版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    vocabList: [],
    selectedWords: {},
    level: 2,
    previewIdx: 0,
    flipped: false,
    defMode: 'simple', // simple | raw
    oovTip: '',
    l1: '跨國混班（英語輔助）',
    method: '情境導入＋詞彙搭配',
    format: 'Gamma.app 逐頁簡報大綱'
  };

  function syncFromLesson() {
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
    state.vocabList = (lesson.vocab && lesson.vocab.length) ? lesson.vocab.slice() : stats.suggestedVocab.slice();
    state.level = lesson.targetLevel || 2;
    state.selectedWords = {};
    state.vocabList.slice(0, 6).forEach(function (v) { state.selectedWords[v.word] = true; });
    state.previewIdx = 0;
    state.flipped = false;
    state.oovTip = '';
  }

  function getPickedVocab() {
    var picked = state.vocabList.filter(function (v) { return state.selectedWords[v.word]; });
    return picked.length ? picked : state.vocabList.slice(0, 5);
  }

  function buildPrompt() {
    var lesson = YJ.getActiveLessonDetail();
    var picked = getPickedVocab();
    var levelLabel = 'TBCL 第 ' + state.level + ' 級';
    var wordsLines = picked.map(function (v, i) {
      return (i + 1) + '. ' + v.word + '（' + (v.pinyin || YJ.lookupWordPinyin(v.word)) + '｜' + (v.pos || '詞彙') + '）';
    }).join('\n');

    return [
      '你是一位資深臺灣對外華語（TCSL）教材與簡報設計師。',
      '',
      '【教學資訊】',
      '- 單元課文：' + lesson.title,
      '- 學生程度：' + levelLabel,
      '- 母語背景：' + state.l1,
      '- 教學取向：' + state.method,
      '- 輸出格式：' + state.format,
      '',
      '【目標生詞（共 ' + picked.length + ' 詞）】',
      wordsLines,
      '',
      '【簡報製作規範】',
      '1. 超綱詞控制：所有給學生看的「釋義」與「例句」必須限制在【不高於 ' + levelLabel + '】詞彙內，不可出現艱深書面語。',
      '2. 每頁必備欄位：繁體漢字＋漢語拼音＋詞性、白話釋義、臺灣生活情境例句、1 句師生互動提問、版面視覺配圖建議。',
      '3. 全面使用臺灣繁體中文與臺灣慣用語，最後附 4 題課堂快問快答。'
    ].join('\n');
  }

  function highlightTextWithOov(txt) {
    var res = YJ.detectOverLevelWords(txt, state.level);
    return res.tokens.map(function (t) {
      if (t.isOver) {
        return '<span class="oov-tag" data-oov-word="' + YJ.escapeHtml(t.text) + '" data-oov-lv="' + t.level + '" title="超綱詞：點擊查看說明">' + YJ.escapeHtml(t.text) + '</span>';
      }
      return YJ.escapeHtml(t.text);
    }).join('');
  }

  function render() {
    var root = document.getElementById('t1-root');
    var picked = getPickedVocab();
    if (state.previewIdx >= picked.length) state.previewIdx = 0;
    var cur = picked[state.previewIdx] || { word: '計畫', pinyin: 'jì huà', pos: '動詞', en: 'Plan', simpleDef: '想好以後要做什麼事。', example: '我計畫明年去臺灣。' };
    var defText = state.defMode === 'raw' ? (cur.rawDef || cur.simpleDef) : cur.simpleDef;

    var chipsHtml = state.vocabList.map(function (v) {
      var on = !!state.selectedWords[v.word];
      return '<button type="button" class="nav-chip' + (on ? ' active' : '') + '" data-toggle-w="' + YJ.escapeHtml(v.word) + '">' +
        (on ? '✓ ' : '') + YJ.escapeHtml(v.word) +
      '</button>';
    }).join('');

    root.innerHTML = '' +
      '<div class="oov-banner">' +
        '<div><strong>⚠️ 教學語言難度監控（i+1 原則）：</strong>釋義與例句中的 <span class="oov-tag" data-oov-word="範例超綱詞" data-oov-lv="3">超綱詞</span> 會自動亮橘標記，點擊可看提醒！</div>' +
        '<span style="font-weight:800">基準：TBCL 第 ' + state.level + ' 級</span>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head">' +
          '<h2 class="card-title">選擇目標生詞與學生程度（已選 ' + picked.length + ' 詞）</h2>' +
          '<div class="seg-control">' +
            [1, 2, 3, 4].map(function (lv) {
              var labels = { 1: 'A1', 2: 'A2', 3: 'B1', 4: 'B2+' };
              return '<button type="button" class="seg-btn' + (state.level === lv ? ' active' : '') + '" data-set-lvl="' + lv + '">' + labels[lv] + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">' + chipsHtml + '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<input type="text" id="t1-add-word" placeholder="快速新增補充生詞（如：高鐵、悠遊卡）">' +
          '<button type="button" class="btn btn-soft btn-sm" id="t1-add-btn" style="white-space:nowrap">＋ 加入生詞</button>' +
        '</div>' +
      '</div>' +

      '<div class="teach-stage">' +
        '<div>' +
          '<div class="flashcard-3d' + (state.flipped ? ' flipped' : '') + '" id="t1-card">' +
            '<div class="flashcard-inner">' +
              '<div class="flash-face flash-front">' +
                '<span class="tbcl-badge">' + YJ.escapeHtml(cur.pos || '詞彙') + '</span>' +
                '<div class="serif" style="font-size:44px;font-weight:800;margin:6px 0">' + YJ.escapeHtml(cur.word) + '</div>' +
                '<div class="mono" style="font-size:18px;font-weight:700;color:var(--primary)">' + YJ.escapeHtml(cur.pinyin || YJ.lookupWordPinyin(cur.word)) + '</div>' +
                '<div class="small muted" style="margin-top:8px">👆 點擊卡片翻面看英文與解釋</div>' +
              '</div>' +
              '<div class="flash-face flash-back">' +
                '<div style="font-size:20px;font-weight:800;color:#B45309">' + YJ.escapeHtml(cur.en || cur.word) + '</div>' +
                '<div style="font-size:15px;font-weight:700;margin-top:8px">' + YJ.escapeHtml(cur.simpleDef) + '</div>' +
                '<div class="small" style="margin-top:8px;opacity:0.8">（再次點擊翻回正面）</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">' +
            '<button type="button" class="stage-arrow-btn" id="t1-prev">⬅ 上一個</button>' +
            '<strong style="font-size:14px">' + (state.previewIdx + 1) + ' / ' + picked.length + '</strong>' +
            '<button type="button" class="stage-arrow-btn" id="t1-next">下一個 ➡</button>' +
          '</div>' +
        '</div>' +

        '<div class="stage-detail">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
            '<h2 style="margin:0;font-size:21px">' + YJ.escapeHtml(cur.word) + ' <span class="mono" style="font-size:15px;opacity:0.9">(' + YJ.escapeHtml(cur.pinyin || YJ.lookupWordPinyin(cur.word)) + ')</span></h2>' +
            '<button type="button" class="speak-pill" id="t1-speak-w">🔊 朗讀生詞</button>' +
          '</div>' +
          (cur.en ? '<p style="margin:8px 0 4px"><strong>🌐 英文釋義：</strong><span style="color:#BFDBFE;font-weight:700">' + YJ.escapeHtml(cur.en) + '</span></p>' : '') +
          '<div style="display:flex;align-items:center;gap:6px;margin:8px 0 4px;flex-wrap:wrap">' +
            '<strong>💡 中文解釋：</strong>' +
            '<button type="button" class="btn btn-xs ' + (state.defMode === 'simple' ? 'btn-amber' : 'btn-soft') + '" id="t1-mode-simple">初級白話</button>' +
            (cur.rawDef ? '<button type="button" class="btn btn-xs ' + (state.defMode === 'raw' ? 'btn-amber' : 'btn-soft') + '" id="t1-mode-raw">進階原版（看超綱標記）</button>' : '') +
          '</div>' +
          '<p style="margin:4px 0 8px">' + highlightTextWithOov(defText) + '</p>' +
          '<p style="margin:8px 0"><strong>📖 情境例句：</strong><br><span style="color:#FDE047;font-size:16px">' + highlightTextWithOov(cur.example || '請試著用這個詞造句。') + '</span></p>' +
          (state.oovTip ? '<div class="oov-tooltip">' + state.oovTip + '</div>' : '') +
          '<button type="button" class="speak-pill speak-pill-white" id="t1-speak-ex" style="margin-top:6px">🔊 朗讀例句</button>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div id="t1-prompt-bar"></div>' +
        '<details class="adv-drawer">' +
          '<summary>進階簡報設定（母語背景、教學法、平台格式） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">學習者母語</label><select id="t1-l1">' +
              ['跨國混班（英語輔助）', '日語母語者', '韓語母語者', '越南語母語者', '純華語直接法'].map(function (o) {
                return '<option' + (state.l1 === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">教學取向</label><select id="t1-method">' +
              ['情境導入＋詞彙搭配', '構詞語素拆解（以舊帶新）', '任務型問答導入'].map(function (o) {
                return '<option' + (state.method === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">目標簡報格式</label>' +
          '<select id="t1-format">' +
            ['Gamma.app 逐頁簡報大綱', 'Canva / Google Slides 逐頁文案', 'PowerPoint 投影片結構'].map(function (o) {
              return '<option' + (state.format === o ? ' selected' : '') + '>' + o + '</option>';
            }).join('') +
          '</select>' +
        '</details>' +
      '</div>';

    bindEvents(picked, cur);
  }

  function bindEvents(picked, cur) {
    document.querySelectorAll('[data-toggle-w]').forEach(function (b) {
      b.addEventListener('click', function () {
        var w = b.getAttribute('data-toggle-w');
        state.selectedWords[w] = !state.selectedWords[w];
        state.oovTip = '';
        render();
      });
    });

    document.getElementById('t1-add-btn').addEventListener('click', function () {
      var val = document.getElementById('t1-add-word').value.trim();
      if (!val) return;
      val.split(/[、，,\s]+/).filter(Boolean).forEach(function (w) {
        if (!state.vocabList.some(function (x) { return x.word === w; })) {
          state.vocabList.unshift({ word: w, pinyin: YJ.lookupWordPinyin(w), pos: '詞彙', simpleDef: '教師補充生詞', example: '請用「' + w + '」造一個生活句子。' });
        }
        state.selectedWords[w] = true;
      });
      render();
    });

    document.querySelectorAll('[data-set-lvl]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.level = parseInt(b.getAttribute('data-set-lvl'), 10);
        state.oovTip = '';
        render();
      });
    });

    document.getElementById('t1-card').addEventListener('click', function () {
      state.flipped = !state.flipped;
      this.classList.toggle('flipped', state.flipped);
    });
    document.getElementById('t1-prev').addEventListener('click', function () {
      state.previewIdx = (state.previewIdx + picked.length - 1) % picked.length;
      state.flipped = false; state.oovTip = '';
      render();
    });
    document.getElementById('t1-next').addEventListener('click', function () {
      state.previewIdx = (state.previewIdx + 1) % picked.length;
      state.flipped = false; state.oovTip = '';
      render();
    });

    document.getElementById('t1-speak-w').addEventListener('click', function () { YJ.speak(cur.word); });
    document.getElementById('t1-speak-ex').addEventListener('click', function () { YJ.speak(cur.example || cur.word); });

    var ms = document.getElementById('t1-mode-simple');
    if (ms) ms.addEventListener('click', function () { state.defMode = 'simple'; state.oovTip = ''; render(); });
    var mr = document.getElementById('t1-mode-raw');
    if (mr) mr.addEventListener('click', function () { state.defMode = 'raw'; state.oovTip = ''; render(); });

    document.querySelectorAll('[data-oov-word]').forEach(function (sp) {
      sp.addEventListener('click', function () {
        var w = sp.getAttribute('data-oov-word');
        var lv = sp.getAttribute('data-oov-lv');
        state.oovTip = '⚠️ 超綱詞【' + YJ.escapeHtml(w) + '】（TBCL 第 ' + YJ.escapeHtml(lv) + ' 級）→ 建議改用更淺白的初級詞彙向學生說明！';
        render();
      });
    });

    ['t1-l1', 't1-method', 't1-format'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.l1 = document.getElementById('t1-l1').value;
        state.method = document.getElementById('t1-method').value;
        state.format = document.getElementById('t1-format').value;
      });
    });

    YJ.renderPromptActionBar('t1-prompt-bar', '生詞簡報製作 AI 提示詞', buildPrompt);
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool1', function () { syncFromLesson(); render(); });
    syncFromLesson();
    render();

    document.getElementById('t1-random-btn').addEventListener('click', function () {
      var pool = state.vocabList.slice().sort(function () { return Math.random() - 0.5; });
      state.selectedWords = {};
      pool.slice(0, 5).forEach(function (v) { state.selectedWords[v.word] = true; });
      state.previewIdx = 0; state.flipped = false;
      render();
      YJ.showToast('已隨機挑選 5 個生詞', 'ok');
    });
  });
})();
