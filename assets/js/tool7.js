/* ==========================================================================
   TOOL 07｜【自創 B】聲調視覺軌跡 × 變調偵測與自然神經語音全文朗讀教練
   ========================================================================== */
(function () {
  'use strict';

  var TONE_PATHS = {
    1: 'M 6 9 L 48 9',
    2: 'M 6 25 Q 26 20 48 9',
    3: 'M 6 28 Q 22 38 48 16',
    4: 'M 6 9 Q 28 21 48 36',
    5: 'M 24 22 A 3 3 0 1 0 30 22 A 3 3 0 1 0 24 22'
  };
  var TONE_COLORS = { 1: '#2563EB', 2: '#059669', 3: '#D97706', 4: '#E11D48', 5: '#64748B' };

  var L1_PROFILES = {
    en: {
      name: '英語母語者',
      tip: '英語疑問句習慣句尾上揚，學生容易把句尾第 4 聲念成第 2 聲。',
      traps: [
        { re: /[jqx]/i, label: '舌面音 j / q / x（舌尖抵下齒背，勿捲舌）' },
        { re: /[üǖǘǚǜ]|yu|ju|qu|xu/i, label: '撮口呼 ü（先念 i 再撮圓雙唇）' },
        { re: /zh|ch|sh|r/i, label: '捲舌音 zh / ch / sh / r' }
      ]
    },
    ja: {
      name: '日語母語者',
      tip: '日語音調只有高低兩階，華語 3 聲需再往下壓低、4 聲需從高音乾脆降到底。',
      traps: [
        { re: /eng|ing|ang|ong/i, label: '前後鼻音 -n 與 -ng 區分' },
        { re: /f/i, label: '唇齒音 f（上齒輕觸下唇，勿讀成 h）' }
      ]
    },
    ko: {
      name: '韓語母語者',
      tip: '容易將 1 聲唸得太低、3 聲下不去，建議用五度線強化高低音域差。',
      traps: [
        { re: /f/i, label: '唇齒音 f（勿混為 p/h）' },
        { re: /z|c|s|zh|ch|sh/i, label: '平舌與捲舌對比' }
      ]
    },
    vi: {
      name: '越南語母語者',
      tip: '注意 3 聲曲折調與 4 聲乾脆降調勿帶入喉塞音。',
      traps: [
        { re: /q|x|j/i, label: 'j / q / x 送氣對比' }
      ]
    }
  };

  var state = {
    fullText: '',
    rate: 0.95,
    hideTones: false,
    isReadingAll: false,
    readingIdx: -1,
    l1: 'en',
    focus: '四聲對比＋連讀變調（三聲／一／不）節奏訓練',
    activity: '聽辨畫調＋影子跟讀（Shadowing）＋繞口令挑戰',
    explainLang: '淺白中文＋對應母語發音器官比喻'
  };

  function syncFromLesson() {
    YJ.stopSpeak();
    state.isReadingAll = false;
    state.readingIdx = -1;
    state.fullText = YJ.getActiveLessonDetail().text;
  }

  function getSentences() {
    return String(state.fullText || '').split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function buildToneSvg(baseTone, actualTone) {
    var hasSandhi = baseTone !== actualTone && actualTone > 0;
    var actColor = TONE_COLORS[actualTone] || '#1E3A8A';
    var grid = [9, 18, 27, 36].map(function (y) {
      return '<line x1="4" y1="' + y + '" x2="50" y2="' + y + '" stroke="#E2E8F0" stroke-width="1"/>';
    }).join('');
    var basePath = (hasSandhi && TONE_PATHS[baseTone])
      ? '<path d="' + TONE_PATHS[baseTone] + '" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="3,2"/>'
      : '';
    var actPath = actualTone === 5
      ? '<circle cx="27" cy="22" r="3.5" fill="' + actColor + '"/>'
      : (TONE_PATHS[actualTone] ? '<path d="' + TONE_PATHS[actualTone] + '" fill="none" stroke="' + actColor + '" stroke-width="3" stroke-linecap="round"/>' : '');
    return '<svg viewBox="0 0 54 42" width="54" height="40">' + grid + basePath + actPath + '</svg>';
  }

  function highlightReadingRow(idx) {
    document.querySelectorAll('.tone-sentence-row').forEach(function (row, i) {
      row.classList.toggle('active-reading', i === idx);
    });
  }

  function updateReadAllBtn() {
    var btn = document.getElementById('t7-read-all');
    if (!btn) return;
    btn.textContent = state.isReadingAll ? '⏹ 停止朗讀' : '🔊 一次朗讀全文';
    btn.className = 'btn btn-sm ' + (state.isReadingAll ? 'btn-warn' : 'btn-primary');
  }

  function render() {
    var root = document.getElementById('t7-root');
    var sentences = getSentences();
    var allAnalyzed = YJ.analyzePronunciation(state.fullText);
    var allPy = allAnalyzed.map(function (c) { return c.actualPinyin; }).join(' ');
    var l1Obj = L1_PROFILES[state.l1] || L1_PROFILES.en;
    var traps = l1Obj.traps.filter(function (t) { return t.re.test(allPy); });

    var rowsHtml = sentences.map(function (sent, sIdx) {
      var chars = YJ.analyzePronunciation(sent);
      var cards = chars.map(function (c) {
        if (!c.isCjk) {
          if (/\s/.test(c.char)) return '';
          return '<span class="muted" style="padding:8px 2px">' + YJ.escapeHtml(c.char) + '</span>';
        }
        var hasSandhi = Boolean(c.sandhiRule);
        var svg = state.hideTones
          ? '<div style="height:40px;display:grid;place-items:center;color:var(--muted)">？</div>'
          : buildToneSvg(c.baseTone, c.actualTone);
        return '<div class="tone-card' + (hasSandhi ? ' has-sandhi' : '') + '" data-say-ch="' + YJ.escapeHtml(c.char) + '" title="' + YJ.escapeHtml(c.sandhiRule || '點擊聽此字') + '">' +
          svg +
          '<div class="tone-char">' + YJ.escapeHtml(c.char) + '</div>' +
          '<div class="tone-py" style="color:' + TONE_COLORS[c.actualTone] + '">' + (state.hideTones ? '•••' : YJ.escapeHtml(c.actualPinyin)) + '</div>' +
          (hasSandhi && !state.hideTones ? '<span class="tone-sandhi-tag">原' + c.baseTone + '→' + c.actualTone + '</span>' : '') +
        '</div>';
      }).join('');

      return '<div class="tone-sentence-row' + (state.readingIdx === sIdx ? ' active-reading' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">' +
          '<span class="small" style="font-weight:700;color:var(--primary-dark)">第 ' + (sIdx + 1) + ' 句：' + YJ.escapeHtml(sent) + '</span>' +
          '<button type="button" class="btn btn-xs btn-soft" data-say-sent="' + sIdx + '">🔊 念這句</button>' +
        '</div>' +
        '<div class="tone-strip">' + cards + '</div>' +
      '</div>';
    }).join('');

    var sandhiHits = [];
    var sandhiSeen = {};
    allAnalyzed.forEach(function (c) {
      if (c.isCjk && c.sandhiRule) {
        var key = c.char + '(' + c.baseTone + '→' + c.actualTone + ')';
        if (!sandhiSeen[key]) { sandhiSeen[key] = true; sandhiHits.push(key); }
      }
    });

    function getPromptText() {
      var lesson = YJ.getActiveLessonDetail();
      var trapText = traps.length ? traps.map(function (t) { return t.label; }).join('；') : '四聲調域與輕重音節奏對比';
      var sandhiText = sandhiHits.length ? sandhiHits.join('、') : '一般四聲連讀與句尾輕聲控制';
      return [
        '你是一位擁有語言學與語音矯正專業的臺灣華語正音教練（TCSL Pronunciation & Tone Coach），擅長以五度標調法（1–5 調值）與母語遷移對比診斷解決發音瓶頸。',
        '',
        '【學習者語音診斷檔案】',
        '- 基準課文：《' + lesson.title + '》（程度：**TBCL 第 ' + lesson.targetLevel + ' 級**）',
        '- 學習者母語對象：**' + l1Obj.name + '**',
        '- 核心母語遷移盲點：' + l1Obj.tip,
        '- 本篇自動偵測之音素難點：' + trapText,
        '- 本篇偵測之實際變調字詞：' + sandhiText,
        '- 訓練重點取向：' + state.focus,
        '- 課堂帶練形式：' + state.activity,
        '- 講解語言風格：' + state.explainLang,
        '',
        '【待診斷與標註的課文／句子原文】',
        '"""',
        state.fullText,
        '"""',
        '',
        '【請依序產出以下 5 個正音教學模組】',
        '1. **母語負遷移診斷摘要**：針對「' + l1Obj.name + '」，解釋為什麼會把上述音素／聲調念偏（用學習者聽得懂的「' + state.explainLang + '」說明舌位、送氣或聲帶鬆緊動作）。',
        '2. **6 組最小對立組（Minimal Pairs）實戰清單**：從課文常見音節延伸，每組列出【A 詞（漢字＋拼音＋五度調值＋詞義） vs B 詞（漢字＋拼音＋五度調值＋詞義）】，讓學生一念錯就會改變意思而產生印象。',
        '3. **物理手勢與視覺化矯正口訣**：為最容易混淆的 2 個聲調／音素設計「手勢比劃方向」或「物理口腔感知小技巧」（例如手掌置口前測氣流、下巴壓低觸摸咽喉等）。',
        '4. **課文「節奏停連＋變調＋重音」教師領讀標註稿**：重寫上方原文，用 `/` 標出合理意群斷句、粗體標示句重音，並明確標出三聲連讀、「一／不」變調的實際讀音。',
        '5. **10 分鐘微訓練流程與學生錄音自評表**：依「' + state.activity + '」設計帶練步驟，並附 4 項學生課後錄音複習的自我檢查指標（如「句尾第 4 聲有沒有乾淨降下去」）。',
        '',
        '【規範】全面使用**臺灣繁體中文**、臺灣標準國語讀音（如不預設過度捲舌兒化韻，輕聲依臺灣日常語感處理）。'
      ].join('\n');
    }

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head">' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-primary btn-sm" id="t7-read-all">🔊 一次朗讀全文</button>' +
            '<div class="seg-control">' +
              [[0.78, '0.78x 慢速'], [0.95, '0.95x 標準'], [1.08, '1.08x 自然']].map(function (r) {
                return '<button type="button" class="seg-btn' + (state.rate === r[0] ? ' active' : '') + '" data-rate="' + r[0] + '">' + r[1] + '</button>';
              }).join('') +
            '</div>' +
            '<button type="button" class="btn btn-sm" id="t7-hide">' + (state.hideTones ? '👁️ 顯示聲調' : '🙈 遮蔽聲調') + '</button>' +
          '</div>' +
          '<span class="small muted">共 ' + sentences.length + ' 句 · 橘框＝自動變調</span>' +
        '</div>' +

        '<details class="adv-drawer">' +
          '<summary>✏️ 臨時輸入自訂句子測試（不覆蓋全域課文） ▾</summary>' +
          '<div style="display:flex;gap:8px;margin-top:8px">' +
            '<input type="text" id="t7-custom-inp" value="' + YJ.escapeHtml(state.fullText.replace(/\n+/g, ' ')) + '">' +
            '<button type="button" class="btn btn-sm btn-primary" id="t7-custom-apply" style="white-space:nowrap">更新畫面</button>' +
          '</div>' +
        '</details>' +
      '</div>' +

      '<div class="card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">' +
          '<h2 class="card-title">🩺 L1 發音偏誤診斷顧問</h2>' +
          '<select id="t7-l1" style="width:auto;padding:5px 10px">' +
            Object.keys(L1_PROFILES).map(function (k) {
              return '<option value="' + k + '"' + (state.l1 === k ? ' selected' : '') + '>' + L1_PROFILES[k].name + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<p class="small" style="margin:4px 0"><strong>聲調提醒：</strong>' + YJ.escapeHtml(l1Obj.tip) + '</p>' +
        '<p class="small muted" style="margin:0"><strong>命中音素難點：</strong>' + (traps.length ? traps.map(function (t) { return t.label; }).join('；') : '無特別艱難音素') + '</p>' +
        '<details class="adv-drawer">' +
          '<summary>⚙️ 進階正音提示詞設定（訓練重點、課堂活動、講解方式） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">訓練重點取向</label><select id="t7-focus">' +
              ['四聲對比＋連讀變調（三聲／一／不）節奏訓練', '重點突破聲母與韻母發音部位（j/q/x、zh/ch/sh、ü）', '加強語調起伏、停連斷句與自然說話節奏'].map(function (o) {
                return '<option' + (state.focus === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
            '<div><label class="field-label">課堂帶練活動</label><select id="t7-activity">' +
              ['聽辨畫調＋影子跟讀（Shadowing）＋繞口令挑戰', '雙人聽音辨義互測（Minimal Pair Bingo）', 'AI 課後三分鐘錄音打卡任務單'].map(function (o) {
                return '<option' + (state.activity === o ? ' selected' : '') + '>' + o + '</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">發音講解風格</label>' +
          '<select id="t7-explain">' +
            ['淺白中文＋對應母語發音器官比喻', '純中文視覺手勢口訣（適合完全沉浸式課堂）', '雙語對照口腔剖面描述（繁體中文＋英文輔助）'].map(function (o) {
              return '<option' + (state.explainLang === o ? ' selected' : '') + '>' + o + '</option>';
            }).join('') +
          '</select>' +
        '</details>' +
        '<div id="t7-prompt-slot"></div>' +
      '</div>' +

      '<div id="t7-sentences-wrap">' + rowsHtml + '</div>';

    bindEvents(sentences, getPromptText);
    updateReadAllBtn();
  }

  function bindEvents(sentences, getPromptText) {
    document.getElementById('t7-read-all').addEventListener('click', function () {
      if (state.isReadingAll) {
        YJ.stopSpeak();
        state.isReadingAll = false;
        state.readingIdx = -1;
        highlightReadingRow(-1);
        updateReadAllBtn();
        return;
      }
      state.isReadingAll = true;
      updateReadAllBtn();
      YJ.speakAll(sentences, state.rate, {
        onIndex: function (idx) {
          state.readingIdx = idx;
          highlightReadingRow(idx);
        },
        onEnd: function () {
          state.isReadingAll = false;
          state.readingIdx = -1;
          highlightReadingRow(-1);
          updateReadAllBtn();
        }
      });
    });

    document.querySelectorAll('[data-rate]').forEach(function (b) {
      b.addEventListener('click', function () { state.rate = parseFloat(b.getAttribute('data-rate')); render(); });
    });

    document.getElementById('t7-hide').addEventListener('click', function () {
      state.hideTones = !state.hideTones;
      render();
    });

    document.querySelectorAll('[data-say-sent]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-say-sent'), 10);
        state.isReadingAll = false;
        updateReadAllBtn();
        highlightReadingRow(idx);
        YJ.speak(sentences[idx], state.rate);
      });
    });

    document.querySelectorAll('[data-say-ch]').forEach(function (card) {
      card.addEventListener('click', function () { YJ.speak(card.getAttribute('data-say-ch'), 0.85); });
    });

    document.getElementById('t7-custom-apply').addEventListener('click', function () {
      var val = document.getElementById('t7-custom-inp').value.trim();
      if (!val) return;
      state.fullText = val.replace(/([。！？])/g, '$1\n').trim();
      render();
    });

    document.getElementById('t7-l1').addEventListener('change', function () {
      state.l1 = this.value;
      render();
    });

    ['t7-focus', 't7-activity', 't7-explain'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.focus = document.getElementById('t7-focus').value;
        state.activity = document.getElementById('t7-activity').value;
        state.explainLang = document.getElementById('t7-explain').value;
      });
    });

    YJ.registerPrompt('L1 正音與最小對立組訓練 AI 提示詞', getPromptText, 't7-prompt-slot');
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool7', function () { syncFromLesson(); render(); });
    syncFromLesson();
    render();

    document.getElementById('t7-random-btn').addEventListener('click', function () {
      var ids = Object.keys(window.YJ_LESSONS || {});
      var pick = YJ.pickRandom(ids, YJ.getLessonState().presetId);
      if (pick) {
        YJ.loadPresetLesson(pick);
        YJ.updateNavAndSyncBar();
        syncFromLesson();
        render();
        YJ.showToast('已隨機切換課文', 'ok');
      }
    });
  });
})();
