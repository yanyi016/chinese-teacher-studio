/* ==========================================================================
   TOOL 06｜【自創 A】漢字拆解、筆順動畫與田字格習字帖（活力單欄版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    chars: [],
    activeChar: '計',
    writer: null,
    quizStatus: '點擊「✍️ 手寫測驗」即可直接在田字格練習筆順'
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
      return '請為漢字「' + meta.char + '」（拼音：' + meta.pinyin + '｜部首：' + meta.radical + '｜結構：' + meta.structure + '｜部件：' + meta.components.join(' + ') + '）設計一段 30 秒字源聯想故事與形近字（' + (meta.confusable.join('、') || '相似字') + '）對比記憶法，適合非漢字文化圈學習者。';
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
        '<div id="t6-prompt-bar"></div>' +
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

      '<div class="card">' +
        '<div class="card-head no-print">' +
          '<h2 class="card-title">A4 田字格描紅習字帖</h2>' +
          '<div style="display:flex;gap:8px;align-items:center">' +
            '<input type="text" id="t6-sheet-chars" value="' + YJ.escapeHtml(sheetChars.join('')) + '" style="width:180px;padding:5px 8px">' +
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
    YJ.renderPromptActionBar('t6-prompt-bar', '漢字字源故事與聯想記憶 AI 提示詞', getPromptText);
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
