/* ==========================================================================
   語境工坊｜五篇經典示範課文資料庫 (YJ_LESSONS)
   1. 留學與工作計畫 (A2 / TBCL 第 2 級)
   2. 夜市與臺灣水果攤 (A1–A2 / TBCL 第 1–2 級)
   3. 線上購物與環保減塑 (B1–B2 / TBCL 第 3–4 級)
   4. 第一次去臺灣診所看病 (A2 / TBCL 第 2 級)
   5. 搭高鐵去臺南吃美食 (A2–B1 / TBCL 第 2–3 級)
   ========================================================================== */
(function (global) {
  'use strict';

  var LESSONS = {
    'study-plan': {
      id: 'study-plan',
      title: '留學與工作計畫（田中與安同）',
      subtitle: '當代中文課程風格｜A2 初中級生活規劃對話',
      sourceLabel: '《當代中文》風格經典課文',
      targetLevel: 2,
      text: [
        '田中：安同，你計畫在臺灣學多久的中文？',
        '安同：五年。',
        '田中：為什麼要這麼久的時間？',
        '安同：我先在語言中心念一年，再念四年大學，所以需要五年。',
        '田中：這得花不少錢！',
        '安同：對，不過我有獎學金。要是成績不好，就沒獎學金了。你呢？',
        '田中：我的學費是公司替我付的。',
        '安同：你打算學多久呢？',
        '田中：大概兩年，是公司決定的。',
        '安同：希望我以後也可以到這麼好的公司上班。',
        '田中：我又要上班，又要念書，真的很累。',
        '安同：我們一起加油吧！'
      ].join('\n'),
      vocab: [
        { word: '計畫', pinyin: 'jì huà', pos: '動詞/名詞', level: 2, en: 'to plan / a plan', simpleDef: '事前想好以後要做什麼事。', rawDef: '對未來的行動進行系統性規劃與安排。', example: '我計畫明年去臺灣念大學。', visualHint: '一個人看著地圖與行事曆，標記未來五年目標' },
        { word: '語言中心', pinyin: 'yǔ yán zhōng xīn', pos: '名詞', level: 2, en: 'language center', simpleDef: '讓外國學生學中文的學校地方。', rawDef: '大學附設提供外籍人士研習華語的專門機構。', example: '他先在語言中心念一年中文。', visualHint: '明亮大學校園教室，黑板上寫著你好與聲調符號' },
        { word: '先', pinyin: 'xiān', pos: '副詞', level: 2, en: 'first', simpleDef: '在前面的時候做。', rawDef: '表示動作或事件在時間序列上居於首位。', example: '我先吃早飯，再去學校。', visualHint: '時間軸起點 1 號步驟標示箭頭' },
        { word: '念', pinyin: 'niàn', pos: '動詞', level: 1, en: 'to study / to read', simpleDef: '在學校學習，或是讀書。', rawDef: '在教育機構修習知識或大聲朗誦文字。', example: '安同計畫在臺灣念四年大學。', visualHint: '學生在圖書館專心翻閱課本' },
        { word: '再', pinyin: 'zài', pos: '副詞', level: 1, en: 'then / again', simpleDef: '做完一件事以後，接著做下一件事。', rawDef: '表示完成前一個動作後接續發生。', example: '先看生詞，再練習說句子。', visualHint: '時間軸第 2 號步驟接續箭頭' },
        { word: '需要', pinyin: 'xū yào', pos: '動詞', level: 2, en: 'to need', simpleDef: '一定得要、不能沒有。', rawDef: '對特定條件或資源產生必要需求。', example: '學好中文需要每天練習。', visualHint: '拼圖最後一塊補上完整圖案' },
        { word: '花', pinyin: 'huā', pos: '動詞', level: 1, en: 'to spend (money/time)', simpleDef: '用掉時間或錢。', rawDef: '消耗金錢、時間或精力以達成目的。', example: '在國外念書得花不少錢。', visualHint: '沙漏流動與錢幣投入筆記本圖示' },
        { word: '獎學金', pinyin: 'jiǎng xué jīn', pos: '名詞', level: 2, en: 'scholarship', simpleDef: '學校給成績好的學生的錢。', rawDef: '教育機構為獎勵成績優秀學生所發放之補助。', example: '他成績很好，所以拿到了獎學金。', visualHint: '金色獎盃與學士帽旁放著紅包與證書' },
        { word: '成績', pinyin: 'chéng jī', pos: '名詞', level: 2, en: 'grade / score', simpleDef: '考試或學習得到的分數。', rawDef: '學業評量與測驗後所呈現之成果表現。', example: '要是成績不好，就沒獎學金了。', visualHint: '考卷上寫著紅筆 A+ 與 98 分' },
        { word: '學費', pinyin: 'xué fèi', pos: '名詞', level: 2, en: 'tuition fee', simpleDef: '上學要付給學校的錢。', rawDef: '就讀各級學校必須支付之教育費用。', example: '這所大學的學費不太貴。', visualHint: '校園建築與繳費單、錢幣' },
        { word: '公司', pinyin: 'gōng sī', pos: '名詞', level: 1, en: 'company', simpleDef: '很多人一起上班、工作的地方。', rawDef: '從事商業活動並雇用員工之企業組織。', example: '他在一家大公司上班。', visualHint: '現代玻璃帷幕辦公大樓與公事包' },
        { word: '替', pinyin: 'tì', pos: '介詞', level: 2, en: 'for / on behalf of', simpleDef: '幫別人做原來他要做的事。', rawDef: '代替他人承擔責任或支付費用。', example: '我的學費是公司替我付的。', visualHint: '一個人拿著傘幫另一個人遮雨' },
        { word: '打算', pinyin: 'dǎ suàn', pos: '動詞', level: 2, en: 'to intend / to plan', simpleDef: '心裡想好要怎麼做。', rawDef: '主觀上對未來行動產生初步構想與意圖。', example: '你畢業以後打算做什麼工作？', visualHint: '思考的對話雲裡出現日曆與方向標' },
        { word: '決定', pinyin: 'jué dìng', pos: '動詞', level: 2, en: 'to decide', simpleDef: '想好以後選一個不再改。', rawDef: '經過評估比較後做出最終選擇與規定。', example: '學多久是公司決定的。', visualHint: '站在岔路口堅定指向其中一條路' },
        { word: '希望', pinyin: 'xī wàng', pos: '動詞', level: 1, en: 'to hope / to wish', simpleDef: '心裡很想一件好事發生。', rawDef: '對未來美好結果懷抱熱切期待。', example: '希望我以後也可以到好公司上班。', visualHint: '望著朝陽升起，雙手合十微笑' },
        { word: '上班', pinyin: 'shàng bān', pos: '動詞', level: 1, en: 'to go to work', simpleDef: '到公司或工作的地方去工作。', rawDef: '在規定時間前往職場從事職務工作。', example: '田中白天上班，晚上念書。', visualHint: '拿著咖啡與筆記型電腦走進辦公室' },
        { word: '累', pinyin: 'lèi', pos: '形容詞', level: 1, en: 'tired', simpleDef: '身體或心裡沒有力氣，想睡覺。', rawDef: '長時間勞動後產生身心疲倦與乏力狀態。', example: '又要上班又要念書，真的很累。', visualHint: '人物趴在書堆和筆電旁打哈欠，低電量圖示' },
        { word: '加油', pinyin: 'jiā yóu', pos: '動詞', level: 1, en: 'keep going / cheer up', simpleDef: '叫自己或朋友更努力，不要放棄。', rawDef: '以言語鼓勵自己或他人持續努力克服困難。', example: '快考試了，我們一起加油吧！', visualHint: '兩位同學微笑擊掌打氣，旁邊有閃亮火花' }
      ],
      grammarIds: ['xian-zai', 'shi-de', 'you-you'],
      infoGap: {
        title: '留學生未來五年學習與財務計畫表',
        scenario: '兩位同學分別拿到安同與田中的部分留學資料，請透過華語提問補齊空白欄位！',
        headers: ['人物', '第一階段地點與時間', '第二階段計畫', '總計時間', '學費來源與條件'],
        rows: [
          ['安同', '語言中心（1年）', '念四年大學', '共 5 年', '獎學金（成績好才保留）'],
          ['田中', '臺灣公司外派進修', '白天上班、晚上念書', '約 2 年', '公司替他付學費'],
          ['林美玲（延伸）', '臺北語言學校（6個月）', '申請研究所（2年）', '共 2 年半', '父母幫忙付＋打工']
        ],
        askHints: ['「請問安同先在哪裡學中文？要念多久？」', '「田中的學費是誰替他付的？」', '「他總共計畫在臺灣學幾年？」']
      },
      cultureTask: {
        title: '跨文化咖啡廳：聊聊各國的留學與工讀文化',
        scenario: '學生 A 扮演來臺灣學華語的外籍生，學生 B 扮演臺灣大學生，討論「邊工作邊念書」與「申請獎學金」的壓力與收穫。',
        roleA: '你是來臺留學生，白天打工或實習、晚上複習中文，最近覺得很累，想向臺灣朋友詢問時間管理建議。',
        roleB: '你是熱心的臺灣同學，先同理對方的辛苦，再分享自己「先……再……」的讀書節奏與校內資源。',
        scaffolds: ['你計畫在臺灣待多久？', '對我來說，邊上班邊念書真的很累。', '我建議你先……再……，這樣比較不會太累。'],
        reflection: '在你的國家，大學生通常怎麼支付學費？（自己打工、家人替付、還是申請獎學金？）這和臺灣的觀察有什麼異同？'
      }
    },

    'night-market': {
      id: 'night-market',
      title: '夜市與臺灣水果攤（如玉與月美）',
      subtitle: '時代華語風格｜A1–A2 飲食風味與試吃互動對話',
      sourceLabel: '《時代華語》風格經典課文',
      targetLevel: 1,
      text: [
        '如玉：這個黃色的水果叫什麼？',
        '月美：芒果。給妳一塊，吃吃看。',
        '如玉：好，謝謝。香香的、甜甜的，很好吃。',
        '月美：臺灣夏天有很多好吃的水果，像芒果、西瓜和木瓜。',
        '如玉：那家店前面為什麼有那麼多人排隊？',
        '月美：他們在買木瓜牛奶。這裡的木瓜牛奶又濃又香，而且不貴。',
        '如玉：真的嗎？我也想喝喝看！',
        '月美：老闆，請給我們兩杯木瓜牛奶，不要太甜。'
      ].join('\n'),
      vocab: [
        { word: '黃色', pinyin: 'huáng sè', pos: '名詞', level: 1, en: 'yellow color', simpleDef: '像太陽、香蕉一樣的顏色。', rawDef: '光譜中位於綠色與橙色之間的明亮色彩。', example: '這個黃色的水果叫芒果。', visualHint: '金黃色切開的愛文芒果果肉' },
        { word: '水果', pinyin: 'shuǐ guǒ', pos: '名詞', level: 1, en: 'fruit', simpleDef: '可以生吃、常常甜甜的植物果實。', rawDef: '富含水分與維生素之植物果實。', example: '臺灣夏天有很多便宜的水果。', visualHint: '夜市攤位擺滿芒果、西瓜、蓮霧與鳳梨' },
        { word: '芒果', pinyin: 'máng guǒ', pos: '名詞', level: 1, en: 'mango', simpleDef: '夏天常見、黃色很香很甜的水果。', rawDef: '熱帶漆樹科果實，果肉香甜多汁。', example: '臺灣的芒果冰非常有名。', visualHint: '一顆圓潤紅黃漸層的芒果切塊插著牙籤' },
        { word: '塊', pinyin: 'kuài', pos: '量詞', level: 1, en: 'piece / NT dollar', simpleDef: '切下來一片一片的東西，或是錢。', rawDef: '用於計算片狀固體或貨幣單位之量詞。', example: '給妳一塊芒果，吃吃看。', visualHint: '切好的一小塊黃色芒果' },
        { word: '吃吃看', pinyin: 'chī chi kàn', pos: '動詞', level: 1, en: 'try eating', simpleDef: '先吃一點點，知道好不好吃。', rawDef: '透過動詞重疊表達嘗試性進食行為。', example: '這家店的蛋糕很不錯，你吃吃看。', visualHint: '攤販遞出牙籤試吃杯微笑邀請' },
        { word: '香香的', pinyin: 'xiāng xiāng de', pos: '形容詞', level: 2, en: 'fragrant', simpleDef: '聞起來讓人很喜歡的味道。', rawDef: '形容氣味芬芳宜人且具親切描寫感。', example: '剛烤好的麵包香香的。', visualHint: '水果上方飄起柔美香氣線條與笑臉' },
        { word: '甜甜的', pinyin: 'tián tián de', pos: '形容詞', level: 2, en: 'sweet', simpleDef: '像糖一樣好吃的味道。', rawDef: '形容口感甘甜適口。', example: '這個西瓜又冰又甜甜的。', visualHint: '喝到甜飲料冒出愛心與滿足表情' },
        { word: '排隊', pinyin: 'pái duì', pos: '動詞', level: 2, en: 'to line up', simpleDef: '大家一個接一個站成一條線等。', rawDef: '依序站立成列等候服務之公共秩序行為。', example: '這家木瓜牛奶很多人排隊。', visualHint: '四位客人整齊沿著紅線排隊點飲料' },
        { word: '木瓜牛奶', pinyin: 'mù guā niú nǎi', pos: '名詞', level: 2, en: 'papaya milk', simpleDef: '臺灣夜市非常有名的果汁飲料。', rawDef: '以新鮮木瓜與鮮奶現打而成之臺灣特色飲品。', example: '逛夜市一定要喝木瓜牛奶。', visualHint: '橘色濃郁木瓜牛奶杯插著環保吸管' },
        { word: '老闆', pinyin: 'lǎo bǎn', pos: '名詞', level: 2, en: 'boss / owner', simpleDef: '開這家店的人。', rawDef: '商業店鋪或企業組織之經營負責人。', example: '老闆，請給我一杯少糖的茶。', visualHint: '繫著圍裙笑容滿面的水果攤老闆' }
      ],
      grammarIds: ['vv-kan', 'aa-de', 'you-you'],
      infoGap: {
        title: '夜市水果攤人氣清單與價格表',
        scenario: '兩位學生分別拿到夜市水果攤的不同菜單資訊，請互相詢問價格、特色與點餐甜度！',
        headers: ['品項', '價格（新臺幣）', '產季／特色', '點餐提醒'],
        rows: [
          ['愛文芒果切盤', '80 元', '香香的、甜甜的（夏天）', '老闆會請試吃一塊'],
          ['現打木瓜牛奶', '65 元', '又濃又香、超多人排隊', '可選「不要太甜」'],
          ['冰涼紅西瓜汁', '45 元', '便宜又解渴', '大杯加 10 元']
        ],
        askHints: ['「請問木瓜牛奶一杯多少錢？」', '「愛文芒果吃起來怎麼樣？」', '「哪一種飲料最多人排隊？」']
      },
      cultureTask: {
        title: '夜市試吃與點單實戰：台灣人情味與客製甜度',
        scenario: '學生 A 扮演剛到臺灣的外國朋友，學生 B 扮演夜市熱心水果攤老闆，完成「試吃 → 詢問特色 → 客製甜度點餐」。',
        roleA: '你對沒看過的水果很好奇，想先問名稱與味道，試吃後再點一杯不要太甜的木瓜牛奶。',
        roleB: '你是熱情的老闆，主動切一塊請客人「吃吃看」，並介紹「又濃又香」的木瓜牛奶。',
        scaffolds: ['請問這個黃色的水果叫什麼？', '沒問題，請吃吃看！', '老闆，我要一杯木瓜牛奶，不要太甜，謝謝。'],
        reflection: '臺灣夜市攤販常常先請客人「試吃」再決定買不買，你的家鄉市場也習慣這樣嗎？'
      }
    },

    'eco-shopping': {
      id: 'eco-shopping',
      title: '線上購物與環保減塑（大為的綠色選擇）',
      subtitle: '中級華語風格｜B1–B2 現代消費習慣與永續生活討論',
      sourceLabel: '《中級華語》風格永續議題課文',
      targetLevel: 3,
      text: [
        '現在網路購物非常方便，只要點幾下手機，隔天商品就會送到家裡。',
        '雖然線上購物不但省時間，而且選擇很多，但是也帶來了過度包裝的問題。',
        '對大為來說，他以前每個星期都會網購兩三次，家裡總是堆滿了紙箱和塑膠袋。',
        '後來他發現這樣對環境造成很大負擔，於是決定開始減塑生活。',
        '現在他出門買飲料一定自備環保杯，去超市也會把可重複使用的環保袋放進包包裡。',
        '大為說：「環保雖然剛開始有點麻煩，不過習慣以後，心裡反而覺得很踏實。」'
      ].join('\n'),
      vocab: [
        { word: '線上購物', pinyin: 'xiàn shàng gòu wù', pos: '名詞片語', level: 3, en: 'online shopping', simpleDef: '用手機或電腦在網路上買東西。', rawDef: '透過電子商務平台完成商品選購與交易。', example: '現在越來越多人習慣線上購物。', visualHint: '手機螢幕出現購物車，小貨車從螢幕開出來' },
        { word: '過度包裝', pinyin: 'guò dù bāo zhuāng', pos: '名詞片語', level: 4, en: 'excessive packaging', simpleDef: '用太多紙箱、塑膠包一個小小的東西。', rawDef: '商品使用遠超過保護需求之多層包材造成浪費。', example: '很多網購商品都有過度包裝的問題。', visualHint: '大紙箱裡面包著氣泡紙，只有一小瓶乳液' },
        { word: '塑膠袋', pinyin: 'sù jiāo dài', pos: '名詞', level: 2, en: 'plastic bag', simpleDef: '買東西時裝東西的塑膠袋子，對地球不好。', rawDef: '以高分子聚合物製成之一次性提袋。', example: '現在買飲料需要自己花錢買塑膠袋。', visualHint: '飄浮的白色塑膠袋加上禁止符號' },
        { word: '環境', pinyin: 'huán jìng', pos: '名詞', level: 2, en: 'environment', simpleDef: '我們生活周圍的地球、空氣、水跟自然。', rawDef: '人類與生物賴以生存之周遭自然空間條件。', example: '減塑是保護環境最直接的方式。', visualHint: '綠色地球被雙手輕輕捧著' },
        { word: '減塑', pinyin: 'jiǎn sù', pos: '動詞/名詞', level: 3, en: 'plastic reduction', simpleDef: '少用一點塑膠做的東西。', rawDef: '有意識地減少一次性塑膠製品之消耗量。', example: '我們學校正在推動校園減塑活動。', visualHint: '綠色箭頭往下指著塑膠瓶圖示' },
        { word: '自備', pinyin: 'zì bèi', pos: '動詞', level: 4, en: 'bring one\'s own', simpleDef: '自己從家裡帶過來，不跟商店拿。', rawDef: '自行預先準備並攜帶所需之個人器具。', example: '自備環保杯買咖啡可以折五塊錢。', visualHint: '手拿不鏽鋼保溫杯走向咖啡廳櫃檯' },
        { word: '環保杯', pinyin: 'huán bǎo bēi', pos: '名詞', level: 3, en: 'reusable eco-cup', simpleDef: '洗乾淨可以一直重複用的杯子。', rawDef: '可重複清洗使用以取代一次性紙杯之容器。', example: '大為每天都會帶著他的環保杯出門。', visualHint: '青綠色可重複使用隨行杯配上葉子標章' },
        { word: '習慣', pinyin: 'xí guàn', pos: '名詞/動詞', level: 2, en: 'habit / be used to', simpleDef: '常常這樣做，後來覺得很自然的事。', rawDef: '長期重複執行而內化為自然反應之行為模式。', example: '帶環保袋出門其實很快就能習慣。', visualHint: '日曆連續打勾 21 天的循環圖' }
      ],
      grammarIds: ['suiran-danshi', 'budan-erqie', 'dui-laishuo', 'ba-sentence'],
      infoGap: {
        title: '臺灣各通路減塑優惠與民眾行為調查',
        scenario: '兩位同學各持有環保市調表的一半資訊，請用華語互相詢問數據與優惠方式。',
        headers: ['場所類型', '減塑做法', '顧客優惠／罰則', '常見困難'],
        rows: [
          ['連鎖手搖飲店', '自備環保杯', '每杯折價新臺幣 5 元', '忘記帶出門或覺得重'],
          ['便利商店', '借用循環杯／不拿袋', '無需付費且累積點數', '不確定怎麼歸還循環杯'],
          ['網路電商平台', '選用循環包裝箱', '退回空箱換購物金', '紙箱折疊與退還時間']
        ],
        askHints: ['「請問在手搖飲店自備環保杯可以折多少錢？」', '「網購平台怎麼推動減塑？」', '「顧客最常遇到的困難是什麼？」']
      },
      cultureTask: {
        title: '環保生活辯論桌：便利 vs. 永續怎麼選？',
        scenario: '學生 A 支持「維持網購與外送便利性」，學生 B 主張「個人自備環保杯與減塑才是關鍵」。',
        roleA: '強調現代人工作忙，線上購物雖然容易過度包裝，但是真的很方便。',
        roleB: '認為雖然帶環保杯剛開始有點麻煩，不過每個人一天少用一個塑膠袋影響非常大。',
        scaffolds: ['雖然……但是從效率的角度來看……', '對上班族來說，線上購物不但省時間，而且……'],
        reflection: '臺灣手搖飲店全面提供「自備環保杯折 5 元」政策，在你的國家有哪些類似的減塑激勵政策？'
      }
    },

    'clinic-visit': {
      id: 'clinic-visit',
      title: '第一次去臺灣診所看病（掛號與看診）',
      subtitle: '實用生活華語｜A2 醫療就醫流程與健康溝通',
      sourceLabel: '臺灣生活情境實用課文',
      targetLevel: 2,
      text: [
        '小林：不好意思，我昨天晚上開始喉嚨痛，也有一點發燒，請問要在哪裡掛號？',
        '櫃檯：請先拿你的健保卡給我，再填這張初診單。',
        '小林：好的，請問大概要等多久？',
        '櫃檯：現在前面還有三位病人，大概等十五分鐘。要是覺得太冷，可以先喝一點溫水。',
        '醫生：你看起來精神不太好，哪裡不舒服？',
        '小林：我一直咳嗽，而且頭很痛。請問這種藥會有副作用嗎？',
        '醫生：這是一般感冒藥，吃了可能會有一點想睡覺。記得早晚飯後吃藥，多休息。'
      ].join('\n'),
      vocab: [
        { word: '掛號', pinyin: 'guà hào', pos: '動詞', level: 3, en: 'register (at a clinic)', simpleDef: '看病以前先去櫃檯寫名字拿號碼牌。', rawDef: '前往醫療院所登錄個人資料以安排看診順序。', example: '第一次來這家診所，要先在櫃檯掛號。', visualHint: '病人拿健保卡在醫院櫃檯登記，拿到號碼牌' },
        { word: '健保卡', pinyin: 'jiàn bǎo kǎ', pos: '名詞', level: 3, en: 'NHI health card', simpleDef: '在臺灣看病一定要帶的藍色卡片。', rawDef: '臺灣全民健康保險制度之就醫憑證晶片卡。', example: '去診所看病一定要記得帶健保卡。', visualHint: '藍綠色臺灣健保卡片特寫圖示' },
        { word: '發燒', pinyin: 'fā shāo', pos: '動詞', level: 2, en: 'have a fever', simpleDef: '生病的時候身體變得很燙。', rawDef: '體溫高於正常生理範圍之臨床症狀。', example: '他發燒到三十八度，需要趕快去看醫生。', visualHint: '額頭貼著退熱貼與溫度計顯示紅線' },
        { word: '喉嚨痛', pinyin: 'hóu lóng tòng', pos: '動詞片語', level: 2, en: 'sore throat', simpleDef: '說話或喝水的時候脖子裡面痛痛的。', rawDef: '咽喉部位因發炎產生之疼痛不適感。', example: '昨天吹風以後，今天早上開始喉嚨痛。', visualHint: '人物手摸著脖子皺眉頭喝溫水' },
        { word: '副作用', pinyin: 'fù zuò yòng', pos: '名詞', level: 3, en: 'side effect', simpleDef: '吃藥以後除了治病以外出現的不舒服。', rawDef: '藥物於治療目的外對人體產生之附加反應。', example: '請問這顆感冒藥會有想睡覺的副作用嗎？', visualHint: '藥袋旁出現想睡覺打哈欠的圖示' },
        { word: '診所', pinyin: 'zhěn suǒ', pos: '名詞', level: 3, en: 'clinic', simpleDef: '離家很近、可以看感冒的小醫院。', rawDef: '提供門診醫療服務之基層醫療機構。', example: '我家附近有一家很親切的家醫科診所。', visualHint: '巷口溫馨明亮的診所招牌與十字標誌' }
      ],
      grammarIds: ['xian-zai', 'yaoshi-jiu', 'budan-erqie'],
      infoGap: {
        title: '臺灣社區診所掛號與看診須知表',
        scenario: '學生 A 扮演剛到臺灣的留學生，學生 B 扮演熱心的診所志工，互相詢問補齊各診所門診時間與看診提醒！',
        headers: ['診所科別', '晚間門診時間', '必帶證件', '特別提醒'],
        rows: [
          ['家醫科診所', '18:00–21:00', '健保卡＋居留證', '掛號費新臺幣 150 元'],
          ['耳鼻喉科', '17:30–20:30', '健保卡', '週三晚上休診'],
          ['牙科診所', '18:30–21:30', '健保卡', '需先打電話預約']
        ],
        askHints: ['「請問耳鼻喉科星期幾晚上沒看診？」', '「看牙醫以前要先做什麼？」', '「掛號費是多少錢？」']
      },
      cultureTask: {
        title: '診所初體驗：臺灣健保與看病流程對比',
        scenario: '兩人一組扮演病人與診所櫃檯，完成掛號、詢問等候時間與用藥確認。',
        roleA: '你喉嚨痛又發燒，第一次在臺灣看病，有健保卡但不確定流程與藥品副作用。',
        roleB: '請親切引導病人先掛號、填寫資料，並清楚說明「早晚飯後吃藥」與多休息。',
        scaffolds: ['不好意思，請問要在哪裡掛號？', '請先拿健保卡給我，再填這張單子。', '請問這個藥會有副作用嗎？'],
        reflection: '在你的國家看普通感冒需要先預約嗎？費用和臺灣的診所掛號制度有什麼不同？'
      }
    },

    'hsr-travel': {
      id: 'hsr-travel',
      title: '搭高鐵去臺南吃美食（週末小旅行）',
      subtitle: '旅居臺灣華語｜A2–B1 交通移動與在地旅遊規劃',
      sourceLabel: '臺灣旅遊文化情境課文',
      targetLevel: 2,
      text: [
        '今天早上我先去捷運站買一張悠遊卡，再去台北車站搭高鐵去臺南旅行。',
        '雖然高鐵的車票不便宜，但是坐高鐵又快又舒服，只要不到兩個小時就到了。',
        '到了臺南以後，我們先去看看有名的古蹟，再去老街找道地的牛肉湯跟蝦捲。',
        '那家老店門口排了長長的隊伍，幸好我們早一點到，不用等太久。',
        '這趟旅行不但吃到很多美食，而且認識了熱情的老闆，真是太開心了！'
      ].join('\n'),
      vocab: [
        { word: '高鐵', pinyin: 'gāo tiě', pos: '名詞', level: 2, en: 'High Speed Rail', simpleDef: '臺灣跑得非常快、很舒服的火車。', rawDef: '臺灣西部走廊高速鐵路運輸系統。', example: '從台北搭高鐵到臺南不到兩小時。', visualHint: '橘白色流線型台灣高鐵列車高速行駛' },
        { word: '悠遊卡', pinyin: 'yōu yóu kǎ', pos: '名詞', level: 2, en: 'EasyCard', simpleDef: '搭捷運、公車和在超商買東西用的感應卡。', rawDef: '整合大眾運輸與小額消費之非接觸式電子票證。', example: '我在捷運站買了一張可愛的悠遊卡。', visualHint: '一張感應卡片在捷運閘門刷卡亮綠燈' },
        { word: '車票', pinyin: 'chē piào', pos: '名詞', level: 2, en: 'ticket', simpleDef: '坐火車或高鐵一定要買的票。', rawDef: '搭乘大眾交通工具所需之乘車憑證。', example: '週末的高鐵車票常常很快就賣完了。', visualHint: '印著台北到臺南座位號碼的高鐵票券' },
        { word: '舒服', pinyin: 'shū fu', pos: '形容詞', level: 2, en: 'comfortable', simpleDef: '身體感覺輕鬆、不累，心情很好。', rawDef: '身心感到安適愜意而無不快感。', example: '高鐵的座位很大，坐起來非常舒服。', visualHint: '靠窗寬敞座位喝咖啡看風景的愜意畫面' },
        { word: '旅行', pinyin: 'lǚ xíng', pos: '動詞/名詞', level: 1, en: 'travel / trip', simpleDef: '去別的城市或國家玩、看風景。', rawDef: '前往外地遊覽名勝或體驗不同文化之活動。', example: '我們計畫下個月去東部旅行三天。', visualHint: '背著後背包拿著相機和地圖出發' }
      ],
      grammarIds: ['xian-zai', 'suiran-danshi', 'you-you', 'budan-erqie'],
      infoGap: {
        title: '高鐵一日美食小旅行時刻與預算表',
        scenario: '兩位旅伴各自查了一半的車次與美食資料，請用華語對照時間與花費！',
        headers: ['城市／站點', '交通工具與時間', '單程車票價格', '必訪美食與景點'],
        rows: [
          ['臺北 → 臺中', '高鐵（約 50 分鐘）', '700 元', '太陽餅、審計新村文創市集'],
          ['臺北 → 臺南', '高鐵（約 1 小時 45 分）', '1,350 元', '牛肉湯、赤崁樓古蹟'],
          ['臺北 → 高雄', '高鐵（約 1 小時 30 分）', '1,490 元', '駁二藝術特區、海鮮粥']
        ],
        askHints: ['「從台北搭高鐵到臺南要多少錢？」', '「去臺中大概要坐多久？」', '「臺南有什麼有名的古蹟和美食？」']
      },
      cultureTask: {
        title: '旅伴規劃會議：高鐵 vs. 臺鐵自由行怎麼選？',
        scenario: '兩人討論週末從臺北到臺南旅行，要在「省時間的高鐵」與「省錢的火車」之間做決定。',
        roleA: '預算有限但時間很多，覺得高鐵車票有點貴，想推薦搭火車慢慢看風景。',
        roleB: '週末只有兩天假，認為雖然高鐵不便宜，但是又快又舒服，可以把時間留給美食。',
        scaffolds: ['雖然高鐵車票不便宜，但是……', '我們先去……再去……怎麼樣？', '這趟旅行不但……而且……'],
        reflection: '在你的國家，大家長途旅行最常搭哪種交通工具？購票與轉乘方式跟臺灣的悠遊卡／高鐵有什麼差別？'
      }
    }
  };

  global.YJ_LESSONS = LESSONS;
})(typeof window !== 'undefined' ? window : globalThis);
