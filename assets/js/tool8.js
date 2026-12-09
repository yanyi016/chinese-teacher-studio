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
    printKey: false,
    diffMode: '三軌並行（A1–A2 降階支架 / B1–B2 標準 / C1 思辨延伸）',
    compType: '表層提取＋推論判斷＋開放思辨題（每軌 3 題）',
    cultureDepth: '結合臺灣在地文化脈絡＋去刻板印象母國對比提問'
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
    var ct = lesson.cultureTask || {
      title: lesson.title + '｜跨文化討論',
      roleA: '扮演主動發問與分享家鄉經驗的一方。',
      roleB: '扮演回應並提供臺灣生活做法的一方。',
      reflection: '這個情境與你的母國生活習慣有哪些異同？'
    };
    var blanks = Object.keys(state.blankMap).map(function (k) { return state.blankMap[k]; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; });
    return [
      '你是一位專精差異化教學（Differentiated Instruction）與 PISA／ACTFL 閱讀理解命題的臺灣華語（TCSL）資深教材設計師。',
      '',
      '【單元與班級需求檔案】',
      '- 基準課文：《' + lesson.title + '》（原始基準：**TBCL 第 ' + lesson.targetLevel + ' 級**）',
      '- 本課重點核心詞彙：' + (blanks.length ? blanks.join('、') : '依課文關鍵詞彙'),
      '- 分級改寫規格：' + state.diffMode,
      '- 閱讀理解命題規格：' + state.compType,
      '- 跨文化任務設計：' + state.cultureDepth,
      '- 預載情境腳本：角色 A（' + ct.roleA + '） / 角色 B（' + ct.roleB + '） / 反思問題：' + ct.reflection,
      '',
      '【原始課文全文】',
      '"""',
      lesson.text,
      '"""',
      '',
      '【請依序產出以下 4 個完整教學設計模組】',
      '1. **差異化分級改寫文本**：依「' + state.diffMode + '」改寫原文，保留相同故事主軸與人物關係以便全班同堂討論；每軌須清楚標出【TBCL／CEFR 等級、預估字數、保留的核心目標詞（粗體標註）】，並嚴控每軌句長與詞彙難度。',
      '2. **多層次閱讀理解題組（附命題解析）**：依「' + state.compType + '」設計各軌試題；每題最後須提供【標準答案＋課文依據句＋錯誤選項設計理由（為何能檢出閱讀誤解）】。',
      '3. **20 分鐘同堂分層共讀引導流程（Jigsaw 拼圖法）**：說明同一教室內如何讓不同程度組別讀完後彼此交換資訊完成共同海報，讓初級生也有成就感。',
      '4. **去刻板印象跨文化思辨提問階梯**：依「' + state.cultureDepth + '」設計 3 層提問（觀察事實 → 解讀文化價值觀 → 換位行動建議），避免單向評斷或文化標籤。',
      '',
      '【規範】全篇使用**臺灣繁體中文**與臺灣日常生活脈絡。'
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

        '<details class="adv-drawer no-print">' +
          '<summary>🌏 課文延伸跨文化角色扮演任務 ▾</summary>' +
          '<div class="row-2" style="margin-top:10px">' +
            '<div class="card-soft"><strong>角色 A：</strong><p class="small" style="margin:4px 0 0">' + YJ.escapeHtml(ct.roleA) + '</p></div>' +
            '<div class="card-soft"><strong>角色 B：</strong><p class="small" style="margin:4px 0 0">' + YJ.escapeHtml(ct.roleB) + '</p></div>' +
          '</div>' +
          '<p class="small muted" style="margin:8px 0 0"><strong>反思提問：</strong>' + YJ.escapeHtml(ct.reflection) + '</p>' +
        '</details>' +
        '<details class="adv-drawer no-print">' +
          '<summary>⚙️ 進階分級閱讀與命題設定（差異化軌數、題型層次、跨文化深度） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">差異化改寫規格</label><select id="t8-diff">' +
              ['三軌並行（A1–A2 降階支架 / B1–B2 標準 / C1 思辨延伸）', '雙軌差異化（基礎減負版 vs 進階擴寫版）', '同級多體裁改寫（對話體 → 短篇故事 → 通訊軟體訊息）'].map(function (o) {
                return '<option' + (state.diffMode === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">閱讀理解題型層次</label><select id="t8-comp">' +
              ['表層提取＋推論判斷＋開放思辨題（每軌 3 題）', 'TOCFL 模擬四選一單選題＋段落主旨判斷（每軌 4 題）', '讀寫整合：段落摘要填空＋跨文本微寫作任務'].map(function (o) {
                return '<option' + (state.compType === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">跨文化任務整合深度</label>' +
          '<select id="t8-culture">' +
            ['結合臺灣在地文化脈絡＋去刻板印象母國對比提問', '強調實際社交語用禮貌（拒絕／請求／致謝差異）', '專注閱讀理解改寫（精簡附 1 題文化延伸思考）'].map(function (o) {
              return '<option' + (state.cultureDepth === o ? ' selected' : '') + '>' + o + '</option>';
            }).join('') +
          '</select>' +
        '</details>' +
        '<div id="t8-prompt-slot"></div>' +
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
        pop.innerHTML = wordBank.map(function (w) {
          return '<button type="button" class="btn btn-xs' + (state.answers[idx] === w ? ' btn-primary' : '') + '" data-pick-w="' + YJ.escapeHtml(w) + '">' + YJ.escapeHtml(w) + '</button>';
        }).join('') + '<button type="button" class="btn btn-xs btn-ghost" data-pick-w="">清除</button>';
        document.body.appendChild(pop);
        var popW = pop.offsetWidth || 260;
        var popH = pop.offsetHeight || 90;
        var left = Math.max(10, Math.min(rect.left, window.innerWidth - popW - 10));
        var top = (rect.bottom + popH + 12 > window.innerHeight) ? Math.max(10, rect.top - popH - 6) : (rect.bottom + 6);
        pop.style.left = left + 'px';
        pop.style.top = top + 'px';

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

    ['t8-diff', 't8-comp', 't8-culture'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.diffMode = document.getElementById('t8-diff').value;
        state.compType = document.getElementById('t8-comp').value;
        state.cultureDepth = document.getElementById('t8-culture').value;
      });
    });

    YJ.registerPrompt('三軌分級閱讀改寫與理解命題 AI 提示詞', buildLevelPrompt, 't8-prompt-slot');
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
