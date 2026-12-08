/* ==========================================================================
   TOOL 08｜【自創 C】一鍵克漏字出題 × 分級閱讀與文化任務（活力單欄版 ＋ 提示詞彈窗）
   ========================================================================== */
(function () {
  'use strict';

  var STOP = { '的': 1, '了': 1, '是': 1, '我': 1, '你': 1, '他': 1, '她': 1, '在': 1, '有': 1 };

  var state = {
    inputMode: 'select', // select | type
    blankMap: {},
    answers: {},
    printKey: false
  };

  function buildBlanks(randomize) {
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
    var candidates = [];
    stats.tokens.forEach(function (tk, idx) {
      if (tk.isWord && tk.text.length >= 2 && !STOP[tk.text]) {
        candidates.push({ idx: idx, word: tk.text });
      }
    });

    var map = {};
    var used = {};
    var targetCount = Math.min(7, candidates.length);
    if (randomize) {
      var shuffled = candidates.slice().sort(function () { return Math.random() - 0.5; });
      for (var s = 0; s < shuffled.length && Object.keys(map).length < targetCount; s++) {
        var sc = shuffled[s];
        if (!used[sc.word] && !map[sc.idx - 1] && !map[sc.idx + 1]) {
          used[sc.word] = true;
          map[sc.idx] = sc.word;
        }
      }
    } else if (candidates.length) {
      var step = Math.max(1, Math.floor(candidates.length / targetCount));
      for (var i = 0; i < candidates.length && Object.keys(map).length < targetCount; i += step) {
        var c = candidates[i];
        if (!used[c.word]) { used[c.word] = true; map[c.idx] = c.word; }
      }
      for (var j = 0; j < candidates.length && Object.keys(map).length < targetCount; j++) {
        var c2 = candidates[j];
        if (!used[c2.word] && !map[c2.idx - 1] && !map[c2.idx + 1]) { used[c2.word] = true; map[c2.idx] = c2.word; }
      }
    }
    state.blankMap = map;
    state.answers = {};
    state.printKey = false;
  }

  function buildLevelPrompt() {
    var lesson = YJ.getActiveLessonDetail();
    return [
      '請將下列課文《' + lesson.title + '》改寫成三種程度版本（A1–A2 降階支架版 / B1–B2 標準版 / C1 思辨版），保留核心人物與脈絡，使用臺灣繁體中文，並各設計 3 題閱讀理解題（附答案與文本依據句）：',
      '"""\n' + lesson.text + '\n"""'
    ].join('\n');
  }

  function render() {
    var root = document.getElementById('t8-root');
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
    var blankIndices = Object.keys(state.blankMap).map(function (k) { return parseInt(k, 10); }).sort(function (a, b) { return a - b; });
    var wordBank = blankIndices.map(function (i) { return state.blankMap[i]; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; })
      .sort(function (a, b) { return a.localeCompare(b, 'zh-Hant'); });

    var qNo = 0;
    var bodyHtml = stats.tokens.map(function (tk, idx) {
      if (tk.isNewline) return '<br>';
      if (!tk.isWord) return YJ.escapeHtml(tk.text);
      var ans = state.blankMap[idx];
      if (!ans) return YJ.escapeHtml(tk.text);
      qNo++;
      if (state.printKey) {
        return '<span style="border-bottom:2px solid var(--warn);color:var(--warn);font-weight:800;padding:0 5px">(' + qNo + ') ' + YJ.escapeHtml(ans) + '</span>';
      }
      if (state.inputMode === 'select') {
        var val = state.answers[idx] || '';
        return '<button type="button" class="cloze-blank-btn' + (val ? ' filled' : '') + '" data-q-idx="' + idx + '" data-ans="' + YJ.escapeHtml(ans) + '" data-qno="' + qNo + '">' +
          (val ? YJ.escapeHtml(val) : ('(' + qNo + ') ▾')) +
        '</button>';
      }
      return '<input type="text" class="cloze-inline-input" data-q-idx="' + idx + '" data-ans="' + YJ.escapeHtml(ans) + '" placeholder="(' + qNo + ')">';
    }).join('');

    var ct = lesson.cultureTask || {
      title: lesson.title + '｜跨文化討論',
      roleA: '扮演主動發問與分享家鄉經驗的一方。',
      roleB: '扮演回應並提供臺灣生活做法的一方。',
      reflection: '這個情境與你的母國生活習慣有哪些異同？'
    };

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head no-print">' +
          '<div class="seg-control">' +
            '<button type="button" class="seg-btn' + (state.inputMode === 'select' ? ' active' : '') + '" data-inmode="select">選單填空</button>' +
            '<button type="button" class="seg-btn' + (state.inputMode === 'type' ? ' active' : '') + '" data-inmode="type">手打聽寫</button>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-sm btn-amber" id="t8-listen">🔊 朗讀全文聽寫</button>' +
            '<button type="button" class="btn btn-ok btn-sm" id="t8-grade">✓ 批改計分</button>' +
            '<button type="button" class="btn btn-sm" id="t8-print-stu">🖨️ 列印考卷</button>' +
            '<button type="button" class="btn btn-sm" id="t8-print-key">🖨️ 列印解答</button>' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">' +
          '<strong style="color:var(--primary-dark)">《' + YJ.escapeHtml(lesson.title) + '》隨堂克漏字' + (state.printKey ? '（解答卷）' : '') + '</strong>' +
          '<span class="small muted">詞庫：' + YJ.escapeHtml(wordBank.join(' ／ ')) + '</span>' +
        '</div>' +

        '<div class="cloze-body" id="t8-body">' + bodyHtml + '</div>' +
        '<div id="t8-grade-out" style="margin-top:10px"></div>' +

        '<div id="t8-prompt-bar" class="no-print"></div>' +

        '<details class="adv-drawer no-print">' +
          '<summary>🌏 課文延伸跨文化角色扮演任務 ▾</summary>' +
          '<div class="row-2" style="margin-top:10px">' +
            '<div class="card-soft"><strong>角色 A：</strong><p class="small" style="margin:4px 0 0">' + YJ.escapeHtml(ct.roleA) + '</p></div>' +
            '<div class="card-soft"><strong>角色 B：</strong><p class="small" style="margin:4px 0 0">' + YJ.escapeHtml(ct.roleB) + '</p></div>' +
          '</div>' +
          '<p class="small muted" style="margin:8px 0 0"><strong>反思提問：</strong>' + YJ.escapeHtml(ct.reflection) + '</p>' +
        '</details>' +
      '</div>';

    bindEvents(wordBank);
  }

  function closePopover() {
    var old = document.getElementById('t8-cloze-pop');
    if (old) old.remove();
  }

  function bindEvents(wordBank) {
    closePopover();
    document.querySelectorAll('[data-inmode]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.inputMode = b.getAttribute('data-inmode');
        state.printKey = false;
        render();
      });
    });

    document.querySelectorAll('.cloze-blank-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        closePopover();
        var idx = btn.getAttribute('data-q-idx');
        var qNo = btn.getAttribute('data-qno');
        var rect = btn.getBoundingClientRect();
        var pop = document.createElement('div');
        pop.id = 't8-cloze-pop';
        pop.className = 'cloze-popover';
        pop.style.left = Math.min(rect.left, window.innerWidth - 290) + 'px';
        pop.style.top = (rect.bottom + 6) + 'px';
        pop.innerHTML = wordBank.map(function (w) {
          return '<button type="button" class="btn btn-xs' + (state.answers[idx] === w ? ' btn-primary' : '') + '" data-pick-w="' + YJ.escapeHtml(w) + '">' + YJ.escapeHtml(w) + '</button>';
        }).join('') + '<button type="button" class="btn btn-xs btn-ghost" data-pick-w="">清除</button>';
        document.body.appendChild(pop);

        pop.querySelectorAll('[data-pick-w]').forEach(function (optBtn) {
          optBtn.addEventListener('click', function () {
            var chosen = optBtn.getAttribute('data-pick-w');
            if (chosen) state.answers[idx] = chosen;
            else delete state.answers[idx];
            btn.textContent = chosen || ('(' + qNo + ') ▾');
            btn.classList.toggle('filled', Boolean(chosen));
            btn.classList.remove('cloze-correct', 'cloze-wrong');
            closePopover();
          });
        });
      });
    });
    document.addEventListener('click', closePopover);

    document.getElementById('t8-listen').addEventListener('click', function () {
      var sents = YJ.getActiveLessonDetail().text.split(/\n+/).filter(Boolean);
      YJ.speakAll(sents, 0.88);
    });

    document.getElementById('t8-grade').addEventListener('click', function () {
      var inputs = document.querySelectorAll('#t8-body [data-q-idx]');
      if (!inputs.length) return;
      var ok = 0;
      var wrong = [];
      inputs.forEach(function (inp, n) {
        var idx = inp.getAttribute('data-q-idx');
        var ans = inp.getAttribute('data-ans');
        var val = (inp.tagName === 'BUTTON') ? (state.answers[idx] || '') : inp.value.trim();
        inp.classList.remove('cloze-correct', 'cloze-wrong');
        if (val === ans) { ok++; inp.classList.add('cloze-correct'); }
        else { inp.classList.add('cloze-wrong'); wrong.push('第' + (n + 1) + '題→' + ans); }
      });
      var pct = Math.round((ok / inputs.length) * 100);
      document.getElementById('t8-grade-out').innerHTML = '<div class="card-soft small"><strong>得分：' + ok + ' / ' + inputs.length + '（' + pct + '%）</strong> ' +
        (wrong.length ? '<span style="color:var(--warn)"> · 正解：' + YJ.escapeHtml(wrong.join('、')) + '</span>' : '<span style="color:var(--ok)"> · 全部答對！</span>') + '</div>';
    });

    document.getElementById('t8-print-stu').addEventListener('click', function () {
      state.printKey = false; render(); setTimeout(function () { window.print(); }, 100);
    });
    document.getElementById('t8-print-key').addEventListener('click', function () {
      state.printKey = true; render(); setTimeout(function () { window.print(); }, 100);
    });

    YJ.renderPromptActionBar('t8-prompt-bar', '三軌分級閱讀改寫與理解命題 AI 提示詞', buildLevelPrompt);
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool8', function () { buildBlanks(false); render(); });
    buildBlanks(false);
    render();

    document.getElementById('t8-rand-blanks').addEventListener('click', function () {
      buildBlanks(true);
      render();
      YJ.showToast('已隨機重新產生克漏字題目', 'ok');
    });
  });
})();
