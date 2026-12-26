"use strict";
/* ExamPass HK v1.4.0 feature module: P0-P3 additions.
   Loaded after app.js; wraps core render/record functions. */
const AI_LS_KEY="exampass-hk-ai-v1";
function L(a,b,c){return state.lang==="en"?c:state.lang==="hans"?b:a;}
function todayStr(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function ensureState(){
  state.plan=state.plan||{subject:null,date:null};
  state.history=state.history||{};
  state.wrongMeta=state.wrongMeta||{};
  state.review=state.review||{};
  state.daily=state.daily||{date:null,key:null,done:false,streak:0,lastDone:null};
  state.badges=state.badges||{};
  state.remindDays=state.remindDays==null?7:state.remindDays;
}
ensureState();
function aiStore(){
  try{const s=JSON.parse(localStorage.getItem(AI_LS_KEY));if(s&&typeof s==="object")return Object.assign({provider:"local",base:"http://localhost:11434/v1",model:"",keys:[]},s);}catch(e){}
  return{provider:"local",base:"http://localhost:11434/v1",model:"",keys:[]};
}
function aiSave(s){try{localStorage.setItem(AI_LS_KEY,JSON.stringify(s));}catch(e){}}
function allKeys(){const a=[];for(const s of DATA.subjects)s.questions.forEach((q,i)=>a.push(qKey(s.id,i)));return a;}
function qOf(key){const[sid,idx]=key.split(":");const s=subjectById(sid);return s?s.questions[Number(idx)]:null;}
function subjOf(key){return subjectById(key.split(":")[0]);}
function mastery(){
  let n=0,c=0;const bySubj={},byTopic={},causes={concept:0,careless:0,calc:0};
  for(const k in state.history){const h=state.history[k];n+=h.n;c+=h.c;
    const sid=k.split(":")[0];bySubj[sid]=bySubj[sid]||{n:0,c:0};bySubj[sid].n+=h.n;bySubj[sid].c+=h.c;
    const q=qOf(k);if(q){const tp=q.topic||"";byTopic[tp]=byTopic[tp]||{n:0,c:0};byTopic[tp].n+=h.n;byTopic[tp].c+=h.c;}}
  for(const k in state.wrongMeta){const cause=state.wrongMeta[k].cause;if(cause&&causes[cause]!=null)causes[cause]++;}
  return{n,c,rate:n?Math.round(c/n*100):0,bySubj,byTopic,causes};
}
function dueReviews(){const now=Date.now();return Object.keys(state.review).filter(k=>state.review[k].due<=now&&qOf(k));}
function checkBadges(){
  const m=mastery();const tried=new Set(Object.keys(state.history).map(k=>k.split(":")[0])).size;
  const defs=[
    ["first10",L("初試啼聲：答滿 10 題","初试啼声：答满 10 题","First steps: 10 answered"),m.n>=10],
    ["fifty",L("漸入佳境：答滿 50 題","渐入佳境：答满 50 题","Warming up: 50 answered"),m.n>=50],
    ["hundred",L("百題達人：答滿 100 題","百题达人：答满 100 题","100 questions answered"),m.n>=100],
    ["fivehundred",L("五百題里程碑","五百题里程碑","500 questions milestone"),m.n>=500],
    ["explorer",L("多科探索：試過 5 科","多科探索：试过 5 科","Explorer: tried 5 subjects"),tried>=5],
    ["daily3",L("每日一題連續 3 日","每日一题连续 3 日","Daily question 3-day streak"),(state.daily.streak||0)>=3],
    ["sharp",L("眼明手快：正確率達 80%（最少 20 題）","眼明手快：正确率达 80%（最少 20 题）","Sharp: 80% accuracy (20+ answered)"),m.n>=20&&m.rate>=80]
  ];
  let changed=false;
  for(const[id,label,ok]of defs)if(ok&&!state.badges[id]){state.badges[id]={label,at:Date.now()};changed=true;}
  if(changed)save();
  return defs;
}

/* ---------- recordAnswer wrapper: history, spaced review, badges ---------- */
const _recordAnswer=recordAnswer;
recordAnswer=function(key,correct){
  _recordAnswer(key,correct);
  const h=state.history[key]||{n:0,c:0,last:0};
  h.n++;if(correct)h.c++;h.last=Date.now();state.history[key]=h;
  if(!correct){
    state.wrongMeta[key]=state.wrongMeta[key]||{cause:null};
    state.review[key]={stage:0,due:Date.now()+86400000};
  }else if(state.review[key]){
    const r=state.review[key];
    if(r.stage===0){r.stage=1;r.due=Date.now()+3*86400000;}
    else if(r.stage===1){r.stage=2;r.due=Date.now()+7*86400000;}
    else delete state.review[key];
  }
  save();checkBadges();
};

/* ---------- Home: daily question + plan countdown ---------- */
function dailyKey(){
  const keys=allKeys();if(!keys.length)return null;
  const d=todayStr();let hash=0;for(const ch of d)hash=(hash*31+ch.charCodeAt(0))>>>0;
  return keys[hash%keys.length];
}
function renderDaily(){
  const box=$("dailyBox");if(!box)return;
  const key=dailyKey();if(!key){box.innerHTML="";return;}
  const q=qOf(key),s=subjOf(key);
  const done=state.daily.date===todayStr()&&state.daily.done;
  box.innerHTML=`<div class="card daily"><h2>${L("每日一題","每日一题","Daily question")} <span class="meta"><span>${L("連續","连续","Streak")} ${state.daily.streak||0} ${L("日","日","days")}</span></span></h2>
    <div class="meta"><span>${esc(state.lang==="en"?s.nameEn:s.name)}</span><span>${esc(q.topic||"")}</span></div>
    <p class="qtext">${esc(q.q)}</p>
    <div class="options">${q.options.map((o,i)=>`<button type="button" class="opt" data-daily="${i}" ${done?"disabled":""}><span class="key">${"ABCD"[i]}</span>${esc(o)}</button>`).join("")}</div>
    <div id="dailyResult">${done?`<p class="note">${L("今日已完成，明日再嚟！","今日已完成，明日再来！","Done for today — see you tomorrow!")}</p>`:""}</div></div>`;
  box.querySelectorAll("[data-daily]").forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.daily);const ok=i===q.answer;
    recordAnswer(key,ok);
    const y=new Date(Date.now()-86400000);
    state.daily.streak=(state.daily.lastDone===todayStr(y))?(state.daily.streak||0)+1:1;
    state.daily.date=todayStr();state.daily.key=key;state.daily.done=true;state.daily.lastDone=todayStr();
    save();checkBadges();
    $("dailyResult").innerHTML=`<div class="explain"><strong class="${ok?"good":"bad"}">${ok?L("答啱喇！","答对了！","Correct!"):L("未啱，睇下解析","未对，看下解析","Not quite — see the explanation")}</strong>
      <p>${L("正確答案","正确答案","Correct answer")}：${"ABCD"[q.answer]}. ${esc(q.options[q.answer])}</p><p>${esc(q.explain)}</p></div>`;
    box.querySelectorAll("[data-daily]").forEach(x=>x.disabled=true);
    renderWrong();
  });
}
function planInfo(){
  if(!state.plan.date)return null;
  const days=Math.ceil((new Date(state.plan.date+"T00:00:00")-new Date(todayStr()+"T00:00:00"))/86400000);
  const s=state.plan.subject?subjectById(state.plan.subject):null;
  let remain=0,total=0;
  if(s){total=s.questions.length;remain=s.questions.filter((q,i)=>!state.answers[qKey(s.id,i)]).length;}
  const perDay=days>0?Math.max(1,Math.ceil(remain/Math.max(1,days))):remain;
  return{days,s,remain,total,perDay};
}
const _renderHome=renderHome;
renderHome=function(){
  _renderHome();
  renderDaily();
  const p=planInfo();const box=$("continueBox");
  if(p&&box){
    const name=p.s?(state.lang==="en"?p.s.nameEn:p.s.name):"";
    box.insertAdjacentHTML("afterbegin",`<div class="continue"><div><strong>${L("考試倒數","考试倒数","Exam countdown")}</strong>
      <div>${esc(name)} · ${p.days>0?L("仲有","还有","")+" "+p.days+" "+L("日","天","days to go"):p.days===0?L("今日考試，加油！","今日考试，加油！","Exam today — good luck!"):L("考試日期已過，可喺溫習室更新計劃","考试日期已过，可在温习室更新计划","Exam date passed — update your plan in the study room")}</div>
      ${p.s&&p.days>0?`<div class="note">${L("未答","未答","Unanswered")} ${p.remain}/${p.total} · ${L("建議每日約","建议每日约","Suggested daily")} ${p.perDay} ${L("題","题","questions")}</div>`:""}</div></div>`);
  }
};

/* ---------- Study room: plan, diagnosis, mastery, syllabus, tools, AI, badges ---------- */
function subjectOptions(sel){
  return DATA.subjects.map(s=>`<option value="${esc(s.id)}" ${sel===s.id?"selected":""}>${esc(state.lang==="en"?s.nameEn:s.name)}（${s.questions.length}）</option>`).join("");
}
function renderPlan(){
  const box=$("planBox");if(!box)return;
  const p=planInfo();
  box.innerHTML=`<div class="card"><h2>${L("個人溫習計劃","个人温习计划","Personal study plan")}</h2>
    <label class="field"><span>${L("目標科目","目标科目","Target subject")}</span><select id="planSubject">${subjectOptions(state.plan.subject||(DATA.subjects[0]&&DATA.subjects[0].id))}</select></label>
    <label class="field"><span>${L("考試日期","考试日期","Exam date")}</span><input type="date" id="planDate" value="${esc(state.plan.date||"")}"></label>
    <label class="field"><span>${L("提早幾日提醒","提早几日提醒","Remind days before")}</span><select id="remindDays">${[1,3,7,14,30].map(d=>`<option value="${d}" ${state.remindDays===d?"selected":""}>${d} ${L("日","天","days")}</option>`).join("")}</select></label>
    <div class="rowbtns"><button type="button" class="primary" id="planSave">${L("保存計劃","保存计划","Save plan")}</button>
    <button type="button" id="diagBtn">${L("程度診斷（10 題）","程度诊断（10 题）","Diagnosis (10 questions)")}</button>
    <button type="button" id="notifyBtn">${L("開啟裝置提醒","开启装置提醒","Enable device reminder")}</button></div>
    ${p?`<p class="note">${p.days>0?L("距離考試仲有","距离考试还有","")+" "+p.days+" "+L("日","天","days to the exam"):L("考試日期已到或已過","考试日期已到或已过","Exam date is today or past")}${p.s?" · "+L("建議每日約","建议每日约","Suggested daily")+" "+p.perDay+" "+L("題","题","questions"):""}</p>`:`<p class="note">${L("入考試日期，自動倒數並建議每日一小步任務量。日期只存你部裝置。","入考试日期，自动倒数并建议每日一小步任务量。日期只存你部装置。","Enter your exam date for a countdown and a suggested daily amount. Stored only on this device.")}</p>`}
    </div>`;
  $("planSave").onclick=()=>{
    state.plan.subject=$("planSubject").value;state.plan.date=$("planDate").value||null;
    state.remindDays=Number($("remindDays").value);save();renderAll();
    alert(L("計劃已保存","计划已保存","Plan saved"));
  };
  $("diagBtn").onclick=()=>startDiagnosis($("planSubject").value);
  $("notifyBtn").onclick=async()=>{
    if(!("Notification"in window)){alert(L("此裝置／瀏覽器唔支援通知，計劃倒數會喺首頁顯示。","此装置／浏览器不支持通知，计划倒数会在首页显示。","Notifications are not supported here; the countdown shows on the home page."));return;}
    const perm=await Notification.requestPermission();
    if(perm==="granted"){
      const p2=planInfo();
      new Notification("ExamPass HK",{body:p2&&p2.days>=0?L("距離考試仲有 ","距离考试还有 ","")+p2.days+L(" 日，今日一小步！"," 天，今日一小步！"," days to your exam — one small step today!"):L("記得今日溫習一小步！","记得今日温习一小步！","Remember today's small study step!")});
    }else alert(L("未開啟通知權限，倒數仍會喺首頁顯示。","未开启通知权限，倒数仍会在首页显示。","Notification permission not granted; the countdown still shows on the home page."));
  };
}
function startDiagnosis(sid){
  const s=subjectById(sid);if(!s)return;
  const byTopic={};s.questions.forEach((q,i)=>{(byTopic[q.topic]=byTopic[q.topic]||[]).push(i);});
  const picked=[];const topics=Object.keys(byTopic);
  let round=0;
  while(picked.length<Math.min(10,s.questions.length)&&round<20){
    for(const tp of topics){const arr=byTopic[tp];if(arr[round]!=null&&picked.length<10)picked.push(arr[round]);}
    round++;
  }
  startQuiz(sid,"practice",picked.map(i=>qKey(sid,i)));
  quiz.kind="diagnosis";quiz.title=L("程度診斷","程度诊断","Diagnosis")+" · "+(state.lang==="en"?s.nameEn:s.name);
  renderQuiz();
}
function renderMastery(){
  const box=$("masteryBox");if(!box)return;
  const m=mastery();const due=dueReviews();
  const rows=Object.entries(m.bySubj).map(([sid,v])=>{const s=subjectById(sid);if(!s)return"";const p=Math.round(v.c/v.n*100);
    return `<div class="weakbar"><span>${esc(state.lang==="en"?s.nameEn:s.name)}</span><div class="bar"><div style="width:${p}%"></div></div><span>${p}% (${v.c}/${v.n})</span></div>`;}).join("");
  box.innerHTML=`<div class="card"><h2>${L("掌握度儀表","掌握度仪表","Mastery dashboard")}</h2>
    ${m.n?`<p><strong>${L("整體正確率","整体正确率","Overall accuracy")} ${m.rate}%</strong>（${m.c}/${m.n}）</p>${rows}
    <p class="note">${L("錯因分類","错因分类","Error causes")}：${L("概念未熟","概念未熟","Concept gap")} ${m.causes.concept} · ${L("睇漏條件","看漏条件","Missed condition")} ${m.causes.careless} · ${L("計算出錯","计算出错","Calculation")} ${m.causes.calc}（${L("答錯後喺解析下方揀錯因","答错后在解析下方选错因","tag causes under explanations after a wrong answer")}）</p>`
    :`<p class="note">${L("未有作答紀錄。做幾題練習後，呢度會顯示掌握度同弱項。","未有作答纪录。做几题练习后，这里会显示掌握度和弱项。","No answers yet. Practise a few questions to see mastery and weak spots.")}</p>`}
    <p>${L("間隔重溫到期","间隔重温到期","Spaced reviews due")}：<strong>${due.length}</strong> ${L("題（答錯後 1／3／7 日重溫）","题（答错后 1／3／7 日重温）","questions (review 1/3/7 days after a mistake)")}</p>
    <button type="button" class="primary" id="dueBtn" ${due.length?"":"disabled"}>${L("開始到期重溫","开始到期重温","Start due reviews")}</button></div>`;
  const b=$("dueBtn");if(b)b.onclick=()=>{const d=dueReviews();if(d.length)startQuiz(null,"practice",d.slice(0,20));};
}
function renderSyllabus(){
  const box=$("syllabusBox");if(!box)return;
  const rows=DATA.subjects.map(s=>`<tr><td>${esc(state.lang==="en"?s.nameEn:s.name)}</td><td>${esc(s.org||"")}</td><td>${esc((s.topics||[]).join("、"))}</td><td>${s.questions.length}</td></tr>`).join("");
  box.innerHTML=`<div class="card"><h2>${L("考綱範疇對照表","考纲范畴对照表","Syllabus topic map")}</h2>
    <p class="note">${L("核實日期：2026-12-26（主辦機構名稱同範疇分類）；詳細考綱、題數、時限同合格要求未逐科寫死，一律以主辦機構最新公布為準。","核实日期：2026-12-26（主办机构名称和范畴分类）；详细考纲、题数、时限和合格要求未逐科写死，一律以主办机构最新公布为准。","Verified 2026-12-26 (organiser names and topic categories). Detailed syllabuses, question counts, time limits and pass requirements are not hard-coded — always follow the organiser's latest announcement.")}</p>
    <div class="tablewrap"><table class="syllabus"><thead><tr><th>${L("科目","科目","Subject")}</th><th>${L("主辦機構","主办机构","Organiser")}</th><th>${L("練習範疇","练习范畴","Practice topics")}</th><th>${L("題數","题数","Qs")}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function signSvg(kind){
  const base='width="72" height="72" viewBox="0 0 72 72" role="img"';
  if(kind==="stop")return `<svg ${base} aria-label="STOP"><polygon points="22,4 50,4 68,22 68,50 50,68 22,68 4,50 4,22" fill="#c1272d" stroke="#fff" stroke-width="3"/><text x="36" y="42" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">STOP</text></svg>`;
  if(kind==="giveway")return `<svg ${base} aria-label="Give way"><polygon points="36,64 6,12 66,12" fill="#fff" stroke="#c1272d" stroke-width="7" stroke-linejoin="round"/></svg>`;
  if(kind==="noentry")return `<svg ${base} aria-label="No entry"><circle cx="36" cy="36" r="30" fill="#c1272d"/><rect x="14" y="30" width="44" height="12" fill="#fff"/></svg>`;
  if(kind==="crossing")return `<svg ${base} aria-label="Pedestrian crossing"><rect x="6" y="6" width="60" height="60" rx="8" fill="#1450a0"/><polygon points="36,14 58,52 14,52" fill="#fff"/><circle cx="36" cy="30" r="4" fill="#17323a"/><path d="M36 35 L32 44 M36 35 L41 42 M32 44 L28 52 M32 44 L38 50" stroke="#17323a" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`;
  if(kind==="nopark")return `<svg ${base} aria-label="No parking"><circle cx="36" cy="36" r="29" fill="#1450a0" stroke="#c1272d" stroke-width="7"/><line x1="16" y1="56" x2="56" y2="16" stroke="#c1272d" stroke-width="7"/></svg>`;
  return `<svg ${base} aria-label="School zone"><polygon points="36,6 66,60 6,60" fill="#f7c948" stroke="#17323a" stroke-width="4" stroke-linejoin="round"/><text x="36" y="50" text-anchor="middle" font-size="22" font-weight="800" fill="#17323a">!</text></svg>`;
}
function renderTools(){
  const box=$("toolsBox");if(!box)return;
  const signs=[["stop",L("停車","停车","Stop"),L("必須停定，確認安全先再行。","必须停定，确认安全才再行。","Come to a complete stop; proceed only when safe.")],
    ["giveway",L("讓路","让路","Give way"),L("讓優先道路車輛同行人先行。","让优先道路车辆和行人先行。","Let traffic and pedestrians with priority go first.")],
    ["noentry",L("不准駛入","不准驶入","No entry"),L("前方路段禁止車輛進入。","前方路段禁止车辆进入。","Vehicles must not enter the road ahead.")],
    ["crossing",L("行人過路處","行人过路处","Pedestrian crossing"),L("減速留意行人，準備停車禮讓。","减速留意行人，准备停车礼让。","Slow down, watch for pedestrians, be ready to stop.")],
    ["nopark",L("不准泊車","不准泊车","No parking"),L("該處不可停泊車輛。","该处不可停泊车辆。","Parking is prohibited here.")],
    ["school",L("小心學童／危險警告","小心学童／危险警告","Warning"),L("前方有危險或學童出沒，減速提高警覺。","前方有危险或学童出没，减速提高警觉。","Hazard or schoolchildren ahead — slow down and stay alert.")]];
  box.innerHTML=`<div class="card"><h2>${L("實用工具","实用工具","Practical tools")}</h2>
    <h3>${L("交通標誌圖解（原創繪製）","交通标志图解（原创绘制）","Traffic signs (original drawings)")}</h3>
    <div class="signs">${signs.map(([k,n,d])=>`<figure>${signSvg(k)}<figcaption><strong>${esc(n)}</strong><span>${esc(d)}</span></figcaption></figure>`).join("")}</div>
    <p class="note">${L("圖解只作概念溫習，實際標誌樣式同規例以運輸署公布為準。","图解只作概念温习，实际标志样式和规例以运输署公布为准。","Concept revision only; actual sign designs and rules follow the Transport Department.")}</p>
    <h3>${L("強積金供款概念計算機","强积金供款概念计算器","MPF contribution concept calculator")}</h3>
    <label class="field"><span>${L("每月有關入息（HK$）","每月有关入息（HK$）","Monthly relevant income (HK$)")}</span><input type="number" id="mpfIncome" min="0" inputmode="decimal" placeholder="20000"></label>
    <button type="button" id="mpfBtn">${L("估算供款","估算供款","Estimate")}</button>
    <p id="mpfOut" class="note">${L("一般概念：僱員同僱主各按有關入息 5% 供款，並受最低／最高有關入息水平限制；實際金額、入息上下限同豁免以積金局最新公布為準，呢度只作概念估算，唔係官方計算。","一般概念：雇员和雇主各按有关入息 5% 供款，并受最低／最高有关入息水平限制；实际金额、入息上下限和豁免以积金局最新公布为准，这里只作概念估算，不是官方计算。","General concept: employee and employer each contribute 5% of relevant income, subject to minimum/maximum relevant income levels. Actual amounts and limits follow the MPFA's latest announcement; this is a concept estimate, not an official calculation.")}</p>
    <h3>${L("印花稅／報名日期","印花税／报名日期","Stamp duty / registration dates")}</h3>
    <p class="note">${L("印花稅稅率同各考試報名日期經常調整，未核實官方最新數字前唔出數字版計算機，避免誤導；請去稅務局同各主辦機構官網查最新公布。報名提醒可用上面嘅個人溫習計劃倒數加裝置提醒。","印花税税率和各考试报名日期经常调整，未核实官方最新数字前不出数字版计算器，避免误导；请去税务局和各主办机构官网查最新公布。报名提醒可用上面的个人温习计划倒数加装置提醒。","Stamp duty rates and registration dates change often. To avoid misleading figures, no numeric calculator is offered until verified against official sources — check the Inland Revenue Department and each organiser. Use the study-plan countdown and device reminder above for registration reminders.")}</p></div>`;
  $("mpfBtn").onclick=()=>{
    const v=Number($("mpfIncome").value);
    if(!v||v<=0){$("mpfOut").textContent=L("請先輸入每月有關入息。","请先输入每月有关入息。","Please enter monthly relevant income first.");return;}
    const employer=Math.min(1500,Math.round(v*0.05));
    const employee=v<7100?0:Math.min(1500,Math.round(v*0.05));
    $("mpfOut").textContent=L("按積金局公式估算（2026-12-26 核實 mpfa.org.hk）：僱員 HK$","按积金局公式估算（2026-12-26 核实 mpfa.org.hk）：雇员 HK$","MPFA formula estimate (verified 2026-12-26, mpfa.org.hk): employee HK$")+employee+L("、僱主 HK$","、雇主 HK$"," , employer HK$")+employer+L("，合共 HK$","，合共 HK$"," , total HK$")+(employee+employer)+L("／月。月薪僱員最低／最高有關入息水平 HK$7,100／HK$30,000，雙方供款上限各 HK$1,500；免供款期、非月薪同自僱安排另有規定，實際以積金局最新公布為準。","／月。月薪雇员最低／最高有关入息水平 HK$7,100／HK$30,000，双方供款上限各 HK$1,500；免供款期、非月薪和自雇安排另有规定，实际以积金局最新公布为准。","/month. Monthly-paid minimum/maximum relevant income HK$7,100/HK$30,000, cap HK$1,500 each; contribution holidays and non-monthly/self-employed rules differ — MPFA's latest announcement prevails.");
  };
}
function localAnalysis(){
  const m=mastery();const due=dueReviews();
  const weak=Object.entries(m.byTopic).filter(([,v])=>v.n>=2).sort((a,b)=>(a[1].c/a[1].n)-(b[1].c/b[1].n)).slice(0,3);
  const p=planInfo();
  let txt=L("本機分析（唔使 Key、唔上傳）：\n","本机分析（不用 Key、不上载）：\n","Local analysis (no key, nothing uploaded):\n");
  txt+=m.n?L("整體正確率 ","整体正确率 ","Overall accuracy ")+m.rate+"%（"+m.c+"/"+m.n+"）。\n":L("未有作答紀錄，先做一科練習。\n","未有作答纪录，先做一科练习。\n","No answers yet — start with one subject.\n");
  if(weak.length)txt+=L("最弱範疇：","最弱范畴：","Weakest topics: ")+weak.map(([k,v])=>k+" "+Math.round(v.c/v.n*100)+"%").join("、")+"。\n";
  txt+=L("錯因：概念未熟 ","错因：概念未熟 ","Causes: concept gap ")+m.causes.concept+L("、睇漏條件 ","、看漏条件 ",", missed condition ")+m.causes.careless+L("、計算出錯 ","、计算出错 ",", calculation ")+m.causes.calc+"。\n";
  txt+=L("到期間隔重溫：","到期间隔重温：","Spaced reviews due: ")+due.length+L(" 題。\n"," 题。\n"," questions.\n");
  if(p&&p.days>0)txt+=L("距離考試 ","距离考试 ","")+p.days+L(" 日，建議每日約 "," 天，建议每日约 "," days to the exam; suggested daily ")+p.perDay+L(" 題。"," 题。"," questions.");
  return txt;
}
function renderAI(){
  const box=$("aiBox");if(!box)return;
  const ai=aiStore();
  box.innerHTML=`<div class="card"><h2>${L("AI 教練（自帶 Key）","AI 教练（自带 Key）","AI coach (bring your own key)")}</h2>
    <p class="note">${L("私隱優先：建議先用本地 Ollama／LM Studio（資料唔離開你部機）；雲端服務先揀免費唔綁卡方案，費用由你自付。Key 只存你部裝置，絕不上傳本站伺服器（本站冇伺服器），匯出進度會剔除 Key。無 Key 都可用本機分析。","私隐优先：建议先用本地 Ollama／LM Studio（资料不离开你部机）；云端服务先选免费不绑卡方案，费用由你自付。Key 只存你部装置，绝不上载本站服务器（本站没有服务器），汇出进度会剔除 Key。无 Key 都可用本机分析。","Privacy first: prefer local Ollama / LM Studio (data stays on your machine). For cloud services choose free no-card options first; costs are yours. Keys stay on this device only and are excluded from progress exports. Local analysis works without any key.")}</p>
    <label class="field"><span>${L("服務類型","服务类型","Service")}</span><select id="aiProvider">
      <option value="local" ${ai.provider==="local"?"selected":""}>${L("本地 Ollama／LM Studio（私隱優先）","本地 Ollama／LM Studio（私隐优先）","Local Ollama / LM Studio (privacy first)")}</option>
      <option value="cloud" ${ai.provider==="cloud"?"selected":""}>${L("雲端 OpenAI 相容 API（自帶 Key）","云端 OpenAI 相容 API（自带 Key）","Cloud OpenAI-compatible API (your key)")}</option></select></label>
    <label class="field"><span>API Base URL</span><input id="aiBase" value="${esc(ai.base)}" placeholder="http://localhost:11434/v1"></label>
    <label class="field"><span>${L("模型名稱","模型名称","Model")}</span><input id="aiModel" value="${esc(ai.model)}" placeholder="llama3.1 / gpt-4o-mini"></label>
    <div id="aiKeys">${ai.keys.map((k,i)=>`<div class="rowbtns"><span class="meta"><span>${esc(k.name||("Key "+(i+1)))} ····${esc(String(k.key).slice(-4))}</span></span><button type="button" data-delkey="${i}">${L("刪除","删除","Delete")}</button></div>`).join("")}</div>
    ${ai.keys.length<5?`<label class="field"><span>${L("新增 Key 名稱","新增 Key 名称","New key name")}</span><input id="aiKeyName" placeholder="Groq / OpenRouter"></label>
    <label class="field"><span>API Key</span><input id="aiKeyVal" type="password" autocomplete="off" placeholder="sk-…"></label>
    <button type="button" id="aiAddKey">${L("加入 Key（最多 5 個）","加入 Key（最多 5 个）","Add key (max 5)")}</button>`:`<p class="note">${L("已達 5 個 Key 上限。","已达 5 个 Key 上限。","5-key limit reached.")}</p>`}
    <label class="field"><span>${L("問教練","问教练","Ask the coach")}</span><textarea id="aiQ" rows="3" placeholder="${L("例如：點樣改善我最弱嘅範疇？","例如：怎样改善我最弱的范畴？","e.g. How do I improve my weakest topic?")}"></textarea></label>
    <div class="rowbtns"><button type="button" class="primary" id="aiAsk">${L("預覽並傳送","预览并传送","Preview & send")}</button>
    <button type="button" id="aiLocal">${L("本機分析（唔使 Key）","本机分析（不用 Key）","Local analysis (no key)")}</button></div>
    <pre id="aiOut" class="aiout" aria-live="polite"></pre></div>`;
  const saveCfg=()=>{const a=aiStore();a.provider=$("aiProvider").value;a.base=$("aiBase").value.trim();a.model=$("aiModel").value.trim();aiSave(a);};
  ["aiProvider","aiBase","aiModel"].forEach(id=>$(id).onchange=saveCfg);
  box.querySelectorAll("[data-delkey]").forEach(b=>b.onclick=()=>{const a=aiStore();a.keys.splice(Number(b.dataset.delkey),1);aiSave(a);renderAI();});
  const add=$("aiAddKey");
  if(add)add.onclick=()=>{
    const v=$("aiKeyVal").value.trim();if(!v){alert(L("請先輸入 Key","请先输入 Key","Enter a key first"));return;}
    const a=aiStore();if(a.keys.length>=5)return;
    a.keys.push({name:$("aiKeyName").value.trim()||("Key "+(a.keys.length+1)),key:v});aiSave(a);renderAI();
  };
  $("aiLocal").onclick=()=>{$("aiOut").textContent=localAnalysis();};
  $("aiAsk").onclick=async()=>{
    saveCfg();const a=aiStore();
    const question=$("aiQ").value.trim()||L("按我嘅弱項俾溫習建議","按我的弱项给温习建议","Give study advice based on my weak spots");
    const context=localAnalysis();
    const payload={model:a.model||"llama3.1",messages:[
      {role:"system",content:"You are a Hong Kong exam study coach. Reply in Traditional Chinese (Hong Kong wording) unless the user writes English. Be concise, encouraging, never claim official exam content."},
      {role:"user",content:context+"\n\n"+question}]};
    const preview=JSON.stringify({url:a.base.replace(/\/$/,"")+"/chat/completions",model:payload.model,messages:payload.messages},null,2);
    if(!confirm(L("傳送前預覽（Key 唔會顯示）：\n\n","传送前预览（Key 不会显示）：\n\n","Preview before sending (key not shown):\n\n")+preview+"\n\n"+L("確定傳送去你設定嘅服務？","确定传送去你设定的服务？","Send to your configured service?")))return;
    $("aiOut").textContent=L("傳送中…","传送中…","Sending…");
    try{
      const headers={"Content-Type":"application/json"};
      if(a.keys.length)headers["Authorization"]="Bearer "+a.keys[0].key;
      const r=await fetch(a.base.replace(/\/$/,"")+"/chat/completions",{method:"POST",headers,body:JSON.stringify(payload)});
      if(!r.ok)throw new Error("HTTP "+r.status);
      const j=await r.json();
      const text=j.choices&&j.choices[0]&&j.choices[0].message?j.choices[0].message.content:"";
      $("aiOut").textContent=text||L("服務冇回覆內容，已改用本機分析：\n","服务没有回复内容，已改用本机分析：\n","Empty reply — local analysis instead:\n")+localAnalysis();
    }catch(e){
      $("aiOut").textContent=L("連唔到 AI 服務（可能未開本地模型、Key 額度用完或網絡問題），已降級本機分析，唔會彈付費升級：\n","连不到 AI 服务（可能未开本地模型、Key 额度用完或网络问题），已降级本机分析，不会弹付费升级：\n","Could not reach the AI service (local model off, quota used up, or network). Downgraded to local analysis — no paid-upgrade prompt:\n")+localAnalysis();
    }
  };
}
function renderBadges(){
  const box=$("badgeBox");if(!box)return;
  const defs=checkBadges();
  box.innerHTML=`<div class="card"><h2>${L("成就徽章","成就徽章","Achievement badges")}</h2>
    <p class="note">${L("徽章只升不跌，慢慢嚟，唔使同人比較。","徽章只升不跌，慢慢来，不用和人比较。","Badges only ever go up — take your time, no comparisons.")}</p>
    <div class="badges">${defs.map(([id,label])=>`<span class="badge ${state.badges[id]?"earned":""}">${state.badges[id]?"★":"☆"} ${esc(label)}</span>`).join("")}</div>
    <div class="rowbtns"><button type="button" id="shareBtn">${L("分享成績卡","分享成绩卡","Share result card")}</button></div></div>`;
  $("shareBtn").onclick=shareCard;
}
async function shareCard(){
  const m=mastery();
  const cv=document.createElement("canvas");cv.width=1080;cv.height=1080;
  const ctx=cv.getContext("2d");
  ctx.fillStyle="#0b5563";ctx.fillRect(0,0,1080,1080);
  ctx.fillStyle="#e8a13a";ctx.fillRect(0,880,1080,200);
  ctx.fillStyle="#fff";ctx.font="800 84px sans-serif";ctx.fillText("考牌通 ExamPass HK",70,170);
  ctx.font="600 52px sans-serif";
  ctx.fillText(L("已答題目","已答题目","Answered")+"："+m.n,70,330);
  ctx.fillText(L("整體正確率","整体正确率","Accuracy")+"："+(m.n?m.rate+"%":"—"),70,440);
  ctx.fillText(L("每日一題連續","每日一题连续","Daily streak")+"："+(state.daily.streak||0)+" "+L("日","天","days"),70,550);
  ctx.fillText(L("成就徽章","成就徽章","Badges")+"："+Object.keys(state.badges).length,70,660);
  ctx.fillStyle="#3a2400";ctx.font="700 46px sans-serif";
  ctx.fillText("matthewksc1219.github.io/exampass-hk",70,980);
  const blob=await new Promise(r=>cv.toBlob(r,"image/png"));
  const file=new File([blob],"exampass-card.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:"ExamPass HK"});return;}catch(e){}
  }
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="exampass-card.png";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
const _renderStudy=renderStudy;
renderStudy=function(){
  _renderStudy();
  renderPlan();renderMastery();renderSyllabus();renderTools();renderAI();renderBadges();
};

/* ---------- Subjects: chapter practice (advanced) + full mock ---------- */
const _subjectCard=subjectCard;
subjectCard=function(s){
  let html=_subjectCard(s);
  const topics=[...new Set(s.questions.map(q=>q.topic).filter(Boolean))];
  const extra=`<div class="actions"><button type="button" data-fullmock="${esc(s.id)}">${L("全真模擬","全真模拟","Full mock")}</button></div>
    ${state.mode==="advanced"?`<div class="chips">${topics.map(tp=>`<button type="button" class="chip" data-chapter="${esc(s.id)}" data-topic="${esc(tp)}">${esc(tp)}</button>`).join("")}</div>`:""}`;
  return html.replace(/<\/article>$/,extra+"</article>");
};
const _bindSubjectButtons=bindSubjectButtons;
bindSubjectButtons=function(root){
  _bindSubjectButtons(root);
  root.querySelectorAll("[data-fullmock]").forEach(b=>b.onclick=()=>startFullMock(b.dataset.fullmock));
  root.querySelectorAll("[data-chapter]").forEach(b=>b.onclick=()=>{
    const s=subjectById(b.dataset.chapter);
    const keys=s.questions.map((q,i)=>q.topic===b.dataset.topic?qKey(s.id,i):null).filter(Boolean);
    startQuiz(s.id,"practice",keys);
    quiz.title=(state.lang==="en"?s.nameEn:s.name)+" · "+b.dataset.topic;renderQuiz();
  });
};
function startFullMock(sid){
  const s=subjectById(sid);if(!s)return;
  const n=Math.min(25,s.questions.length);
  const items=shuffle(s.questions.map((q,i)=>({sid,idx:i}))).slice(0,n);
  quiz={mode:"mock",kind:"fullmock",items,pos:0,answers:{},revealed:{},flags:{},
    title:L("全真模擬（練習版）","全真模拟（练习版）","Full mock (practice)")+" · "+(state.lang==="en"?s.nameEn:s.name),
    timer:null,seconds:n*60,submitted:false};
  state.lastSubject=sid;save();
  showView("quiz");startTimer();renderQuiz();
}

/* ---------- Quiz enhancements: flag, navigator, cause tags, read explanation ---------- */
const _renderQuiz=renderQuiz;
renderQuiz=function(){
  _renderQuiz();
  if(!quiz||quiz.submitted)return;
  const item=quiz.items[quiz.pos];if(!item)return;
  const s=subjectById(item.sid);const q=s.questions[item.idx];const key=qKey(item.sid,item.idx);
  const actions=document.querySelector(".quiz-actions");
  if(actions){
    const diff=q.difficulty?`<span class="meta"><span>${L("難度","难度","Level")} ${"★".repeat(q.difficulty)}${q.scenario?" · "+L("情境題","情境题","Scenario"):""}</span></span>`:"";
    actions.insertAdjacentHTML("beforebegin",diff);
    if(quiz.mode==="mock"){
      quiz.flags=quiz.flags||{};
      const fb=document.createElement("button");fb.type="button";
      fb.textContent=quiz.flags[key]?L("⚑ 已標記","⚑ 已标记","⚑ Flagged"):L("⚐ 標記回顧","⚐ 标记回顾","⚐ Flag for review");
      fb.onclick=()=>{quiz.flags[key]=!quiz.flags[key];renderQuiz();};
      actions.appendChild(fb);
      const nav=document.createElement("div");nav.className="qnav";
      nav.innerHTML=quiz.items.map((it,i)=>{
        const k=qKey(it.sid,it.idx);
        const cls=["qchip",i===quiz.pos?"cur":"",quiz.answers[k]!=null?"done":"",quiz.flags[k]?"flag":""].join(" ");
        return `<button type="button" class="${cls}" data-jump="${i}" aria-label="${i+1}">${i+1}</button>`;
      }).join("");
      actions.after(nav);
      nav.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{quiz.pos=Number(b.dataset.jump);renderQuiz();});
      const note=document.createElement("p");note.className="note";
      note.textContent=L("練習模擬：題數同時限係本站練習設定，唔係官方考試規格；官方題數、時限同合格要求以主辦機構公布為準。","练习模拟：题数和时限是本站练习设定，不是官方考试规格；官方题数、时限和合格要求以主办机构公布为准。","Practice mock: question count and time limit are this site's practice settings, not official exam specs. Official counts, limits and pass requirements follow the organiser.");
      nav.after(note);
    }
    if(quiz.mode==="practice"&&quiz.revealed[key]){
      const rb=document.createElement("button");rb.type="button";
      rb.textContent=L("朗讀解析","朗读解析","Read explanation");
      rb.onclick=()=>readAloud(q.explain);
      actions.appendChild(rb);
      if(quiz.answers[key]!==q.answer){
        const causeBox=document.createElement("div");causeBox.className="causebox";
        const cur=(state.wrongMeta[key]||{}).cause;
        causeBox.innerHTML=`<span>${L("錯因：","错因：","Cause: ")}</span>`+
          [["concept",L("概念未熟","概念未熟","Concept gap")],["careless",L("睇漏條件","看漏条件","Missed condition")],["calc",L("計算出錯","计算出错","Calculation")]]
          .map(([v,label])=>`<button type="button" class="chip ${cur===v?"sel":""}" data-cause="${v}">${label}</button>`).join("");
        actions.before(causeBox);
        causeBox.querySelectorAll("[data-cause]").forEach(b=>b.onclick=()=>{
          state.wrongMeta[key]=state.wrongMeta[key]||{};state.wrongMeta[key].cause=b.dataset.cause;save();renderQuiz();
        });
      }
    }
  }
};
/* Pre-submit checklist for mocks */
const _submitMock=submitMock;
submitMock=function(timeUp){
  if(quiz&&!timeUp&&!quiz.submitted){
    const un=quiz.items.filter(it=>quiz.answers[qKey(it.sid,it.idx)]==null).length;
    const fl=Object.values(quiz.flags||{}).filter(Boolean).length;
    const msg=L("交卷前檢查：\n未作答 ","交卷前检查：\n未作答 ","Pre-submit check:\nUnanswered ")+un+L(" 題\n已標記回顧 "," 题\n已标记回顾 ","\nFlagged for review ")+fl+L(" 題\n\n確定交卷？"," 题\n\n确定交卷？","\n\nSubmit now?");
    if(!confirm(msg))return;
  }
  _submitMock(timeUp);
  const actions=document.querySelector(".quiz-actions");
  if(actions){
    const pb=document.createElement("button");pb.type="button";
    pb.textContent=L("列印／存 PDF 成績報告同錯題紙","列印／存 PDF 成绩报告和错题纸","Print / save PDF report & wrong-question sheet");
    pb.onclick=()=>window.print();
    actions.appendChild(pb);
    const sb=document.createElement("button");sb.type="button";
    sb.textContent=L("分享成績卡","分享成绩卡","Share result card");
    sb.onclick=shareCard;
    actions.appendChild(sb);
  }
};
/* Diagnosis result breakdown */
const _finishPractice=finishPractice;
finishPractice=function(){
  const kind=quiz&&quiz.kind;const items=quiz?quiz.items.slice():[];const answers=quiz?Object.assign({},quiz.answers):{};
  _finishPractice();
  if(kind==="diagnosis"&&items.length){
    const byTopic={};
    for(const it of items){const s=subjectById(it.sid);const q=s.questions[it.idx];
      byTopic[q.topic]=byTopic[q.topic]||{n:0,c:0};byTopic[q.topic].n++;
      if(answers[qKey(it.sid,it.idx)]===q.answer)byTopic[q.topic].c++;}
    const rows=Object.entries(byTopic).sort((a,b)=>(a[1].c/a[1].n)-(b[1].c/b[1].n))
      .map(([k,v])=>{const p=Math.round(v.c/v.n*100);return `<div class="weakbar"><span>${esc(k)}</span><div class="bar"><div style="width:${p}%"></div></div><span>${p}% (${v.c}/${v.n})</span></div>`;}).join("");
    const card=document.querySelector(".qcard");
    if(card)card.insertAdjacentHTML("beforeend",`<h2>${L("診斷結果：各範疇掌握度","诊断结果：各范畴掌握度","Diagnosis: mastery by topic")}</h2>${rows}
      <p class="note">${L("建議：先溫最弱範疇（進階模式可按章節練習），再喺溫習室設定考試日期計劃，每日一小步。診斷只作溫習參考，唔代表官方合格機會。","建议：先温最弱范畴（进阶模式可按章节练习），再在温习室设定考试日期计划，每日一小步。诊断只作温习参考，不代表官方合格机会。","Tip: study the weakest topic first (chapter practice in advanced mode), then set an exam-date plan in the study room. This diagnosis is for study reference only, not an official pass prediction.")}</p>`);
  }
};

/* ---------- Settings: offline pack, export/import ---------- */
function renderDataTools(){
  const box=$("dataBox");if(!box)return;
  box.innerHTML=`<div class="card"><h2>${L("離線題包同進度備份","离线题包和进度备份","Offline pack & progress backup")}</h2>
    <div class="rowbtns">
      <button type="button" id="offlineBtn">${L("下載離線題包","下载离线题包","Download offline pack")}</button>
      <button type="button" id="exportBtn">${L("匯出進度","汇出进度","Export progress")}</button>
      <button type="button" id="importBtn">${L("匯入進度","汇入进度","Import progress")}</button>
      <input type="file" id="importFile" accept="application/json" hidden>
    </div>
    <p class="note">${L("離線題包會將題庫存入裝置快取並下載一份 JSON 備份；匯出進度唔包含 AI Key，可跨裝置匯入接續。匯入會覆蓋現有進度，請先匯出備份。","离线题包会将题库存入装置快取并下载一份 JSON 备份；汇出进度不包含 AI Key，可跨装置汇入接续。汇入会覆盖现有进度，请先汇出备份。","The offline pack caches the question bank on this device and downloads a JSON copy. Progress exports exclude AI keys and can be imported on another device. Importing overwrites current progress — export a backup first.")}</p>
    <p class="note" id="dataMsg" aria-live="polite"></p></div>`;
  $("offlineBtn").onclick=async()=>{
    try{
      if("caches"in window){const c=await caches.open("exampass-offline-pack");await c.addAll(["index.html","styles.css","app.js","features.js","questions.json","manifest.webmanifest"]);}
      const r=await fetch("questions.json");const blob=await r.blob();
      const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="exampass-questions.json";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      $("dataMsg").textContent=L("離線題包已存入裝置並下載備份。","离线题包已存入装置并下载备份。","Offline pack cached on this device and backup downloaded.");
    }catch(e){$("dataMsg").textContent=L("離線題包下載失敗，請檢查網絡後再試。","离线题包下载失败，请检查网络后再试。","Offline pack failed — check your network and retry.");}
  };
  $("exportBtn").onclick=()=>{
    const data={app:"exampass-hk",version:APP_VERSION,exportedAt:new Date().toISOString(),state};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="exampass-progress.json";a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  };
  $("importBtn").onclick=()=>$("importFile").click();
  $("importFile").onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{
      const j=JSON.parse(await f.text());
      if(j.app!=="exampass-hk"||!j.state)throw new Error("bad file");
      if(!confirm(L("匯入會覆蓋現有進度（唔影響 AI Key），確定？","汇入会覆盖现有进度（不影响 AI Key），确定？","Import overwrites current progress (AI keys unaffected). Continue?")))return;
      state=Object.assign(defaultState(),j.state);ensureState();save();applyI18n();
      $("dataMsg").textContent=L("進度已匯入。","进度已汇入。","Progress imported.");
    }catch(err){$("dataMsg").textContent=L("匯入失敗：檔案格式唔正確。","汇入失败：档案格式不正确。","Import failed: invalid file format.");}
    e.target.value="";
  };
}
const _renderAll=renderAll;
renderAll=function(){_renderAll();renderDataTools();};
