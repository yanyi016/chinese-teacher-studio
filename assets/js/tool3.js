/* ==========================================================================
   TOOL 03｜生詞示意表徵圖／影片生成器（範例插畫庫 ＋ 原創 SVG ＋ 高階提示詞）
   ========================================================================== */
(function () {
  'use strict';

  var LESSON_IMAGES = {
    'study-plan': {
      src: 'assets/images/lessons/study-plan.jpg',
      title: '《留學與工作計畫》臺灣校園情境主圖',
      tip: '兩位大學生在陽光紅磚校園裡手持咖啡與筆記本對談未來五年讀書與工作規劃，適合作為課文暖身導入。'
    },
    'night-market': {
      src: 'assets/images/lessons/night-market.jpg',
      title: '《夜市與臺灣水果攤》情境主圖',
      tip: '呈現臺灣夜市燈光與繽紛熱帶水果攤的熱鬧氛圍，未加任何文字干擾，適合讓學生先看圖描述顏色與食物。'
    },
    'eco-shopping': {
      src: 'assets/images/lessons/eco-shopping.jpg',
      title: '《線上購物與環保減塑》情境主圖',
      tip: '對比主角自備帆布袋與不鏽鋼環保杯出門，把網購紙箱留在家中，一眼引出「減塑 vs. 過度包裝」討論。'
    },
    'clinic-visit': {
      src: 'assets/images/lessons/clinic-visit.jpg',
      title: '《第一次去臺灣診所看病》情境主圖',
      tip: '親切明亮的臺灣社區診所掛號櫃檯與護理人員微笑接待畫面，降低外籍學生實際看病前的不安與溝通焦慮。'
    },
    'hsr-travel': {
      src: 'assets/images/lessons/hsr-travel.jpg',
      title: '《搭高鐵去臺南吃美食》情境主圖',
      tip: '橘白高鐵列車駛入古蹟與在地小吃林立的臺南車站氛圍，快速帶出「快速舒適＋在地文化美食」課文脈絡。'
    }
  };

  var VOCAB_IMAGES = {
    '計畫': { src: 'assets/images/vocab/ji-hua.jpg', tip: '日曆圓點貼紙＋地圖路線圖釘，清楚表現「事前想好未來的步驟與目標」。' },
    '語言中心': { src: 'assets/images/vocab/yu-yan-zhong-xin.jpg', tip: '陽光灑落的大學教室與多元背景國際學生互動場景，精準對應語言中心定義。' },
    '黃色': { src: 'assets/images/vocab/huang-se.jpg', tip: '金黃芒果、香蕉、向日葵與檸檬靜物組合，直接透過共通色彩建立詞義聯結。' },
    '水果': { src: 'assets/images/vocab/shui-guo.jpg', tip: '琳瑯滿目的臺灣夜市水果攤（芒果、西瓜、蓮霧、鳳梨），一目了然總稱概念。' },
    '線上購物': { src: 'assets/images/vocab/xian-shang-gou-wu.jpg', tip: '手機購物車與小貨車駛出螢幕送達包裹的畫面，具象化「用手機網路買東西」。' },
    '掛號': { src: 'assets/images/vocab/gua-hao.jpg', tip: '遞出藍綠健保卡並領回候診號碼單的瞬間，清晰呈現就醫第一步的動作方向。' },
    '健保卡': { src: 'assets/images/vocab/jian-bao-ka.jpg', tip: '含金色晶片細節的藍綠色卡片特寫（刻意零文字），可作課堂認物閃卡。' },
    '高鐵': { src: 'assets/images/vocab/gao-tie.jpg', tip: '橘白流線型高鐵高速奔馳於翠綠山谷高架橋，傳達「又快又穩」的交通意象。' },
    '悠遊卡': { src: 'assets/images/vocab/you-you-ka.jpg', tip: '手持交通智慧卡輕觸捷運閘門亮起綠燈感應，立刻理解日常嗶卡動作。' }
  };

  var SVG_LIBRARY = {
    '獎學金': {
      tip: '學士帽＋金色獎盃＋獎勵金，一眼區分「獎學金(獎勵獲得)」與「學費(支付)」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<path d="M165 78 L210 58 L255 78 L210 98 Z" fill="#1E3A8A"/>' +
          '<rect x="184" y="86" width="52" height="12" rx="3" fill="#2563EB"/>' +
          '<path d="M180 110 H240 V142 C240 160 225 172 210 172 C195 172 180 160 180 142 Z" fill="#F59E0B"/>' +
          '<rect x="203" y="172" width="14" height="16" fill="#D97706"/><rect x="186" y="188" width="48" height="9" rx="4" fill="#B45309"/>' +
          '<circle cx="278" cy="152" r="21" fill="#E11D48"/><text x="278" y="159" text-anchor="middle" fill="#FFF" font-size="20" font-weight="bold">$</text>' +
          '<text x="210" y="222" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">成績優秀 → 獲得助學獎勵金</text>';
      }
    },
    '替': {
      tip: 'A 站在 B 的位置代為撐傘或付款，清楚呈現「A 替 B 做某事」的方向性。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<circle cx="135" cy="128" r="24" fill="#2563EB"/><rect x="114" y="156" width="42" height="44" rx="12" fill="#2563EB"/>' +
          '<circle cx="265" cy="136" r="22" fill="#059669"/><rect x="246" y="162" width="38" height="38" rx="10" fill="#059669"/>' +
          '<path d="M165 96 C205 50 285 50 315 96 Z" fill="#EA580C"/>' +
          '<line x1="240" y1="96" x2="180" y2="155" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="135" y="134" text-anchor="middle" fill="#FFF" font-size="15" font-weight="bold">A</text>' +
          '<text x="265" y="142" text-anchor="middle" fill="#FFF" font-size="15" font-weight="bold">B</text>' +
          '<text x="210" y="224" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">A 代替 B 完成動作</text>';
      }
    },
    '學費': {
      tip: '校門與繳費單、錢幣流向學校，對比「上學要支付的教育費用」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<polygon points="120,76 72,114 168,114" fill="#1E3A8A"/>' +
          '<rect x="84" y="114" width="72" height="66" fill="#FFF" stroke="#1E3A8A" stroke-width="2.5"/>' +
          '<rect x="108" y="144" width="24" height="36" fill="#2563EB"/>' +
          '<path d="M185 146 L240 146" stroke="#EA580C" stroke-width="3.5"/>' +
          '<rect x="255" y="96" width="96" height="84" rx="8" fill="#FFF" stroke="#93C5FD" stroke-width="2"/>' +
          '<circle cx="303" cy="154" r="15" fill="#F59E0B"/><text x="303" y="160" text-anchor="middle" fill="#FFF" font-size="15" font-weight="bold">$</text>' +
          '<text x="210" y="220" text-anchor="middle" fill="#059669" font-size="13" font-weight="bold">繳交給學校的教育費用</text>';
      }
    },
    '累': {
      tip: '低電量 10% 紅格電池加上白天上班、晚上念書的工作負荷，讓學習者秒懂身心疲憊。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFE4E6"/>' +
          '<rect x="140" y="62" width="140" height="66" rx="10" fill="#FFF" stroke="#0F172A" stroke-width="3.5"/>' +
          '<rect x="280" y="81" width="10" height="28" rx="3" fill="#0F172A"/>' +
          '<rect x="149" y="71" width="24" height="48" rx="4" fill="#E11D48"/>' +
          '<text x="225" y="104" text-anchor="middle" fill="#E11D48" font-size="20" font-weight="bold">10%</text>' +
          '<rect x="112" y="152" width="88" height="24" rx="4" fill="#2563EB"/><rect x="220" y="152" width="88" height="24" rx="4" fill="#F59E0B"/>' +
          '<text x="156" y="168" text-anchor="middle" fill="#FFF" font-size="12">白天上班</text>' +
          '<text x="264" y="168" text-anchor="middle" fill="#FFF" font-size="12">晚上念書</text>' +
          '<text x="210" y="218" text-anchor="middle" fill="#BE123C" font-size="13" font-weight="bold">精力耗盡、想休息</text>';
      }
    },
    '加油': {
      tip: '火箭升空能量意象，表達互相打氣、繼續努力的鼓勵語氣。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<polygon points="210,42 230,112 190,112" fill="#E11D48"/>' +
          '<rect x="193" y="112" width="34" height="52" rx="5" fill="#2563EB"/>' +
          '<path d="M196 170 L210 198 L224 170 Z" fill="#F59E0B"/>' +
          '<text x="210" y="224" text-anchor="middle" fill="#92400E" font-size="13" font-weight="bold">補滿能量、繼續努力！</text>';
      }
    },
    '先': {
      tip: '高亮標記順序起點「步驟 1」，對比後續接續發生的動作。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<circle cx="120" cy="112" r="40" fill="#2563EB"/><text x="120" y="122" text-anchor="middle" fill="#FFF" font-size="28" font-weight="bold">1</text>' +
          '<line x1="168" y1="112" x2="250" y2="112" stroke="#94A3B8" stroke-width="5" stroke-dasharray="7,5"/>' +
          '<circle cx="298" cy="112" r="32" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.5"/><text x="298" y="120" text-anchor="middle" fill="#64748B" font-size="22" font-weight="bold">2</text>' +
          '<text x="120" y="176" text-anchor="middle" fill="#1E3A8A" font-size="14" font-weight="bold">在最前面做</text>' +
          '<text x="298" y="176" text-anchor="middle" fill="#64748B" font-size="13">後面再做</text>';
      }
    },
    '念': {
      tip: '打開書本加上聲波發音符號，兼具「在學校讀書」與「朗讀念出」雙義。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EEF2FF"/>' +
          '<path d="M95 76 Q152 62 210 82 Q268 62 325 76 V174 Q268 160 210 176 Q152 160 95 174 Z" fill="#FFF" stroke="#2563EB" stroke-width="3.5"/>' +
          '<line x1="210" y1="82" x2="210" y2="176" stroke="#93C5FD" stroke-width="2.5"/>' +
          '<line x1="120" y1="104" x2="188" y2="104" stroke="#64748B" stroke-width="3"/><line x1="120" y1="126" x2="180" y2="126" stroke="#64748B" stroke-width="3"/>' +
          '<line x1="232" y1="104" x2="300" y2="104" stroke="#64748B" stroke-width="3"/><line x1="232" y1="126" x2="292" y2="126" stroke="#64748B" stroke-width="3"/>' +
          '<text x="210" y="214" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="bold">讀書、修習學科與朗讀課文</text>';
      }
    },
    '再': {
      tip: '完成步驟 1 後高亮步驟 2，呈現「做完前件事之後接著做」的時間順序。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<circle cx="120" cy="112" r="32" fill="#CBD5E1"/><text x="120" y="120" text-anchor="middle" fill="#475569" font-size="22" font-weight="bold">1</text>' +
          '<path d="M162 112 L242 112" stroke="#059669" stroke-width="5"/><polygon points="240,102 260,112 240,122" fill="#059669"/>' +
          '<circle cx="302" cy="112" r="40" fill="#059669"/><text x="302" y="123" text-anchor="middle" fill="#FFF" font-size="28" font-weight="bold">2</text>' +
          '<text x="210" y="214" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">先完成 1，接著再進行下一步 2</text>';
      }
    },
    '需要': {
      tip: '補上最後一塊關鍵拼圖，說明缺少它就無法完成之「必要條件」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="112" y="64" width="90" height="90" rx="10" fill="#2563EB"/><rect x="206" y="64" width="90" height="90" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="6,4"/>' +
          '<rect x="226" y="84" width="54" height="54" rx="8" fill="#F59E0B" stroke="#FFF" stroke-width="3"/>' +
          '<path d="M326 110 L286 110" stroke="#EA580C" stroke-width="4"/><polygon points="288,101 272,110 288,119" fill="#EA580C"/>' +
          '<text x="210" y="210" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="bold">一定要有、不可缺少的重要條件</text>';
      }
    },
    '花': {
      tip: '沙漏時間與金幣同時向下流入，表現「花時間」與「花錢」的共通動詞用法。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<polygon points="118,62 178,62 148,112" fill="#2563EB"/><polygon points="148,112 118,162 178,162" fill="#93C5FD"/>' +
          '<circle cx="272" cy="96" r="24" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/><text x="272" y="104" text-anchor="middle" fill="#FFF" font-size="22" font-weight="bold">$</text>' +
          '<circle cx="298" cy="144" r="22" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/><text x="298" y="151" text-anchor="middle" fill="#92400E" font-size="19" font-weight="bold">$</text>' +
          '<text x="210" y="212" text-anchor="middle" fill="#92400E" font-size="13.5" font-weight="bold">用掉時間（幾年）或金錢（多少錢）</text>';
      }
    },
    '成績': {
      tip: '亮眼 98 分＋A+ 評分圓圈與星星徽章，立刻對應考試評估結果。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="130" y="42" width="160" height="142" rx="10" fill="#FFF" stroke="#93C5FD" stroke-width="3"/>' +
          '<circle cx="238" cy="92" r="28" fill="#FEE2E2" stroke="#E11D48" stroke-width="3"/>' +
          '<text x="238" y="100" text-anchor="middle" fill="#E11D48" font-size="24" font-weight="bold">98</text>' +
          '<line x1="152" y1="78" x2="196" y2="78" stroke="#94A3B8" stroke-width="4"/><line x1="152" y1="106" x2="196" y2="106" stroke="#94A3B8" stroke-width="4"/>' +
          '<line x1="152" y1="138" x2="262" y2="138" stroke="#CBD5E1" stroke-width="4"/>' +
          '<text x="210" y="216" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="bold">考試或學習評量所得的分數表現</text>';
      }
    },
    '芒果': {
      tip: '金黃果肉與切塊插牙籤，對應「黃色、香香的、甜甜的」感官記憶。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<ellipse cx="192" cy="126" rx="70" ry="46" transform="rotate(-16 192 126)" fill="#F59E0B" stroke="#D97706" stroke-width="2.5"/>' +
          '<path d="M238 72 Q262 52 280 74 Q256 84 238 72 Z" fill="#059669"/>' +
          '<rect x="282" y="130" width="40" height="40" rx="6" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>' +
          '<line x1="302" y1="104" x2="302" y2="136" stroke="#78350F" stroke-width="2.5"/>' +
          '<text x="210" y="218" text-anchor="middle" fill="#92400E" font-size="13" font-weight="bold">香香的、甜甜的夏季水果</text>';
      }
    },
    '塊': {
      tip: '從一整盤切出的單一小方塊特寫，強調片狀／塊狀食物量詞「一塊」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<ellipse cx="210" cy="166" rx="120" ry="26" fill="#FFF" stroke="#CBD5E1" stroke-width="3"/>' +
          '<rect x="130" y="128" width="42" height="34" rx="6" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>' +
          '<rect x="188" y="76" width="48" height="42" rx="7" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>' +
          '<line x1="212" y1="42" x2="212" y2="82" stroke="#78350F" stroke-width="3.5"/>' +
          '<rect x="246" y="128" width="42" height="34" rx="6" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>' +
          '<text x="210" y="218" text-anchor="middle" fill="#92400E" font-size="13.5" font-weight="bold">切下來的一小塊食物（一塊芒果）</text>';
      }
    },
    '吃吃看': {
      tip: '小叉子試吃杯＋問號變微笑，呈現「先吃一點點試試味道」的嘗試語氣（V-V 看）。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFF7ED"/>' +
          '<polygon points="150,118 270,118 252,172 168,172" fill="#FFF" stroke="#EA580C" stroke-width="3"/>' +
          '<circle cx="194" cy="106" r="18" fill="#F59E0B"/><circle cx="226" cy="108" r="17" fill="#FB923C"/>' +
          '<line x1="226" y1="60" x2="226" y2="98" stroke="#78350F" stroke-width="3"/>' +
          '<text x="305" y="128" fill="#EA580C" font-size="30" font-weight="bold">?</text>' +
          '<text x="210" y="214" text-anchor="middle" fill="#C2410C" font-size="13.5" font-weight="bold">先試吃一點點、看看喜不喜歡</text>';
      }
    },
    '香香的': {
      tip: '飄散的溫柔波浪香氣線條與愛心，表現愉悅嗅覺的親切疊字形容詞。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<ellipse cx="210" cy="148" rx="76" ry="34" fill="#F59E0B"/>' +
          '<path d="M168 104 Q154 78 172 56" fill="none" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M210 98 Q196 72 214 48" fill="none" stroke="#E11D48" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M252 104 Q238 78 256 56" fill="none" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="210" y="216" text-anchor="middle" fill="#92400E" font-size="13.5" font-weight="bold">聞起來很香、令人喜歡的味道</text>';
      }
    },
    '甜甜的': {
      tip: '飲料杯旁的微笑與星芒，傳達柔和討喜的「像糖一樣好吃」口感。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFE4E6"/>' +
          '<polygon points="174,82 246,82 238,166 182,166" fill="#FB923C" stroke="#EA580C" stroke-width="2.5"/>' +
          '<line x1="226" y1="50" x2="214" y2="96" stroke="#059669" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="136" cy="110" r="14" fill="#F59E0B"/><circle cx="288" cy="108" r="14" fill="#F59E0B"/>' +
          '<text x="210" y="216" text-anchor="middle" fill="#BE123C" font-size="13.5" font-weight="bold">像蜂蜜或水果糖一樣甜美的味道</text>';
      }
    },
    '排隊': {
      tip: '四位行人一個接一個站在紅線後方等候，直觀理解公共秩序動作。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="58" y="72" width="60" height="104" rx="8" fill="#059669"/>' +
          '<line x1="128" y1="176" x2="365" y2="176" stroke="#E11D48" stroke-width="4"/>' +
          '<circle cx="164" cy="112" r="15" fill="#2563EB"/><rect x="150" y="130" width="28" height="40" rx="7" fill="#2563EB"/>' +
          '<circle cx="220" cy="112" r="15" fill="#F59E0B"/><rect x="206" y="130" width="28" height="40" rx="7" fill="#F59E0B"/>' +
          '<circle cx="276" cy="112" r="15" fill="#7C3AED"/><rect x="262" y="130" width="28" height="40" rx="7" fill="#7C3AED"/>' +
          '<circle cx="332" cy="112" r="15" fill="#0284C7"/><rect x="318" y="130" width="28" height="40" rx="7" fill="#0284C7"/>' +
          '<text x="210" y="216" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="bold">一個接一個站成直線等候</text>';
      }
    },
    '木瓜牛奶': {
      tip: '橘紅切半木瓜＋純白鮮奶盒＋濃郁橘色奶昔杯，合二為一呈現臺灣夜市名飲。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFF7ED"/>' +
          '<ellipse cx="118" cy="134" rx="44" ry="26" fill="#FB923C" stroke="#EA580C" stroke-width="2.5"/>' +
          '<text x="176" y="138" fill="#EA580C" font-size="22" font-weight="bold">+</text>' +
          '<rect x="198" y="96" width="44" height="70" rx="5" fill="#FFF" stroke="#2563EB" stroke-width="2.5"/>' +
          '<text x="260" y="138" fill="#EA580C" font-size="22" font-weight="bold">=</text>' +
          '<polygon points="286,78 342,78 334,168 294,168" fill="#FDBA74" stroke="#EA580C" stroke-width="2.5"/>' +
          '<line x1="326" y1="48" x2="316" y2="90" stroke="#059669" stroke-width="5"/>' +
          '<text x="210" y="214" text-anchor="middle" fill="#C2410C" font-size="13.5" font-weight="bold">新鮮木瓜＋鮮奶打成的臺灣人氣飲料</text>';
      }
    },
    '老闆': {
      tip: '繫著圍裙站在商店攤位後方熱情招呼的店家負責人，一目了然稱呼對象。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<circle cx="210" cy="86" r="28" fill="#FDBA74"/><rect x="168" y="118" width="84" height="58" rx="12" fill="#059669"/>' +
          '<rect x="184" y="126" width="52" height="50" fill="#FFF"/>' +
          '<rect x="96" y="158" width="228" height="20" rx="5" fill="#D97706"/>' +
          '<text x="210" y="214" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">開這家店、賣東西給大家的老闆</text>';
      }
    },
    '環保杯': {
      tip: '打叉的一次性塑膠袋對比可重複使用的環保杯，突顯減塑行為。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#DCFCE7"/>' +
          '<rect x="86" y="80" width="66" height="82" rx="6" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>' +
          '<line x1="82" y1="76" x2="156" y2="166" stroke="#E11D48" stroke-width="4"/>' +
          '<line x1="156" y1="76" x2="82" y2="166" stroke="#E11D48" stroke-width="4"/>' +
          '<path d="M178 122 L222 122" stroke="#059669" stroke-width="3.5"/>' +
          '<polygon points="254,80 322,80 312,172 264,172" fill="#059669"/>' +
          '<rect x="247" y="68" width="82" height="13" rx="4" fill="#1E3A8A"/>' +
          '<text x="210" y="216" text-anchor="middle" fill="#059669" font-size="13" font-weight="bold">自備環保杯 · 減少塑膠垃圾</text>';
      }
    },
    '過度包裝': {
      tip: '巨大紙箱與層層氣泡袋裡只裝一瓶迷你小商品，視覺反差強烈。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FEF3C7"/>' +
          '<rect x="112" y="54" width="196" height="120" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>' +
          '<rect x="142" y="76" width="136" height="78" rx="6" fill="#FFF" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,3"/>' +
          '<rect x="194" y="96" width="32" height="40" rx="5" fill="#2563EB"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#92400E" font-size="13.5" font-weight="bold">小東西用掉太多紙箱與塑膠包裝</text>';
      }
    },
    '塑膠袋': {
      tip: '一次性白色提袋加上柔和警示線條，清楚呈現減塑課文對象。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFE4E6"/>' +
          '<path d="M168 72 V54 H184 V72 H236 V54 H252 V72 L264 166 H156 Z" fill="#FFF" stroke="#64748B" stroke-width="3"/>' +
          '<circle cx="210" cy="112" r="56" fill="none" stroke="#E11D48" stroke-width="5"/>' +
          '<line x1="170" y1="72" x2="250" y2="152" stroke="#E11D48" stroke-width="5"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#BE123C" font-size="13.5" font-weight="bold">一次性的塑膠提袋（建議少拿）</text>';
      }
    },
    '環境': {
      tip: '地球上的藍天、綠樹與河流被雙手呵護，直接傳達自然生態環境概念。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#DCFCE7"/>' +
          '<circle cx="210" cy="112" r="56" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
          '<path d="M174 114 Q194 82 222 104 Q244 88 256 120 Q232 152 184 148 Z" fill="#10B981"/>' +
          '<circle cx="192" cy="96" r="12" fill="#059669"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">我們生活的地球、自然與生態環境</text>';
      }
    },
    '減塑': {
      tip: '塑膠量往下箭頭與綠葉同時出現，表現主動減少一次性塑膠使用。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<rect x="130" y="76" width="44" height="78" rx="8" fill="#CBD5E1" stroke="#64748B" stroke-width="2.5"/>' +
          '<rect x="142" y="64" width="20" height="12" fill="#94A3B8"/>' +
          '<path d="M220 74 V142" stroke="#059669" stroke-width="8" stroke-linecap="round"/><polygon points="204,132 220,160 236,132" fill="#059669"/>' +
          '<path d="M266 138 Q296 76 322 104 Q306 146 266 138 Z" fill="#10B981"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">減少使用一次性塑膠製品</text>';
      }
    },
    '自備': {
      tip: '從自己的隨身包包拿出環保杯帶去商店使用，呈現「自己從家裡準備好帶來」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="108" y="84" width="84" height="86" rx="14" fill="#2563EB"/>' +
          '<path d="M132 84 Q150 56 168 84" fill="none" stroke="#1E3A8A" stroke-width="4"/>' +
          '<path d="M206 126 L248 126" stroke="#059669" stroke-width="4"/><polygon points="246,118 262,126 246,134" fill="#059669"/>' +
          '<polygon points="274,84 324,84 316,166 282,166" fill="#059669"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="bold">自己準備並從家裡隨身帶過來</text>';
      }
    },
    '習慣': {
      tip: '連續打勾的 7 天循環進度環，表現每天重複做直到自然成習慣。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EEF2FF"/>' +
          '<rect x="92" y="64" width="236" height="96" rx="12" fill="#FFF" stroke="#6366F1" stroke-width="3"/>' +
          '<circle cx="136" cy="112" r="18" fill="#10B981"/><text x="136" y="118" text-anchor="middle" fill="#FFF" font-size="16" font-weight="bold">✓</text>' +
          '<circle cx="186" cy="112" r="18" fill="#10B981"/><text x="186" y="118" text-anchor="middle" fill="#FFF" font-size="16" font-weight="bold">✓</text>' +
          '<circle cx="236" cy="112" r="18" fill="#10B981"/><text x="236" y="118" text-anchor="middle" fill="#FFF" font-size="16" font-weight="bold">✓</text>' +
          '<circle cx="286" cy="112" r="18" fill="#10B981"/><text x="286" y="118" text-anchor="middle" fill="#FFF" font-size="16" font-weight="bold">✓</text>' +
          '<text x="210" y="212" text-anchor="middle" fill="#4338CA" font-size="13.5" font-weight="bold">常常重複做，久了就覺得很自然</text>';
      }
    },
    '計畫': {
      tip: '日曆＋五年時間軸與步驟旗幟，清楚呈現「對未來的安排」。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="75" y="54" width="270" height="126" rx="12" fill="#FFF" stroke="#93C5FD" stroke-width="2.5"/>' +
          '<line x1="115" y1="120" x2="305" y2="120" stroke="#2563EB" stroke-width="4" stroke-dasharray="6,4"/>' +
          '<circle cx="120" cy="120" r="14" fill="#2563EB"/><circle cx="210" cy="120" r="14" fill="#F59E0B"/><circle cx="300" cy="120" r="14" fill="#059669"/>' +
          '<text x="120" y="156" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="bold">第1年</text>' +
          '<text x="210" y="156" text-anchor="middle" fill="#92400E" font-size="12" font-weight="bold">進修</text>' +
          '<text x="300" y="156" text-anchor="middle" fill="#059669" font-size="12" font-weight="bold">完成目標</text>' +
          '<text x="210" y="216" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">事先想好未來的步驟與目標</text>';
      }
    },
    '語言中心': {
      tip: '綠色黑板與四聲符號，代表外籍學生學習華語的大學教室。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EEF2FF"/>' +
          '<rect x="95" y="42" width="230" height="106" rx="10" fill="#059669" stroke="#92400E" stroke-width="5"/>' +
          '<text x="210" y="90" text-anchor="middle" fill="#FFF" font-size="24" font-weight="bold">你好！臺灣</text>' +
          '<text x="210" y="122" text-anchor="middle" fill="#D1FAE5" font-size="14">ā  á  ǎ  à  ·  學華語</text>' +
          '<circle cx="155" cy="180" r="16" fill="#F59E0B"/><circle cx="210" cy="180" r="16" fill="#2563EB"/><circle cx="265" cy="180" r="16" fill="#E11D48"/>' +
          '<text x="210" y="224" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">外國學生學中文的學校機構</text>';
      }
    },
    '高鐵': {
      tip: '橘白流線型列車與高速線條，傳達「又快又舒服」的長途交通工具。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFF7ED"/>' +
          '<line x1="40" y1="158" x2="380" y2="158" stroke="#64748B" stroke-width="4"/>' +
          '<path d="M90 152 L130 92 Q150 82 280 82 L320 82 Q355 82 360 152 Z" fill="#FFF" stroke="#EA580C" stroke-width="3"/>' +
          '<rect x="145" y="102" width="160" height="22" rx="6" fill="#1E3A8A"/>' +
          '<line x1="95" y1="138" x2="355" y2="138" stroke="#EA580C" stroke-width="6"/>' +
          '<text x="210" y="210" text-anchor="middle" fill="#C2410C" font-size="13" font-weight="bold">臺灣西部高速鐵路：又快又舒服</text>';
      }
    },
    '掛號': {
      tip: '拿著藍綠色健保卡到診所櫃檯領取號碼牌，建立就醫第一步流程。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<rect x="85" y="72" width="120" height="76" rx="10" fill="#0284C7"/>' +
          '<rect x="98" y="88" width="28" height="22" rx="4" fill="#FBBF24"/>' +
          '<text x="145" y="132" text-anchor="middle" fill="#FFF" font-size="14" font-weight="bold">健保卡</text>' +
          '<path d="M218 110 L256 110" stroke="#059669" stroke-width="4"/>' +
          '<rect x="266" y="72" width="84" height="76" rx="10" fill="#FFF" stroke="#059669" stroke-width="3"/>' +
          '<text x="308" y="106" text-anchor="middle" fill="#059669" font-size="12" font-weight="bold">候診號碼</text>' +
          '<text x="308" y="134" text-anchor="middle" fill="#E11D48" font-size="22" font-weight="bold">018</text>' +
          '<text x="210" y="212" text-anchor="middle" fill="#059669" font-size="13" font-weight="bold">看病第一步：櫃檯登記領號碼牌</text>';
      }
    },
    '發燒': {
      tip: '紅線高升的溫度計＋額頭藍色退熱貼，一眼看出體溫偏高的症狀。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFE4E6"/>' +
          '<rect x="192" y="48" width="36" height="114" rx="18" fill="#FFF" stroke="#64748B" stroke-width="3"/>' +
          '<circle cx="210" cy="156" r="24" fill="#E11D48"/><rect x="204" y="72" width="12" height="80" rx="6" fill="#E11D48"/>' +
          '<text x="275" y="96" fill="#BE123C" font-size="20" font-weight="bold">38.8°</text>' +
          '<text x="210" y="214" text-anchor="middle" fill="#BE123C" font-size="13.5" font-weight="bold">生病的時候體溫高、額頭很燙</text>';
      }
    },
    '喉嚨痛': {
      tip: '脖子喉部亮紅閃電警示，搭配溫水杯，直觀對應看診口述不適。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFF7ED"/>' +
          '<circle cx="176" cy="82" r="26" fill="#FDBA74"/><rect x="158" y="106" width="36" height="44" fill="#FDBA74"/>' +
          '<circle cx="176" cy="126" r="14" fill="none" stroke="#E11D48" stroke-width="4"/>' +
          '<rect x="242" y="114" width="46" height="50" rx="8" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
          '<path d="M256 96 Q264 82 256 70" fill="none" stroke="#94A3B8" stroke-width="3"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#C2410C" font-size="13.5" font-weight="bold">吞水或說話時脖子裡面痛痛的</text>';
      }
    },
    '副作用': {
      tip: '吃下感冒藥包後上方出現 ZZ 想睡雲朵，精準表達藥物附帶影響。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EEF2FF"/>' +
          '<rect x="112" y="98" width="76" height="68" rx="10" fill="#FFF" stroke="#2563EB" stroke-width="3"/>' +
          '<circle cx="150" cy="132" r="14" fill="#F59E0B"/>' +
          '<path d="M198 130 L240 130" stroke="#6366F1" stroke-width="4"/><polygon points="238,122 254,130 238,138" fill="#6366F1"/>' +
          '<circle cx="294" cy="112" r="34" fill="#DBEAFE" stroke="#4F46E5" stroke-width="2.5"/>' +
          '<text x="294" y="118" text-anchor="middle" fill="#3730A3" font-size="16" font-weight="bold">Zzz</text>' +
          '<text x="210" y="212" text-anchor="middle" fill="#3730A3" font-size="13.5" font-weight="bold">吃藥後除了治病以外產生的反應</text>';
      }
    },
    '診所': {
      tip: '街角親切的紅十字門診小醫院建築，區分「診所」與大型醫學中心。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<rect x="120" y="64" width="180" height="114" rx="10" fill="#FFF" stroke="#059669" stroke-width="3"/>' +
          '<rect x="198" y="80" width="24" height="44" fill="#E11D48"/><rect x="188" y="90" width="44" height="24" fill="#E11D48"/>' +
          '<rect x="186" y="136" width="48" height="42" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>' +
          '<text x="210" y="214" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">離家近、可以看感冒的社區診所</text>';
      }
    },
    '車票': {
      tip: '橘白高鐵票卡造型＋出發目的地箭頭，一眼辨識乘車憑證。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#FFF7ED"/>' +
          '<rect x="96" y="72" width="228" height="102" rx="12" fill="#FFF" stroke="#EA580C" stroke-width="3.5"/>' +
          '<rect x="96" y="72" width="228" height="26" rx="8" fill="#EA580C"/>' +
          '<text x="150" y="138" text-anchor="middle" fill="#1E3A8A" font-size="18" font-weight="bold">臺北</text>' +
          '<text x="210" y="138" text-anchor="middle" fill="#EA580C" font-size="18" font-weight="bold">→</text>' +
          '<text x="270" y="138" text-anchor="middle" fill="#1E3A8A" font-size="18" font-weight="bold">臺南</text>' +
          '<text x="210" y="212" text-anchor="middle" fill="#C2410C" font-size="13.5" font-weight="bold">搭高鐵或火車一定要買的票券</text>';
      }
    },
    '舒服': {
      tip: '寬敞靠背座椅＋暖陽咖啡與微笑，傳達身心放鬆不疲累的狀態。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#EFF6FF"/>' +
          '<rect x="140" y="64" width="66" height="96" rx="12" fill="#2563EB"/>' +
          '<rect x="166" y="128" width="98" height="36" rx="10" fill="#1D4ED8"/>' +
          '<circle cx="290" cy="100" r="24" fill="#FBBF24"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="bold">身體輕鬆、坐起來寬敞自在不累</text>';
      }
    },
    '旅行': {
      tip: '後背包、照相機與蜿蜒沿海公路地圖，表現出門旅遊看風景。',
      draw: function () {
        return '<rect width="420" height="240" rx="12" fill="#ECFDF5"/>' +
          '<rect x="124" y="74" width="76" height="96" rx="16" fill="#EA580C"/>' +
          '<rect x="142" y="102" width="40" height="32" rx="6" fill="#FDE68A"/>' +
          '<rect x="224" y="92" width="84" height="64" rx="8" fill="#0F172A"/><circle cx="266" cy="124" r="18" fill="#38BDF8" stroke="#FFF" stroke-width="3"/>' +
          '<text x="210" y="212" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">帶著行李與相機去別的城市遊玩</text>';
      }
    }
  };

  var STYLES = [
    { key: 'warm watercolor textbook illustration in bright Taiwan daylight', label: '溫馨水彩插畫' },
    { key: 'clean vibrant flat vector illustration, high contrast', label: '鮮明扁平向量' },
    { key: 'warm hand-drawn anime style, expressive facial emotion', label: '手繪動畫風' },
    { key: 'candid lifestyle photography in Taiwan, 50mm lens, natural light', label: '臺灣生活攝影' }
  ];

  var state = {
    mode: 'image',
    previewTarget: 'vocab', // vocab | lesson
    word: '',
    scene: '',
    styleIdx: 0,
    ratio: '16:9',
    engine: 'Nano Banana / Gemini',
    setting: '現代臺灣日常生活（街景／校園／超商／餐廳）',
    camera: '中景平視（人物表情與關鍵動作一目了然）',
    lighting: '明亮自然日光、高對比清晰易辨',
    promptLang: '英文專業生圖指令＋中文課堂引導話術（推薦）'
  };

  function getLessonWords() {
    var lesson = YJ.getActiveLessonDetail();
    var stats = YJ.analyzeText(lesson.text, lesson.targetLevel);
    return (lesson.vocab && lesson.vocab.length) ? lesson.vocab : stats.suggestedVocab;
  }

  function syncFromLesson() {
    var list = getLessonWords();
    var first = list[0] || { word: '計畫', visualHint: '看著地圖與行事曆規劃未來' };
    state.previewTarget = 'vocab';
    state.word = first.word;
    state.scene = first.visualHint || ('在臺灣日常生活中呈現「' + first.word + '」的清楚畫面');
  }

  var SETTING_EN = {
    '現代臺灣日常生活（街景／校園／超商／餐廳）': 'authentic modern everyday Taiwan environment (university campus, convenience store, MRT, or neighborhood street)',
    '簡潔純淨素色背景（專注單一動作與物品）': 'clean uncluttered soft cream background isolating the main subject for instant classroom comprehension',
    '臺灣在地文化場景（夜市／診所／高鐵站）': 'vivid authentic Taiwanese cultural setting (night market stall, clinic counter, or HSR station)'
  };
  var CAMERA_EN = {
    '中景平視（人物表情與關鍵動作一目了然）': 'medium eye-level framing showing full facial expression and clear hand/body gesture, rule of thirds',
    '特寫焦點（強調臉部情緒或物件細節）': 'tight focal close-up highlighting the defining gesture or object interaction, shallow background distraction',
    '雙人互動對比構圖（清楚呈現誰對誰做）': 'clear two-person interactive composition showing directional action between Speaker A and Speaker B'
  };
  var LIGHTING_EN = {
    '明亮自然日光、高對比清晰易辨': 'bright natural daylight, crisp readable silhouettes, vibrant cheerful palette',
    '溫暖柔和室內燈光（溫馨生活感）': 'warm inviting indoor lighting, soft shadows, approachable textbook atmosphere',
    '高彩度資訊圖表對比（適合抽象對比詞）': 'high-clarity educational contrast lighting, distinct color coding separating before/after states'
  };

  function buildPrompt() {
    var lesson = YJ.getActiveLessonDetail();
    var style = STYLES[state.styleIdx].key;
    var isLessonMode = state.previewTarget === 'lesson';
    var w = isLessonMode ? ('《' + lesson.title + '》課文整體情境') : (state.word.trim() || '目標詞彙');
    var sc = isLessonMode
      ? ((LESSON_IMAGES[lesson.presetId] && LESSON_IMAGES[lesson.presetId].tip) || ('A lively Taiwanese classroom scene depicting ' + lesson.title))
      : (state.scene.trim() || ('everyday Taiwan scene illustrating "' + w + '"'));
    var setEn = SETTING_EN[state.setting] || SETTING_EN['現代臺灣日常生活（街景／校園／超商／餐廳）'];
    var camEn = CAMERA_EN[state.camera] || CAMERA_EN['中景平視（人物表情與關鍵動作一目了然）'];
    var lightEn = LIGHTING_EN[state.lighting] || LIGHTING_EN['明亮自然日光、高對比清晰易辨'];
    var wantGuide = state.promptLang.indexOf('中文') !== -1;

    if (state.mode === 'image') {
      var imgParts = [
        '【多模態生詞圖卡指令 · 建議貼至 ' + state.engine + '】',
        '- **目標教學對象**：' + w + (isLessonMode ? '' : '（拼音：' + YJ.lookupWordPinyin(w) + '｜課文：《' + lesson.title + '》）'),
        '- **Subject & Core Action**：A crystal-clear educational textbook illustration communicating "' + w + '" through visual storytelling alone, depicting: ' + sc + '.',
        '- **Setting & Cultural Context**：Set in ' + setEn + ', culturally natural for learners in Taiwan.',
        '- **Composition & Camera**：' + camEn + ', single unambiguous focal point, zero visual clutter.',
        '- **Art Style, Lighting & Aspect Ratio**：' + style + '; ' + lightEn + '. Aspect ratio ' + state.ratio + '.',
        '',
        '【嚴格負面限制（STRICT NEGATIVE PROMPT）】',
        '- STRICTLY NO embedded text, NO Chinese characters, NO pinyin, NO English letters, NO numbers, NO signage words, NO watermarks, NO speech bubbles.'
      ];
      if (wantGuide) {
        imgParts.push(
          '',
          '【課堂三階看圖猜詞與引導腳本（搭配此圖使用）】',
          '1. **步驟一｜觀察視覺線索**：問學生「你在圖裡面看到誰？他臉上的表情怎麼樣？手上發生什麼事？」',
          '2. **步驟二｜推論詞義**：引導學生用已學詞彙猜出「' + w + '」的意思，先不展示漢字，確認理解後再帶出讀音。',
          '3. **步驟三｜防誤解釐清與造句**：提醒學生區分「相似動作／近義詞」的邊界，請兩人一組口頭說出一個臺灣生活句子。'
        );
      }
      return imgParts.join('\n');
    }

    var vidParts = [
      '【6 秒無聲教學短片分鏡指令 · 建議貼至 Veo 3 / Sora / Runway】',
      '- **目標教學對象**：' + w + (isLessonMode ? '' : '（拼音：' + YJ.lookupWordPinyin(w) + '｜課文：《' + lesson.title + '》）'),
      '- **Visual Direction & Setting**：A smooth 6-second continuous educational video clip (' + state.ratio + ') visually demonstrating "' + w + '" without dialogue. Setting: ' + setEn + '. Style: ' + style + '; ' + lightEn + '.',
      '- **3-Beat Pedagogical Storyboard**：',
      '1. **0–2 秒（情境建立 Establishing Shot）**：' + camEn + ', showing the setup of "' + sc + '" so the learner recognizes the context immediately.',
      '2. **2–4 秒（核心動作特寫 Peak Meaning）**：Smooth push-in to the decisive physical gesture, object exchange, or turning point.',
      '3. **4–6 秒（結果與情緒定格 Confirmation）**：Clear expressive facial reaction and outcome reinforcing the meaning cleanly until the final frame.',
      '',
      '【嚴格負面限制（STRICT NEGATIVE PROMPT）】',
      '- NO on-screen subtitles, NO floating captions, NO Chinese characters or signage overlays, NO abrupt jump cuts.'
    ];
    if (wantGuide) {
      vidParts.push(
        '',
        '【課堂「靜音猜詞→配音輸出」操作流程】',
        '1. **第一次播放（0–6 秒全靜音）**：只播畫面，請學生猜主角在做什麼、感受到什麼情緒。',
        '2. **第二次播放（2–4 秒定格）**：在關鍵動作定格，帶全班跟讀關鍵詞「' + w + '」三次並注意聲調。',
        '3. **第三次播放（學生配音）**：請學生為短片最後 2 秒配上一句符合「TBCL 第 ' + lesson.targetLevel + ' 級」的自然華語台詞。'
      );
    }
    return vidParts.join('\n');
  }

  function render() {
    var root = document.getElementById('t3-root');
    var lesson = YJ.getActiveLessonDetail();
    var words = getLessonWords();
    var lessonImg = (lesson.mode === 'preset' && LESSON_IMAGES[lesson.presetId]) ? LESSON_IMAGES[lesson.presetId] : null;
    var vocabImg = VOCAB_IMAGES[state.word];
    var svgItem = SVG_LIBRARY[state.word];

    var lessonChip = lessonImg
      ? '<button type="button" class="nav-chip' + (state.previewTarget === 'lesson' ? ' active' : '') + '" data-pick-lesson="1">📖 課文情境主圖</button>'
      : '';

    var wordChips = lessonChip + words.slice(0, 10).map(function (v) {
      var isActive = state.previewTarget === 'vocab' && v.word === state.word;
      var hasPhoto = Boolean(VOCAB_IMAGES[v.word]);
      return '<button type="button" class="nav-chip' + (isActive ? ' active' : '') + '" data-pick-v="' + YJ.escapeHtml(v.word) + '" data-pick-s="' + YJ.escapeHtml(v.visualHint || '') + '">' +
        (hasPhoto ? '🖼️ ' : '') + YJ.escapeHtml(v.word) +
      '</button>';
    }).join('');

    var previewHtml = '';
    var stageActionHtml = '';

    if (state.previewTarget === 'lesson' && lessonImg) {
      stageActionHtml = '<a class="speak-pill" href="' + YJ.escapeHtml(lessonImg.src) + '" download="' + YJ.escapeHtml(lesson.presetId) + '-課文情境圖.jpg">⬇️ 下載範例圖片</a>';
      previewHtml = '' +
        '<div class="t3-sample-img-wrap">' +
          '<img class="t3-sample-img" src="' + YJ.escapeHtml(lessonImg.src) + '" alt="' + YJ.escapeHtml(lessonImg.title) + '">' +
          '<p class="small" style="margin:0;color:#E0F2FE"><strong>' + YJ.escapeHtml(lessonImg.title) + '：</strong>' + YJ.escapeHtml(lessonImg.tip) + '</p>' +
        '</div>';
    } else if (vocabImg) {
      stageActionHtml = '<a class="speak-pill" href="' + YJ.escapeHtml(vocabImg.src) + '" download="' + YJ.escapeHtml(state.word) + '-範例插畫.jpg">⬇️ 下載範例圖片</a>';
      previewHtml = '' +
        '<div class="t3-sample-img-wrap">' +
          '<img class="t3-sample-img" src="' + YJ.escapeHtml(vocabImg.src) + '" alt="' + YJ.escapeHtml(state.word) + ' 示意插畫">' +
          '<p class="small" style="margin:0;color:#E0F2FE"><strong>【' + YJ.escapeHtml(state.word) + '】AI 範例插畫（無文字干擾）：</strong>' + YJ.escapeHtml(vocabImg.tip) + '</p>' +
        '</div>';
    } else if (svgItem) {
      stageActionHtml = '<button type="button" class="speak-pill" id="t3-png-btn">⬇️ 存成 PNG 圖片</button>';
      previewHtml = '<div style="text-align:center"><svg id="t3-svg-el" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" style="width:100%;max-width:440px;border-radius:12px">' + svgItem.draw() + '</svg></div>' +
        '<p class="small" style="margin:10px 0 0;text-align:center;color:#E0F2FE">' + YJ.escapeHtml(svgItem.tip) + '</p>';
    } else {
      previewHtml = '<div class="stage-detail">' +
        '<div style="display:flex;align-items:baseline;gap:10px">' +
          '<strong class="serif" style="font-size:28px">' + YJ.escapeHtml(state.word) + '</strong>' +
          '<span class="mono" style="color:#BFDBFE">' + YJ.escapeHtml(YJ.lookupWordPinyin(state.word)) + '</span>' +
        '</div>' +
        '<p style="margin:8px 0 4px"><strong>構圖畫面：</strong>' + YJ.escapeHtml(state.scene) + '</p>' +
        '<p class="small" style="margin:0;color:#FDE047">畫風：' + YJ.escapeHtml(STYLES[state.styleIdx].label) + ' · 嚴格禁止生成亂碼文字與浮水印</p>' +
      '</div>';
    }

    root.innerHTML = '' +
      '<div class="card">' +
        '<div class="card-head">' +
          '<div class="seg-control">' +
            '<button type="button" class="seg-btn' + (state.mode === 'image' ? ' active' : '') + '" data-t3-mode="image">🖼️ 示意表徵圖</button>' +
            '<button type="button" class="seg-btn' + (state.mode === 'video' ? ' active' : '') + '" data-t3-mode="video">🎬 動作短片（6秒分鏡）</button>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            STYLES.map(function (st, idx) {
              return '<button type="button" class="btn btn-xs ' + (state.styleIdx === idx ? 'btn-primary' : '') + '" data-t3-style="' + idx + '">' + st.label + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<label class="field-label" style="margin-top:0">快選課文主圖與生詞（🖼️ 為 AI 範例插畫，其餘可點選 SVG 圖卡或生成指令）</label>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px">' + wordChips + '</div>' +
        '<div class="row-2">' +
          '<div><label class="field-label" style="margin-top:0">目標生詞</label><input type="text" id="t3-word" value="' + YJ.escapeHtml(state.word) + '"></div>' +
          '<div><label class="field-label" style="margin-top:0">生活情境畫面描述</label><input type="text" id="t3-scene" value="' + YJ.escapeHtml(state.scene) + '"></div>' +
        '</div>' +
        '<details class="adv-drawer">' +
          '<summary>⚙️ 進階畫面與模型設定（比例、引擎、場景、鏡頭、光影與輸出） ▾</summary>' +
          '<div class="row-2">' +
            '<div><label class="field-label">畫面比例</label><select id="t3-ratio">' +
              ['16:9', '4:3', '1:1', '9:16'].map(function (r) { return '<option' + (state.ratio === r ? ' selected' : '') + '>' + r + '</option>'; }).join('') +
            '</select></div>' +
            '<div><label class="field-label">目標生成引擎</label><select id="t3-engine">' +
              ['Nano Banana / Gemini', 'Midjourney v6', 'DALL-E 3 / GPT Image', 'Veo 3 / Sora / Runway'].map(function (e) { return '<option' + (state.engine === e ? ' selected' : '') + '>' + e + '</option>'; }).join('') +
            '</select></div>' +
            '<div><label class="field-label">背景文化場景</label><select id="t3-setting">' +
              ['現代臺灣日常生活（街景／校園／超商／餐廳）', '簡潔純淨素色背景（專注單一動作與物品）', '臺灣在地文化場景（夜市／診所／高鐵站）'].map(function (s) { return '<option' + (state.setting === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
            '</select></div>' +
            '<div><label class="field-label">鏡頭景別構圖</label><select id="t3-camera">' +
              ['中景平視（人物表情與關鍵動作一目了然）', '特寫焦點（強調臉部情緒或物件細節）', '雙人互動對比構圖（清楚呈現誰對誰做）'].map(function (c) { return '<option' + (state.camera === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
            '</select></div>' +
            '<div><label class="field-label">光影與清晰度</label><select id="t3-lighting">' +
              ['明亮自然日光、高對比清晰易辨', '溫暖柔和室內燈光（溫馨生活感）', '高彩度資訊圖表對比（適合抽象對比詞）'].map(function (l) { return '<option' + (state.lighting === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') +
            '</select></div>' +
            '<div><label class="field-label">指令輸出內容</label><select id="t3-prompt-lang">' +
              ['英文專業生圖指令＋中文課堂引導話術（推薦）', '僅英文純淨生圖／影片指令（直接貼生圖工具）'].map(function (p) { return '<option' + (state.promptLang === p ? ' selected' : '') + '>' + p + '</option>'; }).join('') +
            '</select></div>' +
          '</div>' +
        '</details>' +
        '<div id="t3-prompt-slot"></div>' +
      '</div>' +

      '<div class="teach-stage-single">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">' +
          '<h2 style="margin:0;font-size:19px">🎨 示意視覺預覽</h2>' +
          stageActionHtml +
        '</div>' +
        previewHtml +
      '</div>' +

      '<div id="t3-lesson-ctx"></div>';

    bindEvents();
  }

  function exportSvgPng() {
    var svgEl = document.getElementById('t3-svg-el');
    if (!svgEl) return;
    var xml = new XMLSerializer().serializeToString(svgEl);
    var url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
    var img = new Image();
    img.onload = function () {
      var canvas = document.createElement('canvas');
      canvas.width = 840; canvas.height = 480;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob(function (blob) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = state.word + '-示意圖.png';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 200);
        YJ.showToast('已匯出 PNG 圖片', 'ok');
      }, 'image/png');
    };
    img.src = url;
  }

  function bindEvents() {
    document.querySelectorAll('[data-t3-mode]').forEach(function (b) {
      b.addEventListener('click', function () { state.mode = b.getAttribute('data-t3-mode'); render(); });
    });
    var lessonBtn = document.querySelector('[data-pick-lesson]');
    if (lessonBtn) {
      lessonBtn.addEventListener('click', function () {
        state.previewTarget = 'lesson';
        render();
      });
    }
    document.querySelectorAll('[data-pick-v]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.previewTarget = 'vocab';
        state.word = b.getAttribute('data-pick-v');
        state.scene = b.getAttribute('data-pick-s') || ('在臺灣日常生活中呈現「' + state.word + '」');
        render();
      });
    });
    document.querySelectorAll('[data-t3-style]').forEach(function (b) {
      b.addEventListener('click', function () { state.styleIdx = parseInt(b.getAttribute('data-t3-style'), 10); render(); });
    });
    document.getElementById('t3-word').addEventListener('input', function () {
      state.previewTarget = 'vocab';
      state.word = this.value;
    });
    document.getElementById('t3-scene').addEventListener('input', function () { state.scene = this.value; });
    ['t3-ratio', 't3-engine', 't3-setting', 't3-camera', 't3-lighting', 't3-prompt-lang'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', function () {
        state.ratio = document.getElementById('t3-ratio').value;
        state.engine = document.getElementById('t3-engine').value;
        state.setting = document.getElementById('t3-setting').value;
        state.camera = document.getElementById('t3-camera').value;
        state.lighting = document.getElementById('t3-lighting').value;
        state.promptLang = document.getElementById('t3-prompt-lang').value;
      });
    });
    var pngBtn = document.getElementById('t3-png-btn');
    if (pngBtn) pngBtn.addEventListener('click', exportSvgPng);

    YJ.registerPrompt('生詞示意表徵圖／影片 AI 提示詞', buildPrompt, 't3-prompt-slot');
    YJ.renderLessonContextCard('t3-lesson-ctx', {
      highlightWords: (state.previewTarget === 'vocab' && state.word) ? [state.word] : [],
      onSwitch: function () { syncFromLesson(); render(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    YJ.initShell('tool3', function () { syncFromLesson(); render(); });
    syncFromLesson();
    render();

    document.getElementById('t3-random-btn').addEventListener('click', function () {
      var list = getLessonWords();
      var pick = YJ.pickRandom(list, list.find(function (x) { return x.word === state.word; }));
      if (pick) {
        state.previewTarget = 'vocab';
        state.word = pick.word;
        state.scene = pick.visualHint || ('在臺灣日常生活中呈現「' + pick.word + '」');
        state.styleIdx = Math.floor(Math.random() * STYLES.length);
        render();
        YJ.showToast('已隨機挑選「' + pick.word + '」', 'ok');
      }
    });
  });
})();
