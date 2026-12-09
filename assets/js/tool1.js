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
    method: '情境導入＋詞彙搭配（Lexical Approach）',
    format: 'Gamma.app 逐頁簡報大綱（含排版視覺指示）',
    duration: '50 分鐘（標準單節課）',
    scaffold: '繁體漢字＋漢語拼音＋簡短英文關鍵詞',
    quizType: '4 題生活情境選詞填空＋2 題師生口語問答',
    strictOov: true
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
    var cefrMap = { 1: 'CEFR A1（入門基礎）', 2: 'CEFR A2（初級進階）', 3: 'CEFR B1（中級進階）', 4: 'CEFR B2+（中高級流利）' };
    var levelLabel = 'TBCL 第 ' + state.level + ' 級';
    var cefrLabel = cefrMap[state.level] || 'CEFR A2–B1';
    var wordsLines = picked.map(function (v, i) {
      var extra = [v.en, v.simpleDef].filter(Boolean).join(' — ');
      return (i + 1) + '. **' + v.word + '**（' + (v.pinyin || YJ.lookupWordPinyin(v.word)) + '｜' + (v.pos || '詞彙') + '）' + (extra ? '：' + extra : '');
    }).join('\n');

    return [
      '你是一位擁有 10 年以上經驗的臺灣對外華語（TCSL）教材研發總監與簡報架構師，專精第二語言習得（SLA）、i+1 可理解輸入控制與多模態教學簡報設計。',
      '',
      '【教學任務與學習者檔案】',
      '- 基準單元：《' + lesson.title + '》',
      '- 學生程度：**' + levelLabel + '**（約當 ' + cefrLabel + '）',
      '- 學習者母語背景：' + state.l1,
      '- 教學取向：' + state.method,
      '- 授課時間規劃：' + state.duration,
      '- 投影片語言支架：' + state.scaffold,
      '- 輸出形式：' + state.format,
      '',
      '【基準課文語境（供例句與情境延伸對齊）】',
      '"""',
      lesson.text,
      '"""',
      '',
      '【本課目標生詞清單（共 ' + picked.length + ' 詞）】',
      wordsLines,
      '',
      '【逐頁簡報結構藍圖（請逐頁用 `---` 分隔）】',
      '1. **第 1 頁｜暖身與情境導入頁**：設計 1 張貼近臺灣生活的視覺情境描述＋3 句啟動先備知識的熱身提問（Warm-up Questions），讓學生先說再看詞。',
      '2. **核心生詞教學頁（每詞獨立 1 頁，共 ' + picked.length + ' 頁）**：每頁須完整呈現以下 6 個教學模組：',
      '- 詞頭資訊：依「' + state.scaffold + '」規格標示詞彙與詞性。',
      '- 學生友善釋義：用淺白生活詞彙寫出 1 句核心意思，避免抽象辭典定義。',
      '- 高頻詞彙搭配（Collocations）：列出 2–3 組最常連用的搭配（如「動詞＋此詞」或「此詞＋名詞」），並標示常見不當搭配提醒。',
      '- 臺灣生活情境例句：提供 2 句自然對話式例句（第 1 句貼近本課課文、第 2 句遷移至校園／超商／租屋／交通真實場景）。',
      '- 母語盲點與近義辨析：針對「' + state.l1 + '」說明 1 個易錯點或與相近詞的使用界線。',
      '- 課堂微互動（CCQ 概念查核提問）＋投影片配圖建議：1 句讓學生能立刻舉手回答的檢核問題，以及建議擺放的圖片畫面描述。',
      '3. **語義群組總複習與產出頁**：依語意或功能將本課 ' + picked.length + ' 詞分組（並附 1 頁雙人 2 分鐘口語小任務，要求至少串用 3 個目標生詞）。',
      '4. **隨堂評量與教師解答頁**：依「' + state.quizType + '」產出練習題，最後另起一頁列出完整教師解答與錯題講解提示。',
      '',
      '【語言控管與品質自檢規範】',
      '- **超綱詞控制**：' + (state.strictOov ? '嚴格執行 i+1 控管！所有「給學生看的釋義、例句與練習題幹」用詞不可高於【' + levelLabel + '】，禁止艱深書面語或成語。' : '以【' + levelLabel + '】為基準，若遇少量高一級關鍵詞請在教師備註加注白話替換。'),
      '- **在地化用語規範**：全面使用**臺灣繁體中文**與臺灣日常用語（如「公車、捷運、便當、超商、計程車、影印、垃圾桶」），勿混用大陸用語或簡體字。',
      '- **講者備忘錄（Speaker Notes）**：每頁末加上 2 句給老師的「課堂帶領話術與節奏時間分配」。',
      '- 輸出最後請附【教師快速檢查表】，確認無超綱詞、例句語調自然且時間可於「' + state.duration + '」內完成。'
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
        '<details class="adv-drawer">' +
          '<summary>⚙️ 進階簡報設定（母語背景、教學取向、支架、時長與評量） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">學習者母語背景</label><select id="t1-l1">' +
              ['跨國混班（英語輔助）', '日語母語者', '韓語母語者', '越南語母語者', '歐美英語母語者', '純華語直接法'].map(function (o) {
                return '<option' + (state.l1 === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">教學取向</label><select id="t1-method">' +
              ['情境導入＋詞彙搭配（Lexical Approach）', '構詞語素拆解（以舊帶新）', '任務型問答導入（TBLT）', '直接法（全中文情境推論）'].map(function (o) {
                return '<option' + (state.method === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">課堂時間規格</label><select id="t1-duration">' +
              ['25 分鐘（生詞精講微課）', '50 分鐘（標準單節課）', '90 分鐘（生詞＋任務輸出連堂）'].map(function (o) {
                return '<option' + (state.duration === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">簡報注音／拼音支架</label><select id="t1-scaffold">' +
              ['繁體漢字＋漢語拼音＋簡短英文關鍵詞', '繁體漢字＋漢語拼音＋注音符號', '僅繁體漢字＋漢語拼音（全中文環境）', '僅繁體漢字（進階去拼音練習）'].map(function (o) {
                return '<option' + (state.scaffold === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">課堂測驗題型</label><select id="t1-quiz-type">' +
              ['4 題生活情境選詞填空＋2 題師生口語問答', '配對連線題＋3 題造句接龍', '看圖搶答遊戲（Kahoot / Quizizz 形式）'].map(function (o) {
                return '<option' + (state.quizType === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">目標簡報格式</label><select id="t1-format">' +
              ['Gamma.app 逐頁簡報大綱（含排版視覺指示）', 'Canva / Google Slides 逐頁分區文案', 'PowerPoint 投影片講稿＋動畫建議'].map(function (o) {
                return '<option' + (state.format === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label style="display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:13px;font-weight:700;color:var(--ink-2)">' +
            '<input type="checkbox" id="t1-strict-oov"' + (state.strictOov ? ' checked' : '') + '> 嚴格執行 i+1 超綱詞控制（所有學生版釋義與例句皆不可超綱）' +
          '</label>' +
        '</details>' +
        '<div id="t1-prompt-slot"></div>' +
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

      '<div id="t1-lesson-ctx"></div>';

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

    ['t1-l1', 't1-method', 't1-duration', 't1-scaffold', 't1-quiz-type', 't1-format', 't1-strict-oov'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.l1 = document.getElementById('t1-l1').value;
        state.method = document.getElementById('t1-method').value;
        state.duration = document.getElementById('t1-duration').value;
        state.scaffold = document.getElementById('t1-scaffold').value;
        state.quizType = document.getElementById('t1-quiz-type').value;
        state.format = document.getElementById('t1-format').value;
        state.strictOov = document.getElementById('t1-strict-oov').checked;
      });
    });

    YJ.registerPrompt('生詞簡報製作 AI 提示詞', buildPrompt, 't1-prompt-slot');
    YJ.renderLessonContextCard('t1-lesson-ctx', {
      highlightWords: picked.map(function (v) { return v.word; }),
      onSwitch: function () { syncFromLesson(); render(); }
    });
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
