/* 시스템 이모지 → 피니 그림체 아이콘 */
var EMO={"🔥": "em/fire", "💎": "em/i_gem", "🏆": "em/i_trophy", "🐬": "finny_happy", "✅": "em/check", "👉": "em/poke", "💡": "em/bulb", "❤️": "em/heart", "❤": "em/heart", "⭐": "em/i_star", "♾️": "em/i_infinity", "♾": "em/i_infinity", "🎉": "em/party", "⏱️": "em/b_ex30", "⏱": "em/b_ex30", "🧊": "em/i_freeze", "🎁": "em/gift", "❌": "em/x", "📸": "em/camera", "👑": "em/b_lv5", "✓": "em/tick", "✔️": "em/tick", "🎯": "em/b_ex90", "📅": "em/b_quest7", "👍": "em/thumb", "🔁": "em/b_rv5", "📒": "em/note", "🪤": "em/b_traps", "✨": "em/sparkle", "👥": "em/people", "⭕": "em/o", "🚩": "em/flag", "📢": "em/mega", "💖": "em/heartsp", "💪": "em/muscle", "🏅": "em/i_medal", "📨": "em/send", "👤": "em/person", "🛠️": "em/tools", "🛠": "em/tools", "🔔": "em/bell", "💯": "em/b_pf1", "😈": "em/devil", "📦": "em/box", "🌊": "em/wave", "🥹": "em/touched", "✏️": "em/pencil", "🔒": "em/i_lock", "🍀": "em/clover", "🥇": "em/gold", "🥈": "em/silver", "🥉": "em/bronze", "📩": "em/inbox", "⏳": "em/hourglass", "📱": "em/phone", "🌙": "em/moon", "📌": "em/pin", "💀": "em/skull", "💔": "em/broken", "☁️": "em/cloud", "⏰": "em/alarm", "✍️": "em/write", "🗺️": "em/map", "🗺": "em/map", "👆": "em/pointup", "🔑": "em/key", "🐣": "em/b_first", "☄️": "em/b_s30", "🌟": "em/b_xp5k", "🦉": "em/b_owl", "🐦": "em/b_bird", "⬆️": "em/up", "✂️": "em/scissors", "⚔️": "em/swords", "⚖️": "em/scale", "⚡": "em/bolt", "⛰️": "em/map", "🌏": "em/globe", "🌾": "em/rice", "🏛️": "em/temple", "🏭": "em/factory", "🏯": "em/castle", "💭": "em/think", "💰": "em/money", "📊": "em/chart", "📜": "em/scroll", "🔤": "em/abc", "🕊️": "em/dove", "🗳️": "em/ballot", "🚀": "em/rocket", "🚢": "em/ship", "🤝": "em/handshake", "🧩": "em/puzzle", "🧪": "em/testtube", "🧫": "em/petri", "🧮": "em/abacus", "📚": "em/books", "🔍": "em/search", "⚠️": "em/warn", "🎵": "em/music", "📈": "em/growth", "🏁": "em/finish", "🏠": "em/house", "🛡️": "em/shield", "❄️": "em/snow", "🎊": "em/party", "🙌": "em/muscle", "😎": "em/thumb", "🎨": "em/palette", "⬜": "em/box0", "🗓️": "em/tl", "🗓": "em/tl", "👣": "mt/steps"};
(function(){var keys=Object.keys(EMO).sort(function(a,b){return b.length-a.length;});
 var re=new RegExp("("+keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}).join("|")+")\uFE0F?","g");
 window.emoRE=re;
 var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CANVAS:1,OPTION:1,TITLE:1};
 function conv(tn){var t=tn.nodeValue;if(!t)return;re.lastIndex=0;if(!re.test(t))return;var p=tn.parentNode;if(!p||SKIP[p.nodeName]||(p.closest&&p.closest(".noemo")))return;
  re.lastIndex=0;var f=document.createDocumentFragment(),last=0,m;
  while((m=re.exec(t))){if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));var im=document.createElement("img");im.className="em";im.alt=m[1];im.src="img/"+EMO[m[1]]+".png";im.draggable=false;f.appendChild(im);last=m.index+m[0].length;}
  if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));p.replaceChild(f,tn);}
 function walk(n){if(n.nodeType===3){conv(n);return;}if(n.nodeType!==1||SKIP[n.nodeName])return;var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null,false),a=[],x;while((x=w.nextNode()))a.push(x);a.forEach(conv);}
 window.emoWalk=walk;
 function start(){walk(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="characterData")conv(m.target);else m.addedNodes.forEach(walk);});}).observe(document.body,{childList:true,subtree:true,characterData:true});}
 if(document.body)start();else document.addEventListener("DOMContentLoaded",start);})();
/* 글꼴 (눈누 웹폰트 · jsDelivr) */
var NN="https://fastly.jsdelivr.net/gh/projectnoonnu/";
var FONTS=[{id:"",n:"시스템 글꼴"},
 {id:"pre",n:"프리텐다드",ff:"'Pretendard Variable'",css:"https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"},
 {id:"tmon",n:"티머니 둥근바람",ff:"TmoneyRoundWind",fc:[["noonfonts_20-07@1.0/TmoneyRoundWindRegular.woff","100 600"],["noonfonts_20-07@1.0/TmoneyRoundWindExtraBold.woff","601 900"]]},
 {id:"c24",n:"카페24 써라운드 (기본)",ff:"Cafe24Ssurround",fc:[["noonfonts_2105_2@1.0/Cafe24Ssurround.woff","100 900"]]},
 {id:"nsr",n:"나눔스퀘어라운드",ff:"NanumSquareRound",fc:[["noonfonts_two@1.0/NanumSquareRound.woff","100 900"]]},
 {id:"gm",n:"지마켓 산스",ff:"GmarketSans",fc:[["noonfonts_2001@1.1/GmarketSansMedium.woff","100 600"],["noonfonts_2001@1.1/GmarketSansBold.woff","601 900"]]},
 {id:"jal",n:"여기어때 잘난체",ff:"yg-jalnan",fc:[["noonfonts_four@1.2/JalnanOTF00.woff","100 900"]]},
 {id:"aggro",n:"어그로체",ff:"SBAggroB",fc:[["noonfonts_2108@1.1/SBAggroB.woff","100 900"]]},
 {id:"pop",n:"ONE 모바일 POP",ff:"ONE-Mobile-POP",fc:[["noonfonts_2105_2@1.0/ONE-Mobile-POP.woff","100 900"]]}];
function fontCSS(f){if(!f||!f.fc)return "";return f.fc.map(function(c){return "@font-face{font-family:'"+f.ff+"';src:url('"+NN+c[0]+"') format('woff');font-weight:"+c[1]+";font-display:swap;unicode-range:U+0000-218F,U+2200-10FFFF}";}).join("");}
function applyFont(id){var f=FONTS.filter(function(x){return x.id===(id||"");})[0]||FONTS[0];var d=document;
 ["ffst","fflk"].forEach(function(k){var o=d.getElementById(k);if(o)o.parentNode.removeChild(o);});
 if(f.css){var l=d.createElement("link");l.id="fflk";l.rel="stylesheet";l.href=f.css;d.head.appendChild(l);}
 else if(f.fc){var st=d.createElement("style");st.id="ffst";st.textContent=fontCSS(f);d.head.appendChild(st);}
 d.documentElement.style.setProperty("--ff",f.ff?f.ff+',-apple-system,"Noto Sans KR","Apple SD Gothic Neo",sans-serif':'-apple-system,"Noto Sans KR","Apple SD Gothic Neo",sans-serif');}
