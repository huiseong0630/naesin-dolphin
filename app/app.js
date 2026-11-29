/* ===== 내신돌고래 ===== */
var APP_VER="2.4.0";
function icon(n,cls){return '<img class="ico '+(cls||"")+'" src="img/ic/'+n+'.png" alt="">';}
BANK.forEach(function(x){x.id=x.u+"|"+x.q+(x.p?"|"+x.p.slice(0,16):"");});
var SOON={};COURSES.forEach(function(c){if(c.soon)c.units.forEach(function(u){SOON[u.id]=1;});});
BANK=BANK.filter(function(x){return !SOON[x.u];});
var UNIT_OF={};COURSES.forEach(function(c){c.units.forEach(function(u){UNIT_OF[u.id]=c.id;});});
/* ---- 저장 ---- */
var KEY="hsk_v1",S;
function uuid(){return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==="x"?r:(r&3|8)).toString(16);});}
function load(){var raw=null;try{raw=(window.Store&&Store.get())||localStorage.getItem(KEY);}catch(e){}
 try{S=raw?JSON.parse(raw):null;}catch(e){S=null;}
 if(!S)S={xp:0,streak:0,last:"",hearts:5,hts:Date.now(),items:{},daily:{d:"",xp:0}};
 if(!S.course)S.course="hk";for(var ci=0;ci<COURSES.length;ci++)if(COURSES[ci].id===S.course&&COURSES[ci].soon)S.course="hk";if(!S.wk)S.wk={k:"",xp:0};if(S.sound===undefined)S.sound=true;
 if(S.acc===undefined)S.acc=null;if(S.freeze===undefined)S.freeze=0;if(S.streak===undefined)S.streak=0;if(S.xp===undefined)S.xp=0;if(S.gems===undefined)S.gems=0;if(!S.remind)S.remind={on:true,h:21};
 if(S.gems===undefined){S.gems=100;S.gemGift=1;}
 var cfg=window.LEAGUE_CFG||{};if(cfg.url&&!S.customSrv){S.surl=cfg.url;S.skey=cfg.key;}
 weekRoll();}
function save(){var s=JSON.stringify(S);try{if(window.Store)Store.set(s);else localStorage.setItem(KEY,s);}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function dayNum(s){var p=s.split("-");return Math.floor(new Date(+p[0],p[1]-1,+p[2]).getTime()/864e5);}
function weekKey(){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+3-((d.getDay()+6)%7));var w1=new Date(d.getFullYear(),0,4);
 var wn=1+Math.round(((d-w1)/864e5-3+((w1.getDay()+6)%7))/7);return d.getFullYear()+"-W"+(wn<10?"0":"")+wn;}
function weekRoll(){var k=weekKey();if(S.wk.k!==k){S.wk={k:k,xp:0};}}
function regen(){var per=30*60*1000;if(S.hearts>=5){S.hts=Date.now();return;}var n=Math.floor((Date.now()-S.hts)/per);if(n>0){S.hearts=Math.min(5,S.hearts+n);S.hts+=n*per;if(S.hearts>=5)S.hts=Date.now();}}
var IV=[0,1,3,7,14,30];
function rec(id){return S.items[id]||(S.items[id]={b:0,due:0,w:0,seen:0});}
function dueNow(id){var r=S.items[id];return !r||r.due<=dayNum(today());}
/* ---- 소리 ---- */
var SND={};["correct","wrong","complete"].forEach(function(n){try{SND[n]=new Audio("sounds/"+n+(window.Store?".ogg":".mp3"));SND[n].preload="auto";}catch(e){}});
function play(n){if(!S.sound||!SND[n])return;try{SND[n].currentTime=0;var p=SND[n].play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
/* ---- 서버 (Supabase RPC) ---- */
function hasServer(){return !!(S.surl&&S.skey);}
function loggedIn(){return !!(S.acc&&S.acc.token);}
function online(){return hasServer()&&loggedIn();}
function hdrs(){var h={"apikey":S.skey,"Content-Type":"application/json"};if(/^eyJ/.test(S.skey))h["Authorization"]="Bearer "+S.skey;return h;}
function rpc(fn,body){if(!hasServer())return Promise.reject(new Error("서버가 아직 설정되지 않았어"));
 var u=S.surl.replace(/\/+$/,"")+"/rest/v1/rpc/"+fn;
 return fetch(u,{method:"POST",headers:hdrs(),body:JSON.stringify(body)})
 .then(function(r){return r.text().then(function(t){if(!r.ok){var m=t;try{m=JSON.parse(t).message||t;}catch(e){}
   if(/login required/.test(m)){S.acc=null;save();m="로그인이 만료됐어. 다시 로그인해 줘";}throw new Error(m);}
   return t?JSON.parse(t):null;});});}
function snapshot(){return {goal:S.goal,infUntil:S.infUntil,path:S.path,gems:S.gems,xp:S.xp,streak:S.streak,last:S.last,hearts:S.hearts,hts:S.hts,items:S.items,daily:S.daily,wk:S.wk,course:S.course,freeze:S.freeze,badges:S.badges,ms:S.ms,dday:S.dday,st:S.st};}
var syncT=null;
function syncUp(){if(!loggedIn()||!hasServer())return;clearTimeout(syncT);syncT=setTimeout(function(){rpc("save_progress",{p_token:S.acc.token,p_data:snapshot()}).catch(function(){});},800);}
function pushXP(){if(!online())return Promise.resolve(null);weekRoll();return rpc("submit_xp",{p_token:S.acc.token,p_week:S.wk.k,p_xp:S.wk.xp});}
function board(){if(!S.acc.league)return Promise.resolve([]);return rpc("leaderboard",{p_league:S.acc.league,p_week:weekKey()});}
var GK={gems:{ic:"💎",n:"보석"},xp:{ic:"⭐",n:"XP"},hearts:{ic:"❤️",n:"하트"},freeze:{ic:"🧊",n:"스트릭 프리즈"},inf:{ic:"♾️",n:"무한 하트",u:"분"},streak:{ic:"🔥",n:"연속 학습",u:"일"}};
function applyGrant(g){var a=g.amount|0,k=g.kind;
 if(k==="gems")S.gems=Math.max(0,(S.gems||0)+a);
 else if(k==="xp"){weekRoll();S.xp=Math.max(0,(S.xp||0)+a);S.wk.xp=Math.max(0,(S.wk.xp||0)+a);}
 else if(k==="hearts"){if(S.hearts>=5&&a<0)S.hts=Date.now();S.hearts=Math.max(0,Math.min(5,S.hearts+a));}
 else if(k==="freeze")S.freeze=Math.max(0,Math.min(2,(S.freeze||0)+a));
 else if(k==="inf"){if(a>0)addInf(a*60000);else if(infOn())S.infUntil=Math.max(Date.now(),S.infUntil+a*60000);}
 else if(k==="streak")S.streak=Math.max(0,(S.streak||0)+a);}
function whenFree(fn,n){n=n||0;if((document.querySelector(".sheet")||L)&&n<200){setTimeout(function(){whenFree(fn,n+1);},700);}else fn();}
function grantPopup(list){whenFree(function(){grantPopup0(list);});}
function grantPopup0(list){var neg=list.every(function(g){return g.amount<0;}),pos=list.every(function(g){return g.amount>0;});
 var rows=list.map(function(g){var m=GK[g.kind]||{ic:"🎁",n:g.kind};return '<div class="grow '+(g.amount<0?"neg":"pos")+'"><span class="gic">'+m.ic+'</span><span class="gn">'+m.n+(g.note?'<small>'+esc(g.note)+'</small>':'')+'</span><b>'+(g.amount>0?"+":"")+g.amount+(m.u||"")+'</b></div>';}).join("");
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_'+(neg?"sad":"cheer")+'.png" alt=""><div class="nct" style="color:var(--ink)">'+(neg?"😈 관리자한테 압수당했어…":pos?"🎁 선물 도착!":"📦 지급 도착!")+'</div>'+rows+'<button class="btn" id="cx">'+(neg?"흑흑 알겠어":"고마워!")+'</button></div></div>');
 document.body.appendChild(sh);play(neg?"wrong":"complete");sh.querySelector("#cx").onclick=function(){sh.remove();refresh();};}
function claimGrants(){if(!loggedIn()||!hasServer())return;weekRoll();
 rpc("claim_grants2",{p_token:S.acc.token,p_week:S.wk.k}).then(function(r){if(!r||!r.length)return;r.forEach(applyGrant);save();syncUp();if(r.some(function(g){return g.kind==="xp";}))pushXP().catch(function(){});grantPopup(r);})
 .catch(function(){rpc("claim_grants",{p_token:S.acc.token}).then(function(r){if(r&&r.gems>0){S.gems=(S.gems||0)+r.gems;save();syncUp();grantPopup([{kind:"gems",amount:r.gems,note:r.note}]);}}).catch(function(){});});}
function afterLogin(res){var cloud=res.progress;
 S.acc={token:res.token,id:res.id,username:res.username,name:res.name,league:res.league||""};
 if(cloud&&(cloud.xp||0)>(S.xp||0)){["goal","infUntil","gems","xp","streak","last","hearts","hts","items","daily","wk","course","path","freeze","badges","ms","dday","st"].forEach(function(k){if(cloud[k]!==undefined)S[k]=cloud[k];});weekRoll();toast("서버에 저장된 기록을 불러왔어");}
 else toast("로그인 완료! 반가워 "+res.name);
 S.skipAuth=true;save();syncUp();setTimeout(claimGrants,800);nativeSync();if(S.wk.xp)pushXP().catch(function(){});}
/* ---- 로그인 화면 ---- */
function authScreen(mode){mode=mode||"login";L=null;
 var srv=hasServer();
 var h='<div class="auth"><img class="logo-img" src="img/icon.png" alt=""><h1>내신돌고래</h1><div class="small">버전 '+APP_VER+'</div>'+finny('안녕! 나는 피니야 🐬<br>같이 내신 정복하러 가자','wave')+
 '<div class="seg"><button data-m="login" class="'+(mode==="login"?"on":"")+'">로그인</button><button data-m="signup" class="'+(mode==="signup"?"on":"")+'">회원가입</button></div>'+
 '<input class="inp" id="au" placeholder="아이디 (영문·숫자·_ 3~16자)" autocapitalize="off" autocomplete="username">'+
 '<input class="inp" id="ap" type="password" placeholder="비밀번호 (6자 이상)" autocomplete="'+(mode==="login"?"current-password":"new-password")+'">'+
 (mode==="signup"?'<input class="inp" id="ap2" type="password" placeholder="비밀번호 확인"><input class="inp" id="an" maxlength="12" placeholder="닉네임 (리그에 보일 이름)">':'')+
 '<button class="btn" id="ago"'+(srv?'':' disabled')+'>'+(mode==="login"?"로그인":"가입하고 시작")+'</button>'+
 (srv?'':'<div class="goal small" style="text-align:left">🛠️ 서버 준비 중이야. 지금은 <b>로그인 없이 시작</b>으로 들어가면 돼. 서버가 생기면 그때 로그인하면 기록이 그대로 올라가.</div>')+
 '<button class="btn ghost" id="askip">로그인 없이 시작 (기록은 이 폰에만)</button>'+
 '<button class="linkbtn" id="asrv">서버 설정</button></div>';
 app.innerHTML="";var el=$(h);app.appendChild(el);
 el.querySelectorAll(".seg button").forEach(function(b){b.onclick=function(){authScreen(b.getAttribute("data-m"));};});
 el.querySelector("#askip").onclick=function(){S.skipAuth=true;save();home();};
 el.querySelector("#asrv").onclick=function(){serverSheet(function(){authScreen(mode);});};
 el.querySelector("#ago").onclick=function(){var u=el.querySelector("#au").value.trim(),p=el.querySelector("#ap").value;
  if(mode==="signup"){var p2=el.querySelector("#ap2").value,n=el.querySelector("#an").value.trim();
   if(p!==p2){toast("비밀번호 확인이 달라");return;}if(!n){toast("닉네임을 넣어줘");return;}
   rpc("signup",{p_username:u,p_password:p,p_name:n}).then(function(r){afterLogin(r);home();}).catch(function(e){toast(e.message);});}
  else rpc("login",{p_username:u,p_password:p}).then(function(r){afterLogin(r);home();}).catch(function(e){toast(e.message);});};}
function serverSheet(done){var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">서버 설정</div><div class="small">Supabase의 Project URL과 anon public 키. 보통은 앱에 미리 들어 있어서 건드릴 필요 없어.</div>'+
 '<input class="inp" id="su" placeholder="https://xxxx.supabase.co" value="'+esc(S.surl||"")+'"><input class="inp" id="sk" placeholder="anon public key (eyJ…)" value="'+esc(S.skey||"")+'">'+
 '<button class="btn" id="ss">저장</button><button class="btn ghost" id="sc">닫기</button></div></div>');document.body.appendChild(sh);
 sh.querySelector("#ss").onclick=function(){S.customSrv=true;S.surl=sh.querySelector("#su").value.trim();S.skey=sh.querySelector("#sk").value.trim();save();sh.remove();toast("저장했어");if(done)done();};
 sh.querySelector("#sc").onclick=function(){sh.remove();};}
/* ---- 피니 (마스코트) ---- */
function pick(arr){return arr[Math.floor(Math.random()*arr.length)];}
function finny(text,mood){return '<div class="finny"><img src="img/finny_'+(mood||"happy")+'.png" alt="피니"><div class="bubble">'+text+'</div></div>';}
var FIN={
 hello:["오늘도 한 레슨만 해 볼까? 🐬","왔구나! 피니가 기다렸어","복습할 문제가 쌓여 있어. 같이 깨 보자!","짧게 10문제, 바로 가자 🌊"],
 streak:["벌써 {n}일 연속이야! 불꽃 꺼뜨리지 말자 🔥","{n}일 연속! 피니 지느러미가 떨려…"],
 perfect:["올킬?! 피니 감동받았어 🥹","완벽해! 오늘은 네가 바다의 왕이야 👑"],
 done:["수고했어! 틀린 건 내가 기억해 둘게","좋아, 한 레슨 끝! 내일도 같이 하자 🐬"],
 fail:["하트가 바닥났어… 오답 복습으로 충전하자!","괜찮아, 틀린 문제가 제일 많이 남는 거야"],
 league:["이번 주 1등 노려 보자 🏆","친구들보다 한 레슨만 더!"]};
/* ---- 유틸 ---- */
function $(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function norm(s){return String(s||"").replace(/[\s·ㆍ・.,\-()'"“”‘’~!?]/g,"").toLowerCase();}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("on");setTimeout(function(){t.classList.remove("on");},1800);}
var app=document.getElementById("app"),TAB="learn",L=null;
window.onBack=function(){if(L){quit();return true;}if(TAB!=="learn"){TAB="learn";home();return true;}return false;};
function course(){for(var i=0;i<COURSES.length;i++)if(COURSES[i].id===S.course)return COURSES[i];return COURSES[0];}
/* ---- 공통 틀 ---- */
function topbar(){var st=icon("flame","ti"+(S.last===today()?"":" off"));
 return '<div class="top"><button class="cchip" id="cc">'+course().ic+' '+esc(course().name)+' ▾</button><span class="st"><button class="stb" id="stk">'+st+S.streak+(S.freeze?'<span class="fzb">'+icon("freeze","ti")+'</span>':'')+'</button><button class="stb" data-shop="1">'+icon("gem","ti")+S.gems+'</button><button class="stb" data-shop="1" style="color:#e5484d">'+icon(infOn()?"infinity":"heart","ti")+(infOn()?"":S.hearts)+'</button></span></div>';}
function nav(){return '<div class="nav"><button data-t="learn" class="'+(TAB==="learn"?"on":"")+'">'+icon("home","ni")+'<br>학습</button><button data-t="league" class="'+(TAB==="league"?"on":"")+'">'+icon("medal","ni")+'<br>리그</button><button data-t="shop">'+icon("gem","ni")+'<br>상점</button><button data-t="me" class="'+(TAB==="me"?"on":"")+'">'+(loggedIn()&&S.acc.avatar?'<img class="ico ni navav" src="'+esc(S.acc.avatar)+'">':icon("me","ni"))+'<br>프로필</button><button data-t="set" class="'+(TAB==="set"?"on":"")+'">'+icon("gear","ni")+'<br>설정</button></div>';}
function mount(h){L=null;app.innerHTML="";var el=$('<div class="page">'+h+nav()+'</div>');setTimeout(function(){var k=el.querySelector("#stk");if(k)k.onclick=streakSheet;},0);app.appendChild(el);
 el.querySelectorAll(".nav button").forEach(function(b){b.onclick=function(){var t=b.getAttribute("data-t");if(t==="shop"){shop();return;}TAB=t;({learn:home,league:league,set:settings,me:myProfile})[TAB]();};});
 var cc=el.querySelector("#cc");if(cc)cc.onclick=pickCourse;el.querySelectorAll("[data-shop]").forEach(function(b){b.onclick=function(){shop();};});return el;}
/* ---- 학습 경로 (듀오링고식) ---- */
function hsh(t){var h=2166136261;t=String(t);for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function unitItems(uid){return BANK.filter(function(x){return x.u===uid;}).sort(function(a,b){return hsh(a.id)-hsh(b.id);});}
/* 최근에 본 문제는 덜, 적게 본 문제·약한 문제는 더 */
function noteSeen(id){if(!S.recent)S.recent=[];var i=S.recent.indexOf(id);if(i>=0)S.recent.splice(i,1);S.recent.push(id);if(S.recent.length>60)S.recent.shift();}
function pickFresh(pool,n,exclude){exclude=exclude||{};var rc=S.recent||[],L2=rc.length;
 return pool.filter(function(x){return !exclude[x.id];}).map(function(x){var r=S.items[x.id]||{seen:0,b:0,w:0},ri=rc.indexOf(x.id);
  var sc=Math.min(r.seen||0,6)*0.6+(ri>=0?3+3*(ri/Math.max(1,L2)):0)+Math.random()*1.6-((r.w>0&&r.b<2)?1.2:0)-(dueNow(x.id)&&r.seen?0.8:0);return {x:x,s:sc};})
  .sort(function(a,b){return a.s-b.s;}).slice(0,n).map(function(o){return o.x;});}
function isAdv(key){return key.slice(-1)==="+";}
function baseId(key){return isAdv(key)?key.slice(0,-1):key;}
function buildPath(key){var uid=baseId(key),all=unitItems(uid);
 if(isAdv(key)){var hard=all.filter(function(x){return x.lv>=2;}).sort(function(a,b){return (a.lv||1)-(b.lv||1);});if(!hard.length)return [];
  var k=Math.max(1,Math.ceil(hard.length/4)),nodes=[],size=hard.length/k;
  for(var i=0;i<k;i++)nodes.push({t:"lesson",adv:1,n:i+1,of:k,items:hard.slice(Math.round(i*size),Math.round((i+1)*size))});
  nodes.push({t:"trophy",adv:1,items:hard.concat(shuf(all.filter(function(x){return !(x.lv>=2);})).slice(0,6))});return nodes;}
 var items=all.filter(function(x){return !(x.lv>=2);}),n=items.length;if(!n)return [];
 var k=Math.max(1,Math.min(6,Math.round(n/6))),nodes=[],size=n/k;
 for(var i=0;i<k;i++){var a0=Math.round(i*size),b0=Math.round((i+1)*size);
  nodes.push({t:"lesson",n:i+1,of:k,items:items.slice(a0,b0)});
  if((i+1)%2===0&&i<k-1)nodes.push({t:"review",items:items.slice(0,b0)});}
 nodes.push({t:"chest"});nodes.push({t:"trophy",items:items});return nodes;}
function pathDone(key){return (S.path&&S.path[key])||0;}
var NODE_IC={lesson:"star",review:"review",chest:"chest",trophy:"trophy"};
var ZIG=[0,46,74,46,0,-46,-74,-46];
function pathHTML(key,color){var nodes=buildPath(key),done=pathDone(key),h='<div class="path">';
 nodes.forEach(function(nd,i){var st=i<done?"done":i===done?"cur":"lock";var x=ZIG[i%ZIG.length];
  var ic=st==="lock"&&nd.t==="lesson"?icon("lock","nl"):icon(nd.adv&&nd.t==="lesson"?"adv":NODE_IC[nd.t],st==="lock"?"nl":"");
  h+='<div class="nwrap" style="transform:translateX('+x+'px)">'+(st==="cur"?'<div class="startbub">'+(nd.adv?"심화":"시작")+'</div>':'')+
   '<button class="node t-'+nd.t+' n-'+st+'" data-k="'+key+'" data-i="'+i+'" style="--c:'+color+'">'+ic+(st==="done"?'<span class="ck">✓</span>':'')+'</button></div>';
  if(st==="cur")h+='<img class="pathfinny" src="img/finny_cheer.png" style="transform:translateX('+(x>0?-120:110)+'px)" alt="">';});
 return h+'</div>';}
function goalXP(){return S.goal||30;}
function home(){TAB="learn";regen();weekRoll();applyFreeze();save();if(!S.path)S.path={};
 if(S.daily.d!==today())S.daily={d:today(),xp:0};
 var gx=goalXP(),g=Math.min(100,Math.round(S.daily.xp/gx*100));
 var greet=(S.last===today()&&S.streak>1)?pick(FIN.streak).replace('{n}',S.streak):pick(FIN.hello);
 var h=topbar()+'<div class="home">'+finny(greet,'happy');
 h+=ddayHTML();
 h+='<button class="goal goalbtn" id="goal"><b>오늘의 목표</b> <span class="small">'+S.daily.xp+' / '+gx+' XP · 이번 주 '+S.wk.xp+' XP</span><span class="gedit">✏️ 변경</span><div class="bar"><i style="width:'+g+'%"></i></div>'+(g>=100?'<div class="small" style="margin-top:6px">🎉 오늘 목표 달성!</div>':'')+'</button>'+questHTML()+'<div class="quick"><button class="qbtn" id="wnb">📒 오답노트<span>틀린 문제 모아보기</span></button><button class="qbtn" id="trb">🪤 함정 카드<span>헷갈리는 짝 '+TRAPS.filter(function(t){return UNIT_OF[t.u]===S.course;}).length+'장</span></button></div>';
 var wn=poolOf("wrong").length,dn=poolOf("due").length;
 h+='<button class="exambtn" id="exam"><span class="ex1">⏱ 실전 모드</span><span class="ex2">시간 제한 · 하트 없이 끝까지 · 마지막에 채점</span></button>';
 h+='<div class="quick"><button class="qbtn" data-q="due">'+icon("review","qi")+' 간격 복습<span>'+(dn?dn+"문제 대기":"오늘은 없음")+'</span></button><button class="qbtn" data-q="wrong">'+icon("review","qi")+' 오답 복습<span>'+(wn?wn+"문제":"없음")+'</span></button><button class="qbtn" data-q="all">'+icon("star","qi")+' 전체 랜덤<span>섞어서 10문제</span></button></div>';
 course().units.forEach(function(u){var nodes=buildPath(u.id),done=pathDone(u.id),adv=buildPath(u.id+"+");
  h+='<div class="ubanner" style="background:'+u.c+'"><div class="ut1">'+esc(u.name)+lvHTML(u.id)+'</div><div class="ut2">'+Math.min(done,nodes.length)+' / '+nodes.length+' 완료'+(adv.length&&done>=nodes.length?' · 🔥 심화 '+Math.min(pathDone(u.id+"+"),adv.length)+' / '+adv.length:'')+'</div></div>';
  h+=pathHTML(u.id,u.c);
  if(adv.length){if(done>=nodes.length)h+='<div class="advhead">'+icon("adv","qi")+' 심화 단계</div>'+pathHTML(u.id+"+","#7c3aed");
   else h+='<div class="advlock">'+icon("lock","qi")+' 심화 단계 · 단원 평가를 통과하면 열려</div>';}});
 h+='<div class="small" style="text-align:center;margin:10px 0 4px">'+(infOn()?'♾️ 무한 하트 '+fmtLeft(S.infUntil-Date.now())+' 남음 · ':'')+(S.hearts<5&&!infOn()?'❤️ 1개 충전까지 약 '+Math.max(1,30-Math.floor((Date.now()-S.hts)/60000))+'분':'')+'</div></div>';
 var el=mount(h);if(S.gemGift){S.gemGift=0;save();setTimeout(function(){toast("🎁 보석 상점 오픈 기념 💎100 선물!");},400);}
 el.querySelector("#goal").onclick=goalSheet;el.querySelector("#dd").onclick=ddaySheet;el.querySelector("#wnb").onclick=function(){wrongNote();};el.querySelector("#trb").onclick=function(){trapCards(0);};el.querySelector("#exam").onclick=examSheet;
 el.querySelectorAll(".qbtn[data-q]").forEach(function(b){b.onclick=function(){start(b.getAttribute("data-q"));};});
 el.querySelectorAll(".node").forEach(function(b){b.onclick=function(){nodeCard(b.getAttribute("data-k"),+b.getAttribute("data-i"));};});
 var cur=el.querySelector(".node.n-cur");if(cur&&!home._scrolled){home._scrolled=1;setTimeout(function(){cur.scrollIntoView({block:"center"});},50);}}
function goalSheet(){var opts=[[10,"가볍게","하루 1레슨"],[20,"보통","하루 1~2레슨"],[30,"진지하게","하루 2레슨"],[50,"열공","하루 3레슨 이상"],[80,"시험 직전","하루 5레슨"]];
 var h='<div class="sheet"><div class="sh-in"><div class="nct" style="color:var(--ink)">오늘의 목표 정하기</div><div class="small">하루에 얼마나 할지 골라 줘. 레슨 1개 ≈ 15~25 XP</div>';
 opts.forEach(function(o){h+='<button class="unit gopt'+(goalXP()===o[0]?' gsel':'')+'" data-g="'+o[0]+'"><span class="tx"><div class="t1">'+o[1]+' · '+o[0]+' XP</div><div class="t2">'+o[2]+'</div></span>'+(goalXP()===o[0]?'✓':'')+'</button>';});
 h+='<div class="addf"><input class="inp" id="gx" type="number" min="5" max="500" placeholder="직접 입력 (XP)"><button class="btn blue" id="gs">설정</button></div><button class="btn ghost" id="cx">닫기</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);
 function setG(v){v=Math.max(5,Math.min(500,Math.round(v)||0));if(!v)return;S.goal=v;save();syncUp();sh.remove();toast("오늘의 목표: "+v+" XP 🎯");home();}
 sh.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){setG(+b.getAttribute("data-g"));};});
 sh.querySelector("#gs").onclick=function(){setG(+sh.querySelector("#gx").value);};
 sh.querySelector("#cx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};}
function nodeCard(key,i){var nodes=buildPath(key),nd=nodes[i],done=pathDone(key),st=i<done?"done":i===done?"cur":"lock";
 var uid=baseId(key),u=course().units.filter(function(x){return x.id===uid;})[0];
 var title=nd.adv?(nd.t==="lesson"?"심화 레슨 "+nd.n+" / "+nd.of:"심화 평가"):{lesson:"레슨 "+nd.n+" / "+nd.of,review:"중간 복습",chest:"보물상자",trophy:"단원 평가"}[nd.t];
 var desc=nd.adv?(nd.t==="lesson"?"함정 많은 고난도 "+nd.items.length+"문제":"심화 문제 + 기본 문제 섞어서 "+Math.min(12,nd.items.length)+"문제"):{lesson:nd.items?nd.items.length+"문제 · 새로 배우는 내용":"",review:"앞 레슨에서 헷갈린 문제 위주 8문제",chest:"뭐가 나올지 몰라! 보석·XP·하트·무한 하트",trophy:"단원 전체에서 12문제 · 통과하면 🔥 심화 단계 해금"}[nd.t];
 var btn=st==="lock"?'<button class="btn" disabled>🔒 앞 단계를 먼저 끝내</button>':
  nd.t==="chest"?(st==="done"?'<button class="btn" disabled>이미 열었어</button>':'<button class="btn" id="go">상자 열기</button>'):
  '<button class="btn" id="go">'+(st==="done"?"다시 연습하기 (+XP)":"시작하기 +"+(nd.t==="trophy"?30:15)+" XP")+'</button>';
 var sh=$('<div class="sheet"><div class="sh-in"><div class="ncard" style="background:'+(nd.adv?"#7c3aed":u.c)+'">'+icon(nd.adv&&nd.t==="lesson"?"adv":NODE_IC[nd.t],"cardic")+'<div class="ut2">'+esc(u.name)+'</div><div class="nct">'+title+'</div><div class="ut2">'+desc+'</div></div>'+btn+'<button class="btn ghost" id="cx">닫기</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};
 var go=sh.querySelector("#go");if(go)go.onclick=function(){sh.remove();if(nd.t==="chest")openChest(key,i);else startNode(key,i);};}
function verCmp(a,b){a=String(a).split(".").map(Number);b=String(b).split(".").map(Number);for(var i=0;i<3;i++){var d=(a[i]||0)-(b[i]||0);if(d)return d>0?1:-1;}return 0;}
function openUrl(u){try{if(window.Store&&Store.openUrl){Store.openUrl(u);return;}}catch(e){}window.open(u,"_blank");}
function checkUpdate(manual){if(!window.Store){if(manual)toast("웹앱은 열 때마다 자동으로 최신 버전이야 ✅");return;}if(!hasServer()){if(manual)toast("서버 설정이 없어");return;}
 rpc("app_latest",{}).then(function(v){if(!v||!v.version)return;
  if(verCmp(v.version,APP_VER)<=0){if(manual)toast("최신 버전이야 ("+APP_VER+") ✅");return;}
  if(!manual&&S.skipVer===v.version+"|"+today())return;
  var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">새 버전 '+esc(v.version)+' 나왔어!</div><div class="small">지금 버전 '+APP_VER+'</div>'+(v.notes?'<div class="bubble solo" style="text-align:left">'+esc(v.notes)+'</div>':'')+
   (v.url?'<button class="btn" id="up">업데이트 받으러 가기</button>':'<div class="goal small">다운로드 링크 준비 중이야. 새 APK를 받으면 덮어서 설치해 줘 (기록 유지)</div>')+'<button class="btn ghost" id="later">나중에</button></div></div>');
  document.body.appendChild(sh);var up=sh.querySelector("#up");if(up)up.onclick=function(){openUrl(v.url);};
  sh.querySelector("#later").onclick=function(){S.skipVer=v.version+"|"+today();save();sh.remove();};}).catch(function(e){if(manual)toast(e.message);});}
/* ---- 무한 하트 ---- */
function infOn(){return !!(S.infUntil&&Date.now()<S.infUntil);}
function fmtLeft(ms){var m=Math.max(1,Math.round(ms/60000));if(m<60)return m+"분";var h=Math.floor(m/60);if(h<24)return h+"시간"+(m%60?" "+(m%60)+"분":"");var d=Math.floor(h/24);return d+"일"+(h%24?" "+(h%24)+"시간":"");}
function addInf(ms){S.infUntil=Math.max(Date.now(),S.infUntil||0)+ms;}
function heartLabel(){return infOn()?"♾️":S.hearts;}
/* ---- 보석 상점 ---- */
var SHOP=[{id:"h1",ic:"heart",name:"하트 1개",desc:"하트 1개 충전",cost:50},{id:"hf",ic:"heart",name:"하트 가득",desc:"하트 5개로 꽉 채우기",cost:200},{id:"inf3",ic:"infinity",name:"무한 하트 3일",desc:"3일 동안 틀려도 하트가 안 줄어 (기간 누적 가능)",cost:300},{id:"fz",ic:"freeze",name:"스트릭 프리즈",desc:"하루 쉬어도 연속 기록 유지 · 최대 2개 장착",cost:100}];
function shop(after){regen();
 var h='<div class="sheet"><div class="sh-in"><div class="shophead"><img src="img/finny_happy.png" alt=""><div><div class="nct" style="color:var(--ink)">피니 상점</div><div class="small">보유 💎 <b>'+S.gems+'</b> · ❤️ '+S.hearts+' / 5'+(infOn()?' · ♾️ '+fmtLeft(S.infUntil-Date.now())+' 남음':'')+'</div></div></div>';
 SHOP.forEach(function(it){var full=it.id==="fz"?S.freeze>=2:(it.id!=="inf3"&&(S.hearts>=5||infOn())),cant=S.gems<it.cost;
  h+='<div class="shopitem"><span class="sic">'+icon(it.ic,"si"+(it.id==="hf"?" full":""))+'</span><span class="tx"><div class="t1">'+it.name+'</div><div class="t2">'+it.desc+(it.id==="fz"?' · 보유 '+S.freeze+'/2':'')+'</div></span><button class="buy" data-b="'+it.id+'"'+(full||cant?' disabled':'')+'>'+(full?"꽉 참":icon("gem","ti")+it.cost)+'</button></div>';});
 h+='<div class="small" style="margin-top:4px">💎 얻는 법: 레슨 완료 +5 · 올킬 +5 · 단원 평가 +20 · 🎁 보물상자 랜덤</div><button class="btn ghost" id="cx">닫기</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);
 sh.querySelector("#cx").onclick=function(){sh.remove();if(after)after();else refresh();};sh.onclick=function(e){if(e.target===sh){sh.remove();refresh();}};
 sh.querySelectorAll("[data-b]").forEach(function(b){b.onclick=function(){var it=SHOP.filter(function(x){return x.id===b.getAttribute("data-b");})[0];
  if(S.gems<it.cost){toast("보석이 부족해 💎");return;}S.gems-=it.cost;if(it.id==="fz"){S.freeze=Math.min(2,S.freeze+1);}else if(it.id==="inf3"){addInf(3*864e5);}else S.hearts=it.id==="hf"?5:Math.min(5,S.hearts+1);if(S.hearts>=5)S.hts=Date.now();save();syncUp();play("correct");
  toast(it.id==="fz"?"🧊 프리즈 장착! ("+S.freeze+"/2)":it.id==="inf3"?"♾️ 무한 하트 누적 "+fmtLeft(S.infUntil-Date.now())+" 남음":it.ic+" 충전 완료!");sh.remove();if(after)after();else{refresh();shop();}};});}
function refresh(){if(L)return;({learn:home,league:league,set:settings,me:myProfile})[TAB]();}
var CHEST=[{w:28,g:20},{w:16,g:40},{w:5,g:100,r:"대박"},{w:14,x:15},{w:9,x:30},{w:11,h:1},{w:4,h:5,r:"레어"},{w:5,g:30,x:20,r:"레어"},{w:8,inf:1}];
var INF_DUR=[[35,30],[30,60],[20,180],[10,720],[5,1440]];
function rollInf(){var t=0,r;INF_DUR.forEach(function(d){t+=d[0];});r=Math.random()*t;for(var i=0;i<INF_DUR.length;i++){r-=INF_DUR[i][0];if(r<0)return INF_DUR[i][1];}return 30;}
function rollChest(){var t=0,r;CHEST.forEach(function(c){t+=c.w;});r=Math.random()*t;for(var i=0;i<CHEST.length;i++){r-=CHEST[i].w;if(r<0)return CHEST[i];}return CHEST[0];}
function openChest(key,i){S.path[key]=Math.max(pathDone(key),i+1);var rw=rollChest(),parts=[];weekRoll();if(S.daily.d!==today())S.daily={d:today(),xp:0};
 if(rw.g){S.gems+=rw.g;parts.push("💎 +"+rw.g);}
 if(rw.x){S.xp+=rw.x;S.wk.xp+=rw.x;S.daily.xp+=rw.x;parts.push("⭐ "+rw.x+" XP");}
 if(rw.h){S.hearts=Math.min(5,S.hearts+rw.h);parts.push(rw.h>=5?"💖 하트 가득":"❤️ +1");}
 if(rw.inf){var mins=rollInf();var had=infOn();addInf(mins*60000);parts.push("♾️ 무한 하트 +"+fmtLeft(mins*60000)+(had?" (누적 "+fmtLeft(S.infUntil-Date.now())+")":""));if(mins>=720)rw=Object.assign({},rw,{r:"초레어"});}
 save();syncUp();play("complete");
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center">'+(rw.r?'<div class="rare">✨ '+rw.r+' ✨</div>':'')+'<div class="chestopen pop">'+icon("chest","big")+'</div><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:#d97706">'+parts.join(" · ")+'</div><div class="bubble solo">'+(rw.r?"헉 이게 나오네?! 오늘 운 좋다 🍀":"보물 득템! 다음 상자엔 뭐가 들었을까?")+'</div><button class="btn" id="ok">좋아!</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#ok").onclick=function(){sh.remove();home();};if(online())pushXP().catch(function(){});}
function openChest_old(uid,i){S.path[uid]=Math.max(pathDone(uid),i+1);var gain=20;weekRoll();S.xp+=gain;S.wk.xp+=gain;if(S.daily.d!==today())S.daily={d:today(),xp:0};S.daily.xp+=gain;S.hearts=Math.min(5,S.hearts+1);save();syncUp();play("complete");
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="pop">'+icon("chest","big")+'</div><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:#d97706">+'+gain+' XP · ❤️+1</div><div class="bubble solo">보물 득템! 단원 평가까지 한 걸음 💪</div><button class="btn" id="ok">좋아!</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#ok").onclick=function(){sh.remove();home();};if(online())pushXP().catch(function(){});}
function startNode(key,i){regen();if(!infOn()&&S.hearts<=0){toast("하트가 없어! 상점이나 오답 복습으로 충전하자");return;}
 var path=buildPath(key),nd=path[i],q,done=pathDone(key);
 if(nd.t==="lesson"){
  if(i<done){var mine={};nd.items.forEach(function(x){mine[x.id]=1;});var pool=[];path.forEach(function(p,j){if(j<done&&p.t==="lesson"&&j!==i)pool=pool.concat(p.items);});
   var a1=pickFresh(nd.items,pool.length?4:8);a1.forEach(function(x){mine[x.id]=1;});q=a1.concat(pickFresh(pool.concat(nd.items),8-a1.length,mine));}
  else{var own={};nd.items.forEach(function(x){own[x.id]=1;});var prev=[];path.forEach(function(p,j){if(j<i&&p.t==="lesson")prev=prev.concat(p.items);});
   q=nd.items.concat(pickFresh(prev,Math.min(2,prev.length),own));}}
 else if(nd.t==="review")q=pickFresh(nd.items,8);
 else q=pickFresh(nd.items,12);
 q=shuf(q);L={uid:baseId(key),key:key,node:i,ntype:nd.t,practice:false,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:0};render();}
function poolOf(id){var cid=S.course;var inC=BANK.filter(function(x){return UNIT_OF[x.u]===cid;});
 if(id==="all")return inC;if(id==="due")return inC.filter(function(x){var r=S.items[x.id];return r&&r.seen>0&&r.due<=dayNum(today());});if(id==="wrong")return inC.filter(function(x){var r=S.items[x.id];return r&&r.w>0&&(r.fx||0)<2;});if(String(id).indexOf("wnote")===0){var f=String(id).split(":")[1];return inC.filter(function(x){var r=S.items[x.id];return r&&r.w>0&&(!f||x.u===f);});}return BANK.filter(function(x){return x.u===id;});}
function pickCourse(){var h='<div class="sheet"><div class="sh-in"><div class="qt">과목 고르기</div>';
 COURSES.forEach(function(c){
  if(c.soon){h+='<div class="unit soon"><span class="ic" style="background:#f3f4f6">'+c.ic+'</span><span class="tx"><div class="t1">'+esc(c.name)+' <span class="badge">업데이트 예정</span></div><div class="t2">곧 추가될 과목이야</div></span></div>';return;}
  var n=BANK.filter(function(x){return UNIT_OF[x.u]===c.id;}).length;
  h+='<button class="unit" data-c="'+c.id+'"><span class="ic" style="background:#f3f4f6">'+c.ic+'</span><span class="tx"><div class="t1">'+esc(c.name)+(c.id===S.course?' ✓':'')+'</div><div class="t2">'+c.units.length+'개 유닛 · '+n+'문제</div></span></button>';});
 h+='<button class="btn ghost" id="cx">닫기</button></div></div>';var sh=$(h);document.body.appendChild(sh);
 sh.querySelectorAll("[data-c]").forEach(function(b){b.onclick=function(){S.course=b.getAttribute("data-c");save();sh.remove();home();};});
 sh.querySelector("#cx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};}
/* ---- 리그 & 친구 ---- */
var LTAB="friends";
function friendsLoad(){return rpc("friend_list",{p_token:S.acc.token,p_week:weekKey()});}
function league(){TAB="league";weekRoll();
 var h=topbar()+'<div class="home">'+finny(pick(FIN.league),'cheer')+'<div class="seg"><button data-l="friends" class="'+(LTAB==="friends"?"on":"")+'">👥 친구</button><button data-l="league" class="'+(LTAB==="league"?"on":"")+'">🏆 리그</button></div><div class="small" style="text-align:center">'+weekKey()+' · 주간 XP · 매주 월요일 0시 초기화</div><div id="lb"></div></div>';
 var el=mount(h),lb=el.querySelector("#lb");
 el.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){LTAB=b.getAttribute("data-l");league();};});
 if(!hasServer()||!loggedIn()){lb.innerHTML='<div class="goal" style="margin-top:12px"><b>로그인이 필요해</b><div class="small" style="margin-top:6px">로그인하면 친구를 추가하고 주간 XP로 경쟁할 수 있어.</div></div><button class="btn blue" id="gl" style="margin-top:12px">로그인하러 가기</button>';
  el.querySelector("#gl").onclick=function(){authScreen("login");};return;}
 if(LTAB==="friends")friendsView(lb);else leagueView(lb);}
function avHTML(src,name,cls){return src?'<img class="av '+(cls||"")+'" src="'+esc(src)+'" alt="">':'<span class="av ph '+(cls||"")+'">'+esc(String(name||"?").slice(0,1))+'</span>';}
function rowHTML(r,i,me,extra){var medal=i===0?"🥇":i===1?"🥈":i===2?"🥉":(i+1);
 return '<div class="row'+(me?" me":"")+'"'+(r.player_id&&(r.status==="me"||r.status==="friend")?' data-pid="'+r.player_id+'"':'')+'><span class="rk">'+medal+'</span>'+avHTML(r.avatar,r.name)+'<span class="nm">'+esc(r.name)+(me?" (나)":"")+'<span class="uid">@'+esc(r.username||"")+'</span></span><span class="xpv">'+r.xp+' XP</span>'+(extra||"")+'</div>';}
function friendsView(lb){
 lb.innerHTML='<div class="small" style="text-align:center;padding:20px">불러오는 중…</div>';
 pushXP().catch(function(){}).then(friendsLoad).then(function(rows){rows=rows||[];
  var inc=rows.filter(function(r){return r.status==="incoming";}),out=rows.filter(function(r){return r.status==="outgoing";});
  var rank=rows.filter(function(r){return r.status==="me"||r.status==="friend";}).sort(function(a,b){return b.xp-a.xp;});
  var h='<div class="addf"><input class="inp" id="fq" placeholder="친구 아이디 입력" autocapitalize="off"><button class="btn blue" id="fa">추가</button></div>'+
   '<div class="small" style="margin:6px 2px 10px">내 아이디: <b>@'+esc(S.acc.username)+'</b> · 친구한테 알려줘</div>';
  if(inc.length){h+='<div class="lbl">📩 받은 친구 요청</div>';inc.forEach(function(r){h+='<div class="row req"><span class="nm">'+esc(r.name)+'<span class="uid">@'+esc(r.username)+'</span></span><button class="mini-btn ok" data-acc="'+r.player_id+'">수락</button><button class="mini-btn" data-rej="'+r.player_id+'">거절</button></div>';});}
  var mine=rows.filter(function(r){return r.status==="me";})[0];if(mine&&S.acc.avatar!==mine.avatar){S.acc.avatar=mine.avatar||null;save();}
  h+='<div class="lbl">🔥 친구 스트릭 <span class="small" id="fsn"></span></div><div id="fsl"><div class="small" style="padding:8px">불러오는 중…</div></div>';
  h+='<div class="lbl">🏅 친구 랭킹</div>';
  rank.forEach(function(r,i){var me=r.status==="me";h+=rowHTML(r,i,me,me?"":'<button class="mini-btn pk" data-poke="'+r.player_id+'" data-n="'+esc(r.name)+'">👉</button><button class="xbtn" data-del="'+r.player_id+'" data-n="'+esc(r.name)+'">✕</button>');});
  if(rank.length<=1)h+='<div class="goal small" style="margin-top:10px">아직 친구가 없어. 위에 친구 아이디를 넣어 봐 🐬</div>';
  if(out.length){h+='<div class="lbl">⏳ 보낸 요청</div>';out.forEach(function(r){h+='<div class="row req"><span class="nm">'+esc(r.name)+'<span class="uid">@'+esc(r.username)+'</span></span><span class="small">수락 대기</span><button class="mini-btn" data-del="'+r.player_id+'" data-n="">취소</button></div>';});}
  lb.innerHTML=h;lb.querySelectorAll(".row[data-pid]").forEach(function(r){r.onclick=function(e){if(e.target.closest("button"))return;profileSheet(r.getAttribute("data-pid"));};});fsView(lb,rank.filter(function(r){return r.status==="friend";}));
  lb.querySelectorAll("[data-poke]").forEach(function(b){b.onclick=function(){rpc("poke",{p_token:S.acc.token,p_to:b.getAttribute("data-poke")}).then(function(){toast("👉 "+b.getAttribute("data-n")+"를 찔렀어!");b.disabled=true;}).catch(function(e){toast(e.message);});};});
  var q=lb.querySelector("#fq");
  lb.querySelector("#fa").onclick=function(){var u=q.value.trim().replace(/^@/,"");if(!u){toast("아이디를 넣어줘");return;}
   rpc("friend_request",{p_token:S.acc.token,p_username:u}).then(function(r){toast(r==="accepted"?"서로 요청해서 바로 친구가 됐어 🎉":r==="exists"?"이미 친구거나 요청 중이야":"친구 요청을 보냈어 📨");friendsView(lb);}).catch(function(e){toast(e.message);});};
  lb.querySelectorAll("[data-acc]").forEach(function(b){b.onclick=function(){rpc("friend_respond",{p_token:S.acc.token,p_from:b.getAttribute("data-acc"),p_accept:true}).then(function(){toast("친구가 됐어 🎉");friendsView(lb);}).catch(function(e){toast(e.message);});};});
  lb.querySelectorAll("[data-rej]").forEach(function(b){b.onclick=function(){rpc("friend_respond",{p_token:S.acc.token,p_from:b.getAttribute("data-rej"),p_accept:false}).then(function(){friendsView(lb);}).catch(function(e){toast(e.message);});};});
  lb.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){var n=b.getAttribute("data-n");
   if(n&&!b.getAttribute("data-c")){b.setAttribute("data-c","1");b.textContent="삭제?";toast(n+" 친구를 끊으려면 한 번 더 눌러");setTimeout(function(){b.removeAttribute("data-c");b.textContent="✕";},2500);return;}
   rpc("friend_remove",{p_token:S.acc.token,p_other:b.getAttribute("data-del")}).then(function(){friendsView(lb);}).catch(function(e){toast(e.message);});};});
 }).catch(function(e){lb.innerHTML='<div class="goal"><b>서버 연결 실패</b><div class="small" style="margin-top:6px">'+esc(e.message)+'</div></div>';});}
function leagueView(lb){
 if(!S.acc.league){lb.innerHTML='<div class="goal" style="margin-top:12px"><b>리그 코드가 없어</b><div class="small" style="margin-top:6px">설정에서 리그 코드(예: 중동1-8)를 넣으면 같은 코드끼리 한 리그가 돼. 반 전체 대항전에 좋아!</div></div>';return;}
 lb.innerHTML='<div class="small" style="text-align:center;padding:20px">순위 불러오는 중…</div>';
 pushXP().then(board).then(function(rows){rows=rows||[];var hh="";rows.forEach(function(r,i){hh+=rowHTML(r,i,r.player_id===S.acc.id);});
  lb.innerHTML=hh+'<div class="small" style="text-align:center;margin-top:10px">리그 코드: <b>'+esc(S.acc.league)+'</b></div>';})
 .catch(function(e){lb.innerHTML='<div class="goal"><b>서버 연결 실패</b><div class="small" style="margin-top:6px">'+esc(e.message)+'</div></div>';});}
/* ---- 설정 ---- */
function settings(){TAB="set";
 var acc;
 if(loggedIn())acc='<div class="goal"><b>👤 '+esc(S.acc.username)+'</b> <span class="small">로그인됨 · 기록 자동 백업</span>'+
  '<div class="avrow">'+avHTML(S.acc.avatar,S.acc.name,"big")+'<div><button class="mini-btn ok" id="avp">사진 바꾸기</button>'+(S.acc.avatar?'<button class="mini-btn" id="avd">삭제</button>':'')+'<div class="small" style="margin-top:4px">친구들한테만 보여</div></div><input type="file" id="avf" accept="image/*" style="display:none"></div>'+
  '<div class="lbl" style="margin-top:10px">닉네임</div><input class="inp" id="nm" maxlength="12" value="'+esc(S.acc.name)+'">'+
  '<div class="lbl">리그 코드 (친구들과 같게)</div><input class="inp" id="lg" maxlength="20" placeholder="예: 중동1-8" value="'+esc(S.acc.league||"")+'">'+
  '<button class="btn" id="sv" style="margin-top:12px">저장</button><button class="btn ghost" id="lo">로그아웃</button></div>';
 else acc='<div class="goal"><b>👤 로그인 안 됨</b><div class="small" style="margin:6px 0 10px">로그인하면 기록이 서버에 백업되고, 폰을 바꿔도 이어서 할 수 있어. 친구 리그도 로그인이 필요해.</div><button class="btn blue" id="li">로그인 / 회원가입</button></div>';
 var h=topbar()+'<div class="home">'+acc+
 '<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><b>효과음</b><button class="btn '+(S.sound?"":"ghost")+'" id="snd" style="width:auto;padding:8px 18px;margin:0">'+(S.sound?"켜짐":"꺼짐")+'</button></div>'+
 (!window.Store?'<div class="goal small">📱 웹앱 버전은 알림이 없어. 연속 학습은 상단 🔥를 눌러 확인해 줘!</div>':'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>연속 학습 알림</b><div class="small">아직 안 했으면 이 시간에 알려줘</div></span><select id="rmh" class="selbox">'+[0,18,19,20,21,22,23].map(function(v){return '<option value="'+v+'"'+((S.remind.on?S.remind.h:0)===v?" selected":"")+'>'+(v?v+"시":"끄기")+'</option>';}).join("")+'</select></div>')+
 '<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><b>🌙 다크 모드</b><button class="btn '+(S.dark?"":"ghost")+'" id="drk" style="width:auto;padding:8px 18px;margin:0">'+(S.dark?"켜짐":"꺼짐")+'</button></div>'+
 '<button class="btn ghost" id="bdg">🏆 내 배지 ('+Object.keys(S.badges||{}).length+'/'+BADGES.length+')</button><button class="btn ghost" id="ddb">📅 시험 D-day 설정</button>'+(isAdmin()?'<button class="btn blue" id="adm">🛠 관리자</button>':'')+
 '<button class="btn ghost" id="upd">🔔 업데이트 확인</button><button class="linkbtn" id="srv">서버 설정 ('+(hasServer()?"연결됨":"미설정")+')</button>'+
 '<div class="small" style="margin-top:8px">총 XP ⭐ '+S.xp+' · 총 '+BANK.length+'문제 · 버전 '+APP_VER+'</div><div class="small" style="margin-top:4px">📌 통합과학·영어는 업데이트 예정</div></div>';
 var el=mount(h);
 el.querySelector("#snd").onclick=function(){S.sound=!S.sound;save();if(S.sound)play("correct");settings();};
 el.querySelector("#srv").onclick=function(){serverSheet(settings);};
 el.querySelector("#upd").onclick=function(){checkUpdate(true);};
 el.querySelector("#drk").onclick=function(){S.dark=!S.dark;save();applyDark();settings();};el.querySelector("#bdg").onclick=badgeSheet;el.querySelector("#ddb").onclick=ddaySheet;var adm=el.querySelector("#adm");if(adm)adm.onclick=function(){adminPage();};
 var rmh=el.querySelector("#rmh");if(rmh)rmh.onchange=function(){var v=+this.value;S.remind=v?{on:true,h:v}:{on:false,h:S.remind.h};save();nativeSync();if(v&&window.Store&&Store.askNotif)Store.askNotif();toast(v?"매일 "+v+"시에 확인할게 🔔":"알림 껐어");};
 var avp=el.querySelector("#avp");if(avp){var avf=el.querySelector("#avf");avp.onclick=function(){avf.click();};avf.onchange=function(){if(avf.files&&avf.files[0])setAvatar(avf.files[0]);};}
 var avd=el.querySelector("#avd");if(avd)avd.onclick=function(){rpc("set_avatar",{p_token:S.acc.token,p_data:null}).then(function(){S.acc.avatar=null;save();toast("사진을 지웠어");settings();}).catch(function(e){toast(e.message);});};
 var li=el.querySelector("#li");if(li)li.onclick=function(){authScreen("login");};
 var lo=el.querySelector("#lo");if(lo)lo.onclick=function(){var t=S.acc.token;rpc("logout",{p_token:t}).catch(function(){});S.acc=null;save();toast("로그아웃했어 (이 폰의 기록은 그대로)");settings();};
 var sv=el.querySelector("#sv");if(sv)sv.onclick=function(){var n=el.querySelector("#nm").value.trim(),g=el.querySelector("#lg").value.trim();
  rpc("set_profile",{p_token:S.acc.token,p_name:n,p_league:g}).then(function(){S.acc.name=n;S.acc.league=g;save();toast(g?"저장 완료! 리그 참가 🏆":"저장 완료");return pushXP();}).catch(function(e){toast(e.message);});};}
/* ---- 레슨 ---- */
function start(uid){regen();var practice=uid==="wrong"||String(uid).indexOf("wnote")===0;
 if(!practice&&!infOn()&&S.hearts<=0){toast("하트가 없어! 오답 복습으로 충전하자");return;}
 var pool=poolOf(uid);if(!pool.length){toast(uid==="wrong"||String(uid).indexOf("wnote")===0?"복습할 틀린 문제가 없어 👍 (다 정복!)":uid==="due"?"오늘 복습할 문제는 다 했어 👍":"아직 문제가 없어");return;}
 if(uid==="due"&&!pool.length){toast("오늘 복습할 문제는 다 했어 👍");return;}
 var q=shuf(pickFresh(pool,Math.min(10,pool.length)));
 L={uid:uid,practice:practice,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:0};render();}
function render(){var x=L.q[L.i];L.state="ask";L.sel=null;
 var pct=Math.round(L.done/L.total*100);
 var h='<div class="lesson"><div class="lhead"><button class="x" id="qx">✕</button><div class="prog"><i style="width:'+pct+'%"></i></div>'+(L.exam?'':'<button class="hintb" id="hint">💡10</button>')+'<span class="hearts">'+(L.exam?'⏱ <b id="tmr">'+fmtT(L.exam.end-Date.now())+'</b>':L.practice||infOn()?icon("infinity","ti"):icon("heart","ti")+S.hearts)+'</span></div><div class="qa" id="qa"></div><div class="foot" id="ft"><div class="in"><button class="btn" id="chk" disabled>확인</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));
 document.getElementById("qx").onclick=quit;
 var qa=document.getElementById("qa");
 var tagN={fill:"이름 쓰기",mcq:"고르기",ox:"O / X",order:"순서 배열",match:"짝 맞추기",cloze:"빈칸 채우기",type:"빈칸 직접 쓰기",spot:"틀린 곳 찾기",tl:"연표 끼워 넣기",bogi:"보기 고르기",calc:"계산하기",sort:"분류하기"}[x.t];if(x.src)tagN="사료 읽기";if(x.tb&&x.t==="mcq")tagN="자료 해석";if(x.lv===2)tagN=icon("adv","qi")+" 심화 · "+tagN;if(x.lv===3)tagN="💀 초고난도 · "+tagN;
 if(L.retry[x.id])tagN="🔁 다시 도전 · "+tagN;
 qa.appendChild($('<div><span class="tag">'+tagN+'</span>'+(L.combo>=3?' <span class="tag" style="background:#fff4e0;color:#c2410c">🔥 '+L.combo+'연속</span>':'')+'</div>'));
 var chk=document.getElementById("chk");chk.onclick=check;L.hinted=0;var hb=document.getElementById("hint");if(hb){hb.onclick=useHint;if(["mcq","cloze","fill","type","bogi","calc","sort"].indexOf(x.t)<0)hb.style.visibility="hidden";}
 if(x.tb&&x.t!=="bogi"&&x.t!=="calc"&&x.t!=="mcq")qa.appendChild($(tbHTML(x.tb)));
 if(x.t==="fill"||x.t==="type"){if(x.t==="type"){var tp=String(x.q).split("___");qa.appendChild($('<div class="qt cloze">'+esc(tp[0])+'<span class="blank" id="blank">　？　</span>'+esc(tp[1]||"")+'</div>'));}else qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));
  var inp=$('<input class="inp" placeholder="정답 입력" autocomplete="off" autocorrect="off" spellcheck="false">');qa.appendChild(inp);qa.appendChild($('<div class="hint">띄어쓰기·가운뎃점은 상관없어. 글자는 정확히!</div>'));
  var comp=false;inp.addEventListener("compositionstart",function(){comp=true;});inp.addEventListener("compositionend",function(){comp=false;upd();});
  function upd(){chk.disabled=!inp.value.trim();}inp.addEventListener("input",upd);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&!comp&&!e.isComposing&&inp.value.trim()){e.preventDefault();check();}});
  L.inp=inp;setTimeout(function(){try{inp.focus();}catch(e){}},200);}
 else if(x.t==="mcq"){if(x.p)qa.appendChild($('<div class="srcbox">'+esc(x.p)+'</div>'));if(x.tb)qa.appendChild($(tbHTML(x.tb)));qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));
  shuf(x.o.map(function(_,k){return k;})).forEach(function(k){var b=$('<button class="opt">'+esc(x.o[k])+'</button>');b.onclick=function(){if(L.state!=="ask")return;qa.querySelectorAll(".opt").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=k;chk.disabled=false;};qa.appendChild(b);});}
 else if(x.t==="ox"){qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));
  var row=$('<div class="ox"></div>');[[true,"⭕"],[false,"❌"]].forEach(function(p){var b=$('<button class="opt">'+p[1]+'</button>');b.onclick=function(){if(L.state!=="ask")return;row.querySelectorAll(".opt").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=p[0];chk.disabled=false;};row.appendChild(b);});qa.appendChild(row);}
 else if(x.t==="match"){qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));L.mm=0;L.mdone=0;L.msel=null;
  var grid=$('<div class="mgrid"><div class="mcol" id="ml"></div><div class="mcol" id="mr"></div></div>');qa.appendChild(grid);
  shuf(x.pairs.map(function(_,k){return k;})).forEach(function(k){var b=$('<button class="mchip">'+esc(x.pairs[k][0])+'</button>');b.dataset.k=k;b.dataset.s="L";grid.querySelector("#ml").appendChild(b);});
  shuf(x.pairs.map(function(_,k){return k;})).forEach(function(k){var b=$('<button class="mchip">'+esc(x.pairs[k][1])+'</button>');b.dataset.k=k;b.dataset.s="R";grid.querySelector("#mr").appendChild(b);});
  grid.querySelectorAll(".mchip").forEach(function(b){b.onclick=function(){if(L.state!=="ask"||b.classList.contains("mok"))return;
   if(!L.msel||L.msel.dataset.s===b.dataset.s){if(L.msel)L.msel.classList.remove("msel");L.msel=b;b.classList.add("msel");return;}
   var a1=L.msel;a1.classList.remove("msel");L.msel=null;
   if(a1.dataset.k===b.dataset.k){a1.classList.add("mok");b.classList.add("mok");L.mdone++;play("correct");if(L.mdone===x.pairs.length){chk.disabled=false;check();}}
   else{L.mm++;[a1,b].forEach(function(z){z.classList.add("mbad");setTimeout(function(){z.classList.remove("mbad");},450);});}};});
  chk.textContent="짝을 모두 맞춰";}
 else if(x.t==="cloze"){var parts=String(x.q).split("___");
  var sent=$('<div class="qt cloze">'+esc(parts[0])+'<span class="blank" id="blank">　　　</span>'+esc(parts[1]||"")+'</div>');qa.appendChild(sent);
  var row=$('<div class="chips"></div>');shuf(x.o).forEach(function(o){var b=$('<button class="cchip2">'+esc(o)+'</button>');b.onclick=function(){if(L.state!=="ask")return;row.querySelectorAll(".cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=o;sent.querySelector("#blank").textContent=o;sent.querySelector("#blank").classList.add("filled");chk.disabled=false;};row.appendChild(b);});
  qa.appendChild(row);}
 else if(x.t==="spot"){qa.appendChild($('<div class="qt">틀린 부분을 탭해 봐</div>'));
  var sp=$('<div class="spot"></div>');x.tk.forEach(function(t,k){var b=$('<button class="stok">'+esc(t)+'</button>');b.onclick=function(){if(L.state!=="ask")return;sp.querySelectorAll(".stok").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=k;chk.disabled=false;};sp.appendChild(b);});qa.appendChild(sp);}
 else if(x.t==="tl"){qa.appendChild($('<div class="qt"><b>'+esc(x.tg)+'</b>은(는) 어디에 들어갈까?</div>'));
  var tl=$('<div class="tline"></div>');for(var g=0;g<=x.ev.length;g++){(function(g){var b=$('<button class="tgap">＋ 여기</button>');b.onclick=function(){if(L.state!=="ask")return;tl.querySelectorAll(".tgap").forEach(function(z){z.classList.remove("sel");z.textContent="＋ 여기";});b.classList.add("sel");b.textContent=x.tg;L.sel=g;chk.disabled=false;};tl.appendChild(b);})(g);if(g<x.ev.length)tl.appendChild($('<div class="tev">'+esc(x.ev[g])+'</div>'));}
  qa.appendChild(tl);qa.appendChild($('<div class="hint">위가 먼저, 아래가 나중이야</div>'));}
 else if(x.t==="bogi"){if(x.p)qa.appendChild($('<div class="srcbox">'+esc(x.p)+'</div>'));if(x.tb)qa.appendChild($(tbHTML(x.tb)));
  qa.appendChild($('<div class="qt">'+esc(x.q)+(/골라/.test(x.q)?'':' <span class="small">· 옳은 것을 모두 골라</span>')+'</div>'));L.bsel={};
  var bx=$('<div class="bogi"></div>');x.st.forEach(function(t,k){var b=$('<button class="bgi"><b>'+BG[k]+'.</b> '+esc(t)+'</button>');b.onclick=function(){if(L.state!=="ask")return;if(L.bsel[k])delete L.bsel[k];else L.bsel[k]=1;b.classList.toggle("sel",!!L.bsel[k]);chk.disabled=!Object.keys(L.bsel).length;};bx.appendChild(b);});qa.appendChild(bx);}
 else if(x.t==="calc"){if(x.p)qa.appendChild($('<div class="srcbox">'+esc(x.p)+'</div>'));if(x.tb)qa.appendChild($(tbHTML(x.tb)));qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));
  var row=$('<div class="calcrow"></div>');var inp=$('<input class="inp" inputmode="'+(x.a<0?"text":"decimal")+'" placeholder="'+(x.a<0?"숫자 입력 (음수면 − 붙이기)":"숫자만 입력")+'" autocomplete="off">');row.appendChild(inp);if(x.un)row.appendChild($('<span class="cun">'+esc(x.un)+'</span>'));qa.appendChild(row);
  qa.appendChild($('<div class="hint">쉼표는 넣어도 되고 안 넣어도 돼</div>'));inp.addEventListener("input",function(){chk.disabled=!inp.value.trim();});
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&inp.value.trim()){e.preventDefault();check();}});L.inp=inp;setTimeout(function(){try{inp.focus();}catch(e){}},200);}
 else if(x.t==="sort"){qa.appendChild($('<div class="qt">'+esc(x.q)+' <span class="small">· 하나씩 어디에 속하는지 골라</span></div>'));L.ssel=x.it.map(function(){return -1;});L.sord=shuf(x.it.map(function(_,k){return k;}));
  var sw=$('<div class="srt"></div>');L.sord.forEach(function(k){var r=$('<div class="srow"><div class="stx">'+esc(x.it[k])+'</div><div class="sbt"></div></div>');r.dataset.k=k;
   x.cat.forEach(function(c,ci){var b=$('<button class="scat">'+esc(c)+'</button>');b.onclick=function(){if(L.state!=="ask")return;L.ssel[k]=ci;r.querySelectorAll(".scat").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");chk.disabled=L.ssel.indexOf(-1)>=0;};r.querySelector(".sbt").appendChild(b);});sw.appendChild(r);});qa.appendChild(sw);}
 else if(x.t==="order"){qa.appendChild($('<div class="qt">'+esc(x.q)+' <span class="small">· 먼저 일어난 것부터 탭!</span></div>'));
  var idx=x.it.map(function(_,k){return k;}),b=shuf(idx),tries=0;while(b.join()===idx.join()&&tries++<5)b=shuf(idx);
  L.bank=b;L.placed=[];qa.appendChild($('<div class="lbl">내 배열 (탭하면 빠짐)</div>'));L.az=$('<div class="zone"></div>');qa.appendChild(L.az);
  qa.appendChild($('<div class="lbl">카드</div>'));L.bz=$('<div class="zone bank"></div>');qa.appendChild(L.bz);drawOrder();}}
function drawOrder(){var x=L.q[L.i];L.az.innerHTML="";L.bz.innerHTML="";
 if(!L.placed.length)L.az.appendChild($('<div class="empty">여기에 순서대로 쌓여</div>'));
 L.placed.forEach(function(k,p){var c=$('<button class="chip"><b>'+(p+1)+'</b>'+esc(x.it[k])+'</button>');c.onclick=function(){if(L.state!=="ask")return;L.placed.splice(p,1);L.bank.push(k);drawOrder();};L.az.appendChild(c);});
 L.bank.forEach(function(k,p){var c=$('<button class="chip">'+esc(x.it[k])+'</button>');c.onclick=function(){if(L.state!=="ask")return;L.bank.splice(p,1);L.placed.push(k);drawOrder();};L.bz.appendChild(c);});
 if(!L.bank.length)L.bz.appendChild($('<div class="empty">다 넣었어! 확인 눌러</div>'));
 document.getElementById("chk").disabled=L.bank.length>0;}
function check(){if(L.state!=="ask")return;var x=L.q[L.i],ok=false,ans="";
 if(x.t==="fill"||x.t==="type"){ok=[x.a].concat(x.alt||[]).map(norm).indexOf(norm(L.inp.value))>=0;ans=x.a;L.inp.blur();}
 else if(x.t==="mcq"){if(L.sel===null)return;ok=L.sel===x.a;ans=x.o[x.a];}
 else if(x.t==="ox"){if(L.sel===null)return;ok=L.sel===x.a;ans=x.a?"⭕":"❌";}
 else if(x.t==="match"){if(L.mdone<x.pairs.length)return;ok=L.mm===0;ans=x.pairs.map(function(p){return esc(p[0])+" ↔ "+esc(p[1]);}).join("<br>");}
 else if(x.t==="cloze"){if(L.sel===null)return;ok=L.sel===x.a;ans=x.a;}
 else if(x.t==="spot"){if(L.sel===null)return;ok=L.sel===x.w;var tks=document.querySelectorAll(".stok");tks[x.w].classList.add("ok");if(!ok)tks[L.sel].classList.add("ng");ans=esc(x.tk[x.w])+" → <b>"+esc(x.fix)+"</b>";}
 else if(x.t==="tl"){if(L.sel===null)return;ok=L.sel===x.pos;var ev=x.ev.slice();ev.splice(x.pos,0,"<b>"+esc(x.tg)+"</b>");ans=ev.map(function(e,k){return (k+1)+". "+(e.indexOf("<b>")===0?e:esc(e));}).join("<br>");}
 else if(x.t==="bogi"){var ks=Object.keys(L.bsel).map(Number).sort();if(!ks.length)return;ok=ks.join()===x.a.slice().sort().join();
  document.querySelectorAll(".bgi").forEach(function(b,k){var c=x.a.indexOf(k)>=0;b.classList.add(c?"ok":(L.bsel[k]?"ng":"no"));});ans=x.a.slice().sort().map(function(k){return BG[k];}).join(", ");}
 else if(x.t==="calc"){var v=parseNum(L.inp.value);ok=!isNaN(v)&&Math.abs(v-x.a)<=(x.tol||1e-9);ans=fmtNum(x.a)+(x.un||"");L.inp.blur();}
 else if(x.t==="sort"){if(L.ssel.indexOf(-1)>=0)return;ok=L.ssel.every(function(c,k){return c===x.c[k];});
  document.querySelectorAll(".srow").forEach(function(r){var k=+r.dataset.k;r.classList.add(L.ssel[k]===x.c[k]?"ok":"ng");});
  ans=x.cat.map(function(c,ci){return "<b>"+esc(c)+"</b>: "+x.it.filter(function(_,k){return x.c[k]===ci;}).map(esc).join(", ");}).join("<br>");}
 else if(x.t==="order"){if(L.bank.length)return;ok=L.placed.every(function(k,p){return k===p;});
  L.az.querySelectorAll(".chip").forEach(function(c,p){c.classList.add(L.placed[p]===p?"ok":"ng");});
  ans=x.it.map(function(s,k){return (k+1)+". "+esc(s);}).join("<br>");}
 if(L.exam){examAnswer(x,ok,ans,x.t==="order"||x.t==="match"||x.t==="spot"||x.t==="tl"||x.t==="sort");return;}
 L.state="fb";var r=rec(x.id);r.seen++;
 if(ok){play("correct");L.combo++;evt("correct");if(["type","spot","tl","bogi","calc","sort"].indexOf(x.t)>=0||x.src)evt("newtype");if(!L.retry[x.id]){L.xp+=2;r.b=Math.min(5,r.b+1);if(r.w>0)r.fx=(r.fx||0)+1;}else{r.b=Math.max(r.b,1);}r.due=dayNum(today())+IV[r.b];L.done++;}
 else{play("wrong");L.combo=0;r.w++;r.b=0;r.fx=0;r.due=dayNum(today());if(!L.practice&&!infOn()){if(S.hearts===5)S.hts=Date.now();S.hearts=Math.max(0,S.hearts-1);}
  if(!L.retry[x.id]){L.retry[x.id]=1;L.q.push(x);}else{L.done++;}}
 save();
 var ft=document.getElementById("ft");ft.className="foot "+(ok?"okf":"ngf");
 var multi=x.t==="order"||x.t==="match"||x.t==="spot"||x.t==="tl"||x.t==="sort";var msg=ok?'<div class="fb ok">'+(L.combo>=5?"미쳤다! ":"")+'정답! 🔥</div>':'<div class="fb ng">'+(x.t==="match"?"오답! 짝을 "+L.mm+"번 틀렸어":"오답! 정답: "+(multi?"":esc(ans)))+'</div>'+(multi?'<div class="fe">'+ans+'</div>':'');
 var hs=document.querySelector(".hearts");if(hs&&!L.practice)hs.innerHTML=(infOn()?icon("infinity","ti"):icon("heart","ti")+heartLabel());
 document.querySelector(".prog i").style.width=Math.round(L.done/L.total*100)+"%";
 var out=!L.practice&&!infOn()&&S.hearts<=0;
 ft.innerHTML='<div class="in">'+msg+(x.e?'<div class="fe">💡 '+esc(x.e)+'</div>':'')+'<button class="rep" id="rep">🚩 문제 신고</button><button class="btn '+(ok?"":"red")+'" id="nx">'+(out?"하트 소진…":"계속")+'</button></div>';
 document.getElementById("rep").onclick=function(){reportSheet(x);};if(x.t==="type"){var bk=document.getElementById("blank");if(bk){bk.textContent=x.a;bk.classList.add("filled");}}
 document.getElementById("nx").onclick=function(){if(out){fail();return;}L.i++;if(L.i>=L.q.length)finish();else render();};}
function streakUp(){var t=today();if(S.last===t)return false;var y=S.last?dayNum(t)-dayNum(S.last):99;S.streak=(y===1)?S.streak+1:1;S.last=t;return true;}
function finish(){var perfect=Object.keys(L.retry).length===0;var gain=L.xp+10+(perfect?5:0)+(L.ntype==="trophy"?15:0);
 if(L.node!==undefined){if(!S.path)S.path={};S.path[L.key]=Math.max(pathDone(L.key),L.node+1);if(L.ntype==="trophy"&&!isAdv(L.key)&&buildPath(L.key+"+").length)setTimeout(function(){toast("🔥 심화 단계가 열렸어!");},900);}
 var gemGain=5+(perfect?5:0)+(L.ntype==="trophy"?20:0);S.gems=(S.gems||0)+gemGain;
 weekRoll();S.xp+=gain;S.wk.xp+=gain;if(S.daily.d!==today())S.daily={d:today(),xp:0};S.daily.xp+=gain;var up=streakUp();if(L.practice)S.hearts=Math.min(5,S.hearts+1);save();
 play("complete");syncUp();
 var s0=st();s0.lessons=(s0.lessons||0)+1;if(perfect)s0.perfects=(s0.perfects||0)+1;if(L.uid==="wrong"||L.uid==="due"||String(L.uid).indexOf("wnote")===0||L.ntype==="review"){s0.reviews=(s0.reviews||0)+1;evt("review");}
 evt("lesson");if(perfect)evt("perfect");evt("xp",gain);checkBadges();if(up)milestone();
 var shareT={title:perfect?"올킬! 💯":"레슨 완료!",lines:["⭐ +"+gain+" XP","🔥 "+S.streak+"일 연속"],mood:perfect?"cheer":"happy"};
 var acc=Math.round(L.total/(L.total+Object.keys(L.retry).length)*100);
 var h='<div class="lesson"><div class="done"><img class="mascot pop" src="img/finny_'+(perfect?"cheer":"happy")+'.png" alt="피니"><h2>'+(perfect?"올킬! 완벽해 🏆":"레슨 완료! 🎉")+'</h2><div class="bubble solo">'+pick(perfect?FIN.perfect:FIN.done)+'</div><div class="cards">'+
 '<div class="card"><div class="k" style="background:#f5a524">획득 XP</div><div class="v">+'+gain+'</div></div>'+
 '<div class="card"><div class="k" style="background:#3fb950">정확도</div><div class="v">'+acc+'%</div></div>'+
 '<div class="card"><div class="k" style="background:#3b82f6">보석</div><div class="v">💎+'+gemGain+'</div></div></div>'+
 '<div class="weekbox"><div class="small">이번 주 XP</div><div class="wv">'+S.wk.xp+' XP</div><div id="rk" class="small">'+(online()?"친구 순위 확인 중…":"로그인하면 친구와 주간 XP로 경쟁할 수 있어")+'</div></div>'+
 (up&&S.streak>1?'<p class="small" style="margin-top:10px">🔥 '+S.streak+'일 연속 학습!</p>':'')+(L.practice?'<p class="small">오답 복습 보너스: ❤️ +1</p>':'')+'</div><div class="foot"><div class="in"><button class="btn" id="hm">계속</button><button class="linkbtn" id="shr">📸 결과 자랑하기</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));document.getElementById("hm").onclick=home;document.getElementById("shr").onclick=function(){shareT.lines.splice(1,0,"🎯 정확도 "+acc+"%");shareCard(shareT);};L=null;markStudy();askNotifOnce();
 if(!loggedIn()&&hasServer())setTimeout(loginPrompt,700);
 if(online())pushXP().then(friendsLoad).then(function(rows){var el=document.getElementById("rk");if(!el||!rows)return;
  var rk=rows.filter(function(r){return r.status==="me"||r.status==="friend";}).sort(function(a,b){return b.xp-a.xp;});
  if(rk.length<=1){el.innerHTML="리그 탭에서 친구를 추가해 봐 👥";return;}
  var i=rk.findIndex(function(r){return r.status==="me";});
  el.innerHTML='친구 중 <b>'+(i+1)+'위</b> / '+rk.length+'명'+(i>0?' · '+esc(rk[i-1].name)+'까지 '+(rk[i-1].xp-rk[i].xp+1)+' XP':' 👑');}).catch(function(){var el=document.getElementById("rk");if(el)el.textContent="서버 연결 실패 (기록은 저장됨)";});}
function fail(){var h='<div class="lesson"><div class="done"><img class="mascot" src="img/finny_sad.png" alt="피니"><h2>하트를 다 썼어 💔</h2><div class="bubble solo">'+pick(FIN.fail)+'</div><p class="small">틀린 문제는 오답 복습에 들어갔어.<br>오답 복습은 하트 없이 풀 수 있고, 끝내면 ❤️+1!</p></div><div class="foot"><div class="in"><button class="btn" id="buy">💎 200으로 하트 가득 충전 (보유 '+S.gems+')</button><button class="btn blue" id="pr" style="margin-top:10px">오답 복습 하러 가기</button><button class="btn ghost" id="hm">홈으로</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));var lastL=L;L=null;document.getElementById("pr").onclick=function(){start("wrong");};var bb=document.getElementById("buy");if(S.gems<200)bb.disabled=true;bb.onclick=function(){S.gems-=200;S.hearts=5;S.hts=Date.now();save();syncUp();play("correct");toast("💖 하트 가득! 이어서 하자");if(lastL){L=lastL;L.i++;if(L.i>=L.q.length)finish();else render();}else home();};document.getElementById("hm").onclick=home;}
function quit(){if(!L)return;var b=document.getElementById("qx");if(L.done===0||(b&&b.getAttribute("data-c"))){home();return;}
 if(b){b.setAttribute("data-c","1");toast("한 번 더 누르면 레슨 종료");setTimeout(function(){if(b)b.removeAttribute("data-c");},2000);}}
/* ===== 2.0 ===== */
function fmtDay(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function applyFreeze(){if(!S.last||!S.streak)return;var gap=dayNum(today())-dayNum(S.last);if(gap<2)return;var miss=gap-1;
 if((S.freeze||0)>=miss){S.freeze-=miss;var y=new Date();y.setDate(y.getDate()-1);S.last=fmtDay(y);syncUp();setTimeout(function(){toast("🧊 프리즈 "+miss+"개로 "+S.streak+"일 연속을 지켰어!");},500);}}
function streakSheet(){var on=S.last===today();
 var h='<div class="sheet"><div class="sh-in" style="text-align:center"><div class="pop">'+icon("flame","big"+(on?"":" off"))+'</div><div class="nct" style="color:#ea580c">'+S.streak+'일 연속 학습</div><div class="small">'+(on?"오늘 불꽃 켜짐 🔥":"오늘 레슨 하나 하면 불꽃이 켜져")+'</div>'+
 '<div class="fzrow">'+[0,1].map(function(i){return '<span class="fzslot'+(i<S.freeze?" on":"")+'">'+icon("freeze","si")+'</span>';}).join("")+'</div><div class="small">스트릭 프리즈 '+S.freeze+' / 2 · 하루 빠지면 자동으로 1개 사용</div>'+
 (S.freeze<2?'<button class="btn blue" id="fzb" style="margin-top:12px">'+icon("gem","ti")+'100으로 프리즈 사기</button>':'')+'<button class="btn ghost" id="cx">닫기</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 var b=sh.querySelector("#fzb");if(b)b.onclick=function(){if(S.gems<100){toast("보석이 부족해 💎");return;}S.gems-=100;S.freeze=Math.min(2,S.freeze+1);save();syncUp();play("correct");toast("🧊 프리즈 장착! ("+S.freeze+"/2)");sh.remove();refresh();};}
function nativeSync(){try{if(window.Store&&Store.setReminder){Store.setReminder(!!S.remind.on,S.remind.h||21,0);Store.setPoke(loggedIn());}}catch(e){}}
function askNotifOnce(){if(S.askedNotif)return;S.askedNotif=1;save();try{if(window.Store&&Store.askNotif)Store.askNotif();}catch(e){}}
function markStudy(){if(online())rpc("mark_study",{p_token:S.acc.token}).catch(function(){});}
function pollPokes(){if(!online())return;rpc("poll_pokes",{p_token:S.acc.token}).then(function(r){if(r&&r.length){play("correct");toast("👉 "+r[r.length-1].from_name+(r.length>1?" 외 "+(r.length-1)+"명이":"가")+" 너를 찔렀어! 같이 공부하자");}}).catch(function(){});}
function loginPrompt(){if(L||loggedIn()||document.querySelector(".sheet"))return;
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">잠깐! 기록이 이 폰에만 있어</div>'+
 '<div class="bubble solo" style="text-align:left">가입하면<br>'+icon("gem","ti")+' <b>보석 300개</b> 바로 지급<br>☁️ 기록 서버 백업 (폰 바꿔도 OK)<br>👥 친구 리그 · 🔥 친구 스트릭 · 👉 찌르기</div>'+
 '<button class="btn" id="lgo">30초 만에 가입하기</button><button class="btn ghost" id="lgl">이미 계정 있어 (로그인)</button><button class="linkbtn" id="cx">나중에</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#lgo").onclick=function(){sh.remove();authScreen("signup");};sh.querySelector("#lgl").onclick=function(){sh.remove();authScreen("login");};}
var REP_R=["정답이 틀렸어","해설이 이상해","문제가 애매해","오타가 있어","기타"];
function reportSheet(x){var sel=null;
 var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">🚩 문제 신고</div><div class="small" style="margin-bottom:8px">'+esc(String(x.q).slice(0,80))+'</div><div class="chips" id="rr">'+REP_R.map(function(r){return '<button class="cchip2">'+r+'</button>';}).join("")+'</div>'+
 '<textarea class="inp" id="rm" maxlength="140" rows="3" placeholder="뭐가 이상한지 적어 주면 고치기 쉬워 (선택)"></textarea><button class="btn" id="rs" disabled>보내기</button><button class="btn ghost" id="cx">취소</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelectorAll("#rr .cchip2").forEach(function(b){b.onclick=function(){sh.querySelectorAll("#rr .cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");sel=b.textContent;sh.querySelector("#rs").disabled=false;};});
 sh.querySelector("#rs").onclick=function(){if(!hasServer()){toast("서버 연결이 없어");return;}
  rpc("report_item",{p_token:loggedIn()?S.acc.token:null,p_target:String(x.id).slice(0,80),p_reason:sel,p_msg:(sh.querySelector("#rm").value.trim()+" ‖ "+String(x.q)).slice(0,300),p_ver:APP_VER})
  .then(function(){toast("신고 고마워! 확인하고 고칠게 🐬");sh.remove();}).catch(function(e){toast(e.message);});};}
function setAvatar(file){var fr=new FileReader();fr.onload=function(){cropSheet(fr.result,function(d){rpc("set_avatar",{p_token:S.acc.token,p_data:d}).then(function(){S.acc.avatar=d;save();toast("프로필 사진 바꿨어 📸");settings();}).catch(function(e){toast(e.message);});});};fr.readAsDataURL(file);}
function setAvatarOld(file){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas"),n=128;c.width=n;c.height=n;var g=c.getContext("2d"),m=Math.min(im.width,im.height);
  g.fillStyle="#fff";g.fillRect(0,0,n,n);g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,n,n);var q=0.82,d=c.toDataURL("image/jpeg",q);while(d.length>38000&&q>0.3){q-=0.15;d=c.toDataURL("image/jpeg",q);}
  rpc("set_avatar",{p_token:S.acc.token,p_data:d}).then(function(){S.acc.avatar=d;save();toast("프로필 사진 바꿨어 📸");settings();}).catch(function(e){toast(e.message);});};im.onerror=function(){toast("사진을 못 읽었어");};im.src=fr.result;};fr.readAsDataURL(file);}
/* 친구 스트릭 */
function fsView(lb,friends){var box=lb.querySelector("#fsl");if(!box)return;
 rpc("fs_list",{p_token:S.acc.token}).then(function(rows){rows=rows||[];var used=rows.length;lb.querySelector("#fsn").textContent=used+" / 5";var h="";
  rows.forEach(function(r){if(r.status==="active"){var both=r.me_today&&r.other_today;
    h+='<div class="row fs" data-pid="'+r.other+'"><span class="fsc'+(r.alive?"":" off")+'">'+icon("flame","ti"+(both?"":" off"))+r.cnt+'</span>'+avHTML(r.avatar,r.name)+'<span class="nm">'+esc(r.name)+'<span class="uid">나 '+(r.me_today?"✅":"⬜")+' · 친구 '+(r.other_today?"✅":"⬜")+'</span></span>'+(!r.other_today?'<button class="mini-btn pk" data-poke2="'+r.other+'" data-n="'+esc(r.name)+'">👉</button>':'')+'</div>';}
   else if(r.status==="incoming")h+='<div class="row req">'+avHTML(r.avatar,r.name)+'<span class="nm">'+esc(r.name)+'<span class="uid">친구 스트릭 초대</span></span><button class="mini-btn ok" data-fsa="'+r.other+'">시작</button><button class="mini-btn" data-fsr="'+r.other+'">거절</button></div>';
   else h+='<div class="row req">'+avHTML(r.avatar,r.name)+'<span class="nm">'+esc(r.name)+'<span class="uid">수락 대기 중</span></span><button class="mini-btn" data-fsr="'+r.other+'">취소</button></div>';});
  var ids={};rows.forEach(function(r){ids[r.other]=1;});var cand=friends.filter(function(f){return !ids[f.player_id];});
  if(!rows.length)h+='<div class="small" style="padding:4px 2px 8px">둘 다 하루에 레슨 1개 이상 하면 불꽃이 이어져. 최대 5명!</div>';
  if(used<5&&cand.length)h+='<div class="fsadd">'+cand.map(function(f){return '<button class="mini-btn" data-fsi="'+f.player_id+'">🔥+ '+esc(f.name)+'</button>';}).join("")+'</div>';
  box.innerHTML=h;box.querySelectorAll(".row[data-pid]").forEach(function(r){r.onclick=function(e){if(e.target.closest("button"))return;profileSheet(r.getAttribute("data-pid"));};});
  box.querySelectorAll("[data-fsi]").forEach(function(b){b.onclick=function(){rpc("fs_invite",{p_token:S.acc.token,p_other:b.getAttribute("data-fsi")}).then(function(r){toast(r==="active"?"🔥 친구 스트릭 시작!":"초대를 보냈어 📨");fsView(lb,friends);}).catch(function(e){toast(e.message);});};});
  box.querySelectorAll("[data-fsa]").forEach(function(b){b.onclick=function(){rpc("fs_respond",{p_token:S.acc.token,p_other:b.getAttribute("data-fsa"),p_accept:true}).then(function(){toast("🔥 친구 스트릭 시작!");fsView(lb,friends);}).catch(function(e){toast(e.message);});};});
  box.querySelectorAll("[data-fsr]").forEach(function(b){b.onclick=function(){rpc("fs_respond",{p_token:S.acc.token,p_other:b.getAttribute("data-fsr"),p_accept:false}).then(function(){fsView(lb,friends);}).catch(function(e){toast(e.message);});};});
  box.querySelectorAll("[data-poke2]").forEach(function(b){b.onclick=function(){rpc("poke",{p_token:S.acc.token,p_to:b.getAttribute("data-poke2")}).then(function(){toast("👉 "+b.getAttribute("data-n")+"를 찔렀어!");b.disabled=true;}).catch(function(e){toast(e.message);});};});
 }).catch(function(e){box.innerHTML='<div class="small">'+esc(e.message)+'</div>';});}
/* 실전 모드 */
function fmtT(ms){ms=Math.max(0,ms);var t=Math.ceil(ms/1000);return Math.floor(t/60)+":"+("0"+t%60).slice(-2);}
var EX_N={3:6,5:10,10:20,30:50};
function examSheet(){var units=course().units.map(function(u){return u.id;}),pick=units.slice(),min=10;
 var h='<div class="sheet"><div class="sh-in"><div class="qt">⏱ 실전 모드</div><div class="lbl">시간</div><div class="chips" id="et">'+[3,5,10,30].map(function(m){return '<button class="cchip2'+(m===min?" sel":"")+'" data-m="'+m+'">'+m+'분 · '+EX_N[m]+'문제</button>';}).join("")+'</div>'+
 '<div class="lbl">범위 <button class="linkbtn" id="eall" style="margin:0;padding:0 6px">전체 선택/해제</button></div><div class="chips" id="eu">'+course().units.map(function(u){return '<button class="cchip2 sel" data-u="'+u.id+'">'+esc(u.name.replace(/^주제 /,""))+'</button>';}).join("")+'</div>'+
 '<div class="small" style="margin:8px 0">하트 안 줄어 · 문제마다 정답 안 보여줌 · 시간 끝나면 자동 채점</div><button class="btn" id="ego">시작!</button><button class="btn ghost" id="cx">취소</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelectorAll("#et .cchip2").forEach(function(b){b.onclick=function(){sh.querySelectorAll("#et .cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");min=+b.getAttribute("data-m");};});
 function sync(){pick=[];sh.querySelectorAll("#eu .cchip2.sel").forEach(function(z){pick.push(z.getAttribute("data-u"));});sh.querySelector("#ego").disabled=!pick.length;}
 sh.querySelectorAll("#eu .cchip2").forEach(function(b){b.onclick=function(){b.classList.toggle("sel");sync();};});
 sh.querySelector("#eall").onclick=function(){var all=sh.querySelectorAll("#eu .cchip2.sel").length===units.length;sh.querySelectorAll("#eu .cchip2").forEach(function(z){z.classList.toggle("sel",!all);});sync();};
 sh.querySelector("#ego").onclick=function(){sh.remove();examStart(pick,min);};}
function examStart(units,min){var pool=BANK.filter(function(x){return units.indexOf(x.u)>=0&&x.t!=="match";});if(!pool.length){toast("문제가 없어");return;}
 var q=shuf(pickFresh(pool,EX_N[min]));
 L={uid:"exam",practice:true,exam:{end:Date.now()+min*60000,min:min,units:units,res:[],t0:Date.now()},q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:0};render();
 var iv=setInterval(function(){if(!L||!L.exam){clearInterval(iv);return;}var left=L.exam.end-Date.now(),el=document.getElementById("tmr");if(el){el.textContent=fmtT(left);el.parentNode.classList.toggle("hurry",left<30000);}
  if(left<=0){clearInterval(iv);toast("⏰ 시간 끝!");examFinish();}},250);}
function examAnswer(x,ok,ans,html){var r=rec(x.id);r.seen++;noteSeen(x.id);noteSeen(x.id);if(ok){r.b=Math.min(5,r.b+1);if(r.w>0)r.fx=(r.fx||0)+1;r.due=dayNum(today())+IV[r.b];}else{r.w++;r.b=0;r.fx=0;r.due=dayNum(today());}save();
 L.exam.res.push({x:x,ok:ok,ans:ans,html:html});L.done++;L.state="fb";
 var ft=document.getElementById("ft");ft.innerHTML='<div class="in"><div class="fb" style="color:#6b7280">기록했어 ✍️</div></div>';
 setTimeout(function(){if(!L||!L.exam)return;L.i++;if(L.i>=L.q.length)examFinish();else render();},350);}
function examFinish(){if(!L||!L.exam)return;var E=L.exam,n=L.q.length,res=E.res,c=res.filter(function(r){return r.ok;}).length,un=n-res.length,sc=Math.round(c/n*100);
 var used=Math.min(E.min*60000,Date.now()-E.t0),gain=c*2+(sc>=80?10:0),gem=sc>=80?10:sc>=60?5:0;
 weekRoll();S.xp+=gain;S.wk.xp+=gain;if(S.daily.d!==today())S.daily={d:today(),xp:0};S.daily.xp+=gain;S.gems+=gem;var upx=streakUp();save();syncUp();play("complete");L=null;
 var s1=st();s1.exams=(s1.exams||0)+1;evt("exam");evt("xp",gain);s1.exBest=Math.max(s1.exBest||0,sc);s1.exMin=(s1.exMin||0)+(E.min||0);checkBadges();if(upx)milestone();
 var grade=sc>=90?"완벽에 가까워 🏆":sc>=70?"좋아! 조금만 더 🔥":sc>=50?"반은 왔다 💪":"오답 정리 각이다 📒";
 var h='<div class="lesson"><div class="done" style="padding-bottom:120px"><img class="mascot pop" src="img/finny_'+(sc>=70?"cheer":sc>=50?"happy":"sad")+'.png" alt=""><h2>실전 '+sc+'점</h2><div class="bubble solo">'+grade+'</div><div class="cards">'+
 '<div class="card"><div class="k" style="background:#3fb950">정답</div><div class="v">'+c+' / '+n+'</div></div><div class="card"><div class="k" style="background:#6366f1">시간</div><div class="v">'+fmtT(used)+'</div></div><div class="card"><div class="k" style="background:#f5a524">XP</div><div class="v">+'+gain+'</div></div></div>'+
 (gem?'<p class="small">'+icon("gem","ti")+'+'+gem+' 보너스</p>':'')+(un?'<p class="small">못 푼 문제 '+un+'개는 오답 처리</p>':'');
 var wrong=res.filter(function(r){return !r.ok;});
 if(wrong.length){h+='<div class="lbl" style="text-align:left">❌ 틀린 문제 '+wrong.length+'개</div>';wrong.forEach(function(r){var x=r.x,qq=x.t==="tl"?"'"+x.tg+"' 위치":x.q;
  h+='<div class="exw"><div class="exq">'+(x.p?'<span class="small">[사료] </span>':'')+esc(qq)+'</div><div class="exa">정답: '+(r.html?r.ans:esc(r.ans))+'</div>'+(x.e?'<div class="small">💡 '+esc(x.e)+'</div>':'')+'</div>';});}
 h+='</div><div class="foot"><div class="in"><button class="btn" id="again">한 번 더</button><button class="linkbtn" id="shr">📸 점수 자랑하기</button><button class="btn ghost" id="hm">홈으로</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));document.getElementById("hm").onclick=home;document.getElementById("again").onclick=function(){examStart(E.units,E.min);};document.getElementById("shr").onclick=function(){shareCard({title:"실전 "+sc+"점!",lines:["✅ "+c+" / "+n+" 정답","⏱ "+E.min+"분 실전 모드"],mood:sc>=70?"cheer":"happy"});};markStudy();askNotifOnce();if(online())pushXP().catch(function(){});}
/* ===== 2.1 ===== */
var ADMIN="huiseong0630";
function isAdmin(){return loggedIn()&&String(S.acc.username).toLowerCase()===ADMIN;}
function st(){if(!S.st)S.st={};return S.st;}
/* --- 다크 모드 --- */
function applyDark(){document.documentElement.classList.toggle("dark",!!S.dark);}
/* --- D-day --- */
function ddayInfo(){if(!S.dday||!S.dday.date)return null;var p=S.dday.date.split("-");var t=new Date(+p[0],p[1]-1,+p[2]);var n=new Date();n.setHours(0,0,0,0);var d=Math.round((t-n)/864e5);return {d:d,name:S.dday.name||"기말고사"};}
function ddayHTML(){var i=ddayInfo();if(!i)return '<button class="ddbtn add" id="dd">📅 시험 날짜 정하고 D-day 띄우기</button>';
 var lbl=i.d>0?"D-"+i.d:i.d===0?"D-DAY":"D+"+(-i.d);var tip=i.d<0?"시험 끝! 고생했어 🎉":i.d===0?"오늘이야! 피니가 응원할게 🐬":i.d<=7?"⏱ 실전 모드로 마무리하자":i.d<=21?"🔁 간격 복습 꾸준히!":"🗺️ 진도 쭉쭉";
 return '<button class="ddbtn'+(i.d>=0&&i.d<=7?" hot":"")+'" id="dd"><span class="ddl">'+lbl+'</span><span class="ddn">'+esc(i.name)+'<br><small>'+tip+'</small></span></button>';}
function ddaySheet(){var cur=S.dday||{};var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">📅 시험 D-day</div><div class="lbl">이름</div><input class="inp" id="dn" maxlength="14" value="'+esc(cur.name||"한국사2 기말")+'"><div class="lbl">날짜</div><input class="inp" id="dt" type="date" value="'+esc(cur.date||"")+'">'+
 '<button class="btn" id="ok">저장</button>'+(cur.date?'<button class="btn ghost" id="rm">D-day 지우기</button>':'')+'<button class="linkbtn" id="cx">닫기</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#ok").onclick=function(){var d=sh.querySelector("#dt").value;if(!/^\d{4}-\d{2}-\d{2}$/.test(d)){toast("날짜를 골라줘");return;}S.dday={name:sh.querySelector("#dn").value.trim()||"시험",date:d};save();syncUp();sh.remove();refresh();};
 var rm=sh.querySelector("#rm");if(rm)rm.onclick=function(){S.dday=null;save();syncUp();sh.remove();refresh();};}
/* --- 단원 숙련도 --- */
var LV_T=[0,0.15,0.35,0.55,0.75,0.92];
function mastery(uid){var it=BANK.filter(function(x){return x.u===uid;});if(!it.length)return {lv:0,pct:0};var m=0;it.forEach(function(x){var r=S.items[x.id];if(r&&r.b>=2)m++;});var p=m/it.length,lv=0;for(var i=0;i<LV_T.length;i++)if(p>=LV_T[i]&&(i>0||m>0))lv=i;return {lv:lv,pct:Math.round(p*100)};}
function lvHTML(uid){var m=mastery(uid);return '<span class="lvb">'+icon("medal","ti")+'Lv.'+m.lv+' <small>'+m.pct+'%</small></span>';}
/* --- 오답노트 --- */
function wrongNote(filter){filter=filter||"all";TAB="learn";
 var units=course().units,items=BANK.filter(function(x){var r=S.items[x.id];return UNIT_OF[x.u]===S.course&&r&&r.w>0;}).sort(function(a,b){return (S.items[b.id].w-S.items[a.id].w);});
 var shown=filter==="all"?items:items.filter(function(x){return x.u===filter;});
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>📒 오답노트</b><span class="small">'+items.length+'문제</span></div>'+
 '<div class="chips" id="wf"><button class="cchip2'+(filter==="all"?" sel":"")+'" data-f="all">전체</button>'+units.filter(function(u){return items.some(function(x){return x.u===u.id;});}).map(function(u){return '<button class="cchip2'+(filter===u.id?" sel":"")+'" data-f="'+u.id+'">'+esc(u.name.replace(/^주제 /,"").split(" · ")[0])+'</button>';}).join("")+'</div>';
 if(!shown.length)h+='<div class="goal small">틀린 문제가 없어! 깔끔 그 자체 ✨</div>';
 shown.slice(0,80).forEach(function(x){var r=S.items[x.id];h+='<div class="wn"><div class="wnq">'+(x.p?'<div class="srcbox sm">'+esc(x.p)+'</div>':'')+esc(qText(x))+'</div><div class="wna">정답: <b>'+esc(ansText(x))+'</b></div>'+(x.e?'<div class="small">💡 '+esc(x.e)+'</div>':'')+'<div class="wnm">❌ '+r.w+'번 틀림'+(((r.fx||0)>=2?' · ✅ 정복 완료':' · 🔁 정복까지 '+(2-(r.fx||0))+'번 더 맞히기'))+'</div></div>';});
 h+='<button class="btn" id="wr" style="margin-top:6px">'+icon("review","ti")+' 오답만 다시 풀기</button></div>';
 var el=mount(h);el.querySelector("#bk").onclick=home;el.querySelector("#wr").onclick=function(){start(filter==="all"?"wnote":"wnote:"+filter);};
 el.querySelectorAll("#wf .cchip2").forEach(function(b){b.onclick=function(){wrongNote(b.getAttribute("data-f"));};});}
function qText(x){if(x.t==="bogi")return x.q+" "+x.st.map(function(t,k){return BG[k]+". "+t;}).join(" / ");if(x.tb)return x.q+" [자료: "+x.tb.map(function(r){return r.join(" ");}).join(" / ")+"]";if(x.t==="tl")return "'"+x.tg+"'의 위치 · "+x.ev.join(" → ");if(x.t==="spot")return "틀린 곳: "+x.q;if(x.t==="match")return x.q;return x.q;}
function ansText(x){if(x.t==="bogi")return x.a.slice().sort().map(function(k){return BG[k];}).join(", ");if(x.t==="calc")return fmtNum(x.a)+(x.un||"");if(x.t==="sort")return x.cat.map(function(c,ci){return c+": "+x.it.filter(function(_,k){return x.c[k]===ci;}).join(", ");}).join(" / ");if(x.t==="mcq")return x.o[x.a];if(x.t==="ox")return x.a?"O":"X";if(x.t==="order")return x.it.join(" → ");if(x.t==="match")return x.pairs.map(function(p){return p[0]+"="+p[1];}).join(", ");if(x.t==="spot")return x.tk[x.w]+" → "+x.fix;if(x.t==="tl"){var e=x.ev.slice();e.splice(x.pos,0,"["+x.tg+"]");return e.join(" → ");}return x.a;}
/* --- v2.3 신유형 도우미 --- */
var BG=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"];
function parseNum(v){v=String(v).replace(/[−–]/g,"-").replace(/[,\s원%개명배억만]/g,"").replace(/[^\d.\-]/g,"");return v===""?NaN:Number(v);}
function fmtNum(n){var a=Math.abs(n),s=String(Math.round(a*1000)/1000).split(".");s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return (n<0?"-":"")+s.join(".");}
function tbHTML(tb){return '<div class="dtw"><table class="dtb">'+tb.map(function(r,i){return '<tr>'+r.map(function(c,j){var t=(i===0||j===0)?"th":"td";return '<'+t+'>'+esc(String(c))+'</'+t+'>';}).join("")+'</tr>';}).join("")+'</table></div>';}
/* --- 함정 카드 --- */
function trapCards(i){i=i||0;var list=TRAPS.filter(function(t){return UNIT_OF[t.u]===S.course;});if(!list.length){toast("이 과목은 아직 함정 카드가 없어");return;}
 i=(i+list.length)%list.length;var c=list[i];if(!S.trapSeen)S.trapSeen={};S.trapSeen[i]=1;save();checkBadges();
 var un=(course().units.filter(function(u){return u.id===c.u;})[0]||{}).name||"";
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>🪤 함정 카드</b><span class="small">'+(i+1)+' / '+list.length+'</span></div>'+
 '<div class="trap"><div class="small">'+esc(un)+'</div><div class="trt">'+esc(c.t)+'</div><div class="trvs"><div class="trs a"><b>'+esc(c.a[0])+'</b><span>'+esc(c.a[1])+'</span></div><div class="vs">VS</div><div class="trs b"><b>'+esc(c.b[0])+'</b><span>'+esc(c.b[1])+'</span></div></div>'+
 '<div class="trk" id="trk">👆 눌러서 외우는 법 보기</div></div><div class="trnav"><button class="btn ghost" id="pv">← 이전</button><button class="btn" id="nx">다음 →</button></div></div>';
 var el=mount(h);el.querySelector("#bk").onclick=home;el.querySelector("#pv").onclick=function(){trapCards(i-1);};el.querySelector("#nx").onclick=function(){trapCards(i+1);};
 var k=el.querySelector("#trk");k.onclick=function(){k.innerHTML="🔑 "+esc(c.k);k.classList.add("on");};}
/* --- 일일 퀘스트 --- */
var QPOOL=[{id:"l2",t:"레슨 2개 끝내기",n:2,ev:"lesson"},{id:"pf",t:"올킬 1번 하기",n:1,ev:"perfect"},{id:"xp40",t:"XP 40 모으기",n:40,ev:"xp"},{id:"ex",t:"실전 모드 1판",n:1,ev:"exam"},{id:"c15",t:"문제 15개 맞히기",n:15,ev:"correct"},{id:"rv",t:"간격·오답 복습 1번",n:1,ev:"review"},{id:"nt",t:"새 유형 문제 5개 맞히기",n:5,ev:"newtype"}];
function quests(){var t=today();if(!S.dq||S.dq.d!==t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;var p=QPOOL.slice(),pick=[];while(pick.length<3){var k=h%p.length;pick.push(p.splice(k,1)[0].id);h=Math.floor(h/7)+13;}S.dq={d:t,q:pick,p:{},done:{},all:0};}return S.dq;}
function qdef(id){return QPOOL.filter(function(q){return q.id===id;})[0];}
function evt(ev,n){var dq=quests();n=n||1;if(ev==="correct")st().correct=(st().correct||0)+n;var got=[];dq.q.forEach(function(id){var q=qdef(id);if(q.ev!==ev||dq.done[id])return;dq.p[id]=(dq.p[id]||0)+n;if(dq.p[id]>=q.n){dq.done[id]=1;S.gems+=10;got.push(q.t);}});
 if(got.length){var all=dq.q.every(function(id){return dq.done[id];});var msg="✅ 퀘스트 완료: "+got[0]+" 💎+10";if(all&&!dq.all){dq.all=1;S.gems+=20;msg+=" · 🎉 오늘 퀘스트 올클 💎+20";st().qdays=(st().qdays||0)+1;checkBadges();}setTimeout(function(){toast(msg);},1200);}
 save();}
function questHTML(){var dq=quests();var h='<div class="quest"><div class="qh"><b>🎯 오늘의 퀘스트</b><span class="small">하나당 💎10 · 올클 💎+20</span></div>';
 dq.q.forEach(function(id){var q=qdef(id),p=Math.min(q.n,dq.p[id]||0),ok=dq.done[id];h+='<div class="qi'+(ok?" ok":"")+'"><span>'+(ok?"✅":"⬜")+' '+q.t+'</span><span class="qbar"><i style="width:'+Math.round(p/q.n*100)+'%"></i></span><span class="small">'+p+'/'+q.n+'</span></div>';});
 return h+'</div>';}
/* --- 배지 --- */
var BADGES=[{id:"first",ic:"🐣",n:"레슨러",u:"레슨 완료",t:[1,10,30,100,300]},{id:"pf1",ic:"💯",n:"올킬",u:"한 번도 안 틀린 레슨",t:[1,5,15,40,100]},{id:"pf10",ic:"🏅",n:"정답 수집가",u:"맞힌 문제",t:[30,150,500,1500,4000]},{id:"s3",ic:"🔥",n:"불씨",u:"공부한 날",t:[3,10,30,60,120]},{id:"s7",ic:"🔥",n:"불꽃",u:"최고 연속 기록(일)",t:[3,7,14,30,60]},{id:"s30",ic:"☄️",n:"혜성",u:"하루 최고 XP",t:[50,100,200,400,800]},{id:"ex90",ic:"🎯",n:"실전 강자",u:"실전 최고 점수",t:[60,70,80,90,100]},{id:"ex30",ic:"⏱",n:"마라토너",u:"실전 모드 누적 시간(분)",t:[10,30,60,150,300]},{id:"xp1k",ic:"⭐",n:"XP 부자",u:"누적 XP",t:[500,1000,3000,7000,15000]},{id:"xp5k",ic:"🌟",n:"리그 스타",u:"한 주 최고 XP",t:[100,300,600,1200,2500]},{id:"rv5",ic:"🔁",n:"복습러",u:"복습 완료",t:[5,20,50,120,300]},{id:"traps",ic:"🪤",n:"함정 감별사",u:"본 함정 카드",t:[5,10,20,30,40]},{id:"lv5",ic:"👑",n:"단원 마스터",u:"Lv.5 찍은 단원",t:[1,3,6,10,16]},{id:"quest7",ic:"📅",n:"퀘스트 개근",u:"퀘스트 올클한 날",t:[1,7,20,50,100]},{id:"owl",ic:"🦉",n:"올빼미",u:"밤 11시 넘어 공부한 날",t:[1,3,7,15,30]},{id:"bird",ic:"🐦",n:"아침형",u:"아침 7시 전 공부한 날",t:[1,3,7,15,30]}];
var BLV_N=["","브론즈","실버","골드","다이아","마스터"];
function bVal(id){var s=st();switch(id){case "first":return s.lessons||0;case "pf1":return s.perfects||0;case "pf10":return s.correct||0;case "s3":return s.days||0;case "s7":return Math.max(s.best||0,S.streak||0);case "s30":return Math.max(s.bestDay||0,(S.daily&&S.daily.xp)||0);case "ex90":return s.exBest||0;case "ex30":return s.exMin||0;case "xp1k":return S.xp||0;case "xp5k":return Math.max(s.bestWk||0,(S.wk&&S.wk.xp)||0);case "rv5":return s.reviews||0;case "traps":return Object.keys(S.trapSeen||{}).length;case "lv5":var n=0;COURSES.forEach(function(c){if(c.units)c.units.forEach(function(u){try{if(mastery(u.id).lv>=5)n++;}catch(e){}});});return n;case "quest7":return s.qdays||0;case "owl":return s.owl||0;case "bird":return s.bird||0;}return 0;}
function bLv(b,v){var l=0;for(var k=0;k<b.t.length;k++)if(v>=b.t[k])l=k+1;return l;}
function bStored(bs,id){var x=(bs||{})[id];return typeof x==="number"?x:(x?1:0);}
function award(id,lv){if(!S.badges)S.badges={};lv=lv||1;if(bStored(S.badges,id)>=lv)return;S.badges[id]=lv;save();syncUp();var b=BADGES.filter(function(x){return x.id===id;})[0];if(b)setTimeout(function(){whenFree(function(){play("complete");var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small">'+(lv>1?"⬆️ 배지 레벨 업!":"🏆 새 배지 획득!")+'</div><div class="bgw lv'+lv+'"><img class="bgot pop" src="img/bd/'+b.id+'.png" alt=""></div><div class="nct" style="color:var(--ink)">'+b.n+' <span class="blv lv'+lv+'">Lv.'+lv+' '+BLV_N[lv]+'</span></div><div class="small">'+b.u+' '+b.t[lv-1]+' 달성'+(lv<b.t.length?' · 다음 레벨까지 '+b.t[lv]:' · 최고 레벨!')+'</div><button class="btn" style="margin-top:14px">좋아!</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();};});},2200);}
function checkBadges(){var s=st(),hr=new Date().getHours(),td=today();
 if(S.last===td&&s.dayD!==td){s.dayD=td;s.days=(s.days||0)+1;}
 if(S.last===td&&hr>=23&&s.owlD!==td){s.owlD=td;s.owl=(s.owl||0)+1;}
 if(S.last===td&&hr<7&&hr>=4&&s.birdD!==td){s.birdD=td;s.bird=(s.bird||0)+1;}
 s.best=Math.max(s.best||0,S.streak||0);s.bestDay=Math.max(s.bestDay||0,(S.daily&&S.daily.xp)||0);s.bestWk=Math.max(s.bestWk||0,(S.wk&&S.wk.xp)||0);
 var up=[];BADGES.forEach(function(b){var l=bLv(b,bVal(b.id));if(l>bStored(S.badges,b.id))up.push([b.id,l]);});
 if(up.length){var top=up[up.length-1];up.forEach(function(x){if(!S.badges)S.badges={};S.badges[x[0]]=x[1];});S.badges[top[0]]=top[1]-1;award(top[0],top[1]);}else save();}
function badgeGrid(bs,mine){bs=bs||{};return '<div class="bgrid">'+BADGES.map(function(b){var lv=bStored(bs,b.id),bar="";
  if(mine){var v=bVal(b.id),nx=b.t[Math.min(lv,b.t.length-1)],pv=lv?b.t[lv-1]:0,mx=lv>=b.t.length,p=mx?100:Math.max(0,Math.min(100,Math.round((v-pv)/(nx-pv)*100)));bar='<div class="bpb"><i style="width:'+p+'%"></i></div><div class="bpv">'+(mx?"MAX":Math.min(v,nx)+" / "+nx)+'</div>';}
  return '<div class="bdg'+(lv?" on lv"+lv:"")+'" data-b="'+b.id+'"><img class="bimg" src="img/bd/'+b.id+'.png" alt="'+b.ic+'"><div class="bn">'+b.n+'</div>'+(lv?'<span class="blv lv'+lv+'">Lv.'+lv+'</span>':'<span class="blv">잠김</span>')+bar+'</div>';}).join("")+'</div>';}
function badgeInfo(id){var b=BADGES.filter(function(x){return x.id===id;})[0];if(!b)return;var v=bVal(id),lv=bStored(S.badges,id);var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="bgw lv'+lv+'"><img class="bgot" src="img/bd/'+id+'.png" alt=""'+(lv?'':' style="filter:grayscale(1);opacity:.5"')+'></div><div class="nct" style="color:var(--ink)">'+b.n+(lv?' <span class="blv lv'+lv+'">Lv.'+lv+' '+BLV_N[lv]+'</span>':'')+'</div><div class="small">'+b.u+' · 지금 <b>'+v+'</b></div><div class="btiers">'+b.t.map(function(t,k){return '<div class="btr'+(v>=t?" ok":"")+'"><span class="blv lv'+(k+1)+'">Lv.'+(k+1)+'</span><span>'+b.u+' '+t+'</span><b>'+(v>=t?"✓":Math.round(Math.min(v,t)/t*100)+"%")+'</b></div>';}).join("")+'</div><button class="btn ghost" style="margin-top:12px">닫기</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();};}
function bindBadges(root){[].forEach.call((root||document).querySelectorAll(".bgrid.mine .bdg"),function(el){el.onclick=function(){badgeInfo(el.dataset.b);};});}
function myProfile(){TAB="me";var bs=S.badges||{},nb=Object.keys(bs).length,name=loggedIn()?S.acc.name:"게스트";
 var h=topbar()+'<div class="home"><div class="pfcard">'+(loggedIn()?avHTML(S.acc.avatar,S.acc.name,"xl"):'<img class="mascot" src="img/finny_wave.png" alt="" style="width:88px;height:88px">')+
 '<div class="nct" style="color:var(--ink)">'+esc(name)+'</div><div class="small">'+(loggedIn()?'@'+esc(S.acc.username):'로그인하면 친구들이 내 프로필을 볼 수 있어')+'</div></div>'+
 '<div class="cards"><div class="card"><div class="k" style="background:#f97316">스트릭</div><div class="v">🔥'+S.streak+'</div></div><div class="card"><div class="k" style="background:#f5a524">총 XP</div><div class="v">'+S.xp+'</div></div><div class="card"><div class="k" style="background:#3b8cff">이번 주</div><div class="v">'+S.wk.xp+'</div></div></div>'+
 '<div class="cards"><div class="card"><div class="k" style="background:#3fb950">올킬</div><div class="v">'+(st().perfects||0)+'</div></div><div class="card"><div class="k" style="background:#6366f1">레슨</div><div class="v">'+(st().lessons||0)+'</div></div><div class="card"><div class="k" style="background:#5aaef2">프리즈</div><div class="v">🧊'+(S.freeze||0)+'</div></div></div>'+
 '<div class="lbl">🏆 배지 '+nb+' / '+BADGES.length+' <span class="small">눌러서 레벨 조건 보기</span></div>'+badgeGrid(bs,1).replace('class="bgrid"','class="bgrid mine"')+
 '<div class="lbl">👑 단원 숙련도</div><div class="goal">'+course().units.map(function(u){var m=mastery(u.id);return '<div class="mrow"><span class="mnm">'+esc(u.name.replace(/^주제 /,""))+'</span><span class="qbar"><i style="width:'+m.pct+'%"></i></span><b>Lv.'+m.lv+'</b></div>';}).join("")+'</div>'+
 (loggedIn()?'':'<button class="btn" id="lg">로그인하고 기록 지키기</button>')+'</div>';
 var el=mount(h);var lg=el.querySelector("#lg");if(lg)lg.onclick=function(){authScreen("login");};
 bindBadges(el);}
function badgeSheet(){var n=Object.keys(S.badges||{}).length;var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">🏆 내 배지 '+n+' / '+BADGES.length+'</div>'+badgeGrid(S.badges,1).replace('class="bgrid"','class="bgrid mine"')+'<button class="btn ghost" id="cx">닫기</button></div></div>');document.body.appendChild(sh);bindBadges(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};}
/* --- 스트릭 마일스톤 --- */
var MS={3:{g:30},7:{g:70,fz:1},14:{g:100},30:{g:200,fz:1},50:{g:300},100:{g:500,fz:2}};
function milestone(){var m=MS[S.streak];if(!m)return;if(!S.ms)S.ms={};if(S.ms[S.streak])return;S.ms[S.streak]=today();S.gems+=m.g;if(m.fz)S.freeze=Math.min(2,(S.freeze||0)+m.fz);save();syncUp();
 setTimeout(function(){var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="msn pop">🔥 '+S.streak+'</div><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:#ea580c">'+S.streak+'일 연속 달성!</div><div class="bubble solo">대박… '+S.streak+'일 동안 하루도 안 빠졌어. 피니가 선물 줄게 🎁</div><div class="nct">'+icon("gem","ti")+'+'+m.g+(m.fz?' · '+icon("freeze","ti")+' 프리즈 +'+m.fz:'')+'</div><button class="btn" id="sh2">자랑하기</button><button class="btn ghost" id="cx">좋아!</button></div></div>');
  document.body.appendChild(sh);play("complete");sh.querySelector("#cx").onclick=function(){sh.remove();};sh.querySelector("#sh2").onclick=function(){sh.remove();shareCard({title:S.streak+"일 연속 학습!",lines:["🔥 "+S.streak+"일 동안 매일 공부","⭐ 누적 "+S.xp+" XP"],mood:"cheer"});};},1500);}
/* --- 공유 이미지 --- */
function shareCard(o){var c=document.createElement("canvas");c.width=1080;c.height=1350;var g=c.getContext("2d");var gr=g.createLinearGradient(0,0,0,1350);gr.addColorStop(0,"#3B8CFF");gr.addColorStop(1,"#6366F1");g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 g.fillStyle="rgba(255,255,255,.12)";for(var i=0;i<14;i++){g.beginPath();g.arc((i*173)%1080,(i*311)%1350,40+(i*37)%90,0,7);g.fill();}
 function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
 g.fillStyle="#fff";rr(80,520,920,640,48);g.fill();
 if(o._noimg){g.font="260px sans-serif";g.textAlign="center";g.fillText("🐬",540,420);fin();}else{var im=new Image();im.onload=function(){g.drawImage(im,340,120,400,400);fin();};im.onerror=fin;im.src="img/finny_"+(o.mood||"cheer")+".png";}
 function fin(){g.textAlign="center";g.fillStyle="#1f2328";g.font="900 84px sans-serif";g.fillText(o.title,540,660);g.font="700 54px sans-serif";g.fillStyle="#374151";(o.lines||[]).forEach(function(l,k){g.fillText(l,540,790+k*90);});
  g.fillStyle="#fff";g.font="900 64px sans-serif";g.fillText("내신돌고래 🐬",540,1240);g.font="600 40px sans-serif";g.fillText("naesindolphin.kro.kr",540,1300);
  var d;try{d=c.toDataURL("image/png");}catch(e){if(!o._noimg){o._noimg=1;shareCard(o);}return;}
  try{if(window.Store&&Store.shareImage&&Store.shareImage(d.split(",")[1]))return;}catch(e){}
  c.toBlob(function(b){var f=new File([b],"naesin-dolphin.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"내신돌고래"}).catch(function(){});return;}
   var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="qt">📸 길게 눌러서 저장/공유</div><img src="'+d+'" style="width:100%;border-radius:16px"><button class="btn ghost" id="cx">닫기</button></div></div>');document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};},"image/png");}}
/* --- 힌트 --- */
function useHint(){if(!L||L.state!=="ask"||L.exam)return;var x=L.q[L.i];if(L.hinted){toast("힌트는 문제당 한 번!");return;}if(S.gems<10){toast("보석이 부족해 💎");return;}
 if(x.t==="mcq"){var bs=[].slice.call(document.querySelectorAll(".opt")).filter(function(b){return b.textContent!==x.o[x.a]&&!b.disabled;});var b=bs[Math.floor(Math.random()*bs.length)];if(!b)return;b.disabled=true;b.classList.add("gone");if(b.classList.contains("sel")){b.classList.remove("sel");L.sel=null;document.getElementById("chk").disabled=true;}}
 else if(x.t==="cloze"){var cs=[].slice.call(document.querySelectorAll(".cchip2")).filter(function(b){return b.textContent!==x.a&&!b.disabled;});var c2=cs[Math.floor(Math.random()*cs.length)];if(!c2)return;c2.disabled=true;c2.classList.add("gone");}
 else if(x.t==="fill"||x.t==="type"){L.inp.placeholder="첫 글자: "+String(x.a).charAt(0)+"…";toast("💡 첫 글자는 '"+String(x.a).charAt(0)+"'");}
 else if(x.t==="bogi"){var k0=Math.floor(Math.random()*x.st.length);toast("💡 "+BG[k0]+"은(는) "+(x.a.indexOf(k0)>=0?"옳아 ⭕":"틀려 ❌"));}
 else if(x.t==="calc"){toast("💡 "+(x.hn||("답은 "+String(fmtNum(x.a)).length+"자리 표기야")));}
 else if(x.t==="sort"){var miss=[].slice.call(document.querySelectorAll(".srow")).filter(function(r){return L.ssel[+r.dataset.k]!==x.c[+r.dataset.k];});if(!miss.length){toast("이미 다 맞게 골랐어!");return;}var r0=miss[0],k1=+r0.dataset.k;r0.querySelectorAll(".scat")[x.c[k1]].click();toast("💡 하나 채워 줬어");}
 else if(x.t==="ox"){toast("O/X는 힌트가 없어!");return;}
 else{toast("이 유형은 힌트가 없어");return;}
 L.hinted=1;S.gems-=10;save();var hb=document.getElementById("hint");if(hb)hb.disabled=true;}
/* --- 사진 크롭 --- */
function cropSheet(src,done){var im=new Image();im.onload=function(){var V=280,sc0=V/Math.min(im.width,im.height),z=1,ox=0,oy=0;
 var sh=$('<div class="sheet"><div class="sh-in" style="align-items:center"><div class="qt">✂️ 사진 맞추기</div><div class="small">드래그로 위치 · 슬라이더로 확대</div><div class="cropw"><canvas id="cv" width="'+V+'" height="'+V+'"></canvas><div class="cropmask"></div></div><input type="range" id="zm" min="1" max="4" step="0.01" value="1" style="width:260px"><button class="btn" id="ok">이걸로 할래</button><button class="btn ghost" id="cx">취소</button></div></div>');
 document.body.appendChild(sh);var cv=sh.querySelector("#cv"),g=cv.getContext("2d");
 function clamp(){var s=sc0*z,w=im.width*s,h=im.height*s;ox=Math.min(0,Math.max(V-w,ox));oy=Math.min(0,Math.max(V-h,oy));}
 function draw(){clamp();var s=sc0*z;g.fillStyle="#fff";g.fillRect(0,0,V,V);g.drawImage(im,ox,oy,im.width*s,im.height*s);}
 ox=(V-im.width*sc0)/2;oy=(V-im.height*sc0)/2;draw();
 var drag=null;cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,ox:ox,oy:oy};cv.setPointerCapture(e.pointerId);});
 cv.addEventListener("pointermove",function(e){if(!drag)return;ox=drag.ox+e.clientX-drag.x;oy=drag.oy+e.clientY-drag.y;draw();});
 cv.addEventListener("pointerup",function(){drag=null;});
 sh.querySelector("#zm").oninput=function(){var nz=+this.value,c=V/2,s0=sc0*z,s1=sc0*nz;ox=c-(c-ox)*s1/s0;oy=c-(c-oy)*s1/s0;z=nz;draw();};
 sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#ok").onclick=function(){var o=document.createElement("canvas");o.width=128;o.height=128;o.getContext("2d").drawImage(cv,0,0,V,V,0,0,128,128);var q=0.85,d=o.toDataURL("image/jpeg",q);while(d.length>38000&&q>0.3){q-=0.15;d=o.toDataURL("image/jpeg",q);}sh.remove();done(d);};};
 im.onerror=function(){toast("사진을 못 읽었어");};im.src=src;}
/* --- 친구 프로필 --- */
function profileSheet(pid){var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small" style="padding:30px">불러오는 중…</div></div></div>');document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
 rpc("get_profile",{p_token:S.acc.token,p_other:pid}).then(function(p){var live=p.last===today()||p.last===(function(){var y=new Date();y.setDate(y.getDate()-1);return fmtDay(y);})();var stk=live?p.streak:0;
  sh.querySelector(".sh-in").innerHTML='<div class="pfh">'+avHTML(p.avatar,p.name,"xl")+'<div class="nct" style="color:var(--ink)">'+esc(p.name)+'</div><div class="small">@'+esc(p.username)+' · '+esc(p.since)+' 가입</div></div>'+
  '<div class="cards"><div class="card"><div class="k" style="background:#f97316">스트릭</div><div class="v">🔥'+stk+'</div></div><div class="card"><div class="k" style="background:#f5a524">총 XP</div><div class="v">'+p.xp+'</div></div><div class="card"><div class="k" style="background:#3fb950">공부한 날</div><div class="v">'+p.days+'</div></div></div>'+
  (p.fs?'<div class="goal small">🔥 우리 친구 스트릭 <b>'+p.fs+'일</b></div>':'')+'<div class="lbl" style="text-align:left">🏆 배지 '+Object.keys(p.badges||{}).length+' / '+BADGES.length+'</div>'+badgeGrid(p.badges)+
  (pid!==S.acc.id?'<button class="btn blue" id="pk">👉 찌르기</button>':'')+'<button class="btn ghost" id="cx">닫기</button>';
  sh.querySelector("#cx").onclick=function(){sh.remove();};var pk=sh.querySelector("#pk");if(pk)pk.onclick=function(){rpc("poke",{p_token:S.acc.token,p_to:pid}).then(function(){toast("👉 "+p.name+"를 찔렀어!");pk.disabled=true;}).catch(function(e){toast(e.message);});};})
 .catch(function(e){sh.querySelector(".sh-in").innerHTML='<div class="goal">'+esc(e.message)+'</div><button class="btn ghost" id="cx">닫기</button>';sh.querySelector("#cx").onclick=function(){sh.remove();};});}
/* --- 공지 --- */
function checkNotice(){if(!hasServer())return;rpc("app_notice",{}).then(function(n){if(!n||!n.id||S.noticeSeen===n.id)return;whenFree(function(){
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="small">📢 공지</div><div class="nct" style="color:var(--ink)">'+esc(n.title)+'</div>'+(n.body?'<div class="bubble solo" style="text-align:left;white-space:pre-wrap">'+esc(n.body)+'</div>':'')+'<button class="btn" id="cx">확인</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){S.noticeSeen=n.id;save();sh.remove();};});}).catch(function(){});}
/* --- 관리자 --- */
function adminPage(tab){tab=tab||"rep";if(!isAdmin())return;
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>🛠 관리자</b><span class="small" id="ast"></span></div><div class="seg"><button data-a="rep" class="'+(tab==="rep"?"on":"")+'">🚩 신고</button><button data-a="gem" class="'+(tab==="gem"?"on":"")+'">💎 지급</button><button data-a="not" class="'+(tab==="not"?"on":"")+'">📢 공지</button></div><div id="ab"></div></div>';
 var el=mount(h),ab=el.querySelector("#ab");el.querySelector("#bk").onclick=settings;el.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){adminPage(b.getAttribute("data-a"));};});
 rpc("admin_stats",{p_token:S.acc.token}).then(function(s){el.querySelector("#ast").textContent="가입 "+s.accounts+" · 오늘 "+s.today+" · 7일 "+s.week;}).catch(function(e){toast(e.message);});
 if(tab==="rep"){ab.innerHTML='<div class="small" style="padding:10px">불러오는 중…</div>';rpc("admin_reports",{p_token:S.acc.token}).then(function(rows){rows=rows||[];
   ab.innerHTML=rows.length?rows.map(function(r){return '<div class="wn"><div class="wnm">'+esc(r.reason)+' · @'+esc(r.who)+' · v'+esc(r.app_ver)+' · '+esc(String(r.at).slice(5,16).replace("T"," "))+'</div><div class="wnq">'+esc(r.msg)+'</div><div class="small">'+esc(r.target)+'</div><button class="mini-btn ok" data-res="'+r.id+'">처리 완료</button></div>';}).join(""):'<div class="goal small">새 신고 없음 👍</div>';
   ab.querySelectorAll("[data-res]").forEach(function(b){b.onclick=function(){rpc("admin_resolve",{p_token:S.acc.token,p_id:+b.getAttribute("data-res")}).then(function(){adminPage("rep");}).catch(function(e){toast(e.message);});};});}).catch(function(e){ab.innerHTML='<div class="goal">'+esc(e.message)+'</div>';});}
 else if(tab==="gem"){ab.innerHTML='<div class="goal"><div class="lbl">아이디</div><input class="inp" id="gu" autocapitalize="off"><div class="lbl">종류</div><div class="chips" id="gk">'+Object.keys(GK).map(function(k,i){return '<button class="cchip2'+(i===0?" sel":"")+'" data-k="'+k+'">'+GK[k].ic+' '+GK[k].n+(GK[k].u?'('+GK[k].u+')':'')+'</button>';}).join("")+'</div>'+
  '<div class="lbl">개수 <span class="small">마이너스(-)면 압수 ㅋㅋ</span></div><div class="amt"><button class="mini-btn" id="sg">±</button><input class="inp" id="gn" type="number" value="100"></div><div class="lbl">메모 (받는 사람 팝업에 보임)</div><input class="inp" id="gm" maxlength="40" placeholder="예: 이벤트 보상"><button class="btn" id="gs" style="margin-top:10px">지급하기</button><div class="small" style="margin-top:6px">받는 사람이 앱을 켜면 팝업으로 떠.</div></div>';
  var kind="gems";ab.querySelectorAll("#gk .cchip2").forEach(function(b){b.onclick=function(){ab.querySelectorAll("#gk .cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");kind=b.getAttribute("data-k");};});
  ab.querySelector("#sg").onclick=function(){var i=ab.querySelector("#gn");i.value=-(+i.value||0);};
  ab.querySelector("#gs").onclick=function(){var u=ab.querySelector("#gu").value.trim().replace(/^@/,""),n=parseInt(ab.querySelector("#gn").value,10);if(!u||!n){toast("아이디랑 개수(0 말고) 확인!");return;}
   var m=GK[kind],note=ab.querySelector("#gm").value.trim();
   rpc("admin_grant2",{p_token:S.acc.token,p_username:u,p_kind:kind,p_amount:n,p_note:note}).then(function(){toast(m.ic+" "+m.n+" "+(n>0?"+":"")+n+" → @"+u+" 완료");})
   .catch(function(e){if(kind==="gems"&&n>0)rpc("admin_grant",{p_token:S.acc.token,p_username:u,p_gems:n,p_note:note}).then(function(){toast("💎+"+n+" → @"+u+" 완료");}).catch(function(e2){toast(e2.message);});else toast(/admin_grant2|function|404/i.test(e.message)?"서버 업데이트가 아직 안 됐어 (보석 플러스만 가능)":e.message);});};}
 else{ab.innerHTML='<div class="goal"><div class="lbl">제목</div><input class="inp" id="nt" maxlength="40"><div class="lbl">내용</div><textarea class="inp" id="nb" rows="5" maxlength="500"></textarea><button class="btn" id="ns" style="margin-top:10px">공지 올리기</button><button class="btn ghost" id="nr">공지 내리기</button><div class="small" style="margin-top:6px">앱 켤 때 한 번씩 떠. 새로 올리면 다시 떠.</div></div>';
  ab.querySelector("#ns").onclick=function(){var t=ab.querySelector("#nt").value.trim();if(!t){toast("제목을 넣어줘");return;}rpc("admin_notice",{p_token:S.acc.token,p_title:t,p_body:ab.querySelector("#nb").value}).then(function(){toast("📢 공지 올렸어");}).catch(function(e){toast(e.message);});};
  ab.querySelector("#nr").onclick=function(){rpc("admin_notice",{p_token:S.acc.token,p_title:"",p_body:""}).then(function(){toast("공지 내렸어");}).catch(function(e){toast(e.message);});};}}
setTimeout(function(){if(window.hideSplash)hideSplash();},Math.max(0,1500-(Date.now()-(window.SPLASH_T0||0))));
load();applyDark();if(!loggedIn()&&!S.skipAuth)authScreen("login");else home();setTimeout(function(){checkUpdate(false);claimGrants();pollPokes();nativeSync();checkNotice();checkBadges();},1200);
