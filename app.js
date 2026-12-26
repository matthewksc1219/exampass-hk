"use strict";
const APP_VERSION="1.4.0";
const LS_KEY="exampass-hk-v1";
const I18N={
hant:{brand:"考牌通",general:"一般",advanced:"進階",heroEyebrow:"免費・免登入・冇廣告",heroTitle:"香港考牌，逐科練到熟",heroSub:"25 科 1,110 條原創練習題，答完即睇解析；診斷計劃、全真模擬、錯題重做、進度自動保存。",statSubjects:"科試卷",statQuestions:"條原創題",statDone:"已答題",search:"搜尋",searchPh:"搜尋試卷，例如：的士、保險、駕駛…",hotTitle:"熱門考牌",howTitle:"點樣開始備考？",step1t:"先核對考試範圍",step1:"去主辦機構確認考綱、題型同時限，列出未熟嘅章節。",step2t:"逐個範圍練習",step2:"答完讀解析，用一句話講返答案理由；熟習後做計時模擬。",step3t:"隔日重做錯題",step3:"用錯題簿再試，按失分原因分組集中溫習。",disclaimer:"非官方網站：題目為原創練習，唔係 exam dumps；報名、考綱同考試安排以主辦機構最新公布為準。",subjectsTitle:"試卷目錄",empty:"搵唔到符合嘅試卷，試下清除搜尋或篩選。",allCats:"全部類別",questions:"題",practice:"開始練習",mock:"計時模擬",org:"機構",topics:"範疇",doneOf:"已答",correctRate:"正確率",studyTitle:"溫習室",todayTitle:"今日一小步",todayBtn:"開始今日練習",checkTitle:"考綱核對清單",weakTitle:"弱項一覽",logTitle:"修訂日誌",log1:"公開 PWA 版：21 科共 210 條原創題、計時模擬、錯題簿、三語介面、可加到主畫面離線溫習。",logNote:"考綱如有更新，會喺度記錄核實日期同官方來源；未核實嘅消息唔會當事實公布。",faqTitle:"常見問題",faq1q:"下次可以接住上次繼續練習嗎？",faq1a:"可以。進度、錯題同收藏儲存在你部裝置嘅瀏覽器，開返同一裝置即接續。",faq2q:"題目係官方試題嗎？",faq2a:"唔係。全部係按考綱概念原創嘅練習題，唔係 exam dumps，亦唔保證同真題相同。",faq3q:"邊度查報名同考試安排？",faq3a:"去返各科主辦機構嘅官方網站查閱；本站只作練習用途，安排以官方公布為準。",faq4q:"離線用到嗎？",faq4a:"首次開啟需要網絡載入；之後基本版面同題庫可離線使用，進度照樣保存。",wrongTitle:"錯題簿",redoWrong:"重做全部錯題",exportWrong:"匯出／列印錯題",wrongListTitle:"待重溫錯題",bookmarkTitle:"收藏題目",noWrong:"暫時冇錯題，做得好！繼續練習保持手感。",noBookmark:"未收藏任何題目。練習時撳「收藏」即可加入。",correctAns:"正確答案",settingsTitle:"設定",setLang:"語言",setMode:"模式",setFont:"字體大小",fontNormal:"標準",fontLarge:"大字",fontXLarge:"特大字",setContrast:"高對比",setMotion:"減少動畫",qLangNote:"介面三語齊全；題庫目前以繁體中文為主，簡體／英文題目分批補上，唔會扮齊全。",installTitle:"加到主畫面（WebApp）",installIos:"撳「分享」→「加入主畫面」→「加入」，之後撳圖示全屏開啟。",installAndroid:"撳右上角選單 →「安裝應用程式」或「加到主畫面」。",installBtn:"安裝到主畫面",offlineNote:"首次開啟需要網絡；載入後基本版面同題庫可離線溫習。進度只存你部裝置，唔上傳、唔追蹤。",aboutTitle:"關於",aboutText:"《考牌通 ExamPass HK》（工作名，商標未正式查冊）係免費開源練習工具，任何人可用，冇廣告。非官方網站，同任何主辦機構無關；題目原創，考綱同安排以官方公布為準。",version:"版本",reset:"清除所有進度",resetConfirm:"確定清除所有進度、錯題同收藏？此操作不可還原。",back:"← 返回",tabHome:"首頁",tabSubjects:"試卷",tabStudy:"溫習室",tabWrong:"錯題",tabSettings:"設定",updateText:"有新版本可用",updateNow:"立即更新",updateLater:"稍後",continueTitle:"接續上次練習",continueBtn:"繼續",lastSubject:"上次練習",qOf:"第 {a} / {b} 題",prev:"上一題",next:"下一題",finish:"完成",submit:"交卷",bookmark:"☆ 收藏",bookmarked:"★ 已收藏",readAloud:"朗讀題目",correct:"答啱喇！",incorrect:"未啱，睇下解析",explain:"解析",scoreTitle:"模擬成績",scoreNote:"呢個係練習分數，唔代表官方合格標準；合格要求以主辦機構公布為準。",review:"逐題檢討",yourAns:"你嘅答案",notAnswered:"未作答",timeUp:"時間到，已自動交卷。",mixedTitle:"混合隨機練習（進階）",mixedBtn:"隨機 10 題",todayTip:"今日建議：揀一科做 10 題練習，答完逐題讀解析，再重做錯題一次。",checkItems:["已去主辦機構官網核對最新考綱","已確認報名資格、費用同考試日期（以官方為準）","已列出未熟章節並排入溫習計劃","已做一次計時模擬並檢討錯題","考試前一日已準備證件同考試用品"],weakEmpty:"未有足夠作答紀錄。做幾題練習後，呢度會顯示各範疇正確率。",loadFail:"題庫載入失敗，請檢查網絡後重新整理。首次開啟需要網絡。"},
hans:{brand:"考牌通",general:"一般",advanced:"进阶",heroEyebrow:"免费・免登录・无广告",heroTitle:"香港考牌，逐科练到熟",heroSub:"25 科 1,110 条原创练习题，答完即看解析；诊断计划、全真模拟、错题重做、进度自动保存。",statSubjects:"科试卷",statQuestions:"条原创题",statDone:"已答题",search:"搜索",searchPh:"搜索试卷，例如：的士、保险、驾驶…",hotTitle:"热门考牌",howTitle:"怎样开始备考？",step1t:"先核对考试范围",step1:"去主办机构确认考纲、题型和时限，列出未熟的章节。",step2t:"逐个范围练习",step2:"答完读解析，用一句话讲回答案理由；熟习后做计时模拟。",step3t:"隔日重做错题",step3:"用错题簿再试，按失分原因分组集中温习。",disclaimer:"非官方网站：题目为原创练习，不是 exam dumps；报名、考纲和考试安排以主办机构最新公布为准。",subjectsTitle:"试卷目录",empty:"找不到符合的试卷，试下清除搜索或筛选。",allCats:"全部类别",questions:"题",practice:"开始练习",mock:"计时模拟",org:"机构",topics:"范畴",doneOf:"已答",correctRate:"正确率",studyTitle:"温习室",todayTitle:"今日一小步",todayBtn:"开始今日练习",checkTitle:"考纲核对清单",weakTitle:"弱项一览",logTitle:"修订日志",log1:"公开 PWA 版：21 科共 210 条原创题、计时模拟、错题簿、三语介面、可加到主画面离线温习。",logNote:"考纲如有更新，会在这里记录核实日期和官方来源；未核实的消息不会当事实公布。",faqTitle:"常见问题",faq1q:"下次可以接住上次继续练习吗？",faq1a:"可以。进度、错题和收藏储存在你部装置的浏览器，开回同一装置即接续。",faq2q:"题目是官方试题吗？",faq2a:"不是。全部是按考纲概念原创的练习题，不是 exam dumps，也不保证与真题相同。",faq3q:"哪里查报名和考试安排？",faq3a:"去回各科主办机构的官方网站查阅；本站只作练习用途，安排以官方公布为准。",faq4q:"离线用到吗？",faq4a:"首次开启需要网络载入；之后基本版面和题库可离线使用，进度照样保存。",wrongTitle:"错题簿",redoWrong:"重做全部错题",exportWrong:"汇出／列印错题",wrongListTitle:"待重温错题",bookmarkTitle:"收藏题目",noWrong:"暂时没有错题，做得好！继续练习保持手感。",noBookmark:"未收藏任何题目。练习时按「收藏」即可加入。",correctAns:"正确答案",settingsTitle:"设定",setLang:"语言",setMode:"模式",setFont:"字体大小",fontNormal:"标准",fontLarge:"大字",fontXLarge:"特大字",setContrast:"高对比",setMotion:"减少动画",qLangNote:"介面三语齐全；题库目前以繁体中文为主，简体／英文题目分批补上，不会扮齐全。",installTitle:"加到主画面（WebApp）",installIos:"按「分享」→「加入主画面」→「加入」，之后按图示全屏开启。",installAndroid:"按右上角选单 →「安装应用程式」或「加到主画面」。",installBtn:"安装到主画面",offlineNote:"首次开启需要网络；载入后基本版面和题库可离线温习。进度只存你部装置，不上载、不追踪。",aboutTitle:"关于",aboutText:"《考牌通 ExamPass HK》（工作名，商标未正式查册）是免费开源练习工具，任何人可用，无广告。非官方网站，与任何主办机构无关；题目原创，考纲和安排以官方公布为准。",version:"版本",reset:"清除所有进度",resetConfirm:"确定清除所有进度、错题和收藏？此操作不可还原。",back:"← 返回",tabHome:"首页",tabSubjects:"试卷",tabStudy:"温习室",tabWrong:"错题",tabSettings:"设定",updateText:"有新版本可用",updateNow:"立即更新",updateLater:"稍后",continueTitle:"接续上次练习",continueBtn:"继续",lastSubject:"上次练习",qOf:"第 {a} / {b} 题",prev:"上一题",next:"下一题",finish:"完成",submit:"交卷",bookmark:"☆ 收藏",bookmarked:"★ 已收藏",readAloud:"朗读题目",correct:"答对了！",incorrect:"未对，看下解析",explain:"解析",scoreTitle:"模拟成绩",scoreNote:"这是练习分数，不代表官方合格标准；合格要求以主办机构公布为准。",review:"逐题检讨",yourAns:"你的答案",notAnswered:"未作答",timeUp:"时间到，已自动交卷。",mixedTitle:"混合随机练习（进阶）",mixedBtn:"随机 10 题",todayTip:"今日建议：选一科做 10 题练习，答完逐题读解析，再重做错题一次。",checkItems:["已去主办机构官网核对最新考纲","已确认报名资格、费用和考试日期（以官方为准）","已列出未熟章节并排入温习计划","已做一次计时模拟并检讨错题","考试前一日已准备证件和考试用品"],weakEmpty:"未有足够作答纪录。做几题练习后，这里会显示各范畴正确率。",loadFail:"题库载入失败，请检查网络后重新整理。首次开启需要网络。"},
en:{brand:"ExamPass HK",general:"Simple",advanced:"Advanced",heroEyebrow:"Free · No sign-up · No ads",heroTitle:"Hong Kong licensing exams, practised subject by subject",heroSub:"1,110 original practice questions across 25 subjects with instant explanations, diagnosis plans, full mocks, a wrong-question book and saved progress.",statSubjects:"subjects",statQuestions:"original questions",statDone:"answered",search:"Search",searchPh:"Search subjects, e.g. taxi, insurance, driving…",hotTitle:"Popular subjects",howTitle:"How to start",step1t:"Check the syllabus first",step1:"Confirm the syllabus, format and time limit with the organiser, and list topics you are unsure of.",step2t:"Practise topic by topic",step2:"Read each explanation and say the reason in one sentence; then try a timed mock.",step3t:"Redo wrong questions",step3:"Use the wrong-question book the next day and group mistakes by cause.",disclaimer:"Unofficial site: questions are original practice, not exam dumps. Registration, syllabuses and arrangements follow the organiser's latest announcement.",subjectsTitle:"Subject catalogue",empty:"No subjects match. Try clearing the search or filter.",allCats:"All categories",questions:"questions",practice:"Practise",mock:"Timed mock",org:"Organiser",topics:"Topics",doneOf:"answered",correctRate:"accuracy",studyTitle:"Study room",todayTitle:"One small step today",todayBtn:"Start today's practice",checkTitle:"Syllabus checklist",weakTitle:"Weak spots",logTitle:"Revision log",log1:"Public PWA release: 210 original questions across 21 subjects, timed mocks, wrong-question book, trilingual UI, add-to-home-screen offline study.",logNote:"Verified syllabus updates will be logged here with date and official source; unverified news is never presented as fact.",faqTitle:"FAQ",faq1q:"Can I continue where I left off?",faq1a:"Yes. Progress, wrong questions and bookmarks are stored in this device's browser.",faq2q:"Are these official exam questions?",faq2a:"No. They are original practice questions based on syllabus concepts — not exam dumps.",faq3q:"Where do I check registration and arrangements?",faq3a:"On each organiser's official website. This site is for practice only.",faq4q:"Does it work offline?",faq4a:"First load needs a network; afterwards the layout and question bank work offline and progress still saves.",wrongTitle:"Wrong-question book",redoWrong:"Redo all wrong questions",exportWrong:"Export / print",wrongListTitle:"To review",bookmarkTitle:"Bookmarks",noWrong:"No wrong questions yet. Keep practising!",noBookmark:"No bookmarks yet. Tap Bookmark during practice.",correctAns:"Correct answer",settingsTitle:"Settings",setLang:"Language",setMode:"Mode",setFont:"Text size",fontNormal:"Standard",fontLarge:"Large",fontXLarge:"Extra large",setContrast:"High contrast",setMotion:"Reduce motion",qLangNote:"The interface is fully trilingual; the question bank is currently mainly Traditional Chinese, with Simplified/English questions being added in batches.",installTitle:"Add to home screen (WebApp)",installIos:"Tap Share → Add to Home Screen → Add, then open full-screen from the icon.",installAndroid:"Tap the menu → Install app or Add to Home screen.",installBtn:"Install to home screen",offlineNote:"First load needs a network; afterwards the layout and question bank work offline. Progress stays on your device — no upload, no tracking.",aboutTitle:"About",aboutText:"ExamPass HK (working name, trademark not yet formally searched) is a free open-source practice tool for everyone, with no ads. Unofficial and unaffiliated with any organiser; questions are original and official announcements prevail.",version:"Version",reset:"Clear all progress",resetConfirm:"Clear all progress, wrong questions and bookmarks? This cannot be undone.",back:"← Back",tabHome:"Home",tabSubjects:"Subjects",tabStudy:"Study",tabWrong:"Wrong",tabSettings:"Settings",updateText:"A new version is available",updateNow:"Update now",updateLater:"Later",continueTitle:"Continue last practice",continueBtn:"Continue",lastSubject:"Last practised",qOf:"Question {a} / {b}",prev:"Previous",next:"Next",finish:"Finish",submit:"Submit",bookmark:"☆ Bookmark",bookmarked:"★ Bookmarked",readAloud:"Read aloud",correct:"Correct!",incorrect:"Not quite — see the explanation",explain:"Explanation",scoreTitle:"Mock result",scoreNote:"This is a practice score, not an official pass mark; pass requirements follow the organiser.",review:"Review each question",yourAns:"Your answer",notAnswered:"Not answered",timeUp:"Time is up — submitted automatically.",mixedTitle:"Mixed random practice (advanced)",mixedBtn:"Random 10",todayTip:"Today: pick one subject, do 10 questions, read every explanation, then redo your wrong questions once.",checkItems:["Checked the latest syllabus on the organiser's official site","Confirmed eligibility, fees and exam date (official source)","Listed weak topics into a study plan","Done one timed mock and reviewed mistakes","Prepared ID and exam items the day before"],weakEmpty:"Not enough answers yet. After some practice, accuracy by topic will appear here.",loadFail:"Question bank failed to load. Check your network and refresh. First load needs a network."}
};
const HOT=["iiqe1","driving","taxi","eaqe","hksi1","blnst"];
let DATA={subjects:[]};
let state=loadState();
let quiz=null;
let deferredInstall=null;

function loadState(){
  try{const s=JSON.parse(localStorage.getItem(LS_KEY));if(s&&typeof s==="object")return Object.assign(defaultState(),s);}catch(e){}
  return defaultState();
}
function defaultState(){return{lang:"hant",mode:"general",font:"normal",contrast:false,motion:false,answers:{},wrong:{},bookmarks:{},lastSubject:null,checks:{}};}
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(state));}catch(e){}}
function t(k){return (I18N[state.lang]&&I18N[state.lang][k])||I18N.hant[k]||k;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function $(id){return document.getElementById(id);}
function subjectById(id){return DATA.subjects.find(s=>s.id===id);}
function qKey(sid,idx){return sid+":"+idx;}
function answeredCount(){return Object.keys(state.answers).length;}

function applyI18n(){
  document.documentElement.lang=state.lang==="en"?"en":state.lang==="hans"?"zh-Hans":"zh-Hant-HK";
  document.querySelectorAll("[data-i]").forEach(el=>{const v=t(el.dataset.i);if(typeof v==="string")el.textContent=v;});
  $("brandName").textContent=t("brand");
  $("homeSearch").placeholder=t("searchPh");
  $("subjSearch").placeholder=t("searchPh");
  $("langSel").value=state.lang;
  $("setLangSel").value=state.lang;
  $("setModeSel").value=state.mode;
  $("fontSel").value=state.font;
  $("contrastChk").checked=!!state.contrast;
  $("motionChk").checked=!!state.motion;
  const mb=$("modeBtn");
  mb.textContent=state.mode==="advanced"?t("advanced"):t("general");
  mb.setAttribute("aria-pressed",state.mode==="advanced"?"true":"false");
  document.body.classList.toggle("font-large",state.font==="large");
  document.body.classList.toggle("font-xlarge",state.font==="xlarge");
  document.body.classList.toggle("contrast",!!state.contrast);
  document.body.classList.toggle("reduce-motion",!!state.motion);
  renderAll();
}

function subjectCard(s){
  const done=s.questions.filter((q,i)=>state.answers[qKey(s.id,i)]).length;
  const correct=s.questions.filter((q,i)=>state.answers[qKey(s.id,i)]&&state.answers[qKey(s.id,i)].correct).length;
  const rate=done?Math.round(correct/done*100)+"%":"—";
  const name=state.lang==="en"?s.nameEn:s.name;
  return `<article class="subj"><h3>${esc(name)}</h3><div class="en">${esc(state.lang==="en"?s.name:s.nameEn)}</div>
  <div class="meta"><span>${s.questions.length} ${esc(t("questions"))}</span><span>${esc(t("doneOf"))} ${done}/${s.questions.length}</span><span>${esc(t("correctRate"))} ${rate}</span></div>
  <div class="meta"><span>${esc(t("org"))}：${esc(s.org||"")}</span></div>
  ${state.mode==="advanced"?`<div class="meta"><span>${esc(t("topics"))}：${esc((s.topics||[]).join("、"))}</span></div>`:""}
  <div class="actions"><button type="button" class="primary" data-practice="${esc(s.id)}">${esc(t("practice"))}</button>
  <button type="button" data-mock="${esc(s.id)}">${esc(t("mock"))}</button></div></article>`;
}

function renderHome(){
  $("statSubjects").textContent=DATA.subjects.length;
  $("statQuestions").textContent=DATA.subjects.reduce((a,s)=>a+s.questions.length,0);
  $("statDone").textContent=answeredCount();
  $("hotGrid").innerHTML=HOT.map(id=>subjectById(id)).filter(Boolean).map(subjectCard).join("");
  const last=state.lastSubject&&subjectById(state.lastSubject);
  $("continueBox").innerHTML=last?`<div class="continue"><div><strong>${esc(t("continueTitle"))}</strong><div>${esc(t("lastSubject"))}：${esc(state.lang==="en"?last.nameEn:last.name)}</div></div><button type="button" class="primary" data-practice="${esc(last.id)}">${esc(t("continueBtn"))}</button></div>`:"";
  bindSubjectButtons($("view-home"));
}

function renderSubjects(){
  const q=($("subjSearch").value||"").trim().toLowerCase();
  const cat=$("catSel").value;
  const cats=[...new Set(DATA.subjects.map(s=>s.category))];
  const cur=$("catSel").value;
  $("catSel").innerHTML=`<option value="">${esc(t("allCats"))}</option>`+cats.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("");
  $("catSel").value=cur||"";
  let html="",shown=0;
  for(const c of cats){
    if(cat&&c!==cat)continue;
    const list=DATA.subjects.filter(s=>s.category===c&&(!q||(s.name+s.nameEn+s.category).toLowerCase().includes(q)));
    if(!list.length)continue;
    shown+=list.length;
    html+=`<h2 class="cat-title">${esc(c)}（${list.length}）</h2><div class="grid">${list.map(subjectCard).join("")}</div>`;
  }
  if(state.mode==="advanced"&&!q&&!cat){
    html=`<div class="card"><h2>${esc(t("mixedTitle"))}</h2><button type="button" class="primary" id="mixedBtn">${esc(t("mixedBtn"))}</button></div>`+html;
  }
  $("subjectList").innerHTML=html;
  $("subjEmpty").hidden=shown>0;
  bindSubjectButtons($("view-subjects"));
  const mb=$("mixedBtn");
  if(mb)mb.onclick=startMixed;
}

function renderStudy(){
  $("todayTip").textContent=t("todayTip");
  const items=t("checkItems");
  $("checkList").innerHTML=items.map((x,i)=>`<label class="checkitem"><input type="checkbox" data-check="${i}" ${state.checks[i]?"checked":""}><span>${esc(x)}</span></label>`).join("");
  document.querySelectorAll("[data-check]").forEach(cb=>cb.onchange=()=>{state.checks[cb.dataset.check]=cb.checked;save();});
  const byTopic={};
  for(const s of DATA.subjects)s.questions.forEach((q,i)=>{
    const a=state.answers[qKey(s.id,i)];if(!a)return;
    const k=q.topic||s.category;byTopic[k]=byTopic[k]||{n:0,c:0};byTopic[k].n++;if(a.correct)byTopic[k].c++;
  });
  const rows=Object.entries(byTopic).sort((a,b)=>(a[1].c/a[1].n)-(b[1].c/b[1].n));
  $("weakList").innerHTML=rows.length?rows.map(([k,v])=>{const p=Math.round(v.c/v.n*100);return `<div class="weakbar"><span>${esc(k)}</span><div class="bar"><div style="width:${p}%"></div></div><span>${p}% (${v.c}/${v.n})</span></div>`;}).join(""):`<p class="note">${esc(t("weakEmpty"))}</p>`;
}

function questionItem(key){
  const [sid,idx]=key.split(":");const s=subjectById(sid);if(!s)return"";
  const q=s.questions[Number(idx)];if(!q)return"";
  return `<div class="listitem"><div class="meta"><span>${esc(state.lang==="en"?s.nameEn:s.name)}</span><span>${esc(q.topic||"")}</span></div>
  <p class="q">${esc(q.q)}</p><p class="a">${esc(t("correctAns"))}：${"ABCD"[q.answer]}. ${esc(q.options[q.answer])}</p>
  <p class="x">${esc(q.explain)}</p></div>`;
}
function renderWrong(){
  const wrong=Object.keys(state.wrong);
  const bm=Object.keys(state.bookmarks);
  $("wrongList").innerHTML=wrong.length?wrong.map(questionItem).join(""):`<p class="note">${esc(t("noWrong"))}</p>`;
  $("bookmarkList").innerHTML=bm.length?bm.map(questionItem).join(""):`<p class="note">${esc(t("noBookmark"))}</p>`;
  const badge=$("wrongBadge");
  badge.hidden=wrong.length===0;badge.textContent=wrong.length;
  $("redoWrongBtn").disabled=wrong.length===0;
}
function renderAll(){renderHome();renderSubjects();renderStudy();renderWrong();}

function bindSubjectButtons(root){
  root.querySelectorAll("[data-practice]").forEach(b=>b.onclick=()=>startQuiz(b.dataset.practice,"practice"));
  root.querySelectorAll("[data-mock]").forEach(b=>b.onclick=()=>startQuiz(b.dataset.mock,"mock"));
}
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
  document.querySelectorAll(".tabbar button").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  window.scrollTo({top:0});
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function startQuiz(sid,mode,keys){
  const s=subjectById(sid);if(!s&&!keys)return;
  let items;
  if(keys){items=keys.map(k=>{const[a,b]=k.split(":");return{sid:a,idx:Number(b)};});}
  else items=s.questions.map((q,i)=>({sid,idx:i}));
  quiz={mode,items,pos:0,answers:{},revealed:{},title:keys?t("wrongTitle"):(state.lang==="en"?s.nameEn:s.name),timer:null,seconds:mode==="mock"?600:0,submitted:false};
  if(sid){state.lastSubject=sid;save();}
  showView("quiz");
  if(mode==="mock")startTimer();
  renderQuiz();
}
function startMixed(){
  const all=[];
  for(const s of DATA.subjects)s.questions.forEach((q,i)=>all.push({sid:s.id,idx:i}));
  quiz={mode:"practice",items:shuffle(all).slice(0,10),pos:0,answers:{},revealed:{},title:t("mixedTitle"),timer:null,submitted:false};
  showView("quiz");renderQuiz();
}
function startTimer(){
  const el=$("quizTimer");el.hidden=false;
  const tick=()=>{
    const m=Math.floor(quiz.seconds/60),sec=quiz.seconds%60;
    el.textContent=String(m).padStart(2,"0")+":"+String(sec).padStart(2,"0");
    el.classList.toggle("low",quiz.seconds<=60);
    if(quiz.seconds<=0){clearInterval(quiz.timer);submitMock(true);return;}
    quiz.seconds--;
  };
  tick();quiz.timer=setInterval(tick,1000);
}
function stopTimer(){if(quiz&&quiz.timer)clearInterval(quiz.timer);$("quizTimer").hidden=true;}

function renderQuiz(){
  if(!quiz)return;
  const item=quiz.items[quiz.pos];
  const s=subjectById(item.sid);const q=s.questions[item.idx];
  const key=qKey(item.sid,item.idx);
  $("quizTitle").textContent=quiz.title;
  $("quizMeta").textContent=t("qOf").replace("{a}",quiz.pos+1).replace("{b}",quiz.items.length)+(quiz.mode==="mock"?" · "+t("mock"):" · "+t("practice"));
  $("quizBar").style.width=((quiz.pos)/quiz.items.length*100)+"%";
  const chosen=quiz.answers[key];
  const revealed=quiz.mode==="practice"&&quiz.revealed[key];
  const opts=q.options.map((o,i)=>{
    let cls="opt";
    if(chosen===i)cls+=" selected";
    if(revealed&&i===q.answer)cls+=" correct";
    if(revealed&&chosen===i&&i!==q.answer)cls+=" wrong";
    return `<button type="button" class="${cls}" data-opt="${i}" ${revealed?"disabled":""}><span class="key">${"ABCD"[i]}</span>${esc(o)}</button>`;
  }).join("");
  const explain=revealed?`<div class="explain"><strong class="${chosen===q.answer?"good":"bad"}">${esc(chosen===q.answer?t("correct"):t("incorrect"))}</strong>
    <p>${esc(t("correctAns"))}：${"ABCD"[q.answer]}. ${esc(q.options[q.answer])}</p><p><strong>${esc(t("explain"))}：</strong>${esc(q.explain)}</p></div>`:"";
  $("quizBody").innerHTML=`<div class="qcard"><div class="topic">${esc(s.name)} · ${esc(q.topic||"")}</div>
    <p class="qtext">${esc(q.q)}</p><div class="options">${opts}</div>${explain}
    <div class="quiz-actions">
      <button type="button" id="qPrev" ${quiz.pos===0?"disabled":""}>${esc(t("prev"))}</button>
      <button type="button" id="qBookmark">${esc(state.bookmarks[key]?t("bookmarked"):t("bookmark"))}</button>
      <button type="button" id="qRead">${esc(t("readAloud"))}</button>
      ${quiz.mode==="mock"
        ?(quiz.pos<quiz.items.length-1?`<button type="button" class="primary" id="qNext">${esc(t("next"))}</button>`:`<button type="button" class="primary" id="qSubmit">${esc(t("submit"))}</button>`)
        :(quiz.pos<quiz.items.length-1?`<button type="button" class="primary" id="qNext">${esc(t("next"))}</button>`:`<button type="button" class="primary" id="qFinish">${esc(t("finish"))}</button>`)}
    </div></div>`;
  document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>choose(Number(b.dataset.opt)));
  $("qPrev").onclick=()=>{if(quiz.pos>0){quiz.pos--;renderQuiz();}};
  const next=$("qNext");if(next)next.onclick=()=>{quiz.pos++;renderQuiz();};
  const fin=$("qFinish");if(fin)fin.onclick=finishPractice;
  const sub=$("qSubmit");if(sub)sub.onclick=()=>submitMock(false);
  $("qBookmark").onclick=()=>{
    if(state.bookmarks[key])delete state.bookmarks[key];else state.bookmarks[key]=1;
    save();renderQuiz();renderWrong();
  };
  $("qRead").onclick=()=>readAloud(q.q+"。"+q.options.map((o,i)=>"ABCD"[i]+"，"+o).join("。"));
}
function choose(i){
  const item=quiz.items[quiz.pos];const s=subjectById(item.sid);const q=s.questions[item.idx];
  const key=qKey(item.sid,item.idx);
  quiz.answers[key]=i;
  if(quiz.mode==="practice"){
    quiz.revealed[key]=true;
    recordAnswer(key,i===q.answer);
  }
  renderQuiz();
}
function recordAnswer(key,correct){
  state.answers[key]={correct:!!correct,at:Date.now()};
  if(correct)delete state.wrong[key];else state.wrong[key]=1;
  save();renderWrong();
}
function finishPractice(){
  $("quizBar").style.width="100%";
  const total=quiz.items.length;
  const correct=quiz.items.filter(it=>{const s=subjectById(it.sid);return quiz.answers[qKey(it.sid,it.idx)]===s.questions[it.idx].answer;}).length;
  $("quizBody").innerHTML=`<div class="qcard"><h2>${esc(t("scoreTitle"))}</h2><div class="score">${correct} / ${total}</div>
    <p>${esc(t("correctRate"))}：${total?Math.round(correct/total*100):0}%</p><p class="note">${esc(t("scoreNote"))}</p>
    <div class="quiz-actions"><button type="button" class="primary" id="qDone">${esc(t("finish"))}</button></div></div>`;
  $("qDone").onclick=()=>{showView("subjects");renderAll();};
  renderAll();
}
function submitMock(timeUp){
  if(!quiz||quiz.submitted)return;
  quiz.submitted=true;stopTimer();
  let correct=0;
  const review=quiz.items.map(it=>{
    const s=subjectById(it.sid);const q=s.questions[it.idx];const key=qKey(it.sid,it.idx);
    const chosen=quiz.answers[key];
    const ok=chosen===q.answer;if(ok)correct++;
    recordAnswer(key,ok);
    return `<div class="listitem"><div class="meta"><span>${esc(s.name)}</span><span>${esc(q.topic||"")}</span></div>
      <p class="q">${esc(q.q)}</p>
      <p>${esc(t("yourAns"))}：${chosen==null?esc(t("notAnswered")):"ABCD"[chosen]+". "+esc(q.options[chosen])}</p>
      <p class="a">${esc(t("correctAns"))}：${"ABCD"[q.answer]}. ${esc(q.options[q.answer])}</p>
      <p class="x">${esc(q.explain)}</p></div>`;
  }).join("");
  $("quizBar").style.width="100%";
  $("quizBody").innerHTML=`<div class="qcard"><h2>${esc(t("scoreTitle"))}</h2>${timeUp?`<p class="note">${esc(t("timeUp"))}</p>`:""}
    <div class="score">${correct} / ${quiz.items.length}</div>
    <p>${esc(t("correctRate"))}：${Math.round(correct/quiz.items.length*100)}%</p><p class="note">${esc(t("scoreNote"))}</p>
    <h2>${esc(t("review"))}</h2>${review}
    <div class="quiz-actions"><button type="button" class="primary" id="qDone">${esc(t("finish"))}</button></div></div>`;
  $("qDone").onclick=()=>{showView("subjects");renderAll();};
  renderAll();
}
function readAloud(text){
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang="zh-HK";u.rate=0.95;
    const voices=speechSynthesis.getVoices();
    const v=voices.find(v=>/zh[-_]HK/i.test(v.lang))||voices.find(v=>/^zh/i.test(v.lang));
    if(v)u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){}
}

function bind(){
  document.querySelectorAll(".tabbar button").forEach(b=>b.onclick=()=>{stopTimer();showView(b.dataset.view);renderAll();});
  $("langSel").onchange=e=>{state.lang=e.target.value;save();applyI18n();};
  $("setLangSel").onchange=e=>{state.lang=e.target.value;save();applyI18n();};
  $("modeBtn").onclick=()=>{state.mode=state.mode==="advanced"?"general":"advanced";save();applyI18n();};
  $("setModeSel").onchange=e=>{state.mode=e.target.value;save();applyI18n();};
  $("fontSel").onchange=e=>{state.font=e.target.value;save();applyI18n();};
  $("contrastChk").onchange=e=>{state.contrast=e.target.checked;save();applyI18n();};
  $("motionChk").onchange=e=>{state.motion=e.target.checked;save();applyI18n();};
  $("homeSearchBtn").onclick=()=>{$("subjSearch").value=$("homeSearch").value;showView("subjects");renderSubjects();};
  $("homeSearch").addEventListener("keydown",e=>{if(e.key==="Enter")$("homeSearchBtn").click();});
  $("subjSearch").addEventListener("input",renderSubjects);
  $("catSel").addEventListener("change",renderSubjects);
  $("todayBtn").onclick=()=>{
    const wrong=Object.keys(state.wrong);
    if(wrong.length)startQuiz(null,"practice",wrong.slice(0,10));
    else{const s=DATA.subjects[new Date().getDate()%DATA.subjects.length];startQuiz(s.id,"practice");}
  };
  $("redoWrongBtn").onclick=()=>{const w=Object.keys(state.wrong);if(w.length)startQuiz(null,"practice",w);};
  $("exportWrongBtn").onclick=()=>window.print();
  $("quizBack").onclick=()=>{stopTimer();showView("subjects");renderAll();};
  $("resetBtn").onclick=()=>{
    if(confirm(t("resetConfirm"))){
      const keep={lang:state.lang,mode:state.mode,font:state.font,contrast:state.contrast,motion:state.motion};
      state=Object.assign(defaultState(),keep);save();applyI18n();
    }
  };
  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();deferredInstall=e;$("installBtn").hidden=false;
  });
  $("installBtn").onclick=async()=>{
    if(!deferredInstall)return;
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall=null;$("installBtn").hidden=true;
  };
}

async function init(){
  bind();
  try{
    const r=await fetch("questions.json");
    if(!r.ok)throw new Error(r.status);
    DATA=await r.json();
  }catch(e){
    document.querySelector("main").insertAdjacentHTML("afterbegin",`<div class="card"><p>${esc(t("loadFail"))}</p></div>`);
  }
  applyI18n();
  if("serviceWorker" in navigator){
    try{
      const reg=await navigator.serviceWorker.register("sw.js");
      reg.addEventListener("updatefound",()=>{
        const nw=reg.installing;
        if(!nw)return;
        nw.addEventListener("statechange",()=>{
          if(nw.state==="installed"&&navigator.serviceWorker.controller){
            $("updateToast").hidden=false;
            $("updateNow").onclick=()=>{nw.postMessage({type:"SKIP_WAITING"});};
            $("updateLater").onclick=()=>{$("updateToast").hidden=true;};
          }
        });
      });
      let refreshing=false;
      navigator.serviceWorker.addEventListener("controllerchange",()=>{
        if(refreshing)return;refreshing=true;location.reload();
      });
    }catch(e){}
  }
}
document.addEventListener("DOMContentLoaded",init);
