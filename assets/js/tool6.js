/* ==========================================================================
   TOOL 06｜【自創 A】漢字拆解、筆順動畫與田字格習字帖（活力單欄版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    chars: [],
    activeChar: '計',
    writer: null,
    quizStatus: '點擊「✍️ 手寫測驗」即可直接在田字格練習筆順',
    learnerBg: '非漢字文化圈初學者（強調圖像與部件聯想）',
    outputMode: '字源圖像故事＋部件家族＋形近字辨析口訣',
    includeErrors: '包含外籍生常見錯筆診斷與筆順空間提醒'
  };

  function extractChars() {
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
    var vocab = (lesson.vocab && lesson.vocab.length) ? lesson.vocab : stats.suggestedVocab;
    var list = [];
    var seen = {};
    vocab.forEach(function (v) {
      for (var i = 0; i < v.word.length; i++) {
        var ch = v.word[i];
        if (/[\u4e00-\u9fff]/.test(ch) && !seen[ch]) { seen[ch] = true; list.push(ch); }
      }
    });
    if (!list.length) {
      for (var j = 0; j < lesson.text.length; j++) {
        var c = lesson.text[j];
        if (/[\u4e00-\u9fff]/.test(c) && !seen[c]) { seen[c] = true; list.push(c); }
      }
    }
    state.chars = list.slice(0, 20);
    if (state.chars.length && state.chars.indexOf(state.activeChar) === -1) state.activeChar = state.chars[0];
  }

  function getMeta(ch) {
    var cdb = (window.YJ_DATA && window.YJ_DATA.CHAR_DB) || {};
    var r = cdb[ch];
    return r
      ? { char: ch, pinyin: r[0], radical: r[2], radicalMeaning: r[3], structure: r[4], components: r[5], strokes: r[6], confusable: r[7] || [] }
      : { char: ch, pinyin: YJ.lookupWordPinyin(ch), radical: ch, radicalMeaning: '繁體漢字', structure: '複合結構', components: [ch], strokes: '—', confusable: [] };
  }

  function mountWriter(ch) {
    var box = document.getElementById('t6-hanzi-target');
    if (!box) return;
    box.innerHTML = '';
    state.writer = null;
    if (typeof window.HanziWriter === 'undefined' || window.__hanziOffline) {
      box.innerHTML = '<div style="width:100%;height:100%;display:grid;place-items:center;font-family:\'KaiTi\',var(--font-serif);font-size:136px">' + YJ.escapeHtml(ch) + '</div>';
      return;
    }
    try {
      state.writer = window.HanziWriter.create('t6-hanzi-target', ch, {
        width: 216, height: 216, padding: 10, showOutline: true,
        strokeColor: '#1E3A8A', radicalColor: '#E11D48', outlineColor: '#CBD5E1', highlightColor: '#F59E0B', drawingWidth: 15,
        onLoadCharDataError: function () {
          box.innerHTML = '<div style="width:100%;height:100%;display:grid;place-items:center;font-family:\'KaiTi\',var(--font-serif);font-size:136px">' + YJ.escapeHtml(ch) + '</div>';
        }
      });
    } catch (e) {
      box.innerHTML = '<div style="width:100%;height:100%;display:grid;place-items:center;font-family:var(--font-serif);font-size:136px">' + YJ.escapeHtml(ch) + '</div>';
    }
  }

  function render() {
    var root = document.getElementById('t6-root');
    var meta = getMeta(state.activeChar);
    var lesson = YJ.getActiveLessonDetail();
    var sheetChars = state.chars.slice(0, 8);

    function getPromptText() {
      var confList = meta.confusable.length ? meta.confusable.join('、') : '同部首或外觀相近漢字';
      return [
        '你是一位專精對外漢字教學法（TCSL Hanzi Pedagogy）與部件意識訓練（Radical & Component Awareness）的臺灣華語教師。',
        '',
        '【目標漢字教學檔案】',
        '- 課文來源：《' + lesson.title + '》（程度：**TBCL 第 ' + lesson.targetLevel + ' 級**）',
        '- 目標教學漢字：**' + meta.char + '**（拼音：' + meta.pinyin + '｜總筆畫：' + meta.strokes + ' 畫）',
        '- 結構與部件：' + meta.structure + '｜部首：「' + meta.radical + '」（' + meta.radicalMeaning + '）｜部件：' + meta.components.join(' ＋ '),
        '- 形近易混字群：' + confList,
        '- 本課其餘核心漢字：' + state.chars.slice(0, 12).join('、'),
        '',
        '【教學設計參數】',
        '- 學習者背景：' + state.learnerBg,
        '- 產出重點模式：' + state.outputMode,
        '- 錯字預防規格：' + state.includeErrors,
        '',
        '【請依序產出以下 5 個教學模組】',
        '1. **30 秒視覺聯想記憶故事（Storytelling Mnemonic）**：為「' + meta.char + '」設計生動具體、學生立刻記住的圖像故事；若使用趣味聯想法請誠實標註「教學助記法」，若引用說文／甲骨金文字理請標註「真實字源」，不可穿鑿附會。',
        '2. **部件意識與「以舊帶新」字族**：拆解「' + meta.components.join(' + ') + '」的表義／表音線索，並延伸 3–4 個含有相同部首「' + meta.radical + '」或同聲符的常用基礎字，說明記憶連結。',
        '3. **形近字精準對比與口訣**：製作「' + meta.char + ' vs ' + confList + '」差異對比表（比畫差異、部首意義差別），附 1 句朗朗上口的分辨口訣。',
        '4. **書寫診斷與空間提醒**：針對「' + state.includeErrors + '」，指出 L2 學習者寫「' + meta.char + '」時最容易寫錯的筆順轉折或左右／上下比例，提供田字格佔格口訣。',
        '5. **課堂認寫即測**：列出 4 個以「' + meta.char + '」組成的 TBCL 第 ' + lesson.targetLevel + ' 級以內高頻詞彙＋1 句臺灣生活例句＋2 題「看情境選正確漢字」防錯測驗（含解答）。',
        '',
        '【規範】全面使用**臺灣正體字（繁體漢字）**與臺灣教育部標準筆順邏輯說明。'
      ].join('\n');
    }

    root.innerHTML = '' +
      '<div class="card no-print">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
            state.chars.map(function (c) {
              return '<button type="button" class="nav-chip' + (c === state.activeChar ? ' active' : '') + '" style="font-size:16px;font-family:var(--font-serif)" data-pick-ch="' + YJ.escapeHtml(c) + '">' + YJ.escapeHtml(c) + '</button>';
            }).join('') +
          '</div>' +
          '<div style="display:flex;gap:6px">' +
            '<input type="text" id="t6-custom-char" maxlength="2" placeholder="自訂漢字" style="width:100px;padding:5px 8px">' +
            '<button type="button" class="btn btn-primary btn-sm" id="t6-custom-go">查詢</button>' +
          '</div>' +
        '</div>' +
        '<details class="adv-drawer no-print">' +
          '<summary>⚙️ 進階漢字提示詞設定（學習者背景、產出形式、錯字診斷） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">學習者背景</label><select id="t6-bg">' +
              ['非漢字文化圈初學者（強調圖像與部件聯想）', '歐美英語學習者（側重幾何結構與空間比例）', '日韓漢字圈學習者（側重正體／日漢字／簡體差異防雷）'].map(function (o) {
                return '<option' + (state.learnerBg === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">產出重點模式</label><select id="t6-mode">' +
              ['字源圖像故事＋部件家族＋形近字辨析口訣', '重點加強聲旁形聲系統「以舊帶新」串連', '聚焦課堂 5 分鐘板書講解＋遊戲式認字'].map(function (o) {
                return '<option' + (state.outputMode === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">錯字與筆順提醒深度</label>' +
          '<select id="t6-errors">' +
            ['包含外籍生常見錯筆診斷與筆順空間提醒', '精簡標示關鍵容易漏寫／多寫的那一筆即可'].map(function (o) {
              return '<option' + (state.includeErrors === o ? ' selected' : '') + '>' + o + '</option>';
            }).join('') +
          '</select>' +
        '</details>' +
        '<div id="t6-prompt-slot"></div>' +
      '</div>' +

      '<div class="teach-stage no-print">' +
        '<div style="text-align:center">' +
          '<div class="hanzi-stage" id="t6-hanzi-target"></div>' +
          '<div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap">' +
            '<button type="button" class="speak-pill" id="t6-animate">▶ 播放筆順</button>' +
            '<button type="button" class="speak-pill speak-pill-white" id="t6-quiz">✍️ 手寫測驗</button>' +
            '<button type="button" class="stage-arrow-btn" id="t6-speak-ch">🔊 ' + YJ.escapeHtml(meta.pinyin) + '</button>' +
          '</div>' +
          '<p class="small" id="t6-status" style="margin:8px 0 0;color:#FEF3C7">' + YJ.escapeHtml(state.quizStatus) + '</p>' +
        '</div>' +

        '<div class="stage-detail">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
            '<h2 style="margin:0;font-size:22px">「' + YJ.escapeHtml(meta.char) + '」字理拆解</h2>' +
            '<span class="speak-pill speak-pill-white">' + YJ.escapeHtml(String(meta.strokes)) + ' 畫</span>' +
          '</div>' +
          '<p style="margin:6px 0"><strong>結構與部首：</strong>' + YJ.escapeHtml(meta.structure) + ' · <span style="color:#FDE047">「' + YJ.escapeHtml(meta.radical) + '」部（' + YJ.escapeHtml(meta.radicalMeaning) + '）</span></p>' +
          '<p style="margin:6px 0"><strong>部件組合：</strong>' + YJ.escapeHtml(meta.components.join(' ＋ ') + ' ＝ ' + meta.char) + '</p>' +
          '<div style="margin-top:10px">' +
            '<strong>⚠️ 形近字對比（點此切換）：</strong>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">' +
              (meta.confusable.length ? meta.confusable.map(function (cf) {
                return '<button type="button" class="stage-arrow-btn" data-pick-ch="' + YJ.escapeHtml(cf) + '">' + YJ.escapeHtml(cf) + '</button>';
              }).join('') : '<span class="small">暫無形近字</span>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div id="t6-lesson-ctx" class="no-print"></div>' +

      '<div class="card">' +
        '<div class="card-head no-print">' +
          '<h2 class="card-title">A4 田字格描紅習字帖</h2>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            '<input type="text" id="t6-sheet-chars" value="' + YJ.escapeHtml(sheetChars.join('')) + '" style="width:180px;max-width:100%;padding:5px 8px">' +
            '<button type="button" class="btn btn-sm" id="t6-upd-sheet">更新</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="t6-print">🖨️ 列印 A4 習字帖</button>' +
          '</div>' +
        '</div>' +
        '<p class="small muted" style="margin:0 0 10px">《' + YJ.escapeHtml(lesson.title) + '》描紅練習單</p>' +
        '<div id="t6-sheet-body"></div>' +
      '</div>';

    bindEvents(getPromptText);
    mountWriter(state.activeChar);
    renderSheet(sheetChars.join(''));
  }

  function renderSheet(str) {
    var chars = String(str || '').replace(/[^\u4e00-\u9fff]/g, '').split('').slice(0, 8);
    document.getElementById('t6-sheet-body').innerHTML = chars.map(function (c) {
      var m = getMeta(c);
      return '<div class="practice-sheet-row">' +
        '<div class="small"><strong>' + YJ.escapeHtml(c) + '</strong> [' + YJ.escapeHtml(m.pinyin) + '] · 部首「' + YJ.escapeHtml(m.radical) + '」</div>' +
        '<div class="practice-cells">' +
          '<div class="tianzige-cell model">' + YJ.escapeHtml(c) + '</div>' +
          '<div class="tianzige-cell trace">' + YJ.escapeHtml(c) + '</div>' +
          '<div class="tianzige-cell trace">' + YJ.escapeHtml(c) + '</div>' +
          '<div class="tianzige-cell trace">' + YJ.escapeHtml(c) + '</div>' +
          '<div class="tianzige-cell"></div><div class="tianzige-cell"></div><div class="tianzige-cell"></div><div class="tianzige-cell"></div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function bindEvents(getPromptText) {
    document.querySelectorAll('[data-pick-ch]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.activeChar = b.getAttribute('data-pick-ch');
        if (state.chars.indexOf(state.activeChar) === -1) state.chars.unshift(state.activeChar);
        state.quizStatus = '點擊「✍️ 手寫測驗」即可直接在田字格練習筆順';
        render();
      });
    });
    document.getElementById('t6-custom-go').addEventListener('click', function () {
      var m = document.getElementById('t6-custom-char').value.trim().match(/[\u4e00-\u9fff]/);
      if (!m) return YJ.showToast('請輸入繁體漢字', 'warn');
      state.activeChar = m[0];
      if (state.chars.indexOf(m[0]) === -1) state.chars.unshift(m[0]);
      render();
    });
    document.getElementById('t6-speak-ch').addEventListener('click', function () { YJ.speak(state.activeChar, 0.88); });
    document.getElementById('t6-animate').addEventListener('click', function () { if (state.writer) state.writer.animateCharacter(); });
    document.getElementById('t6-quiz').addEventListener('click', function () {
      if (!state.writer) return YJ.showToast('離線預覽不支援手寫測驗', 'warn');
      var st = document.getElementById('t6-status');
      st.textContent = '✍️ 請依正確筆順描寫「' + state.activeChar + '」';
      state.writer.quiz({
        onMistake: function (d) { st.innerHTML = '<span style="color:#FDE047">第 ' + (d.strokeNum + 1) + ' 畫方向有誤，請看閃爍提示重寫</span>'; },
        onComplete: function (s) { st.innerHTML = '<span style="color:#86EFAC">✓ 完成書寫！（失誤 ' + s.totalMistakes + ' 次）</span>'; YJ.speak(state.activeChar); }
      });
    });
    document.getElementById('t6-upd-sheet').addEventListener('click', function () {
      renderSheet(document.getElementById('t6-sheet-chars').value);
    });
    document.getElementById('t6-print').addEventListener('click', function () {
      renderSheet(document.getElementById('t6-sheet-chars').value);
      setTimeout(function () { window.print(); }, 100);
    });
    ['t6-bg', 't6-mode', 't6-errors'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.learnerBg = document.getElementById('t6-bg').value;
        state.outputMode = document.getElementById('t6-mode').value;
        state.includeErrors = document.getElementById('t6-errors').value;
      });
    });

    YJ.registerPrompt('漢字字源故事與聯想記憶 AI 提示詞', getPromptText, 't6-prompt-slot');
    YJ.renderLessonContextCard('t6-lesson-ctx', {
      highlightWords: [state.activeChar],
      noPrint: true,
      onSwitch: function () { extractChars(); render(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool6', function () { extractChars(); render(); });
    extractChars();
    render();

    document.getElementById('t6-random-btn').addEventListener('click', function () {
      var pick = YJ.pickRandom(state.chars, state.activeChar);
      if (pick) { state.activeChar = pick; render(); }
    });
  });
})();
