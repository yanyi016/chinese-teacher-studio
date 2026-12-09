/* ==========================================================================
   TOOL 05｜Information Gap 資訊差工作單（活力單欄版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var EXTRA_TEMPLATES = [
    {
      title: '臺灣診所看病與交通資訊表',
      scenario: 'A 與 B 各自握有不同診所資訊，請透過華語提問補齊空白欄位。',
      headers: ['診所名稱', '看診科別', '晚上時間', '交通方式'],
      rows: [
        ['平安家醫診所', '家醫科／感冒', '18:00–21:00', '捷運 2 號出口走 3 分鐘'],
        ['大安耳鼻喉科', '耳鼻喉科', '17:30–20:30', '公車 278 號和平路口站'],
        ['健康中醫診所', '中醫內科', '18:30–21:30', '騎 YouBike 5 分鐘']
      ],
      askHints: ['「請問哪一家診所晚上看到九點半？」', '「去大安耳鼻喉科要搭幾號公車？」']
    },
    {
      title: '臺北語言中心附近租屋配對表',
      scenario: '兩位室友各自問到了不同房間的租金與設備，請互相確認。',
      headers: ['房屋代號', '每月房租', '距離學校', '包含設備'],
      rows: [
        ['A 雅房（三樓）', '8,500 元', '走路 8 分鐘', '冷氣、書桌、共用洗衣機'],
        ['B 套房（五樓）', '13,500 元', '搭捷運 2 站', '獨立衛浴、冰箱、陽台'],
        ['C 學生宿舍', '6,000 元', '校內走路 2 分鐘', '雙人房、水電費另計']
      ],
      askHints: ['「請問 B 套房一個月房租多少錢？」', '「哪一間有獨立衛浴和陽台？」']
    }
  ];

  var state = {
    title: '',
    scenario: '',
    headers: [],
    rows: [],
    askHints: [],
    maskPattern: [],
    viewMode: 'BOTH',
    tplIdx: -1,
    editorOpen: false,
    grouping: '雙人配對（Student A / Student B 互補）',
    scaffold: '提供完整提問句型＋澄清策略（初級友善）',
    taskGoal: '補齊資訊表格＋最後口頭彙報 3 句總結'
  };

  function generateMask(rows, cols) {
    return rows.map(function (_, r) {
      var rm = ['BOTH'];
      for (var c = 1; c < cols; c++) rm.push(((r + c) % 2 === 0) ? 'A' : 'B');
      return rm;
    });
  }

  function loadData(obj) {
    state.title = obj.title;
    state.scenario = obj.scenario;
    state.headers = obj.headers.slice();
    state.rows = obj.rows.map(function (r) { return r.slice(); });
    state.askHints = (obj.askHints || []).slice();
    state.maskPattern = generateMask(state.rows, state.headers.length);
  }

  function syncFromLesson() {
    state.tplIdx = -1;
    var lesson = YJ.getActiveLessonDetail();
    if (lesson.infoGap) {
      loadData(lesson.infoGap);
    } else {
      var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
      var kws = stats.suggestedVocab.slice(0, 3).map(function (v) { return v.word; });
      loadData({
        title: lesson.title + '｜資訊差任務',
        scenario: '兩位學習者分別持有課文關鍵線索的一部分，請透過提問補齊表格。',
        headers: ['人物／項目', '步驟一', '關鍵詞', '補充說明'],
        rows: [
          ['主角一', '先做什麼', kws[0] || '完成任務', '課文細節 A'],
          ['主角二', '再做什麼', kws[1] || '繼續下一步', '課文細節 B']
        ],
        askHints: ['「請問他先做了什麼？」', '「接下來呢？」']
      });
    }
  }

  function buildPrompt() {
    var lesson = YJ.getActiveLessonDetail();
    var tableLines = [state.headers.join(' | ')].concat(state.rows.map(function (r) { return r.join(' | '); })).join('\n');
    return [
      '你是一位專精任務型語言教學（TBLT）與交際式口語練習設計的臺灣華語（TCSL）教案設計師。',
      '',
      '【資訊差任務基本設定】',
      '- 基準課文：《' + lesson.title + '》（學生基準：**TBCL 第 ' + lesson.targetLevel + ' 級**）',
      '- 任務主題：' + state.title,
      '- 交際情境：' + state.scenario,
      '- 分組進行模式：' + state.grouping,
      '- 語言提問支架：' + state.scaffold,
      '- 任務終點產出：' + state.taskGoal,
      '',
      '【目前預設表格與教學內容（請以此為核心素材改編或擴充）】',
      '"""',
      tableLines,
      '建議提問：' + state.askHints.join(' ／ '),
      '"""',
      '',
      '【預期產出結構（請設計成可直接列印分發的 A4 雙面教學單）】',
      '1. **Student A 與 Student B 兩份互補資訊卡**：',
      '- 嚴格遵循資訊差原則：雙方空格完全互補不重疊，且每個空格旁附【必開口提問欄位提示】，確保學生無法「直接互看答案」或只用單字回答。',
      '- 每位學生卡額外設計 1 項「待對方反問的追問線索」，促進真正雙向溝通。',
      '2. **分層口語句型支架與澄清策略**：',
      '- 依「' + state.scaffold + '」規格，提供 4 句「主動提問句型」、3 句「完整回答句型」，以及 3 句真實溝通修復語（如「不好意思，請問你可以再說一次嗎？」「是〇〇還是〇〇？」）。',
      '3. **教師 12 分鐘課堂帶領步驟（Step-by-step）**：',
      '- 包含：規則示範 2 分鐘 → 學生背對背（或桌面立牌隔開）進行資訊交換 6 分鐘 → 任務後「' + state.taskGoal + '」口頭分享 4 分鐘。',
      '4. **教師解答核對總表（Answer Key）與延伸變化題**：列出雙方完整對照答案與 2 句進階跨情境遷移任務。',
      '',
      '【語言控管與規範】',
      '- 全面使用**臺灣繁體中文**與臺灣日常生活用語，用詞嚴格控制在 **TBCL 第 ' + lesson.targetLevel + ' 級** 以內。'
    ].join('\n');
  }

  function buildSheet(role) {
    var label = role === 'KEY' ? '教師解答核對版' : (role === 'A' ? 'Student A｜資訊卡' : 'Student B｜資訊卡');
    var body = state.rows.map(function (r, rIdx) {
      return '<tr>' + r.map(function (cell, cIdx) {
        if (role === 'KEY' || cIdx === 0) return '<td><strong>' + YJ.escapeHtml(cell) + '</strong></td>';
        var owner = (state.maskPattern[rIdx] && state.maskPattern[rIdx][cIdx]) || 'A';
        return owner === role ? '<td>' + YJ.escapeHtml(cell) + '</td>' : '<td class="gap-blank">（提問補齊）</td>';
      }).join('') + '</tr>';
    }).join('');

    return '<div class="infogap-sheet">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
        '<strong style="color:var(--primary-dark)">' + label + '</strong><span class="small muted">' + YJ.escapeHtml(state.title) + '</span>' +
      '</div>' +
      '<div class="table-scroll"><table class="gap-table"><thead><tr>' +
        state.headers.map(function (h) { return '<th>' + YJ.escapeHtml(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="small muted">提問提示：' + YJ.escapeHtml(state.askHints.join(' ／ ')) + '</div>' +
    '</div>';
  }

  function renderSheetsHtml() {
    return state.viewMode === 'BOTH'
      ? '<div class="infogap-grid">' + buildSheet('A') + '<div class="print-cut-line">✂️ 沿虛線裁切分發</div>' + buildSheet('B') + '</div>'
      : buildSheet(state.viewMode);
  }

  function refreshSheets() {
    var wrap = document.getElementById('t5-sheets-wrap');
    if (wrap) wrap.innerHTML = renderSheetsHtml();
  }

  function ensureMaskRowBalance(rm) {
    if (rm.length >= 3) {
      if (rm.slice(1).every(function (v) { return v === 'A'; })) rm[1] = 'B';
      if (rm.slice(1).every(function (v) { return v === 'B'; })) rm[1] = 'A';
    }
    return rm;
  }

  function render() {
    var root = document.getElementById('t5-root');
    var canDelCol = state.headers.length > 2;

    var editHeaders = state.headers.map(function (h, cIdx) {
      return '<th><div style="display:flex;align-items:center;gap:4px">' +
        '<input type="text" data-h="' + cIdx + '" value="' + YJ.escapeHtml(h) + '" style="padding:4px 6px;margin:0;font-size:13px;font-weight:700;min-width:86px">' +
        (canDelCol && cIdx >= 1 ? '<button type="button" class="btn btn-xs" data-del-col="' + cIdx + '" title="刪除此欄">✕</button>' : '') +
      '</div></th>';
    }).join('');

    var editRows = state.rows.map(function (r, rIdx) {
      return '<tr>' + r.map(function (c, cIdx) {
        return '<td><input type="text" data-r="' + rIdx + '" data-c="' + cIdx + '" value="' + YJ.escapeHtml(c) + '" style="padding:4px 6px;margin:0;font-size:13px;min-width:86px"></td>';
      }).join('') + '<td><button type="button" class="btn btn-xs" data-del="' + rIdx + '">刪除</button></td></tr>';
    }).join('');

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head no-print">' +
          '<div class="seg-control">' +
            [['BOTH', '雙欄總覽'], ['A', '僅看 A'], ['B', '僅看 B'], ['KEY', '解答']].map(function (x) {
              return '<button type="button" class="seg-btn' + (state.viewMode === x[0] ? ' active' : '') + '" data-view="' + x[0] + '">' + x[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-sm btn-amber" id="t5-shuffle">🔀 重新隨機挖空</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="t5-print">🖨️ 列印 A4 工作單</button>' +
          '</div>' +
        '</div>' +

        '<div id="t5-sheets-wrap">' + renderSheetsHtml() + '</div>' +

        '<details class="adv-drawer no-print" id="t5-editor-drawer"' + (state.editorOpen ? ' open' : '') + '>' +
          '<summary>✏️ 自訂編輯表格內容（增刪行列） ▾</summary>' +
          '<div class="table-scroll"><table class="gap-table"><thead><tr>' +
            editHeaders +
            '<th>操作</th></tr></thead><tbody>' + editRows + '</tbody></table></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
            '<button type="button" class="btn btn-xs" id="t5-add-row">＋ 新增一列</button>' +
            '<button type="button" class="btn btn-xs" id="t5-add-col">＋ 新增一欄</button>' +
          '</div>' +
        '</details>' +
        '<details class="adv-drawer no-print">' +
          '<summary>⚙️ 進階 AI 提示詞設定（分組模式、語言支架、任務目標） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">分組與互動模式</label><select id="t5-grouping">' +
              ['雙人配對（Student A / Student B 互補）', '三人小組輪流扮演（A / B / 紀錄員）', '全班走動尋寶訪問（Class Mingle）'].map(function (o) {
                return '<option' + (state.grouping === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">口語提問支架</label><select id="t5-scaffold">' +
              ['提供完整提問句型＋澄清策略（初級友善）', '僅提供關鍵疑問詞提示（鼓勵自主組句）', '高階情境條件談判與說服表達'].map(function (o) {
                return '<option' + (state.scaffold === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">任務終點產出目標</label>' +
          '<select id="t5-goal">' +
            ['補齊資訊表格＋最後口頭彙報 3 句總結', '選出最合適方案並說明理由（決策型任務）', '完成表格後立刻與隔壁組互換錄音複述'].map(function (o) {
              return '<option' + (state.taskGoal === o ? ' selected' : '') + '>' + o + '</option>';
            }).join('') +
          '</select>' +
        '</details>' +
        '<div id="t5-prompt-slot"></div>' +
      '</div>';

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () { state.viewMode = b.getAttribute('data-view'); render(); });
    });
    document.getElementById('t5-shuffle').addEventListener('click', function () {
      state.maskPattern = state.rows.map(function (r) {
        var rm = r.map(function (_, c) { return c === 0 ? 'BOTH' : (Math.random() > 0.5 ? 'A' : 'B'); });
        return ensureMaskRowBalance(rm);
      });
      render();
      YJ.showToast('已重新隨機分配 A/B 空格', 'ok');
    });
    document.getElementById('t5-print').addEventListener('click', function () {
      state.viewMode = 'BOTH';
      render();
      setTimeout(function () { window.print(); }, 100);
    });

    var drawer = document.getElementById('t5-editor-drawer');
    if (drawer) {
      drawer.addEventListener('toggle', function () {
        state.editorOpen = drawer.open;
      });
    }

    document.querySelectorAll('[data-h]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var cIdx = parseInt(inp.getAttribute('data-h'), 10);
        state.headers[cIdx] = inp.value;
        refreshSheets();
      });
    });

    document.querySelectorAll('[data-r]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        state.rows[parseInt(inp.getAttribute('data-r'), 10)][parseInt(inp.getAttribute('data-c'), 10)] = inp.value;
        refreshSheets();
      });
    });

    document.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.rows.length <= 1) return;
        var rIdx = parseInt(b.getAttribute('data-del'), 10);
        state.rows.splice(rIdx, 1);
        if (state.maskPattern.length > rIdx) state.maskPattern.splice(rIdx, 1);
        state.editorOpen = true;
        render();
      });
    });

    document.querySelectorAll('[data-del-col]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cIdx = parseInt(b.getAttribute('data-del-col'), 10);
        if (state.headers.length <= 2 || cIdx < 1) return;
        state.headers.splice(cIdx, 1);
        state.rows.forEach(function (r) { r.splice(cIdx, 1); });
        state.maskPattern.forEach(function (rm) {
          if (rm.length > cIdx) rm.splice(cIdx, 1);
          ensureMaskRowBalance(rm);
        });
        state.editorOpen = true;
        render();
      });
    });

    document.getElementById('t5-add-row').addEventListener('click', function () {
      var rIdx = state.rows.length;
      state.rows.push(state.headers.map(function (_, i) { return i === 0 ? '新項目' : '內容'; }));
      var newMask = ['BOTH'];
      for (var c = 1; c < state.headers.length; c++) newMask.push(((rIdx + c) % 2 === 0) ? 'A' : 'B');
      state.maskPattern.push(ensureMaskRowBalance(newMask));
      state.editorOpen = true;
      render();
    });

    document.getElementById('t5-add-col').addEventListener('click', function () {
      var cIdx = state.headers.length;
      state.headers.push('新欄位');
      state.rows.forEach(function (r) { r.push('內容'); });
      state.maskPattern.forEach(function (rm, rIdx) {
        rm.push(((rIdx + cIdx) % 2 === 0) ? 'A' : 'B');
        ensureMaskRowBalance(rm);
      });
      state.editorOpen = true;
      render();
    });

    ['t5-grouping', 't5-scaffold', 't5-goal'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.grouping = document.getElementById('t5-grouping').value;
        state.scaffold = document.getElementById('t5-scaffold').value;
        state.taskGoal = document.getElementById('t5-goal').value;
      });
    });

    YJ.registerPrompt('Information Gap 延伸活動 AI 提示詞', buildPrompt, 't5-prompt-slot');
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool5', function () { syncFromLesson(); render(); });
    syncFromLesson();
    render();

    document.getElementById('t5-rand-tpl').addEventListener('click', function () {
      state.tplIdx = (state.tplIdx + 1) % (EXTRA_TEMPLATES.length + 1);
      if (state.tplIdx === EXTRA_TEMPLATES.length) syncFromLesson();
      else loadData(EXTRA_TEMPLATES[state.tplIdx]);
      render();
      YJ.showToast('已切換資訊差情境', 'ok');
    });
  });
})();
