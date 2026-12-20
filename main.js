// 県番号

const prefectures = [
  { code: 1,  name: "北海道", name_ken: "北海道",   name_katakana: "ホッカイドウ", name_katakana_ken: "ホッカイドウ",   romaji: "hokkaido",  romaji_ken: "hokkaido" },
  { code: 2,  name: "青森",   name_ken: "青森県",   name_katakana: "アオモリ",     name_katakana_ken: "アオモリケン",   romaji: "aomori",    romaji_ken: "aomori-ken" },
  { code: 3,  name: "岩手",   name_ken: "岩手県",   name_katakana: "イワテ",       name_katakana_ken: "イワテケン",     romaji: "iwate",     romaji_ken: "iwate-ken" },
  { code: 4,  name: "宮城",   name_ken: "宮城県",   name_katakana: "ミヤギ",       name_katakana_ken: "ミヤギケン",     romaji: "miyagi",    romaji_ken: "miyagi-ken" },
  { code: 5,  name: "秋田",   name_ken: "秋田県",   name_katakana: "アキタ",       name_katakana_ken: "アキタケン",     romaji: "akita",     romaji_ken: "akita-ken" },
  { code: 6,  name: "山形",   name_ken: "山形県",   name_katakana: "ヤマガタ",     name_katakana_ken: "ヤマガタケン",   romaji: "yamagata",  romaji_ken: "yamagata-ken" },
  { code: 7,  name: "福島",   name_ken: "福島県",   name_katakana: "フクシマ",     name_katakana_ken: "フクシマケン",   romaji: "fukushima", romaji_ken: "fukushima-ken" },
  { code: 8,  name: "茨城",   name_ken: "茨城県",   name_katakana: "イバラキ",     name_katakana_ken: "イバラキケン",   romaji: "ibaraki",   romaji_ken: "ibaraki-ken" },
  { code: 9,  name: "栃木",   name_ken: "栃木県",   name_katakana: "トチギ",       name_katakana_ken: "トチギケン",     romaji: "tochigi",   romaji_ken: "tochigi-ken" },
  { code: 10, name: "群馬",   name_ken: "群馬県",   name_katakana: "グンマ",       name_katakana_ken: "グンマケン",     romaji: "gunma",     romaji_ken: "gunma-ken" },
  { code: 11, name: "埼玉",   name_ken: "埼玉県",   name_katakana: "サイタマ",     name_katakana_ken: "サイタマケン",   romaji: "saitama",   romaji_ken: "saitama-ken" },
  { code: 12, name: "千葉",   name_ken: "千葉県",   name_katakana: "チバ",         name_katakana_ken: "チバケン",       romaji: "chiba",     romaji_ken: "chiba-ken" },
  { code: 13, name: "東京",   name_ken: "東京都",   name_katakana: "トウキョウ",   name_katakana_ken: "トウキョウト",   romaji: "tokyo",     romaji_ken: "tokyo-to" },
  { code: 14, name: "神奈川", name_ken: "神奈川県", name_katakana: "カナガワ",     name_katakana_ken: "カナガワケン",   romaji: "kanagawa",  romaji_ken: "kanagawa-ken" },
  { code: 15, name: "新潟",   name_ken: "新潟県",   name_katakana: "ニイガタ",     name_katakana_ken: "ニイガタケン",   romaji: "niigata",   romaji_ken: "niigata-ken" },
  { code: 16, name: "富山",   name_ken: "富山県",   name_katakana: "トヤマ",       name_katakana_ken: "トヤマケン",     romaji: "toyama",    romaji_ken: "toyama-ken" },
  { code: 17, name: "石川",   name_ken: "石川県",   name_katakana: "イシカワ",     name_katakana_ken: "イシカワケン",   romaji: "ishikawa",  romaji_ken: "ishikawa-ken" },
  { code: 18, name: "福井",   name_ken: "福井県",   name_katakana: "フクイ",       name_katakana_ken: "フクイケン",     romaji: "fukui",     romaji_ken: "fukui-ken" },
  { code: 19, name: "山梨",   name_ken: "山梨県",   name_katakana: "ヤマナシ",     name_katakana_ken: "ヤマナシケン",   romaji: "yamanashi", romaji_ken: "yamanashi-ken" },
  { code: 20, name: "長野",   name_ken: "長野県",   name_katakana: "ナガノ",       name_katakana_ken: "ナガノケン",     romaji: "nagano",    romaji_ken: "nagano-ken" },
  { code: 21, name: "岐阜",   name_ken: "岐阜県",   name_katakana: "ギフ",         name_katakana_ken: "ギフケン",       romaji: "gifu",      romaji_ken: "gifu-ken" },
  { code: 22, name: "静岡",   name_ken: "静岡県",   name_katakana: "シズオカ",     name_katakana_ken: "シズオカケン",   romaji: "shizuoka",  romaji_ken: "shizuoka-ken" },
  { code: 23, name: "愛知",   name_ken: "愛知県",   name_katakana: "アイチ",       name_katakana_ken: "アイチケン",     romaji: "aichi",     romaji_ken: "aichi-ken" },
  { code: 24, name: "三重",   name_ken: "三重県",   name_katakana: "ミエ",         name_katakana_ken: "ミエケン",       romaji: "mie",       romaji_ken: "mie-ken" },
  { code: 25, name: "滋賀",   name_ken: "滋賀県",   name_katakana: "シガ",         name_katakana_ken: "シガケン",       romaji: "shiga",     romaji_ken: "shiga-ken" },
  { code: 26, name: "京都",   name_ken: "京都府",   name_katakana: "キョウト",     name_katakana_ken: "キョウトフ",     romaji: "kyoto",     romaji_ken: "kyoto-fu" },
  { code: 27, name: "大阪",   name_ken: "大阪府",   name_katakana: "オオサカ",     name_katakana_ken: "オオサカフ",     romaji: "osaka",     romaji_ken: "osaka-fu" },
  { code: 28, name: "兵庫",   name_ken: "兵庫県",   name_katakana: "ヒョウゴ",     name_katakana_ken: "ヒョウゴケン",   romaji: "hyogo",     romaji_ken: "hyogo-ken" },
  { code: 29, name: "奈良",   name_ken: "奈良県",   name_katakana: "ナラ",         name_katakana_ken: "ナラケン",       romaji: "nara",      romaji_ken: "nara-ken" },
  { code: 30, name: "和歌山", name_ken: "和歌山県", name_katakana: "ワカヤマ",     name_katakana_ken: "ワカヤマケン",   romaji: "wakayama",  romaji_ken: "wakayama-ken" },
  { code: 31, name: "鳥取",   name_ken: "鳥取県",   name_katakana: "トットリ",     name_katakana_ken: "トットリケン",   romaji: "tottori",   romaji_ken: "tottori-ken" },
  { code: 32, name: "島根",   name_ken: "島根県",   name_katakana: "シマネ",       name_katakana_ken: "シマネケン",     romaji: "shimane",   romaji_ken: "shimane-ken" },
  { code: 33, name: "岡山",   name_ken: "岡山県",   name_katakana: "オカヤマ",     name_katakana_ken: "オカヤマケン",   romaji: "okayama",   romaji_ken: "okayama-ken" },
  { code: 34, name: "広島",   name_ken: "広島県",   name_katakana: "ヒロシマ",     name_katakana_ken: "ヒロシマケン",   romaji: "hiroshima", romaji_ken: "hiroshima-ken" },
  { code: 35, name: "山口",   name_ken: "山口県",   name_katakana: "ヤマグチ",     name_katakana_ken: "ヤマグチケン",   romaji: "yamaguchi", romaji_ken: "yamaguchi-ken" },
  { code: 36, name: "徳島",   name_ken: "徳島県",   name_katakana: "トクシマ",     name_katakana_ken: "トクシマケン",   romaji: "tokushima", romaji_ken: "tokushima-ken" },
  { code: 37, name: "香川",   name_ken: "香川県",   name_katakana: "カガワ",       name_katakana_ken: "カガワケン",     romaji: "kagawa",    romaji_ken: "kagawa-ken" },
  { code: 38, name: "愛媛",   name_ken: "愛媛県",   name_katakana: "エヒメ",       name_katakana_ken: "エヒメケン",     romaji: "ehime",     romaji_ken: "ehime-ken" },
  { code: 39, name: "高知",   name_ken: "高知県",   name_katakana: "コウチ",       name_katakana_ken: "コウチケン",     romaji: "kochi",     romaji_ken: "kochi-ken" },
  { code: 40, name: "福岡",   name_ken: "福岡県",   name_katakana: "フクオカ",     name_katakana_ken: "フクオカケン",   romaji: "fukuoka",   romaji_ken: "fukuoka-ken" },
  { code: 41, name: "佐賀",   name_ken: "佐賀県",   name_katakana: "サガ",         name_katakana_ken: "サガケン",       romaji: "saga",      romaji_ken: "saga-ken" },
  { code: 42, name: "長崎",   name_ken: "長崎県",   name_katakana: "ナガサキ",     name_katakana_ken: "ナガサキケン",   romaji: "nagasaki",  romaji_ken: "nagasaki-ken" },
  { code: 43, name: "熊本",   name_ken: "熊本県",   name_katakana: "クマモト",     name_katakana_ken: "クマモトケン",   romaji: "kumamoto",  romaji_ken: "kumamoto-ken" },
  { code: 44, name: "大分",   name_ken: "大分県",   name_katakana: "オオイタ",     name_katakana_ken: "オオイタケン",   romaji: "oita",      romaji_ken: "oita-ken" },
  { code: 45, name: "宮崎",   name_ken: "宮崎県",   name_katakana: "ミヤザキ",     name_katakana_ken: "ミヤザキケン",   romaji: "miyazaki",  romaji_ken: "miyazaki-ken" },
  { code: 46, name: "鹿児島", name_ken: "鹿児島県", name_katakana: "カゴシマ",     name_katakana_ken: "カゴシマケン",   romaji: "kagoshima", romaji_ken: "kagoshima-ken" },
  { code: 47, name: "沖縄",   name_ken: "沖縄県",   name_katakana: "オキナワ",     name_katakana_ken: "オキナワケン",   romaji: "okinawa",   romaji_ken: "okinawa-ken" },
];

function Initialize() {
  const queryString = window.location.search;
  // URLSearchParamsオブジェクトを作成してクエリ文字列を解析
  const params = new URLSearchParams(queryString);
  // 特定のパラメータの値を取得
  const paramValue = params.get("btnstatus");

  let cwbtn = document.getElementById("openChildWindowButton");
  if (paramValue === "false") {
    if (cwbtn.style.display === "block") {
      cwbtn.style.display = "none";
    } else {
      cwbtn.style.display = "block";
    }
  }
}

function copyResult() {
  const result = document.getElementById("result").value;
  navigator.clipboard.writeText(result);
}

function ToggleTemplate() {
  const area = document.getElementById("template_area");
  if (area.style.display === "none") {
    area.style.display = "block";
  } else {
    area.style.display = "none";
  }
}

function OpenChildWindow(status) {
  window.open(
    "./index.html?btnstatus=false",
    "_blank",
    "popup,width=100px,height=100px",
  );
}

// 半角数字 → 全角数字
function toFullWidthNumber(str) {
  return str.replace(/[0-9]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xFEE0));
}

// 全角カタカナ → ひらがな
function toHiragana(str) {
  return str.replace(/[ァ-ン]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

// 全角カナ -> 半角カナ
function toHalfWidthKatakana(str) {
  const table = {
    ア: "ｱ", イ: "ｲ", ウ: "ｳ", エ: "ｴ", オ: "ｵ",
    カ: "ｶ", キ: "ｷ", ク: "ｸ", ケ: "ｹ", コ: "ｺ",
    サ: "ｻ", シ: "ｼ", ス: "ｽ", セ: "ｾ", ソ: "ｿ",
    タ: "ﾀ", チ: "ﾁ", ツ: "ﾂ", テ: "ﾃ", ト: "ﾄ",
    ナ: "ﾅ", ニ: "ﾆ", ヌ: "ﾇ", ネ: "ﾈ", ノ: "ﾉ",
    ハ: "ﾊ", ヒ: "ﾋ", フ: "ﾌ", ヘ: "ﾍ", ホ: "ﾎ",
    マ: "ﾏ", ミ: "ﾐ", ム: "ﾑ", メ: "ﾒ", モ: "ﾓ",
    ヤ: "ﾔ", ユ: "ﾕ", ヨ: "ﾖ",
    ラ: "ﾗ", リ: "ﾘ", ル: "ﾙ", レ: "ﾚ", ロ: "ﾛ",
    ワ: "ﾜ", ヲ: "ｦ", ン: "ﾝ",
    ァ: "ｧ", ィ: "ｨ", ゥ: "ｩ", ェ: "ｪ", ォ: "ｫ",
    ッ: "ｯ", ャ: "ｬ", ュ: "ｭ", ョ: "ｮ", ー: "ｰ",
    "\u3099": "ﾞ", // 濁点（゛）
    "\u309A": "ﾟ", // 半濁点（゜）
  };
  return [...str.normalize("NFD")].map(c => table[c] ?? c).join("");
}

function Forming(txt) {
  let pref;

  // 数字か否か
  let checkIfNumber = /^[0-9]+$/;
  if (checkIfNumber.test(txt) === true) {
    let num = Number(txt);
    pref = prefectures.find(p => p.code === num);
    // 該当の番号がなかった場合
    if (pref === undefined) {
      pref = "Not Found";
      return pref;
    }
  } else {
    const lower = txt.trim().toLowerCase();

    pref = prefectures.find(p =>
      p.name === lower ||                           // 東京
      p.name_ken === lower ||                       // 東京都
      p.name_katakana === lower ||                  // トウキョウ
      p.name_katakana_ken === lower ||              // トウキョウト
      toHiragana(p.name_katakana) === lower ||      // とうきょう
      toHiragana(p.name_katakana_ken) === lower ||  // とうきょうと
      p.romaji === lower ||                         // tokyo
      p.romaji_ken === lower                        // tokyo-to
    );
    if (pref === undefined) {
      pref = "Not Found";
      return pref;
    }
  }
  // 選択状態
  const format = document.getElementById("output_format").value;
  // 県を付けるか否か
  const withKen = document.getElementById("cb_ken").checked;

  switch (format) {
    case "PREFECTURE_CODE_FULL":
      // 全角のコード 例：１３
      return toFullWidthNumber(String(pref.code).padStart(2, "0"));
    case "PREFECTURE_CODE_HALF":
      // 半角のコード 例：13
      return String(pref.code).padStart(2, "0");
    case "KANJI":
      // 例：東京都 / 東京
      if (withKen) {
        return pref.name_ken;
      } else {
        return pref.name;
      }
    case "HIRAGANA":
      // 例：とうきょうと / とうきょう
      if (withKen) {
        return toHiragana(pref.name_katakana_ken);
      } else {
        return toHiragana(pref.name_katakana);
      }
    case "KATAKANA_FULL":
      // 例：トウキョウト / トウキョウ
      if (withKen) {
        return pref.name_katakana_ken;
      } else {
        return pref.name_katakana;
      }
    case "KATAKANA_HALF":
      // 例：ﾄｳｷｮｳﾄ / ﾄｳｷｮｳ
      if (withKen) {
        return toHalfWidthKatakana(pref.name_katakana_ken);
      } else {
        return toHalfWidthKatakana(pref.name_katakana);
      }
    case "ROMAJI":
      // 例：tokyo-to / tokyo
      if (withKen) {
        return pref.romaji_ken;
      } else {
        return pref.romaji;
      }
    case "CUSTOM": {
      const values = {
        code:              String(pref.code).padStart(2, "0"),
        code_full:         toFullWidthNumber(String(pref.code).padStart(2, "0")),
        kanji:             pref.name,
        kanji_ken:         pref.name_ken,
        hiragana:          toHiragana(pref.name_katakana),
        hiragana_ken:      toHiragana(pref.name_katakana_ken),
        katakana:          pref.name_katakana,
        katakana_ken:      pref.name_katakana_ken,
        katakana_half:     toHalfWidthKatakana(pref.name_katakana),
        katakana_half_ken: toHalfWidthKatakana(pref.name_katakana_ken),
        romaji:            pref.romaji,
        romaji_ken:        pref.romaji_ken,
      };
      const template = document.getElementById("template").value;
      return template.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
    }
    default:
      return "Not Found";
  }
}

function Run() {
  const prefInput = document.getElementById("pref_input");
  const result = Forming(prefInput.value);
  document.getElementById("result").value = result;
}

// DOM 構築完了後に初期化
document.addEventListener("DOMContentLoaded", () => {
  Initialize();

  // run ボタンのイベントハンドラ
  document.getElementById("btn_run").addEventListener("click", Run);

  // Custom Template の表示・非表示
  document.getElementById("btn_template").addEventListener("click", ToggleTemplate);

  // 入力欄で Enter を押したら Run と Copy
  document.getElementById("pref_input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      Run();
      copyResult();
    }
  });
});
