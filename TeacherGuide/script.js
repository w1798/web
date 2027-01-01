// 資料來源：導師工具清單（名稱／使用時間／用途），文案依主頁原介紹改寫。
// group: daily=每天、weekly=每週每月、month=特定月分、anytime=不定期
const TOOLS = [
  { name:"班級榮譽星", icon:"⭐", group:"daily", when:"每天",
    url:"https://w1798.github.io/web/ClassKudox/",
    desc:"班級點數管理：記錄學生的優良行為與待改進事項，支援多班級、行為項目自訂，報表可匯出 CSV。",
    prep:"學生名單" },
  { name:"作業動態曆", icon:"📅", group:"daily", when:"每天",
    url:"https://w1798.github.io/web/homework/",
    desc:"智慧作業排程：相同作業自動遞延、避開假日，排好的作業可拖移或修改，不用每天重打。",
    prep:"學期行事曆（假日）" },
  { name:"清點小幫手", icon:"✅", group:"daily", when:"每天",
    url:"https://w1798.github.io/web/markit/",
    desc:"快速清點作業與任務，也能點名；即時統計誰交了、誰還沒交。",
    prep:"學生名單" },
  { name:"圖層筆 ChalkLayer", icon:"🖊️", group:"daily", when:"每天・Windows 程式",
    url:"https://github.com/w1798/ChalkLayer/releases/latest", desktop:true,
    desc:"上課觸屏白板筆：透明書寫層蓋在電子書／PPT／PDF 上書寫標註，免安裝單檔 exe。",
    prep:"Windows 電腦（觸屏最佳），先下載程式" },
  { name:"功能鍵工作室 FKeyStudio", icon:"⌨️", group:"daily", when:"每天・Windows 程式",
    url:"https://github.com/w1798/FKeyStudio/releases/latest", desktop:true,
    desc:"把常用快速鍵換到順手的位置：例如複製貼上改用 F2／F3，F1–F12 也可設為啟動常用程式，還有剪貼簿歷史，免安裝單檔 exe。",
    prep:"Windows 電腦，先下載程式" },
  { name:"日曆簡寫轉換", icon:"🗓️", group:"daily", when:"每天",
    url:"https://myxchar.github.io/web/CalShorthand/",
    desc:"用簡寫打行事（1225 全天、12311230 有時間），一鍵轉成 Google 日曆可匯入的 .ics。",
    prep:"要建立的行事清單" },

  { name:"排座智慧家", icon:"🪑", group:"weekly", when:"每週／每月",
    url:"https://w1798.github.io/web/ClassSeatPlanner/",
    desc:"線上排座位：自訂禁用區域、一鍵隨機編排，還能設定哪些學生不要相鄰。",
    prep:"學生名單、教室座位排數" },
  { name:"各司其職", icon:"🧹", group:"weekly", when:"每週／每月",
    url:"https://w1798.github.io/web/Chiefly/",
    desc:"班級職務分配：打掃工作、午餐工作線上排，也能抽籤；支援多工作表與拖放調整。",
    prep:"學生名單、工作項目" },

  { name:"數位考場看板", icon:"📝", group:"month", months:[1,4,6,11], when:"1、4、6、11 月・評量",
    url:"https://w1798.github.io/web/examboard/",
    desc:"評量監考看板：觸屏顯示應到／缺考人數、個別考場與科目、考試進度。",
    prep:"考試科目與時間、應到人數" },
  { name:"評語提詞自造佳", icon:"💬", group:"month", months:[1,6], when:"1、6 月・期末",
    url:"https://w1798.github.io/web/evalprompt/",
    desc:"期末評語提詞器：勾選學生特質組合成提詞，貼給 AI 就能產出評語草稿。",
    prep:"學生名單、平時表現紀錄" },
  { name:"電子校刊作品管理", icon:"📰", group:"month", months:[1,2,4,6,9], when:"1、2、4、6、9 月・校刊",
    url:"https://w1798.github.io/web/E-magazine/",
    desc:"收集全班作文與童詩：解析 Word 檔自動排版、匯出電子校刊格式，也能產生改名批次檔。",
    prep:"學生作文／童詩 Word 檔" },
  { name:"檔名正規工作室", icon:"🏷️", group:"month", months:[4,5], when:"4、5 月・校刊",
    url:"https://myxchar.github.io/web/RenameStudio/",
    desc:"大量檔名正規化：逐檔預覽「原檔名→最後檔名」，確認後直接更名、可一鍵還原。校刊交稿前整理檔名最方便。",
    prep:"待更名的檔案資料夾" },
  { name:"畢業紀念冊選片助手", icon:"🎓", group:"month", months:[12,2,3], when:"12、2、3 月・六年級",
    url:"https://myxchar.github.io/web/GradPhotoPicker/",
    desc:"畢業紀念冊選片：證件照、沙龍照依座號逐人選定，生活照拉框分組；照片不外傳、本機處理。",
    prep:"證件照、沙龍照、生活照檔案" },
  { name:"家長通訊錄轉換器", icon:"📇", group:"month", months:[9], when:"9 月・新接班",
    url:"https://w1798.github.io/web/GuardianContacts/",
    desc:"新接班先做這件：把家長電話匯入 Google 聯絡人，手機同步後就能直接撥打、傳訊息。",
    prep:"學務系統匯出的家長電話檔" },
  { name:"教師手冊名條產生器", icon:"🔖", group:"month", months:[9], when:"9 月・新接班",
    url:"https://w1798.github.io/web/StudentNameStrips/",
    desc:"匯入學生姓名、生日 Excel，套用 Word 範本批次產生可列印的教師手冊名條。",
    prep:"學生姓名生日 Excel、Word 範本" },

  { name:"一週天氣預報圖", icon:"🌦️", group:"anytime", when:"隨時",
    url:"https://myxchar.github.io/web/WeatherChart/",
    desc:"全台 22 縣市、368 鄉鎮即時天氣與一週逐時預報，溫度、降雨、風速圖表加明細表，開網頁就能看。",
    prep:"想查的縣市／鄉鎮" },
  { name:"博客來書單一鍵轉", icon:"📚", group:"anytime", when:"隨時",
    url:"https://w1798.github.io/web/BKL2excel/",
    desc:"到博客來找書，全選貼上就自動擷取書名、ISBN、售價，一鍵匯出書單貼進 Excel。",
    prep:"博客來書籍頁面" },
  { name:"數學算術 PK 大賽", icon:"🧮", group:"anytime", when:"隨時",
    url:"https://w1798.github.io/web/MathPKPro/",
    desc:"雙人數學 PK：答對發動攻擊、連續答對與速答強化傷害，內建多元題型與打地鼠模式，適合觸屏或平板對戰。",
    prep:"觸屏或平板（雙人）" },
  { name:"專注追蹤器", icon:"🎯", group:"anytime", when:"隨時",
    url:"https://w1798.github.io/web/SpeTeacher/",
    desc:"即時記錄學生的行為頻率（如分心、離座），減少手動記錄，數據自動整理成統計報表。",
    prep:"學生名單" },

  { name:"KTV字幕工作室", icon:"🎤", group:"try", when:"試看看",
    url:"https://myxchar.github.io/web/KtvStudio/",
    desc:"上傳音樂或影片，逐字按鍵打節奏，自動產生卡拉OK逐字變色字幕，可匯出 ASS 或直接合成 KTV 影片。",
    prep:"音樂或影片檔" },
  { name:"QR碼 專業標籤產生器", icon:"🏷️", group:"try", when:"試看看",
    url:"https://w1798.github.io/web/URL2StickPro/",
    desc:"QR 碼標籤排版：圖文上下或左右並排，實線、虛線、無外框，自訂尺寸、字體、行高與紙張邊距，配合預切標籤紙。",
    prep:"QR 碼內容、標籤紙規格" },
];

const now = new Date();
const thisMonth = now.getMonth() + 1;
let viewMonth = thisMonth;

document.getElementById("todayLine").innerHTML =
  `今天是 <b>${thisMonth} 月 ${now.getDate()} 日</b>，先看這個月要用的工具；點月分可預覽其他月分。`;

const monthsNav = document.getElementById("months");
for (let m = 1; m <= 12; m++) {
  const b = document.createElement("button");
  b.textContent = m + "月";
  b.dataset.m = m;
  if (m === thisMonth) b.classList.add("today");
  b.title = m === thisMonth ? "本月" : "";
  b.onclick = () => { viewMonth = m; render(); };
  monthsNav.appendChild(b);
}

function card(t, cls) {
  return `<article class="card ${cls}">
    <div class="top"><span class="icon">${t.icon}</span>
      <span class="name">${t.name}</span><span class="tag">${t.when}</span></div>
    <p class="desc">${t.desc}</p>
    <p class="prep">${t.prep}</p>
    <div class="open"><a href="${t.url}" target="_blank" rel="noopener">${t.desktop ? "下載 Windows 版" : "開啟工具"} ↗</a></div>
  </article>`;
}

function section(title, hint, tools, cls, small) {
  const body = tools.length
    ? `<div class="grid${small ? " small" : ""}">${tools.map(t => card(t, cls)).join("")}</div>`
    : `<div class="empty">這個月沒有專屬任務，常用工具在下方。</div>`;
  return `<section><h2>${title} <span class="count">${tools.length ? tools.length + " 支" : ""}</span></h2>
    <p class="hint">${hint}</p>${body}</section>`;
}

function render() {
  document.querySelectorAll("#months button").forEach(b =>
    b.classList.toggle("sel", +b.dataset.m === viewMonth));

  const kw = document.getElementById("search").value.trim().toLowerCase();
  const main = document.getElementById("main");

  if (kw) {
    const hits = TOOLS.filter(t =>
      (t.name + t.desc + t.when).toLowerCase().includes(kw));
    main.innerHTML = section("🔍 搜尋結果", `符合「${kw}」的工具`, hits, "", false);
    return;
  }

  const nextMonth = viewMonth % 12 + 1;
  const thisTasks = TOOLS.filter(t => t.group === "month" && t.months.includes(viewMonth));
  const nextTasks = TOOLS.filter(t => t.group === "month" && t.months.includes(nextMonth));
  const daily  = TOOLS.filter(t => t.group === "daily");
  const weekly = TOOLS.filter(t => t.group === "weekly");
  const anytime = TOOLS.filter(t => t.group === "anytime");
  const tryTools = TOOLS.filter(t => t.group === "try");
  const isNow = viewMonth === thisMonth;

  main.innerHTML =
    section(isNow ? `📌 ${viewMonth} 月任務` : `📌 ${viewMonth} 月任務（預覽）`,
      isNow ? "這個月專屬的工作，先從這裡開始。" : `預覽 ${viewMonth} 月專屬的工作。`,
      thisTasks, "big", false) +
    section(`⏭️ ${nextMonth} 月預告`,
      "下個月要用到的，提前準備不匆忙。",
      nextTasks, "next", false) +
    section("☀️ 每天常用", "天天都會用到的工具，固定放在這裡。", daily, "", true) +
    section("🔁 每週／每月", "排座位、排工作，定期處理一次。", weekly, "", true) +
    section("🧰 隨時可用", "平常隨時都能打開來用。", anytime, "", true) +
    section("✨ 也可試看看", "有空玩玩看，說不定正好用得上。", tryTools, "", true);
}

document.getElementById("search").addEventListener("input", render);
render();

document.getElementById("app-ver").textContent = APP_VER;
