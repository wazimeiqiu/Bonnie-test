// 残酷な天使のテーゼ - 完整歌词逐词数据
// 每行: { jp: 日文原文, romaji: 整句罗马音, words: [...逐词], cn: 中文意译, time: 卡拉OK起始秒数 }
// words 中每个: { jp, romaji, mean }

const LYRICS = [
  {
    jp: "残酷な天使のように",
    romaji: "zankoku na tenshi no yō ni",
    cn: "像残酷的天使一样",
    time: 14.0,
    words: [
      { jp: "残酷", romaji: "zankoku", mean: "残酷（名词/形容动词）" },
      { jp: "な", romaji: "na", mean: "形容动词连体形助词，相当于「的」" },
      { jp: "天使", romaji: "tenshi", mean: "天使" },
      { jp: "の", romaji: "no", mean: "助词「的」" },
      { jp: "ように", romaji: "yō ni", mean: "像……一样" }
    ]
  },
  {
    jp: "少年よ 神話になれ",
    romaji: "shōnen yo shinwa ni nare",
    cn: "少年啊，去成为神话吧",
    time: 18.5,
    words: [
      { jp: "少年", romaji: "shōnen", mean: "少年" },
      { jp: "よ", romaji: "yo", mean: "呼唤助词，啊/哟" },
      { jp: "神話", romaji: "shinwa", mean: "神话" },
      { jp: "に", romaji: "ni", mean: "助词，「成为……」" },
      { jp: "なれ", romaji: "nare", mean: "「なる(成为)」的命令形：成为吧！" }
    ]
  },
  {
    jp: "蒼い風がいま 胸のドアを叩いても",
    romaji: "aoi kaze ga ima mune no doa o tataite mo",
    cn: "即使苍蓝的风此刻正叩响心扉",
    time: 23.0,
    words: [
      { jp: "蒼い", romaji: "aoi", mean: "苍蓝的、青色的" },
      { jp: "風", romaji: "kaze", mean: "风" },
      { jp: "が", romaji: "ga", mean: "主格助词" },
      { jp: "いま", romaji: "ima", mean: "现在" },
      { jp: "胸", romaji: "mune", mean: "胸口、心" },
      { jp: "の", romaji: "no", mean: "的" },
      { jp: "ドア", romaji: "doa", mean: "门（door 外来语）" },
      { jp: "を", romaji: "o", mean: "宾格助词" },
      { jp: "叩いて", romaji: "tataite", mean: "「叩く」(敲)的て形" },
      { jp: "も", romaji: "mo", mean: "即使……也" }
    ]
  },
  {
    jp: "私だけをただ見つめて 微笑んでるあなた",
    romaji: "watashi dake o tada mitsumete hohoenderu anata",
    cn: "只是凝视着我、微笑着的你",
    time: 30.0,
    words: [
      { jp: "私", romaji: "watashi", mean: "我" },
      { jp: "だけ", romaji: "dake", mean: "只、仅" },
      { jp: "を", romaji: "o", mean: "宾格助词" },
      { jp: "ただ", romaji: "tada", mean: "只是、仅仅" },
      { jp: "見つめて", romaji: "mitsumete", mean: "凝视（て形）" },
      { jp: "微笑んでる", romaji: "hohoenderu", mean: "微笑着（微笑んでいる的口语缩略）" },
      { jp: "あなた", romaji: "anata", mean: "你" }
    ]
  },
  {
    jp: "そっと触れるもの もとめることに夢中で",
    romaji: "sotto fureru mono motomeru koto ni muchū de",
    cn: "沉迷于追寻那些可以轻轻触碰的事物",
    time: 37.5,
    words: [
      { jp: "そっと", romaji: "sotto", mean: "轻轻地、悄悄地" },
      { jp: "触れる", romaji: "fureru", mean: "触碰" },
      { jp: "もの", romaji: "mono", mean: "东西、事物" },
      { jp: "もとめる", romaji: "motomeru", mean: "追求、寻求" },
      { jp: "こと", romaji: "koto", mean: "事情（动词名词化）" },
      { jp: "に", romaji: "ni", mean: "助词" },
      { jp: "夢中", romaji: "muchū", mean: "入迷、热衷" },
      { jp: "で", romaji: "de", mean: "助词，处于……状态" }
    ]
  },
  {
    jp: "運命さえまだ知らない いたいけな瞳",
    romaji: "unmei sae mada shiranai itaike na hitomi",
    cn: "连命运都还浑然不知的、那纯真的眼眸",
    time: 45.0,
    words: [
      { jp: "運命", romaji: "unmei", mean: "命运" },
      { jp: "さえ", romaji: "sae", mean: "连……都" },
      { jp: "まだ", romaji: "mada", mean: "还、尚且" },
      { jp: "知らない", romaji: "shiranai", mean: "不知道（知る的否定）" },
      { jp: "いたいけな", romaji: "itaike na", mean: "天真无邪的、惹人怜爱的" },
      { jp: "瞳", romaji: "hitomi", mean: "眼眸" }
    ]
  },
  {
    jp: "だけどいつか気付くでしょう その背中には",
    romaji: "dakedo itsuka kizuku deshō sono senaka ni wa",
    cn: "但终有一天你会发觉，在那背上……",
    time: 52.0,
    words: [
      { jp: "だけど", romaji: "dakedo", mean: "但是" },
      { jp: "いつか", romaji: "itsuka", mean: "总有一天" },
      { jp: "気付く", romaji: "kizuku", mean: "注意到、察觉" },
      { jp: "でしょう", romaji: "deshō", mean: "推测，「……吧」" },
      { jp: "その", romaji: "sono", mean: "那个" },
      { jp: "背中", romaji: "senaka", mean: "背、背后" },
      { jp: "には", romaji: "ni wa", mean: "在……上（强调）" }
    ]
  },
  {
    jp: "遥か未来 めざすための 羽根があること",
    romaji: "haruka mirai mezasu tame no hane ga aru koto",
    cn: "生有为奔向遥远未来的羽翼",
    time: 59.0,
    words: [
      { jp: "遥か", romaji: "haruka", mean: "遥远的" },
      { jp: "未来", romaji: "mirai", mean: "未来" },
      { jp: "めざす", romaji: "mezasu", mean: "目指、以……为目标" },
      { jp: "ための", romaji: "tame no", mean: "为了……" },
      { jp: "羽根", romaji: "hane", mean: "翅膀、羽翼" },
      { jp: "が", romaji: "ga", mean: "主格" },
      { jp: "あること", romaji: "aru koto", mean: "「存在」这件事" }
    ]
  },
  {
    jp: "残酷な天使のテーゼ 窓辺からやがて飛び立つ",
    romaji: "zankoku na tenshi no tēze madobe kara yagate tobitatsu",
    cn: "残酷天使的纲领，终将从窗边振翅飞翔",
    time: 67.0,
    words: [
      { jp: "残酷な", romaji: "zankoku na", mean: "残酷的" },
      { jp: "天使", romaji: "tenshi", mean: "天使" },
      { jp: "の", romaji: "no", mean: "的" },
      { jp: "テーゼ", romaji: "tēze", mean: "These（德语），命题、纲领" },
      { jp: "窓辺", romaji: "madobe", mean: "窗边" },
      { jp: "から", romaji: "kara", mean: "从……" },
      { jp: "やがて", romaji: "yagate", mean: "不久、终将" },
      { jp: "飛び立つ", romaji: "tobitatsu", mean: "振翅飞翔、飞起" }
    ]
  },
  {
    jp: "ほとばしる熱いパトスで 思い出を裏切るなら",
    romaji: "hotobashiru atsui patosu de omoide o uragiru nara",
    cn: "若以迸发的炽热激情背叛回忆",
    time: 74.5,
    words: [
      { jp: "ほとばしる", romaji: "hotobashiru", mean: "喷涌、迸发" },
      { jp: "熱い", romaji: "atsui", mean: "炽热的" },
      { jp: "パトス", romaji: "patosu", mean: "Pathos（希腊语），激情、热情" },
      { jp: "で", romaji: "de", mean: "凭借……" },
      { jp: "思い出", romaji: "omoide", mean: "回忆" },
      { jp: "を", romaji: "o", mean: "宾格" },
      { jp: "裏切る", romaji: "uragiru", mean: "背叛" },
      { jp: "なら", romaji: "nara", mean: "如果……的话" }
    ]
  },
  {
    jp: "この宇宙(そら)を抱いて輝く 少年よ 神話になれ",
    romaji: "kono sora o daite kagayaku shōnen yo shinwa ni nare",
    cn: "拥抱这片苍穹而闪耀吧，少年啊，成为神话！",
    time: 82.0,
    words: [
      { jp: "この", romaji: "kono", mean: "这个" },
      { jp: "宇宙(そら)", romaji: "sora", mean: "宇宙（义训：写作宇宙，唱作「そら(天空)」）" },
      { jp: "を", romaji: "o", mean: "宾格" },
      { jp: "抱いて", romaji: "daite", mean: "「抱く」的て形：拥抱着" },
      { jp: "輝く", romaji: "kagayaku", mean: "闪耀" },
      { jp: "少年よ", romaji: "shōnen yo", mean: "少年啊" },
      { jp: "神話になれ", romaji: "shinwa ni nare", mean: "成为神话吧" }
    ]
  },
  {
    jp: "ずっと眠っている 私の愛の揺りかご",
    romaji: "zutto nemutte iru watashi no ai no yurikago",
    cn: "始终沉睡着的，是我爱的摇篮",
    time: 90.0,
    words: [
      { jp: "ずっと", romaji: "zutto", mean: "一直" },
      { jp: "眠っている", romaji: "nemutte iru", mean: "沉睡着" },
      { jp: "私", romaji: "watashi", mean: "我" },
      { jp: "の", romaji: "no", mean: "的" },
      { jp: "愛", romaji: "ai", mean: "爱" },
      { jp: "揺りかご", romaji: "yurikago", mean: "摇篮" }
    ]
  },
  {
    jp: "あなただけが 夢の使者に呼ばれる朝が来る",
    romaji: "anata dake ga yume no shisha ni yobareru asa ga kuru",
    cn: "唯有你被梦的使者召唤的清晨终将到来",
    time: 97.5,
    words: [
      { jp: "あなただけ", romaji: "anata dake", mean: "只有你" },
      { jp: "が", romaji: "ga", mean: "主格" },
      { jp: "夢", romaji: "yume", mean: "梦" },
      { jp: "の", romaji: "no", mean: "的" },
      { jp: "使者", romaji: "shisha", mean: "使者" },
      { jp: "に", romaji: "ni", mean: "被……" },
      { jp: "呼ばれる", romaji: "yobareru", mean: "被呼唤（受身态）" },
      { jp: "朝", romaji: "asa", mean: "早晨" },
      { jp: "が来る", romaji: "ga kuru", mean: "到来" }
    ]
  },
  {
    jp: "細い首筋を 月あかりが映してる",
    romaji: "hosoi kubisuji o tsukiakari ga utsushiteru",
    cn: "月光映照着纤细的颈项",
    time: 105.0,
    words: [
      { jp: "細い", romaji: "hosoi", mean: "纤细的" },
      { jp: "首筋", romaji: "kubisuji", mean: "颈项、脖颈" },
      { jp: "を", romaji: "o", mean: "宾格" },
      { jp: "月あかり", romaji: "tsukiakari", mean: "月光" },
      { jp: "が", romaji: "ga", mean: "主格" },
      { jp: "映してる", romaji: "utsushiteru", mean: "映照着（映している的缩略）" }
    ]
  },
  {
    jp: "世界中の時を止めて 閉じこめたいけど",
    romaji: "sekaijū no toki o tomete tojikometai kedo",
    cn: "真想停下全世界的时间，将你封存于此",
    time: 112.0,
    words: [
      { jp: "世界中", romaji: "sekaijū", mean: "全世界" },
      { jp: "の", romaji: "no", mean: "的" },
      { jp: "時", romaji: "toki", mean: "时间" },
      { jp: "を", romaji: "o", mean: "宾格" },
      { jp: "止めて", romaji: "tomete", mean: "停下（て形）" },
      { jp: "閉じこめたい", romaji: "tojikometai", mean: "想封闭、想禁锢（たい愿望形）" },
      { jp: "けど", romaji: "kedo", mean: "但是" }
    ]
  },
  {
    jp: "もしも二人逢えたことに 意味があるなら",
    romaji: "moshimo futari aeta koto ni imi ga aru nara",
    cn: "倘若我俩的相遇本身具有某种意义",
    time: 119.0,
    words: [
      { jp: "もしも", romaji: "moshimo", mean: "倘若" },
      { jp: "二人", romaji: "futari", mean: "两人" },
      { jp: "逢えた", romaji: "aeta", mean: "「逢える」的过去式：能相遇" },
      { jp: "ことに", romaji: "koto ni", mean: "在……这件事上" },
      { jp: "意味", romaji: "imi", mean: "意义" },
      { jp: "があるなら", romaji: "ga aru nara", mean: "如果存在的话" }
    ]
  },
  {
    jp: "私はそう 自由を知るためのバイブル",
    romaji: "watashi wa sō jiyū o shiru tame no baiburu",
    cn: "我，正是为知晓自由而存在的圣经",
    time: 126.0,
    words: [
      { jp: "私", romaji: "watashi", mean: "我" },
      { jp: "は", romaji: "wa", mean: "主题助词" },
      { jp: "そう", romaji: "sō", mean: "没错、就是" },
      { jp: "自由", romaji: "jiyū", mean: "自由" },
      { jp: "を", romaji: "o", mean: "宾格" },
      { jp: "知る", romaji: "shiru", mean: "知晓、了解" },
      { jp: "ための", romaji: "tame no", mean: "为了……" },
      { jp: "バイブル", romaji: "baiburu", mean: "Bible，圣经" }
    ]
  },
  {
    jp: "残酷な天使のテーゼ 悲しみがそしてはじまる",
    romaji: "zankoku na tenshi no tēze kanashimi ga soshite hajimaru",
    cn: "残酷天使的纲领，悲伤就此开始",
    time: 134.0,
    words: [
      { jp: "残酷な天使のテーゼ", romaji: "zankoku na tenshi no tēze", mean: "残酷天使的纲领" },
      { jp: "悲しみ", romaji: "kanashimi", mean: "悲伤" },
      { jp: "が", romaji: "ga", mean: "主格" },
      { jp: "そして", romaji: "soshite", mean: "然后、于是" },
      { jp: "はじまる", romaji: "hajimaru", mean: "开始" }
    ]
  },
  {
    jp: "抱きしめた命のかたち その夢に目覚めたとき",
    romaji: "dakishimeta inochi no katachi sono yume ni mezameta toki",
    cn: "当你从那紧拥过的生命之形的梦中觉醒之时",
    time: 141.5,
    words: [
      { jp: "抱きしめた", romaji: "dakishimeta", mean: "紧紧拥抱过的" },
      { jp: "命", romaji: "inochi", mean: "生命" },
      { jp: "の", romaji: "no", mean: "的" },
      { jp: "かたち", romaji: "katachi", mean: "形状、姿态" },
      { jp: "その", romaji: "sono", mean: "那个" },
      { jp: "夢", romaji: "yume", mean: "梦" },
      { jp: "に", romaji: "ni", mean: "助词" },
      { jp: "目覚めた", romaji: "mezameta", mean: "觉醒（过去式）" },
      { jp: "とき", romaji: "toki", mean: "时候" }
    ]
  },
  {
    jp: "誰よりも光を放つ 少年よ 神話になれ",
    romaji: "dare yori mo hikari o hanatsu shōnen yo shinwa ni nare",
    cn: "比任何人都更耀眼地绽放光芒吧，少年啊，成为神话！",
    time: 149.0,
    words: [
      { jp: "誰", romaji: "dare", mean: "谁" },
      { jp: "より", romaji: "yori", mean: "比……" },
      { jp: "も", romaji: "mo", mean: "都（最高级表达）" },
      { jp: "光", romaji: "hikari", mean: "光" },
      { jp: "を", romaji: "o", mean: "宾格" },
      { jp: "放つ", romaji: "hanatsu", mean: "放出、绽放" },
      { jp: "少年よ", romaji: "shōnen yo", mean: "少年啊" },
      { jp: "神話になれ", romaji: "shinwa ni nare", mean: "成为神话吧" }
    ]
  }
];

if (typeof module !== 'undefined') module.exports = LYRICS;
