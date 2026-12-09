/* ==========================================================================
   語境工坊｜核心引擎 (window.YJ)
   包含：固定 Google 台灣自然神經語音、裝飾化提示詞彈窗、左右懸浮導覽、可愛游標與點擊特效
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'yujing_lesson_state_v1';

  var TOOLS_META = [
    { id: 'tool1', file: 'tool1.html', code: '01', icon: '📊', name: '生詞簡報提示詞' },
    { id: 'tool2', file: 'tool2.html', code: '02', icon: '🧩', name: '語法簡報提示詞' },
    { id: 'tool3', file: 'tool3.html', code: '03', icon: '🎨', name: '示意圖／影片生成' },
    { id: 'tool4', file: 'tool4.html', code: '04', icon: '📚', name: '教材比對與 TBCL' },
    { id: 'tool5', file: 'tool5.html', code: '05', icon: '🗣️', name: '資訊差任務工作單' },
    { id: 'tool6', file: 'tool6.html', code: '06', icon: '🖌️', name: '漢字筆順與習字帖' },
    { id: 'tool7', file: 'tool7.html', code: '07', icon: '🎵', name: '聲調軌跡與朗讀' },
    { id: 'tool8', file: 'tool8.html', code: '08', icon: '📝', name: '克漏字與分級閱讀' }
  ];

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pickRandom(arr, excludeVal) {
    if (!arr || !arr.length) return null;
    if (arr.length === 1) return arr[0];
    var pool = excludeVal !== undefined ? arr.filter(function (x) { return x !== excludeVal; }) : arr;
    if (!pool.length) pool = arr;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function showToast(msg, type) {
    if (typeof document === 'undefined') return;
    var stack = document.getElementById('yj-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'yj-toast-stack';
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }
    var el = document.createElement('div');
    el.className = 'toast ' + (type || 'ok');
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s';
      setTimeout(function () { el.remove(); }, 220);
    }, 2200);
  }

  function copyText(text, label) {
    var okMsg = (label || '提示詞') + '已複製到剪貼簿！';
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg, 'ok');
        return true;
      }).catch(function () {
        return fallbackCopy(text, okMsg);
      });
    }
    return Promise.resolve(fallbackCopy(text, okMsg));
  }

  function fallbackCopy(text, okMsg) {
    if (typeof document === 'undefined') return false;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
      if (ok) showToast(okMsg, 'ok');
    } catch (e) {
      showToast('請手動選取並複製', 'warn');
    }
    ta.remove();
    return ok;
  }

  // ---------- 課文狀態管理 ----------
  var memoryState = null;

  function getDefaultState() {
    var lessons = global.YJ_LESSONS || {};
    var def = lessons['study-plan'] || { id: 'study-plan', title: '留學與工作計畫', text: '', targetLevel: 2 };
    return {
      mode: 'preset',
      presetId: def.id,
      title: def.title,
      text: def.text,
      targetLevel: def.targetLevel || 2,
      updatedAt: Date.now()
    };
  }

  function getLessonState() {
    var fallback = getDefaultState();
    try {
      if (typeof localStorage !== 'undefined') {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed.text === 'string' && parsed.text.trim()) {
            return Object.assign(fallback, parsed);
          }
        }
      } else if (memoryState) {
        return memoryState;
      }
    } catch (e) { /* ignore */ }
    return memoryState || fallback;
  }

  function setLessonState(nextState) {
    var merged = Object.assign(getLessonState(), nextState, { updatedAt: Date.now() });
    memoryState = merged;
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch (e) { /* ignore */ }
    return merged;
  }

  function loadPresetLesson(presetId) {
    var lessons = global.YJ_LESSONS || {};
    var item = lessons[presetId];
    if (!item) return getLessonState();
    return setLessonState({
      mode: 'preset',
      presetId: item.id,
      title: item.title,
      text: item.text,
      targetLevel: item.targetLevel || 2
    });
  }

  function setCustomLesson(title, text, targetLevel) {
    var cleanText = (text || '').trim();
    if (!cleanText) {
      showToast('請輸入課文內容再套用', 'warn');
      return null;
    }
    return setLessonState({
      mode: 'custom',
      presetId: '',
      title: (title || '').trim() || '自訂課文',
      text: cleanText,
      targetLevel: parseInt(targetLevel, 10) || 2
    });
  }

  function getActiveLessonDetail() {
    var st = getLessonState();
    var lessons = global.YJ_LESSONS || {};
    if (st.mode === 'preset' && lessons[st.presetId]) {
      return Object.assign({}, lessons[st.presetId], st);
    }
    return {
      id: 'custom', mode: 'custom', title: st.title, subtitle: '自訂課文',
      targetLevel: st.targetLevel || 2, text: st.text,
      vocab: null, grammarIds: null, infoGap: null, cultureTask: null
    };
  }

  // ---------- 中文斷詞與 TBCL 分析 ----------
  var CJK_RE = /[\u4e00-\u9fff\u3400-\u4dbf]/;
  function isCjkChar(ch) { return CJK_RE.test(ch); }
  function isKnownLexiconWord(w) {
    var data = global.YJ_DATA;
    return Boolean(data && (data.TBCL_MAP[w] || data.WORD_PINYIN[w]));
  }

  function segmentText(text) {
    var data = global.YJ_DATA || { TBCL_MAP: {}, WORD_PINYIN: {}, TEXTBOOK_MAP: {}, MAX_WORD_LEN: 4 };
    var tbcl = data.TBCL_MAP || {};
    var tbMap = data.TEXTBOOK_MAP || {};
    var maxLen = Math.max(data.MAX_WORD_LEN || 4, 4);
    var src = String(text || '');
    var tokens = [];
    var i = 0;

    while (i < src.length) {
      var ch = src[i];
      if (ch === '\n') {
        tokens.push({ text: '\n', isWord: false, isNewline: true, level: 0 });
        i++;
        continue;
      }
      if (!isCjkChar(ch)) {
        var j = i + 1;
        if (/[A-Za-z0-9]/.test(ch)) {
          while (j < src.length && /[A-Za-z0-9.\-']/.test(src[j])) j++;
        }
        tokens.push({ text: src.slice(i, j), isWord: false, level: 0 });
        i = j;
        continue;
      }
      var matched = null;
      var upper = Math.min(maxLen, src.length - i);
      for (var len = upper; len >= 2; len--) {
        var sub = src.slice(i, i + len);
        if (isKnownLexiconWord(sub)) { matched = sub; break; }
      }
      if (!matched) matched = ch;
      tokens.push({
        text: matched, isWord: true, level: tbcl[matched] || 0,
        textbook: tbMap[matched] || '', pinyin: lookupWordPinyin(matched)
      });
      i += matched.length;
    }
    return tokens;
  }

  // ---------- 拼音與變調計算 ----------
  var TONE_VOWELS = {
    a: ['a', 'ā', 'á', 'ǎ', 'à', 'a'], e: ['e', 'ē', 'é', 'ě', 'è', 'e'],
    i: ['i', 'ī', 'í', 'ǐ', 'ì', 'i'], o: ['o', 'ō', 'ó', 'ǒ', 'ò', 'o'],
    u: ['u', 'ū', 'ú', 'ǔ', 'ù', 'u'], 'ü': ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü']
  };
  var DIACRITIC_TO_PLAIN = {
    'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a', 'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
    'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i', 'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
    'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u', 'ǖ': 'ü', 'ǘ': 'ü', 'ǚ': 'ü', 'ǜ': 'ü'
  };

  function stripTone(py) {
    return String(py || '').replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, function (m) { return DIACRITIC_TO_PLAIN[m] || m; });
  }
  function detectToneFromSyllable(py) {
    var s = String(py || '');
    if (/[āēīōūǖ]/.test(s)) return 1;
    if (/[áéíóúǘ]/.test(s)) return 2;
    if (/[ǎěǐǒǔǚ]/.test(s)) return 3;
    if (/[àèìòùǜ]/.test(s)) return 4;
    return 5;
  }
  function applyToneMark(syllable, tone) {
    var plain = stripTone(syllable).toLowerCase();
    var t = parseInt(tone, 10);
    if (!plain || t === 5 || t < 1 || t > 4) return plain;
    var targetChar = null;
    if (plain.indexOf('a') !== -1) targetChar = 'a';
    else if (plain.indexOf('o') !== -1) targetChar = 'o';
    else if (plain.indexOf('e') !== -1) targetChar = 'e';
    else if (plain.indexOf('iu') !== -1) targetChar = 'u';
    else if (plain.indexOf('ui') !== -1) targetChar = 'i';
    else if (plain.indexOf('i') !== -1) targetChar = 'i';
    else if (plain.indexOf('u') !== -1) targetChar = 'u';
    else if (plain.indexOf('ü') !== -1) targetChar = 'ü';
    return targetChar ? plain.replace(targetChar, TONE_VOWELS[targetChar][t]) : plain;
  }
  function lookupWordPinyin(word) {
    var data = global.YJ_DATA || {};
    var wp = data.WORD_PINYIN || {};
    var cdb = data.CHAR_DB || {};
    if (wp[word]) return wp[word];
    var parts = [];
    for (var i = 0; i < word.length; i++) {
      var ch = word[i];
      parts.push(cdb[ch] ? cdb[ch][0] : ch);
    }
    return parts.join(' ');
  }
  function findSentenceWithWord(text, word) {
    var sentences = String(text || '').split(/[。！？\n]+/);
    for (var i = 0; i < sentences.length; i++) {
      var s = sentences[i].trim();
      if (s && s.indexOf(word) !== -1) return s + '。';
    }
    return '';
  }

  function analyzeText(text, targetLevel) {
    var tgt = parseInt(targetLevel, 10) || 2;
    var tokens = segmentText(text);
    var levelCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 0: 0 };
    var wordFreq = Object.create(null);
    var wordLevelMap = Object.create(null);
    var totalWordTokens = 0;
    var cjkChars = 0;

    tokens.forEach(function (tk) {
      if (!tk.isWord) return;
      totalWordTokens++;
      cjkChars += tk.text.length;
      var l = tk.level || 0;
      levelCounts[l] = (levelCounts[l] || 0) + 1;
      wordFreq[tk.text] = (wordFreq[tk.text] || 0) + 1;
      wordLevelMap[tk.text] = l;
    });

    var uniqueKeys = Object.keys(wordFreq);
    var ttr = totalWordTokens > 0 ? Math.round((uniqueKeys.length / totalWordTokens) * 100) : 0;
    var overLevelWords = [];
    uniqueKeys.forEach(function (w) {
      if (wordLevelMap[w] > tgt) overLevelWords.push({ word: w, level: wordLevelMap[w], count: wordFreq[w] });
    });
    overLevelWords.sort(function (a, b) { return b.level - a.level || b.count - a.count; });

    var knownCount = totalWordTokens - (levelCounts[0] || 0);
    var levelPercents = {};
    var weightedSum = 0;
    [1, 2, 3, 4, 5, 6, 7].forEach(function (l) {
      levelPercents[l] = totalWordTokens > 0 ? Math.round((levelCounts[l] / totalWordTokens) * 100) : 0;
      weightedSum += levelCounts[l] * l;
    });
    levelPercents[0] = totalWordTokens > 0 ? Math.round((levelCounts[0] / totalWordTokens) * 100) : 0;

    var avgLevel = knownCount > 0 ? (weightedSum / knownCount) : 1;
    var highCount = (levelCounts[3] || 0) + (levelCounts[4] || 0) + (levelCounts[5] || 0) + (levelCounts[6] || 0) + (levelCounts[7] || 0);
    var estimatedLevel = 1;
    if (avgLevel >= 3.4 || (knownCount > 0 && (levelCounts[5] + levelCounts[6] + levelCounts[7]) / knownCount > 0.12)) estimatedLevel = 4;
    else if (avgLevel >= 2.25 || (knownCount > 0 && highCount / knownCount > 0.25)) estimatedLevel = 3;
    else if (avgLevel >= 1.45 || levelCounts[2] >= 3) estimatedLevel = 2;

    var STOP_SINGLE = '我你他她它們這那誰嗎呢吧啊了的在是有去來和跟與就不都也還很太';
    var suggestedVocab = [];
    uniqueKeys.forEach(function (w) {
      var lvl = wordLevelMap[w];
      if ((w.length >= 2 || lvl >= tgt) && STOP_SINGLE.indexOf(w) === -1) {
        suggestedVocab.push({
          word: w, pinyin: lookupWordPinyin(w), pos: w.length >= 2 ? '詞彙' : '核心字詞',
          level: lvl || (tgt + 1), en: '', simpleDef: '課文重點詞彙（出現 ' + wordFreq[w] + ' 次）',
          example: findSentenceWithWord(text, w), visualHint: '以生活情境呈現「' + w + '」的動作或畫面'
        });
      }
    });
    suggestedVocab.sort(function (a, b) {
      var aPref = (a.level === tgt ? 10 : a.level > tgt ? 8 : 2) + (a.word.length >= 2 ? 3 : 0);
      var bPref = (b.level === tgt ? 10 : b.level > tgt ? 8 : 2) + (b.word.length >= 2 ? 3 : 0);
      return bPref - aPref;
    });

    return {
      totalChars: String(text || '').replace(/\s+/g, '').length,
      cjkChars: cjkChars, totalWordTokens: totalWordTokens, uniqueCount: uniqueKeys.length,
      ttr: ttr, tokens: tokens, wordFreq: wordFreq, levelCounts: levelCounts,
      levelPercents: levelPercents, overLevelWords: overLevelWords,
      estimatedLevel: estimatedLevel, suggestedVocab: suggestedVocab.slice(0, 18)
    };
  }

  function detectOverLevelWords(sentence, targetLevel) {
    var tgt = parseInt(targetLevel, 10) || 2;
    var tokens = segmentText(sentence);
    var overWords = [];
    var seen = Object.create(null);
    tokens.forEach(function (tk) {
      if (tk.isWord && tk.level > tgt) {
        tk.isOver = true;
        if (!seen[tk.text]) { seen[tk.text] = true; overWords.push({ word: tk.text, level: tk.level }); }
      }
    });
    return { hasOver: overWords.length > 0, tokens: tokens, overWords: overWords };
  }

  function detectGrammar(text) {
    var patterns = (global.YJ_DATA && global.YJ_DATA.GRAMMAR_PATTERNS) || [];
    var lines = String(text || '').split(/[。！？\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var matched = [];
    var recommended = [];
    patterns.forEach(function (gp) {
      var hitSentences = [];
      lines.forEach(function (ln) { if (gp.pattern.test(ln)) hitSentences.push(ln); });
      if (hitSentences.length) matched.push(Object.assign({}, gp, { hitSentences: hitSentences }));
      else recommended.push(gp);
    });
    return { matched: matched, recommended: recommended };
  }

  function analyzePronunciation(text) {
    var data = global.YJ_DATA || {};
    var cdb = data.CHAR_DB || {};
    var wp = data.WORD_PINYIN || {};
    var tokens = segmentText(text);
    var chars = [];

    tokens.forEach(function (tk) {
      if (!tk.isWord) {
        for (var k = 0; k < tk.text.length; k++) {
          chars.push({ char: tk.text[k], isCjk: false, basePinyin: '', baseTone: 0, actualPinyin: '', actualTone: 0, sandhiRule: '', wordText: tk.text });
        }
        return;
      }
      var wordPyList = wp[tk.text] ? wp[tk.text].split(/\s+/) : null;
      for (var i = 0; i < tk.text.length; i++) {
        var ch = tk.text[i];
        var basePy = (wordPyList && wordPyList.length === tk.text.length) ? wordPyList[i] : (cdb[ch] ? cdb[ch][0] : ch);
        var baseTone = (wordPyList && wordPyList.length === tk.text.length) ? detectToneFromSyllable(basePy) : (cdb[ch] ? cdb[ch][1] : 1);
        chars.push({
          char: ch, isCjk: true, basePinyin: basePy, baseTone: baseTone,
          actualPinyin: basePy, actualTone: baseTone, sandhiRule: '',
          wordText: tk.text, wordPosInWord: i, wordLen: tk.text.length
        });
      }
    });

    function nextCjk(idx) {
      for (var j = idx + 1; j < chars.length; j++) {
        if (chars[j].isCjk) return chars[j];
        if (/[\s，,。！？!?\n；;：:、]/.test(chars[j].char)) return null;
      }
      return null;
    }
    function prevCjk(idx) {
      for (var j = idx - 1; j >= 0; j--) {
        if (chars[j].isCjk) return chars[j];
        if (/[\s，,。！？!?\n；;：:、]/.test(chars[j].char)) return null;
      }
      return null;
    }

    for (var i = 0; i < chars.length; i++) {
      var cur = chars[i];
      if (!cur.isCjk) continue;
      var prev = prevCjk(i);
      var next = nextCjk(i);
      if (cur.char === '一') {
        cur.baseTone = 1; cur.basePinyin = 'yī';
        if (prev && /[第初]/.test(prev.char)) {
          cur.actualTone = 1; cur.actualPinyin = 'yī';
        } else if (prev && next && prev.char === next.char) {
          cur.actualTone = 5; cur.actualPinyin = 'yi'; cur.sandhiRule = '重疊動詞間讀輕聲';
        } else if (!next || /[二三四五六七八九十百千萬億]/.test(next.char)) {
          cur.actualTone = 1; cur.actualPinyin = 'yī';
        } else if (next.baseTone === 4) {
          cur.actualTone = 2; cur.actualPinyin = 'yí'; cur.sandhiRule = '四聲前 1→2';
        } else if (next.baseTone >= 1 && next.baseTone <= 3) {
          cur.actualTone = 4; cur.actualPinyin = 'yì'; cur.sandhiRule = '非四聲前 1→4';
        }
      } else if (cur.char === '不') {
        cur.baseTone = 4; cur.basePinyin = 'bù';
        if (prev && next && prev.char === next.char) {
          cur.actualTone = 5; cur.actualPinyin = 'bu'; cur.sandhiRule = '正反問間讀輕聲';
        } else if (next && next.baseTone === 4) {
          cur.actualTone = 2; cur.actualPinyin = 'bú'; cur.sandhiRule = '四聲前 4→2';
        } else {
          cur.actualTone = 4; cur.actualPinyin = 'bù';
        }
      }
    }

    var idx = 0;
    while (idx < chars.length) {
      if (!chars[idx].isCjk || chars[idx].actualTone !== 3) { idx++; continue; }
      var run = [chars[idx]];
      var scan = idx + 1;
      while (scan < chars.length) {
        if (!chars[scan].isCjk) {
          if (/[\s，,。！？!?\n；;：:、]/.test(chars[scan].char)) break;
          scan++; continue;
        }
        if (chars[scan].actualTone === 3) { run.push(chars[scan]); scan++; }
        else break;
      }
      if (run.length === 2) {
        run[0].actualTone = 2;
        run[0].actualPinyin = applyToneMark(run[0].basePinyin, 2);
        run[0].sandhiRule = '三聲連讀 3→2';
      } else if (run.length >= 3) {
        for (var r = 0; r < run.length - 1; r++) {
          if (r === 0 && run.length === 3 && run[1].wordText === run[2].wordText && run[0].wordText !== run[1].wordText && !/[我你他很]/.test(run[0].char)) {
            continue;
          }
          run[r].actualTone = 2;
          run[r].actualPinyin = applyToneMark(run[r].basePinyin, 2);
          run[r].sandhiRule = '三聲連讀 3→2';
        }
      }
      idx = scan;
    }

    return chars;
  }

  // ==========================================================================
  // 固定自然神經語音（Google 國語臺灣 / Neural 最高優先，免使用者選取）
  // ==========================================================================
  function scoreZhVoice(v) {
    if (!v || !v.lang) return -1;
    var lang = String(v.lang).toLowerCase();
    var name = String(v.name || '');
    if (!/^zh/.test(lang) && !/chinese|mandarin|taiwan|國語|中文|普通話/i.test(name)) return -1;

    var isTw = /zh[-_]tw|taiwan|臺灣|台灣|國語/i.test(lang + ' ' + name);
    var isGoogle = /google/i.test(name);
    var isOnlineNatural = /online\s*\(natural\)|natural|neural/i.test(name);
    var isAppleNatural = /meijia|enhanced|premium/i.test(name);
    var isLegacyWin = /hanhan|yating|zhiwei|huihui|yaoyao|kangkang/i.test(name);

    if (isTw && isGoogle) return 105;
    if (isTw && isOnlineNatural) return 100;
    if (isTw && isAppleNatural) return 92;
    if (isGoogle) return 85;
    if (isOnlineNatural) return 82;
    if (isTw && !isLegacyWin) return 70;
    if (isTw) return 18;
    return isLegacyWin ? 10 : 15;
  }

  function pickBestZhVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var best = null;
    var bestScore = -1;
    voices.forEach(function (v) {
      var s = scoreZhVoice(v);
      if (s > bestScore) { bestScore = s; best = v; }
    });
    return best;
  }

  function cleanForSpeech(text) {
    return String(text || '')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/(^|\n)\s*[\u4e00-\u9fff]{1,4}\s*[：:]\s*/g, '$1')
      .replace(/[（）()「」『』]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var activeQueueToken = 0;

  function speak(text, rate) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('瀏覽器不支援語音合成', 'warn');
      return;
    }
    var clean = cleanForSpeech(text);
    if (!clean) return;
    activeQueueToken++;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(clean);
    var best = pickBestZhVoice();
    if (best) { utter.voice = best; utter.lang = best.lang || 'zh-TW'; }
    else { utter.lang = 'zh-TW'; }
    utter.rate = rate || 0.95;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  }

  function speakAll(sentences, rate, callbacks) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('瀏覽器不支援語音合成', 'warn');
      return;
    }
    var rawList = (sentences || []).map(function (s) { return String(s || '').trim(); }).filter(Boolean);
    if (!rawList.length) return;

    window.speechSynthesis.cancel();
    var myToken = ++activeQueueToken;
    var cb = callbacks || {};
    var best = pickBestZhVoice();
    var idx = 0;

    function next() {
      if (myToken !== activeQueueToken) return;
      if (idx >= rawList.length) {
        if (typeof cb.onEnd === 'function') cb.onEnd();
        return;
      }
      if (typeof cb.onIndex === 'function') cb.onIndex(idx);
      var spoken = cleanForSpeech(rawList[idx]);
      if (!spoken) { idx++; next(); return; }
      var utter = new SpeechSynthesisUtterance(spoken);
      if (best) { utter.voice = best; utter.lang = best.lang || 'zh-TW'; }
      else { utter.lang = 'zh-TW'; }
      utter.rate = rate || 0.95;
      utter.pitch = 1.0;
      utter.onend = function () { idx++; next(); };
      utter.onerror = function () { idx++; next(); };
      window.speechSynthesis.speak(utter);
    }
    next();
  }

  function stopSpeak() {
    activeQueueToken++;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }

  // ==========================================================================
  // 裝飾化 Markdown 提示詞卡片與共用彈窗
  // ==========================================================================
  function formatInlineDecor(str) {
    return escapeHtml(str)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/【([^】]+)】/g, '<strong style="color:var(--primary-dark)">【$1】</strong>');
  }

  function renderStyledPromptHtml(text) {
    var lines = String(text || '').split('\n');
    var html = [];
    var inQuote = false;
    var quoteBuf = [];

    function flushQuote() {
      if (quoteBuf.length) {
        html.push('<div class="pm-quote">' + escapeHtml(quoteBuf.join('\n')) + '</div>');
        quoteBuf = [];
      }
      inQuote = false;
    }

    lines.forEach(function (raw) {
      var line = raw.trim();
      if (line === '"""') {
        if (inQuote) flushQuote();
        else inQuote = true;
        return;
      }
      if (inQuote) { quoteBuf.push(raw); return; }
      if (!line) { html.push('<div style="height:6px"></div>'); return; }

      if (/^(#{1,3}\s*|【[^】]+】$|\[[^\]]+\]$)/.test(line)) {
        var cleanTitle = line.replace(/^#{1,3}\s*/, '');
        html.push('<div class="pm-h">' + escapeHtml(cleanTitle) + '</div>');
      } else if (/^(\d+)\.\s*(.+)$/.test(line)) {
        var m = line.match(/^(\d+)\.\s*(.+)$/);
        html.push('<div class="pm-li"><span class="pm-num">' + m[1] + '</span><span>' + formatInlineDecor(m[2]) + '</span></div>');
      } else if (/^[-*•]\s+(.+)$/.test(line)) {
        var m2 = line.match(/^[-*•]\s+(.+)$/);
        html.push('<div class="pm-li"><span class="pm-dot">✦</span><span>' + formatInlineDecor(m2[1]) + '</span></div>');
      } else {
        html.push('<div class="pm-p">' + formatInlineDecor(line) + '</div>');
      }
    });
    flushQuote();
    return html.join('');
  }

  var latestRawPrompt = '';
  var activePromptConfig = { title: '✨ AI 提示詞預覽', getPrompt: null };
  var promptIntroPlayed = false;

  function registerPrompt(title, getPromptFn, containerOrId) {
    activePromptConfig.title = title || '✨ AI 提示詞預覽';
    activePromptConfig.getPrompt = typeof getPromptFn === 'function' ? getPromptFn : null;
    if (typeof document === 'undefined' || !activePromptConfig.getPrompt) return;

    var slot = containerOrId
      ? (typeof containerOrId === 'string' ? document.getElementById(containerOrId) : containerOrId)
      : document.querySelector('.page-header > div:last-child');
    if (!slot) return;

    var showIntro = !promptIntroPlayed;
    promptIntroPlayed = true;

    if (containerOrId) {
      slot.className = 'card-prompt-footer no-print';
      slot.innerHTML = '' +
        '<span class="small muted">💡 調整上方參數後，即可產生對應 AI 提示詞</span>' +
        '<div class="prompt-hero-cta' + (showIntro ? ' intro-animate' : '') + '" id="yj-card-prompt" role="region" aria-label="AI 提示詞快捷列">' +
          (showIntro ? '<div class="fp-hint-bubble" id="yj-fp-hint" aria-hidden="true">✨ 設好上方參數點此生成</div>' : '') +
          '<button type="button" class="fp-main" id="yj-fp-open">✨ 生成 AI 提示詞</button>' +
          '<span class="fp-sep" aria-hidden="true"></span>' +
          '<button type="button" class="fp-copy" id="yj-fp-copy" title="一鍵複製 AI 提示詞">📋 複製</button>' +
        '</div>';
    } else if (!document.getElementById('yj-card-prompt')) {
      var wrap = document.createElement('div');
      wrap.innerHTML = '' +
        '<div class="prompt-hero-cta' + (showIntro ? ' intro-animate' : '') + ' no-print" id="yj-card-prompt" role="region" aria-label="AI 提示詞快捷列">' +
          (showIntro ? '<div class="fp-hint-bubble" id="yj-fp-hint" aria-hidden="true">✨ 設好上方參數點此生成</div>' : '') +
          '<button type="button" class="fp-main" id="yj-fp-open">✨ 生成 AI 提示詞</button>' +
          '<span class="fp-sep" aria-hidden="true"></span>' +
          '<button type="button" class="fp-copy" id="yj-fp-copy" title="一鍵複製 AI 提示詞">📋 複製</button>' +
        '</div>';
      slot.insertBefore(wrap.firstChild, slot.firstChild);
    }

    var dock = document.getElementById('yj-card-prompt');
    var hint = document.getElementById('yj-fp-hint');
    if (dock && hint) {
      var hideHint = function () {
        if (!hint.classList.contains('hide')) hint.classList.add('hide');
      };
      setTimeout(hideHint, 5200);
      dock.addEventListener('mouseenter', hideHint, { once: true });
      dock.addEventListener('click', hideHint, { once: true });
    }

    var openBtn = document.getElementById('yj-fp-open');
    var fpCopyBtn = document.getElementById('yj-fp-copy');
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        if (activePromptConfig.getPrompt) {
          openPromptModal(activePromptConfig.title, activePromptConfig.getPrompt());
        }
      });
    }
    if (fpCopyBtn) {
      fpCopyBtn.addEventListener('click', function () {
        if (!activePromptConfig.getPrompt) return;
        copyText(activePromptConfig.getPrompt(), 'AI 提示詞').then(function () {
          fpCopyBtn.textContent = '✓ 已複製';
          setTimeout(function () { fpCopyBtn.textContent = '📋 複製'; }, 1500);
        });
      });
    }
  }

  function ensurePromptModal() {
    if (typeof document === 'undefined') return null;
    var existing = document.getElementById('yj-prompt-modal');
    if (existing) return existing;

    var wrap = document.createElement('div');
    wrap.innerHTML = '' +
      '<div class="modal-backdrop" id="yj-prompt-modal" aria-hidden="true">' +
        '<div class="modal-dialog">' +
          '<div class="card-head">' +
            '<div>' +
              '<h3 class="card-title" id="yj-pm-title">✨ AI 提示詞預覽</h3>' +
              '<span class="small muted" id="yj-pm-meta"></span>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="yj-pm-close">✕ 關閉</button>' +
          '</div>' +
          '<div class="prompt-doc" id="yj-pm-body"></div>' +
          '<div class="action-bar">' +
            '<button type="button" class="btn btn-primary" id="yj-pm-copy">📋 一鍵複製提示詞</button>' +
            '<div style="display:flex;gap:8px;align-items:center">' +
              '<span class="small muted">複製並前往：</span>' +
              '<button type="button" class="btn btn-sm btn-soft" data-pm-ai="https://chatgpt.com/">ChatGPT ↗</button>' +
              '<button type="button" class="btn btn-sm btn-soft" data-pm-ai="https://gemini.google.com/">Gemini ↗</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap.firstChild);

    var modal = document.getElementById('yj-prompt-modal');
    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
    document.getElementById('yj-pm-close').addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });

    document.getElementById('yj-pm-copy').addEventListener('click', function () {
      var btn = this;
      copyText(latestRawPrompt, 'AI 提示詞').then(function () {
        btn.textContent = '✓ 已複製！';
        btn.className = 'btn btn-ok';
        setTimeout(function () {
          btn.textContent = '📋 一鍵複製提示詞';
          btn.className = 'btn btn-primary';
        }, 1600);
      });
    });

    modal.querySelectorAll('[data-pm-ai]').forEach(function (b) {
      b.addEventListener('click', function () {
        copyText(latestRawPrompt, '已複製提示詞，請直接貼上');
        window.open(b.getAttribute('data-pm-ai'), '_blank', 'noopener');
      });
    });

    return modal;
  }

  function openPromptModal(title, promptText) {
    var modal = ensurePromptModal();
    if (!modal) return;
    latestRawPrompt = String(promptText || '');
    document.getElementById('yj-pm-title').textContent = title || '✨ AI 提示詞預覽';
    var metaEl = document.getElementById('yj-pm-meta');
    if (metaEl) metaEl.textContent = '約 ' + latestRawPrompt.length + ' 字 · 結構化 TCSL 專業指令';
    document.getElementById('yj-pm-body').innerHTML = renderStyledPromptHtml(latestRawPrompt);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderPromptActionBar(containerOrId, title, getPromptFn) {
    registerPrompt(title, getPromptFn);
    var el = typeof containerOrId === 'string' ? document.getElementById(containerOrId) : containerOrId;
    if (!el) return;
    el.className = 'action-bar prompt-strip';
    el.innerHTML = '' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button type="button" class="btn btn-primary" data-act="open-pm">✨ 檢視 AI 提示詞</button>' +
        '<button type="button" class="btn btn-soft" data-act="quick-copy">📋 直接複製提示詞</button>' +
      '</div>' +
      '<span class="small muted">複製後可直接貼至 ChatGPT / Gemini / Gamma</span>';

    el.querySelector('[data-act="open-pm"]').addEventListener('click', function () {
      openPromptModal(title, getPromptFn());
    });
    var copyBtn = el.querySelector('[data-act="quick-copy"]');
    copyBtn.addEventListener('click', function () {
      copyText(getPromptFn(), 'AI 提示詞').then(function () {
        copyBtn.textContent = '✓ 已複製';
        setTimeout(function () { copyBtn.textContent = '📋 直接複製提示詞'; }, 1500);
      });
    });
  }

  // ==========================================================================
  // 左右置中懸浮切換鈕 ＋ 背景微動畫光球 ＋ 可愛游標與點擊星星
  // ==========================================================================
  function initSideNav(activeToolId) {
    if (!activeToolId || activeToolId === 'index') return;
    var idx = -1;
    for (var i = 0; i < TOOLS_META.length; i++) {
      if (TOOLS_META[i].id === activeToolId) { idx = i; break; }
    }
    if (idx === -1) return;

    var prevTarget = idx > 0
      ? { href: TOOLS_META[idx - 1].file, label: '上一工具：' + TOOLS_META[idx - 1].name, isHome: false }
      : { href: 'index.html', label: '回到首頁', isHome: true };
    var nextTarget = idx < TOOLS_META.length - 1
      ? { href: TOOLS_META[idx + 1].file, label: '下一工具：' + TOOLS_META[idx + 1].name, isHome: false }
      : { href: 'index.html', label: '回到首頁', isHome: true };

    var homeSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>';
    var leftSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
    var rightSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';

    var leftBtn = document.createElement('a');
    leftBtn.className = 'side-tool-nav left no-print';
    leftBtn.href = prevTarget.href;
    leftBtn.title = prevTarget.label;
    leftBtn.innerHTML = (prevTarget.isHome ? homeSvg : leftSvg) + '<span class="side-label">' + escapeHtml(prevTarget.label) + '</span>';

    var rightBtn = document.createElement('a');
    rightBtn.className = 'side-tool-nav right no-print';
    rightBtn.href = nextTarget.href;
    rightBtn.title = nextTarget.label;
    rightBtn.innerHTML = '<span class="side-label">' + escapeHtml(nextTarget.label) + '</span>' + (nextTarget.isHome ? homeSvg : rightSvg);

    document.body.appendChild(leftBtn);
    document.body.appendChild(rightBtn);

    var mainSheet = document.querySelector('.main-sheet');
    if (mainSheet && !document.getElementById('yj-mobile-pager')) {
      var mNav = document.createElement('nav');
      mNav.className = 'mobile-tool-pager no-print';
      mNav.id = 'yj-mobile-pager';
      mNav.setAttribute('aria-label', '切換工具');
      mNav.innerHTML = '' +
        '<a class="btn btn-sm btn-soft" href="' + prevTarget.href + '">← ' + escapeHtml(prevTarget.label) + '</a>' +
        '<a class="btn btn-sm btn-primary" href="' + nextTarget.href + '">' + escapeHtml(nextTarget.label) + ' →</a>';
      mainSheet.appendChild(mNav);
    }
  }

  function initVisualPolish() {
    if (typeof document === 'undefined') return;
    if (!document.querySelector('.bg-orbs')) {
      var bg = document.createElement('div');
      bg.className = 'bg-orbs';
      bg.innerHTML = '<div class="bg-orb orb-1"></div><div class="bg-orb orb-2"></div><div class="bg-orb orb-3"></div>';
      document.body.insertBefore(bg, document.body.firstChild);
    }

    // 點擊迷你星星特效（游標交由 CSS Kawaii Kitty .cur 接手）
    var SPARKLE_CHARS = ['✦', '★', '●', '✿', '✧'];
    var SPARKLE_COLORS = ['#2563EB', '#F59E0B', '#10B981', '#F43F5E', '#8B5CF6'];
    document.addEventListener('click', function (e) {
      if (!e.clientX && !e.clientY) return;
      for (var i = 0; i < 5; i++) {
        var sp = document.createElement('span');
        sp.className = 'click-sparkle';
        sp.textContent = SPARKLE_CHARS[i % SPARKLE_CHARS.length];
        sp.style.color = SPARKLE_COLORS[(i + Math.floor(Math.random() * 5)) % SPARKLE_COLORS.length];
        sp.style.left = e.clientX + 'px';
        sp.style.top = e.clientY + 'px';
        var angle = (Math.PI * 2 * i) / 5 + (Math.random() - 0.5) * 0.5;
        var dist = 20 + Math.random() * 18;
        sp.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
        sp.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
        document.body.appendChild(sp);
        setTimeout((function (node) { return function () { node.remove(); }; })(sp), 600);
      }
    });
  }

  // ---------- 課文切換彈窗與導覽列 ----------
  function buildLessonModalHtml() {
    var lessons = global.YJ_LESSONS || {};
    var st = getLessonState();
    var presetBtns = Object.keys(lessons).map(function (id) {
      var l = lessons[id];
      var active = st.mode === 'preset' && st.presetId === id;
      return '<button type="button" class="nav-chip' + (active ? ' active' : '') + '" data-pick-preset="' + escapeHtml(id) + '">' + escapeHtml(l.title.split('（')[0]) + '</button>';
    }).join('');

    return '' +
      '<div class="modal-backdrop" id="yj-lesson-modal" aria-hidden="true">' +
        '<div class="modal-dialog">' +
          '<div class="card-head">' +
            '<h3 class="card-title">更換或貼上課文</h3>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="yj-modal-close">✕</button>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">' + presetBtns + '</div>' +
          '<div class="row-2">' +
            '<div><label class="field-label" style="margin-top:0">單元標題</label><input type="text" id="yj-custom-title" value="' + escapeHtml(st.title) + '"></div>' +
            '<div><label class="field-label" style="margin-top:0">目標程度</label><select id="yj-custom-level">' +
              [1, 2, 3, 4, 5].map(function (lv) {
                return '<option value="' + lv + '"' + (Number(st.targetLevel) === lv ? ' selected' : '') + '>TBCL 第 ' + lv + ' 級</option>';
              }).join('') +
            '</select></div>' +
          '</div>' +
          '<label class="field-label">貼上課文或對話全文（套用後所有工具立即同步）</label>' +
          '<textarea id="yj-custom-text" rows="6">' + escapeHtml(st.text) + '</textarea>' +
          '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">' +
            '<button type="button" class="btn btn-sm" id="yj-fill-sample">🎲 填入範例短文</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="yj-apply-custom">套用課文</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function openLessonModal() {
    var modal = document.getElementById('yj-lesson-modal');
    if (!modal) return;
    var st = getLessonState();
    var tInput = document.getElementById('yj-custom-title');
    var lInput = document.getElementById('yj-custom-level');
    var txtInput = document.getElementById('yj-custom-text');
    if (tInput) tInput.value = st.title || '';
    if (lInput) lInput.value = String(st.targetLevel || 2);
    if (txtInput) txtInput.value = st.text || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeLessonModal() {
    var modal = document.getElementById('yj-lesson-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function updateNavAndSyncBar() {
    var st = getLessonState();
    var pillName = document.getElementById('yj-nav-lesson-name');
    if (pillName) pillName.textContent = st.title;
  }

  function initShell(activeToolId, onLessonChange) {
    if (typeof document === 'undefined') return;
    initVisualPolish();
    initSideNav(activeToolId);

    var st = getLessonState();
    var navEl = document.getElementById('yj-site-nav');

    if (navEl) {
      var toolLinks = TOOLS_META.map(function (t) {
        return '<a class="nav-tool-item' + (t.id === activeToolId ? ' active' : '') + '" href="' + t.file + '">' +
          '<span>' + t.icon + '</span><span style="flex:1">' + escapeHtml(t.name) + '</span>' +
          '<span class="mono small muted">' + t.code + '</span>' +
        '</a>';
      }).join('');

      navEl.className = 'site-nav';
      navEl.innerHTML = '' +
        '<div class="site-nav-inner">' +
          '<a class="brand-link" href="index.html">' +
            '<span class="brand-dot">語</span><span>語境工坊</span>' +
          '</a>' +
          '<div class="nav-actions">' +
            (activeToolId !== 'index' ? '<a class="btn btn-sm btn-soft nav-home-btn" href="index.html">🏠 首頁</a>' : '') +
            '<button type="button" class="lesson-pill" id="yj-open-lesson-modal" title="切換或貼上課文">' +
              '<span>📖</span>' +
              '<strong id="yj-nav-lesson-name">' + escapeHtml(st.title) + '</strong>' +
              '<span>▾</span>' +
            '</button>' +
            '<div class="nav-dropdown" id="yj-nav-dropdown">' +
              '<button type="button" class="btn btn-sm btn-primary" id="yj-nav-menu-btn">工具切換 ▾</button>' +
              '<div class="nav-dropdown-panel">' +
                '<a class="nav-tool-item' + (activeToolId === 'index' ? ' active' : '') + '" href="index.html"><span>🏠</span><span>回到首頁</span></a>' +
                '<hr style="border:none;border-top:1px solid var(--line);margin:4px">' +
                toolLinks +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.getElementById('yj-open-lesson-modal').addEventListener('click', openLessonModal);
      var drop = document.getElementById('yj-nav-dropdown');
      document.getElementById('yj-nav-menu-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        drop.classList.toggle('open');
      });
      document.addEventListener('click', function () { drop.classList.remove('open'); });
    }

    if (!document.getElementById('yj-lesson-modal')) {
      var wrap = document.createElement('div');
      wrap.innerHTML = buildLessonModalHtml();
      document.body.appendChild(wrap.firstChild);
      var modal = document.getElementById('yj-lesson-modal');
      document.getElementById('yj-modal-close').addEventListener('click', closeLessonModal);
      modal.addEventListener('click', function (e) { if (e.target === modal) closeLessonModal(); });

      document.querySelectorAll('[data-pick-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var next = loadPresetLesson(btn.getAttribute('data-pick-preset'));
          closeLessonModal();
          updateNavAndSyncBar();
          showToast('已切換為：' + next.title, 'ok');
          if (typeof onLessonChange === 'function') onLessonChange(next);
        });
      });

      document.getElementById('yj-fill-sample').addEventListener('click', function () {
        document.getElementById('yj-custom-title').value = '週末陽明山喝茶';
        document.getElementById('yj-custom-level').value = '2';
        document.getElementById('yj-custom-text').value =
          '今天天氣很好，我和朋友一起去陽明山爬山。\n中午我們在山頂喝台灣烏龍茶，雖然走得很累，但是風景非常漂亮。';
      });

      document.getElementById('yj-apply-custom').addEventListener('click', function () {
        var next = setCustomLesson(
          document.getElementById('yj-custom-title').value,
          document.getElementById('yj-custom-text').value,
          document.getElementById('yj-custom-level').value
        );
        if (!next) return;
        closeLessonModal();
        updateNavAndSyncBar();
        showToast('已套用課文', 'ok');
        if (typeof onLessonChange === 'function') onLessonChange(next);
      });
    }

    var foot = document.getElementById('yj-site-footer');
    if (foot) {
      foot.className = 'site-footer';
      foot.textContent = '語境工坊 · Chinese Teacher Studio｜華語教師 AI 備課工作室';
    }
    updateNavAndSyncBar();
  }

  function renderLessonContextCard(containerOrId, opts) {
    if (typeof document === 'undefined') return;
    var el = typeof containerOrId === 'string' ? document.getElementById(containerOrId) : containerOrId;
    if (!el) return;
    var options = opts || {};
    var lesson = getActiveLessonDetail();
    var lessons = global.YJ_LESSONS || {};

    var presetBtns = Object.keys(lessons).map(function (id) {
      var l = lessons[id];
      var active = lesson.mode === 'preset' && lesson.presetId === id;
      return '<button type="button" class="nav-chip' + (active ? ' active' : '') + '" data-ctx-preset="' + escapeHtml(id) + '">' +
        escapeHtml(l.title.split('（')[0]) +
      '</button>';
    }).join('');

    var hlList = (options.highlightWords || []).map(function (w) { return String(w || '').trim(); }).filter(Boolean);
    var seenHl = {};
    hlList = hlList.filter(function (w) { if (seenHl[w]) return false; seenHl[w] = true; return true; })
      .sort(function (a, b) { return b.length - a.length; }).slice(0, 20);

    var formattedText = escapeHtml(lesson.text);
    if (hlList.length) {
      var escRe = hlList.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
      var re = new RegExp('(' + escRe.join('|') + ')', 'g');
      var parts = String(lesson.text || '').split(re);
      formattedText = parts.map(function (p, i) {
        return (i % 2 === 1) ? ('<mark class="ctx-hl">' + escapeHtml(p) + '</mark>') : escapeHtml(p);
      }).join('');
    }

    el.className = 'card lesson-ctx-card' + (options.noPrint ? ' no-print' : '');
    el.innerHTML = '' +
      '<div class="card-head">' +
        '<div>' +
          '<h2 class="card-title">📖 課文全文對照：〈' + escapeHtml(lesson.title) + '〉</h2>' +
          '<span class="small muted">目標基準：TBCL 第 ' + escapeHtml(String(lesson.targetLevel || 2)) + ' 級 · 點選上方切換鈕可全域同步所有工具</span>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-sm btn-amber" data-ctx-speak>🔊 朗讀課文</button>' +
          '<button type="button" class="btn btn-sm btn-soft" data-ctx-edit>✏️ 貼上自訂課文</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' + presetBtns + '</div>' +
      '<div class="lesson-ctx-text">' + formattedText + '</div>';

    var reading = false;
    var speakBtn = el.querySelector('[data-ctx-speak]');
    if (speakBtn) {
      speakBtn.addEventListener('click', function () {
        if (reading) {
          stopSpeak();
          reading = false;
          speakBtn.textContent = '🔊 朗讀課文';
          return;
        }
        var lines = String(lesson.text || '').split(/\n+/).filter(Boolean);
        reading = true;
        speakBtn.textContent = '⏹ 停止朗讀';
        speakAll(lines, 0.95, {
          onEnd: function () {
            reading = false;
            speakBtn.textContent = '🔊 朗讀課文';
          }
        });
      });
    }

    var editBtn = el.querySelector('[data-ctx-edit]');
    if (editBtn) editBtn.addEventListener('click', openLessonModal);

    el.querySelectorAll('[data-ctx-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        stopSpeak();
        var next = loadPresetLesson(b.getAttribute('data-ctx-preset'));
        updateNavAndSyncBar();
        showToast('已全域切換課文：' + next.title, 'ok');
        if (typeof options.onSwitch === 'function') options.onSwitch(next);
      });
    });
  }

  global.YJ = {
    TOOLS_META: TOOLS_META,
    escapeHtml: escapeHtml,
    pickRandom: pickRandom,
    showToast: showToast,
    copyText: copyText,
    getLessonState: getLessonState,
    setLessonState: setLessonState,
    loadPresetLesson: loadPresetLesson,
    setCustomLesson: setCustomLesson,
    getActiveLessonDetail: getActiveLessonDetail,
    segmentText: segmentText,
    analyzeText: analyzeText,
    detectOverLevelWords: detectOverLevelWords,
    detectGrammar: detectGrammar,
    analyzePronunciation: analyzePronunciation,
    lookupWordPinyin: lookupWordPinyin,
    applyToneMark: applyToneMark,
    stripTone: stripTone,
    detectToneFromSyllable: detectToneFromSyllable,
    scoreZhVoice: scoreZhVoice,
    pickBestZhVoice: pickBestZhVoice,
    cleanForSpeech: cleanForSpeech,
    speak: speak,
    speakAll: speakAll,
    stopSpeak: stopSpeak,
    renderStyledPromptHtml: renderStyledPromptHtml,
    openPromptModal: openPromptModal,
    registerPrompt: registerPrompt,
    renderPromptActionBar: renderPromptActionBar,
    initShell: initShell,
    openLessonModal: openLessonModal,
    updateNavAndSyncBar: updateNavAndSyncBar,
    renderLessonContextCard: renderLessonContextCard
  };
})(typeof window !== 'undefined' ? window : globalThis);
