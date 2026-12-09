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
    focus3d: '形式＋語意＋語用均衡（三維語法教學）',
    contrastMode: '加入近義語法辨析＋L1 負遷移抓錯句',
    drillType: '階梯式操練（機械替換→意義造句→雙人交際）',
    format: 'Gamma.app 逐頁簡報大綱（含排版色塊標示）'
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
    var l1Names = { en: '英語母語者', ja: '日語母語者', ko: '韓語母語者', vi: '越南語母語者', mix: '跨國混班（英／日／韓／越背景）' };
    var l1Note = state.l1 === 'mix'
      ? '綜整英／日／韓語母語常見負遷移偏誤與對應提醒'
      : ((gp.l1Notes && gp.l1Notes[state.l1]) || '說明該母語母遷移造成之語序或虛詞遺漏風險');

    return [
      '你是一位專精臺灣對外華語語法教學（TCSL）與 Larsen-Freeman 三維語法理論（Form–Meaning–Use）的資深教材研發專家。',
      '',
      '【教學脈絡與目標語法檔案】',
      '- 基準單元：《' + lesson.title + '》（學生基準：**TBCL 第 ' + lesson.targetLevel + ' 級**）',
      '- 目標語法點：**' + gp.name + '**（' + gp.level + '）',
      '- 句型結構公式：' + gp.form,
      '- 核心語意與語用功能：' + gp.meaning + ' ' + gp.pragmatics,
      '- 課文示範例句：「' + state.customExample + '」',
      '- 學習者母語對象：**' + (l1Names[state.l1] || '英語母語者') + '**',
      '- L1 遷移偏誤分析：' + l1Note,
      '- 典型偏誤句對照：✕ 「' + gp.commonError + '」 → ✓ 修正方針：' + gp.correction,
      '',
      '【課文語境全文（例句須與此情境對齊）】',
      '"""',
      lesson.text,
      '"""',
      '',
      '【進階教學設計參數】',
      '- 教學流程架構：' + state.pedagogy,
      '- 三維教學側重：' + state.focus3d,
      '- 對比與防雷策略：' + state.contrastMode,
      '- 課堂操練階梯：' + state.drillType,
      '- 目標簡報格式：' + state.format,
      '',
      '【逐頁語法簡報製作藍圖（請用 `---` 分隔投影片）】',
      '1. **第 1–2 頁｜微情境與引導發現（Context & Noticing）**：從基準課文改編 1 段 4 句自然生活對話，用反白提示目標句型，附 2 句讓學生自行觀察規律的提問（暫不破題講規則）。',
      '2. **第 3 頁｜視覺化公式積木拆解（Form）**：用色塊／括號標出【' + gp.form + '】，同時整理「肯定／否定／疑問（含嗎／正反問）」三種變形對照表；嚴禁堆砌艱深語言學名詞。',
      '3. **第 4 頁｜語意與語用邊界（Meaning & Use）**：設計「✅ 何時自然使用 vs ❌ 何時絕對不能用」真實場景對比表，依「' + state.contrastMode + '」補充近義句型分辨要領。',
      '4. **第 5 頁｜L1 語法醫生抓錯頁（Error Clinic）**：針對「' + (l1Names[state.l1] || '學習者') + '」設計 3 題高誘答率「診斷改錯句」（須包含典型偏誤「' + gp.commonError + '」之同類題），並附老師用一句話點破盲點的解法。',
      '5. **第 6–7 頁｜階梯式操練與產出任務（Practice & Production）**：嚴格依「' + state.drillType + '」編寫 3 階練習，最後提供「雙人資訊差／角色扮演」口語產出任務卡與完整教師參考答案。',
      '',
      '【語言控管與品質自檢】',
      '- 全篇使用**臺灣繁體中文**與臺灣日常生活習慣（超商、捷運、飲料店、校園對話）。',
      '- 所有例句與練習題詞彙嚴格控制在 **TBCL 第 ' + lesson.targetLevel + ' 級** 以內，不出現冷僻詞彙。',
      '- 每頁末附上「🎤 教師示範話術與常見學生卡關解法」備忘錄。'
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
        '<details class="adv-drawer">' +
          '<summary>⚙️ 進階簡報設定（教學流程、三維側重、對比與操練形式） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">教學流程架構</label><select id="t2-pedagogy">' +
              ['引導發現法（先看對話例句再歸納公式）', 'PPP 教學法（呈現→練習→產出）', 'TBLT 任務型語法教學', '認知視覺化公式導入法'].map(function (o) {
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
            '<div><label class="field-label">三維語法教學側重</label><select id="t2-focus3d">' +
              ['形式＋語意＋語用均衡（三維語法教學）', '偏重結構公式拆解（解決語序錯誤）', '偏重語用交際情境（解決何時該用）'].map(function (o) {
                return '<option' + (state.focus3d === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">對比與防雷策略</label><select id="t2-contrast">' +
              ['加入近義語法辨析＋L1 負遷移抓錯句', '僅聚焦 L1 母語負遷移偏誤矯正', '強調肯定／否定／疑問變形對照'].map(function (o) {
                return '<option' + (state.contrastMode === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">課堂操練階梯</label><select id="t2-drill">' +
              ['階梯式操練（機械替換→意義造句→雙人交際）', '全班快速接龍與看圖即時造句', '真實任務導向雙人對話腳本'].map(function (o) {
                return '<option' + (state.drillType === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">目標簡報格式</label><select id="t2-format">' +
              ['Gamma.app 逐頁簡報大綱（含排版色塊標示）', 'Canva / Google Slides 逐頁分區文案', 'PowerPoint 投影片講稿＋板書節奏'].map(function (o) {
                return '<option' + (state.format === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
        '</details>' +
        '<div id="t2-prompt-slot"></div>' +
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
          '<div class="compare-2col">' +
            '<div style="background:rgba(225,29,72,0.25);padding:10px 12px;border-radius:8px;font-size:13.5px"><strong>✕ 常見偏誤：</strong><br>' + YJ.escapeHtml(gp.commonError) + '</div>' +
            '<div style="background:rgba(5,150,105,0.28);padding:10px 12px;border-radius:8px;font-size:13.5px"><strong>✓ 教學提醒：</strong><br>' + YJ.escapeHtml(gp.correction) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div id="t2-lesson-ctx"></div>';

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

    ['t2-pedagogy', 't2-l1', 't2-focus3d', 't2-contrast', 't2-drill', 't2-format'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.pedagogy = document.getElementById('t2-pedagogy').value;
        state.l1 = document.getElementById('t2-l1').value;
        state.focus3d = document.getElementById('t2-focus3d').value;
        state.contrastMode = document.getElementById('t2-contrast').value;
        state.drillType = document.getElementById('t2-drill').value;
        state.format = document.getElementById('t2-format').value;
      });
    });

    document.getElementById('t2-speak-ex').addEventListener('click', function () {
      YJ.speak(state.customExample || getActive().name);
    });

    YJ.registerPrompt('語法點簡報製作 AI 提示詞', buildPrompt, 't2-prompt-slot');
    YJ.renderLessonContextCard('t2-lesson-ctx', {
      highlightWords: state.customExample ? [state.customExample] : [],
      onSwitch: function () { syncFromLesson(); render(); }
    });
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
