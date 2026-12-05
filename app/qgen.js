/* 2.16.0 문제 생성 엔진 v2 (희성: "너무 쉬운 문제나 틀린 문제가 생성되기 좋은 구조" → 새로)
 ─ 모든 자동 생성 문제(반복 출제 변형·개념학습·OX→카드 빈칸·이름 쓰기→고르기·보기 바꾸기)가 여기를 거침.
 1) 개념 사전 KB(과목): 개념학습 개념 + 이름 쓰기 답 + 범위 밖 개념 사전(cxReg) → 이름·다른 표기·종류(gType)·시기·대단원·설명
 2) gPick: 오답은 이 함수 하나로만 고름
    · 꼭 지킬 것: 같은 종류(인물↔인물, 법↔법…), 같은 대단원(섹션), 한국사는 시기 차이 20년 이내,
      같은 개념·다른 표기·뜻이 겹치는 개념 아님, 문제 글에 나온 말 아님, 은행의 옳은 문장으로 보면 또 다른 정답이 되는 것 아님
    · 더 좋은 것: 세부 종류가 같음, 시기·단원이 가까움, 길이가 비슷함, 문제 글과 낱말이 겹침(함정)
 3) gAudit: 루브릭 R1~R9 (아래 GRUB) → 통과 못 하면 gRepair로 다시 만들고, 그래도 안 되면 원래 문제(반복 출제)·읽기 카드(개념학습)로 */
var GRUB={R1:"구조: 정답이 보기에 있음·보기 3개 이상·같은 보기 없음·짝/순서 항목 겹침 없음",
 R2:"정답 노출: 문제 글에 정답(또는 정답만의 낱말)이 그대로 나옴",
 R3:"조사 힌트: 빈칸 뒤 은/는·이/가·을/를이 정답에만 맞음",
 R4:"종류 섞임: 정답과 다른 종류의 오답(인물 vs 사건, 법 vs 선언 …)",
 R5:"시대·범위: 다른 대단원이거나 시기가 20년 넘게 차이 나는 오답",
 R6:"복수 정답: 오답이 정답과 같은 개념·다른 표기이거나, 옳은 문장으로 보면 오답도 맞음",
 R7:"엉뚱한 보기: 숫자만·문장 조각·빈칸 기호가 섞인 보기, 형식이 다른 보기",
 R8:"모양 힌트: 정답만 유난히 긴 보기",
 R9:"해설 불일치: 해설이 오답을 정답처럼 말함"};
function gN(s){return String(s==null?"":s).toLowerCase().replace(/\([^)]*\)/g,"").replace(/([0-9])\.([0-9])/g,"$1p$2").replace(/[\s·ㆍ.,\-'"‘’“”\[\]「」『』~!?:;]/g,"");}
var GENW={"운동":1,"사건":1,"사태":1,"정부":1,"선언":1,"성명":1,"법":1,"법령":1,"위원회":1,"전투":1,"전쟁":1,"조약":1,"협정":1,"회담":1,"회의":1,"정책":1,"제도":1,"개혁":1,"체제":1,"계획":1,"당":1,"단체":1,"원칙":1,"강령":1,"헌법":1,"개헌":1,"항쟁":1,"혁명":1,"시위":1,"파동":1,"조치":1,"기구":1,"협약":1,"주의":1,"이론":1,"국가":1,"민족":1,"한국":1,"대한":1,"조선":1,"남북":1,"국제":1,"세계":1,"대통령":1,"공화국":1,"정치":1,"사회":1,"경제":1,"사업":1,"방안":1,"대회":1,"작전":1,"군":1,"권":1};
function gWords(a){return cgBase(a).split(/[\s·,()]+/).map(function(w){return w.replace(/(을|를|은|는|이|가|의|에|와|과|로|으로)$/,"");}).filter(function(w){return w.length>=2&&!GENW[w]&&!/^[0-9]+$/.test(w);});}
/* 끝말 종류(사전에 종류가 없을 때): 가장 긴 끝말 */
var GSUF=["의정서","위원회","공화국","주의","선언","협정","협약","조약","헌법","법률","정책","제도","보험","부조","비용","효과","분업","사회","경제","시장","무역","기구","자본","권","론","관","법","세","율","률","성","화","비","재","품","운동","사건","전투","전쟁","회담","회의","정부","단체","계획","개혁","체제"];
function gSuf(a){a=cgBase(a).replace(/\s/g,"");for(var i=0;i<GSUF.length;i++){var s=GSUF[i];if(a.length>s.length&&a.slice(-s.length)===s)return s;}var w=cgBase(a).split(/\s+/);return w.length>1?w[w.length-1]:"#"+a;}
/* 종류: M = 큰 종류(p 인물·e 사건·d 문서·c 개념 / 통합사회는 카드 종류), S = 세부 종류, E = 오답으로 섞어도 되는 묶음
   (2.16.0: 개념(c)은 설명의 머리 명사로 묶음 — 고령화·이촌향도는 둘 다 '…현상' → 같은 묶음 phen) */
var GHG=[["time",/^(시기|시대|해|날|날짜|연도|기간|때|연대|기념일|무렵)$/],
 ["place",/^(곳|지역|도시|장소|수도|다리|경계선|방어선|선|지대|고속도로|국도|공단|제철소|항로|땅|섬|산|강|고개|항구|지방|국경|요충지|지점|해역|일대)$/],
 ["gov",/^(정부|정권|내각|군정|군정청|공화국|왕조|국호)$/],
 ["org",/^(단체|기구|기관|조직|정당|야당|여당|당|결사|모임|사조직|연합|동맹|위원회|협의체|국제기구|정보국|노동조합|노조|세력|기업|회의|회|본부|위원단|협의회|의회|국회|상원|하원|연맹|은행|학교)$/],
 ["army",/^(부대|군대|군|독립군|연군|의용군|의용대|다국적군|유격대|광복군)$/],
 ["sys",/^(방식|체제|구조|틀|임기|선출|제)$/],
 ["pol",/^(정책|제도|조치|계획|개혁|방안|절차|작업|외교|전략|캠페인|프로젝트|원조|심판|청구|청원|보험|부조|사업|통치|선거|투표|규제|지원|수당|과정)$/],
 ["idea",/^(사상|주의|이론|학설|입장|정의관|통일론|주장|원리|원칙|정신|가치|태도|의식|관점|형벌관|목표|이념|개념|정의|자아|세계관|감수성|윤리|기준|평등|주권)$/],
 ["slo",/^(구호|표어|노래|가요)$/],
 ["phen",/^(현상|상태|변화|문제|격차|불평등|공해병|호황|불황|다툼|위기|비극|양극화|실패|희소성|비대칭성|흐름|추세|경향|빈곤)$/],
 ["stat",/^(지수|지표|비율|비|수|값|평균|출산율|나이|연령|연수|소득|정도|률|율|의존도|상한|인구|배율|증감|점수)$/],
 ["right",/^(권리|인권|권|권한|자유)$/],
 ["ppl",/^(사람|사람들|집단|계층|주체|청소년|학생들|인력|약자|소수자|근로자|국민|주민|세대|민족)$/],
 ["soc",/^(사회|공동체)$/],
 ["act",/^(행위|행동|활동|소비|투자|참여|경영|표현|실천)$/],
 ["media",/^(신문|잡지|방송|언론사|통신사)$/],
 ["ind",/^(산업|공업|제조업|농업|서비스업)$/],
 ["econ",/^(비용|편익|이익|손실|만족감|유인|효과|우위|능력|수요|공급|가격|선택|시장|무역|거래|분업|특화)$/],
 ["goods",/^(상품|증서|예금|에너지|기체|자원|서비스|광물|재화|화폐)$/],
 ["doc",/^(문서|선언|헌법|강령|법률|협약|조약|협정|법|합의서|약속|규약|헌장|성명|각서|지침|결의)$/],
 ["event",/^(일|사건|운동|전쟁|전투|항쟁|시위|혁명|재판|사태|학살|회담|폭파|봉기|의거|파업|철수|후퇴|작전|참전|파병|정변|합당|교류|방문|만남|체결|수립|폭력|분쟁|대회|행진)$/]];
var GHMAP={c:null,p:"ppl#",e:"event",d:"doc",s:"pol",o:"org"};
function gHeadW(s){s=String(s||"").replace(/\([^)]*\)/g,"").replace(/['"‘’“”「」『』]/g,"").replace(/[.\s,·]+$/,"").trim();var m=s.match(/([가-힣A-Za-z0-9]+)$/);return m?m[1]:"";}
function gGrp(w){if(!w)return "";for(var i=0;i<GHG.length;i++)if(GHG[i][1].test(w))return GHG[i][0];
 /* 붙여 쓴 끝말(…공해병·…경계선·…통일론) */for(var j=0;j<GHG.length;j++){var src=GHG[j][1].source.replace(/^\^\(|\)\$$/g,"").split("|");for(var k=0;k<src.length;k++){var t=src[k];if(t.length>=2&&w.length>t.length&&w.slice(-t.length)===t)return GHG[j][0];}}return "";}
var GCGC={org:"org",army:"army",pty:"org",mtg:"org",gov:"gov",pl:"place",na:"gov",time:"time",how:"sys",pol:"pol",dec:"doc",tr:"doc",law:"doc",slo:"slo",stat:"stat",per:"ppl",ev:"event",bat:"event",flow:"phen",tech:"pol"};
var GKE={"유엔":"org","국제 연합":"org","유엔 총회":"org","유엔 소총회":"org"};
function gEC(t,M,cid){if(M==="p")return "p";if(GKE[t.a])return GKE[t.a];if(M!=="c")return GHMAP[M]||M;if(!String(t.q||"").trim())return "?"+gN(t.a);
 var tq=String(t.q||""),terse=/ · |^[0-9]{4}[.·]/.test(tq)||tq.length<6,h=terse?"":gHeadW(tq);if(/^(형태|것|말|일|이름|하나|모습|뜻|용어)$/.test(h)){terse=true;h="";}var g=gGrp(h);if(!g&&/[다요]$/.test(h))g="";
 if(!g&&cid==="hk"&&!terse){var cc=String(cgCat(t)).split("/");g=GCGC[cc[0]]||GCGC[cc[1]]||"";}
 if(!g){var nw=cgBase(t.a).split(/\s+/);g=gGrp(nw[nw.length-1]);}
 if(!g)g=GCGC[cgKind(t.a)]||"";
 if(!g&&!terse){var cc2=String(cgCat(t)).split("/");g=GCGC[cc2[0]]||GCGC[cc2[1]]||"";}
 return g||("?"+gN(t.a));}
var GKO={"세계 식량 계획":"o","국제 연합 개발 계획":"o"};
function gType(t){if(t._gt)return t._gt;var cid=UNIT_OF[t._u],f=String(cgFine(t)),M,S;
 if(cid==="ss"){M=cardKind(t);var g=f.split(":")[1];S=(g&&g!=="-")?"f:"+g:"s:"+gSuf(t.a);}
 else{M=f.charAt(0);S=f.slice(1);if(M==="c"&&(!S||S==="etc"||S==="?"))S="s:"+gSuf(t.a);}
 if(GKO[t.a])M=GKO[t.a];if(t.per)M="p";var E=gEC(t,M,cid);if(E==="event"&&M==="c")M="e";if(E==="doc"&&M==="c"&&cid==="hk")M="d";
 return t._gt={M:M,S:S,E:E};}
/* 종류가 맞는지: 0 = 같은 세부 종류, 1 = 같은 묶음(E), -1 = 안 됨 */
function gTypeOK(a,b){var A=gType(a),B=gType(b);if(A.E!==B.E)return -1;if(A.S===B.S)return 0;return 1;}
/* 설명 보기(이름→설명)는 큰 종류만 */
/* 설명 보기: 같은 묶음, 아니면 같은 큰 종류(개념 c는 묶음이 같아야) */
function gTypeDesc(a,b){var A=gType(a),B=gType(b);if(A.E===B.E)return 0;if(A.M===B.M&&A.M!=="c")return 1;return -1;}
function gTypeBig(a,b){var A=gType(a),B=gType(b);if(A.M===B.M||A.E===B.E)return 0;var big=function(T){return T.M==="p"?"p":T.M==="e"||T.E==="event"?"e":"x";};return big(A)===big(B)&&big(A)!=="x"?0:(big(A)==="x"&&big(B)==="x"?1:-1);}
/* 시기 제한: 사건·인물은 20년, 개념·문서는 35년 */
function gYrLim(a,b){var A=gType(a),B=gType(b);return (A.M==="p"||A.M==="e")&&(B.M==="p"||B.M==="e")?20:35;}
/* 같은 개념 묶음(다른 표기): cxReg 묶음 + 정부 별칭 + CGLINK */
/* 뜻이 겹치거나 한쪽이 다른 쪽의 예라서 서로 오답으로 쓰면 헷갈리는 짝(같은 개념으로 취급) */
var GNEAR=[["환경 문제","온산병"],["환경 문제","낙동강 페놀 유출 사건"]];
/* 사실 문장 빈칸에서만 서로 오답으로 쓰면 안 되는 짝(정의 문제에선 좋은 비교라 씀) */
var GNEARS=[["분단 비용","통일 비용"],["유엔 총회","유엔 소총회"],["입헌주의","법치주의"],["공동체주의","집단주의"],["발췌 개헌","사사오입 개헌"]];
/* 너무 넓은 말: 사실 문장 빈칸의 정답·오답으로 안 씀(다른 보기도 맞는 말이 되기 쉬움) */
var GGEN={"인권":1,"기본권":1,"권리":1,"정의":1,"대통령":1,"국회":1,"정부":1,"국민":1,"선거":1,"환경 문제":1,"사회 문제":1,"국제기구":1,"민주주의":1,"평화":1,"헌법":1,"법":1,"경제":1,"사회":1,"문화":1,"국가":1};
var GALIAS=[["국민의 정부","김대중 정부"],["문민정부","김영삼 정부"],["참여 정부","노무현 정부"],["제5공화국","전두환 정부"],["제6공화국","노태우 정부"],["유신 체제","유신 헌법","10월 유신"],["제헌 헌법","대한민국 헌법"],["반민특위","반민족 행위 특별 조사 위원회"],["6·25 전쟁","한국 전쟁"]];
var GKB={};
function gKB(cid){if(GKB[cid])return GKB[cid];var L=[],ix={},grp={},gid=0;
 function key(n){return gN(n);}
 function add(a,q,u,src){a=String(a||"").trim();if(!a||a.length>24)return null;var k=key(a);if(!k||k.length<1)return null;var e=ix[k];if(e){if(!e.q&&q){e.q=q;e._u=u||e._u;}return e;}
  e={a:a,q:q||"",_u:u,src:src,k:k};L.push(e);ix[k]=e;return e;}
 COURSES.forEach(function(c){if(c.id!==cid)return;c.units.forEach(function(u){if(isIntro(u.id))return;var uo=unitOf(u.id);if(uo&&(uo.ov||uo.rv||uo.td))return;
  cgTerms(u.id).forEach(function(t){var e=add(t.a,t.q,u.id,"cg");if(e)e.t0=t;});
  BANK.forEach(function(x){if(x.u!==u.id||x.t!=="fill"||x.gen||x.cg)return;add(x.a,x.q,u.id,"fill");});});});
 try{var R=cxReg(cid);R.L.forEach(function(c){var e=add(c.n,(c.ask||c.per||/[?？]\s*$/.test(String(c.q||"")))?"":c.q,c.u,"reg");if(!e)return;if(c.per&&!e.t0)e.per=1;var g=++gid;(c.ks||[]).concat([e.k]).forEach(function(k){if(grp[k]&&grp[k]!==g){var o=grp[k];Object.keys(grp).forEach(function(z){if(grp[z]===o)grp[z]=g;});}grp[k]=g;});});}catch(err){}
 GALIAS.concat(GNEAR,typeof CGLINK!=="undefined"?CGLINK:[]).forEach(function(p){var g=++gid,ks=p.map(key),olds=ks.map(function(k){return grp[k];}).filter(Boolean);ks.forEach(function(k){grp[k]=g;});Object.keys(grp).forEach(function(z){if(olds.indexOf(grp[z])>=0)grp[z]=g;});});
 L.forEach(function(e){e._u=e._u||null;if(e.t0){e._gt=null;}var o=e.t0||e;if(!o._u)o._u=e._u;e.ty=gType(o);e.y=UNIT_OF[e._u]==="hk"?cgYear(o):null;e.sec=e._u?secOf(e._u):null;e.uo=e._u?uOrd(e._u):-1;e.g=grp[e.k]||0;e.w=gWords(e.a);
  e.num=/^[0-9,.~\s]+(명|개|년|월|일|%|세|회|차|배|석|만|억|원|달러)?$/.test(e.a);e.isP=e.ty.M==="p";});
 var qix={};L.forEach(function(e){if(e.q)qix[gN(e.q)]=e;});
 return GKB[cid]={L:L,ix:ix,qix:qix,grp:grp};}
function gEnt(cid,name){var K=gKB(cid),k=gN(name);if(K.ix[k])return K.ix[k];var base=gN(cgBase(name));return K.ix[base]||null;}
function gEntQ(cid,q){return gKB(cid).qix[gN(q)]||null;}
/* 같은 개념인지(다른 표기·포함·뜻 겹침) */
function gSame(a,b){if(!a||!b)return false;if(a===b)return true;var A=a.k||gN(a.a),B=b.k||gN(b.a);if(A===B)return true;if(A.length>=2&&B.length>=2&&(A.indexOf(B)>=0||B.indexOf(A)>=0))return true;
 if(a.g&&a.g===b.g)return true;var ta=a.t0||a,tb=b.t0||b;if(ta.q&&tb.q){try{if(cgLinked(ta,tb))return true;}catch(e){}}return false;}
function gSameName(cid,x,y){var a=gEnt(cid,x)||{a:x,k:gN(x)},b=gEnt(cid,y)||{a:y,k:gN(y)};return gSame(a,b);}
/* 옳은 문장 모음(과목별) — '오답도 맞는 말'인지 볼 때 */
var GFACT={};
function gToks(s){return String(s||"").replace(/\([^)]*\)/g," ").split(/[^0-9A-Za-z가-힣]+/).map(function(w){return w.replace(/(에서|으로|에게|까지|부터|하였다|했다|되었다|이었다|였다|이다|하며|하여|하고|한|된|은|는|이|가|을|를|의|에|와|과|로|도|만)$/,"");}).filter(function(w){return w.length>=2;});}
function gFacts(cid){if(GFACT[cid])return GFACT[cid];var F=[];BANK.forEach(function(x){if(UNIT_OF[x.u]!==cid||x.gen)return;var s=[];if(x.t==="ox"&&x.a===true)s.push(x.q);if(x.t==="ox"&&typeof OXP!=="undefined"){var op=OXP[(x.ou||x.u)+"|"+x.q];if(op&&op[0])s.push(op[0]);}
  if(x.t==="mcq"&&x.o&&!/않은|아닌|틀린|옳지/.test(x.q)){var st=mcqStmt(x.q,x.o[x.a]);s.push(st||(x.q+" "+x.o[x.a]));}if(x.t==="fill")s.push(x.q+" "+x.a);if(x.t==="cloze"&&x.o)s.push(String(x.q).replace("___",x.a));
  s.forEach(function(t){F.push({n:gN(t),tk:gToks(t)});});});
 COURSES.forEach(function(c){if(c.id!==cid)return;c.units.forEach(function(u){try{cgTerms(u.id).forEach(function(t){F.push({n:gN(t.a+" "+t.q),tk:gToks(t.a+" "+t.q)});});}catch(e){}});});
 return GFACT[cid]=F;}
/* 'stem'이 말하는 내용이 z에도 맞는 옳은 문장이 있나 (z가 들어 있고, z 이름 낱말을 뺀 stem 낱말의 60% 이상이 같은 문장에 있음) */
function gAlsoFact(cid,stem,z){var zk=z.k||gN(z.a);if(zk.length<2)return false;var st=gToks(stem),zw={};gToks(z.a).forEach(function(w){zw[w]=1;});st=st.filter(function(w,i,a){return !zw[w]&&a.indexOf(w)===i&&!/^(1[89][0-9]{2}|20[0-9]{2})년?$/.test(w);});if(st.length<2)return false;
 return gFacts(cid).some(function(f){if(f.n.indexOf(zk)<0)return false;var hit=0;st.forEach(function(w){if(f.tk.indexOf(w)>=0)hit++;});return hit/st.length>=0.6;});}
function gBig(s){s=gN(s);var o={},n=0;for(var i=0;i<s.length-1;i++){var k=s.substr(i,2);if(!o[k]){o[k]=1;n++;}}return {o:o,n:n};}
function gSim(a,b){var A=gBig(a),B=gBig(b),c=0;for(var k in A.o)if(B.o[k])c++;return c/Math.max(1,A.n+B.n-c);}
/* 2.16.0 문장 빈칸(정의가 아닌 사실 문장)에서 오답도 참이 되는 경우 막기 */
function gIsDef(q){q=String(q||"");return /^___ ?: /.test(q)||/이름은 ___\s*$/.test(q)||/이 설명에 해당하는/.test(q)||/에 해당하는 설명은/.test(q);}
var GNEG=/(않았|않는|않은|않다|않아|없었|없다|없는|아니다|아닌|아니었|못했|못한|못하|금지|거부|반대했|반대하)/;
var GTREL=/([가-힣0-9·\s()]{2,30}?)\s*(이후|이전|직후|직전|뒤에|후에|전에|다음|보다 먼저|보다 늦게)/;
function gYearOf(cid,s){var m=String(s).match(/(1[89][0-9]{2}|20[0-9]{2})년/);return m?+m[1]:null;}
/* 문장 stem 속 '…이후/이전'의 기준 개념 연도 */
function gRelYear(cid,stem){var m=String(stem).match(GTREL);if(!m)return null;var head=String(stem).slice(0,m.index+m[0].length-m[2].length).replace(/\s+$/,"");var K=gKB(cid),best=null;K.L.forEach(function(e){if(e.y==null||e.a.length<2)return;if(head.slice(-e.a.length-4).indexOf(e.a)>=0&&(!best||e.a.length>best.a.length))best=e;});
 if(!best){var y=gYearOf(cid,head.slice(-12));if(y)return {y:y,dir:/이전|직전|전에|보다 먼저/.test(m[2])?-1:1};return {y:null};}return {y:best.y,dir:/이전|직전|전에|보다 먼저/.test(m[2])?-1:1,n:best.a};}
function gSchool(q){return (String(q||"").match(/[가-힣]+(주의|론자|학파)/g)||[]).map(function(w){return w.replace(/(적|자|의)$/,"");});}
/* 빈칸 바로 뒤가 이름 끝말(사건·운동…)이면 오답도 '오답+끝말'이 실제 개념이어야 함 */
var GFRAG=/^\s?(사건|운동|개헌|선언|정부|회담|조약|협정|법|전쟁|전투|혁명|항쟁|위원회|정책|체제|헌법|파동|사태|의거|시위|의원|군|당)(?![가-힣])/;
function gSentOK(cid,stem,t,z,post){stem=String(stem||"");if(gIsDef(stem))return true;
 if(GNEG.test(stem))return false;if(GGEN[t.a]||GGEN[z.a])return false;
 if(GNEARS.some(function(p){return (p.indexOf(t.a)>=0&&p.indexOf(z.a)>=0);}))return false;
 if(post!=null&&/^\s?(이후|이전|뒤|후|전|직후|직전|다음|무렵|때)(?![가-힣])/.test(String(post)))return false;
 if(post!=null){var fm=String(post).match(GFRAG);if(fm&&!gEnt(cid,z.a+" "+fm[1])&&!gEnt(cid,z.a+fm[1]))return false;}
 if(cid==="hk"){var ry=gRelYear(cid,stem);if(ry){if(ry.y==null||z.y==null)return false;if(ry.dir>0&&z.y>=ry.y-0.01)return false;if(ry.dir<0&&z.y<=ry.y+0.01)return false;}
  var sy=gYearOf(cid,stem.replace(/___/,""));if(sy&&!/[0-9]{4}년.{0,6}(부터|까지|~)/.test(stem)){if(z.y==null||Math.floor(z.y)===sy)return false;}}
 /* 오답의 설명이 문장의 핵심 낱말을 2개 이상 같이 가지면(예: '임시 정부 요인' ↔ 조소앙 '임시 정부에서 활동') 그 오답도 맞을 수 있음 */
 if(z.q){var zt=gToks(z.q),aw={};gToks(t.a).concat(gToks(z.a)).forEach(function(w){aw[w]=1;});var sh=gToks(stem.replace(/___/g," ")).filter(function(w,i,a){return a.indexOf(w)===i&&!aw[w]&&!GSTOP[w]&&!/^[0-9]/.test(w)&&zt.indexOf(w)>=0;});if(sh.length>=2)return false;}
 var ts=gSchool(t.q),zs=gSchool(z.q);if(ts.some(function(w){return zs.indexOf(w)>=0;}))return false;
 return true;}
var GSTOP={"있다":1,"했다":1,"되었다":1,"이다":1,"하였다":1,"때문":1,"이후":1,"이전":1,"당시":1,"처음":1,"가장":1,"모두":1,"함께":1,"우리":1,"한국":1,"우리나라":1,"사람":1,"국가":1,"사회":1,"나라":1,"시기":1,"정부":1};
function gTerse(q){return / · |^[0-9]{4}[.·]/.test(String(q||""));}
/* 시험 범위 밖으로 뺀 개념(오답으로도 안 씀) */
var GEXC={v:-1};function gExcl(cid){if(typeof cxAct!=="function"||typeof S==="undefined"||!S.oorC)return null;if(GEXC.v!==CXV)GEXC={v:CXV};if(!GEXC[cid]){var a=cxAct(cid);GEXC[cid]=a.length?cxEset(a):{};}return Object.keys(GEXC[cid]).length?GEXC[cid]:null;}
/* 오답 고르기 — t: 정답 개념(KB 항목 또는 {a,q,_u}), o: {n 개수, stem 문제 글, ex 뺄 이름들, pre/post 빈칸 앞뒤, desc 설명 보기를 만들 때(z.q 필요), relax 큰 종류만 같아도 됨} */
var GUSED={};
function gPick(t,o){o=o||{};var cid=UNIT_OF[t._u];if(!cid)return [];var K=gKB(cid),n=o.n||3,stem=String(o.stem||""),sN=gN(stem),ex=(o.ex||[]).map(function(a){return gEnt(cid,a)||{a:a,k:gN(a)};});
 if(!t.ty){var e0=gEnt(cid,t.a);if(e0&&e0._u)t=e0;else{t=Object.assign({},t);t.k=gN(t.a);t.ty=gType(t);t.y=cid==="hk"?cgYear(t):null;t.sec=secOf(t._u);t.uo=uOrd(t._u);t.w=gWords(t.a);t.num=/^[0-9,.~\s]+(명|개|년|월|일|%|세|회|차|배)?$/.test(t.a);}}
 var lw=gWords(t.a).filter(function(w){return sN.indexOf(gN(w))>=0;});
 var EXC=gExcl(cid);
 var C=[];K.L.forEach(function(z){if(z===t||!z._u||(o.desc&&(!z.q||z.q.length<6)))return;if(EXC&&EXC[cxKeyOf(cid,z.a)])return;if(gSame(t,z)||ex.some(function(e){return gSame(e,z);}))return;
  var tok=o.desc?gTypeDesc(t,z):gTypeOK(t,z);if(tok<0)return;if(!z.isP&&(!z.q||z.q.length<6))return;if(t.sec&&z.sec!==t.sec&&!(t.isP&&z.isP))return;if(t.num!==z.num)return;
  if(cid==="hk"&&t.y!=null&&z.y!=null&&Math.abs(t.y-z.y)>gYrLim(t,z))return;
  if(sN&&z.k.length>=2&&sN.indexOf(z.k)>=0)return;
  if(o.desc){if(gSim(z.q,t.q)>=0.45)return;}else if(stem&&z.q&&gSim(z.q,stem)>=0.5)return;
  if(stem&&!o.desc&&gAlsoFact(cid,stem,z))return;
  if(o.pre!=null&&typeof alsoTrue==="function"&&(alsoTrue(o.pre,z.a)||alsoTrueP(o.post||"",z.a)))return;
  if(!o.desc&&stem&&!gSentOK(cid,stem,t,z,o.post))return;
  if(o.desc&&gTerse(z.q)!==gTerse(t.q))return;
  if(o.ok&&!o.ok(z))return;
  var la=String(t.a).length,lz=String(z.a).length,s=tok*400+(cid==="hk"&&t.y!=null&&z.y!=null?Math.abs(t.y-z.y)*9:Math.abs(z.uo-t.uo)*25)+Math.abs(Math.log(lz/la))*70+(z._u===t._u?-20:0)-(lw.length&&z.w.some(function(w){return lw.indexOf(w)>=0;})?250:0)+(GUSED[z.k]||0)*15+Math.random()*30;
  if(o.desc)s+=Math.abs(Math.log(String(z.q).length/Math.max(1,String(t.q).length)))*60;
  var sf0=gSuf(t.a);if(sf0.charAt(0)!=="#"&&sf0===gSuf(z.a))s-=80;
  C.push({z:z,s:s});});
 C.sort(function(a,b){return a.s-b.s;});var out=[];for(var i=0;i<C.length&&out.length<n;i++){var z=C[i].z;if(out.some(function(w){return gSame(w,z)||(o.desc&&gSim(w.q,z.q)>=0.45);}))continue;out.push(z);}
 out.forEach(function(z){GUSED[z.k]=(GUSED[z.k]||0)+1;});return out;}
/* 빈칸 뒤 조사: 보기마다 맞는 꼴이 다르면 '은(는)'처럼 함께 적음 (정답만 맞는 조사 = 힌트) */
var GJ=[["은","는"],["이","가"],["을","를"],["과","와"],["으로","로"],["이나","나"],["이라는","라는"],["이라고","라고"],["이다","다"],["이었다","였다"],["이며","며"],["이고","고"],["이자","자"]];
function gBat(w){w=String(w).replace(/[^가-힣A-Za-z0-9]+$/,"");var c=w.charCodeAt(w.length-1);if(c>=0xAC00&&c<=0xD7A3){var j=(c-0xAC00)%28;return j===0?0:(j===8?2:1);}return /[0-9]$/.test(w)?(/[013678]$/.test(w)?1:0):1;}
function gJosaForm(p,w){var b=gBat(w);if(p[0]==="으로")return b===1?"으로":"로";return b?p[0]:p[1];}
function gJosaFix(q,opts){q=String(q);var k=q.indexOf("___");if(k<0)return q;var post=q.slice(k+3);for(var i=0;i<GJ.length;i++){var p=GJ[i];for(var j=0;j<2;j++){var f=p[j];if(post.indexOf(f)===0&&/^($|[\s.,?!)」』'’"”])/.test(post.slice(f.length))){var fs=opts.map(function(o){return gJosaForm(p,o);});if(fs.every(function(z){return z===fs[0];}))return q.slice(0,k+3)+fs[0]+post.slice(f.length);var both=p[0]==="으로"?"(으)로":p[0].length>p[1].length&&p[0].indexOf(p[1])===p[0].length-p[1].length?"("+p[0].slice(0,p[0].length-p[1].length)+")"+p[1]:p[0]+"("+p[1]+")";return q.slice(0,k+3)+both+post.slice(f.length);}}}return q;}
function gJosaBad(q,opts,ans){q=String(q);var k=q.indexOf("___");if(k<0)return false;var post=q.slice(k+3);for(var i=0;i<GJ.length;i++){var p=GJ[i];for(var j=0;j<2;j++){var f=p[j];if(post.indexOf(f)===0&&/^($|[\s.,?!)」』'’"”])/.test(post.slice(f.length))){var fs=opts.map(function(o){return gJosaForm(p,o);});return !fs.every(function(z){return z===fs[0];});}}}return false;}
/* ── 루브릭 검사 ── y: 만든 문제, x: 원래 문제(없으면 전부 자동 생성) */
function gNameish(o){o=String(o);return o.length<=18&&!/[다요]\.?$|→|\n|,/.test(o)&&!/^\(/.test(o);}
function gAuthored(x){var A={};if(!x)return A;function a(v){if(v!=null)A[gN(v)]=1;}(x.o||[]).forEach(a);(x.xa||[]).forEach(a);(x.ot||[]).forEach(a);(x.of||[]).forEach(a);(x.pairs||[]).forEach(function(p){a(p[0]);a(p[1]);});(x.st||[]).forEach(a);(x.more||[]).forEach(function(m){a(m[0]);});if(x.t==="fill"){a(x.a);(x.alt||[]).forEach(a);}if(typeof x.a==="string")a(x.a);return A;}
function gAudit(y,x){var v=[],cid=UNIT_OF[y.u];function bad(c,d){v.push(c+(d?":"+String(d).slice(0,40):""));}
 var t=y.t,A=gAuthored(x);(y._ga||[]).forEach(function(s){A[gN(s)]=1;});
 if(t==="mcq"||t==="cloze"){var o=y.o||[],ans=t==="mcq"?o[y.a]:y.a;if(!Array.isArray(o)||!o.length){bad("R1","보기 없음");return v;}
  if(ans==null||o.map(gN).indexOf(gN(ans))<0)bad("R1","정답이 보기에 없음");if(o.length<3&&!(y.pick||(x&&x.t===t&&x.o&&x.o.length===o.length)))bad("R1","보기 "+o.length+"개");
  var seen={};o.forEach(function(z){var k=gN(z);if(!k)bad("R1","빈 보기");if(seen[k])bad("R1","같은 보기 "+z);seen[k]=1;});
  if(t==="cloze"&&String(y.q).split("___").length!==2)bad("R1","빈칸 수");
  if(y.pick||y.flk||y.flq||y.mq||y.map)return v;
  var fresh=o.filter(function(z){return !A[gN(z)];}),nameish=o.every(gNameish);
  o.forEach(function(z){if(/___/.test(z))bad("R7","보기에 빈칸");if((String(z).split("(").length)!==(String(z).split(")").length))bad("R7","괄호");});
  if(fresh.length){var nums=o.filter(function(z){return /^[0-9,.~\s]+(명|개|년|월|일|%|세|회|차|배)?$/.test(z);}).length;if(nums&&nums<o.length&&fresh.some(function(z){return /^[0-9,.~\s]+(명|개|년|월|일|%|세|회|차|배)?$/.test(z);})!==false&&o.filter(function(z){return /^[0-9]/.test(z);}).length!==o.length)bad("R7","숫자 보기 섞임");
   var ends=o.map(function(z){return /다\.?$/.test(z);});if(ends.some(Boolean)&&!ends.every(Boolean))bad("R7","문장·이름 섞임");}
  var stem=String(y.q||"").replace(/\n?→ .*$/,"").replace(/\n이 [가-힣·]+의 이름은 ___$/,"")+" "+(y.p||"")+" "+(y.src||"");
  if(t==="cloze"&&gJosaBad(y.q,o,ans))bad("R3",String(y.q).split("___")[1].slice(0,4));
  if(nameish&&ans){var sN=gN(t==="cloze"?String(stem).replace("___"," "):stem),aN=gN(ans);
   if(aN.length>=2&&sN.indexOf(aN)>=0)bad("R2",ans);
   var aw=gWords(ans);if(aw.length){var lk=aw.filter(function(w){return sN.indexOf(gN(w))>=0;});var lc=lk.join("").length,tc=aw.join("").length;if(lc/tc>=0.6&&!o.some(function(z,i){return gN(z)!==aN&&gWords(z).some(function(w){return lk.indexOf(w)>=0;});}))bad("R2","정답 낱말 "+lk.join(","));}}
  if(fresh.length&&cid&&(cid==="hk"||cid==="ss")){var ea=ans!=null?gEnt(cid,ans):null;if(!ea&&ans!=null&&nameish)ea={a:String(ans),q:"",_u:y.u,k:gN(ans)};
   if(nameish&&ea){fresh.forEach(function(z){if(gN(z)===gN(ans))return;var ez=gEnt(cid,z);if(!ez){bad("R4","사전에 없는 보기 "+z);return;}if(gSame(ea,ez))bad("R6","같은 개념 "+z);
     var tk=gTypeOK(ea,ez);if(tk<0)bad("R4",ans+"/"+z);if(ea.sec&&ez.sec&&ea.sec!==ez.sec&&!(gType(ea).M==="p"&&gType(ez).M==="p"))bad("R5","대단원 "+z);if(cid==="hk"&&ea.y!=null&&ez.y!=null&&Math.abs(ea.y-ez.y)>gYrLim(ea,ez))bad("R5","시기 "+z);
     var st2=String(stem).replace(/___/g," ");if(gN(st2).length>=6&&gAlsoFact(cid,st2,ez))bad("R6","또 맞는 말 "+z);
     if(t==="cloze"){var qq=String(y.q),k=qq.indexOf("___");if(typeof alsoTrue==="function"&&(alsoTrue(qq.slice(0,k),z)||alsoTrueP(qq.slice(k+3),z)))bad("R6","빈칸에도 맞음 "+z);if(!gSentOK(cid,qq.replace(/\n?→ .*$/,""),ea,ez,qq.slice(k+3)))bad("R6","문장에도 맞을 수 있음 "+z);}});}
   else if(!nameish&&t==="mcq"&&y.cg){var ca=gEntQ(cid,ans)||(y.ck&&gEnt(cid,y.ck[0]));if(ca)fresh.forEach(function(z){if(gN(z)===gN(ans))return;var ez=gEntQ(cid,z);if(!ez)return;if(gSame(ca,ez)||gSim(ez.q,ca.q)>=0.45)bad("R6","설명 겹침 "+z);if(gTypeDesc(ca,ez)<0)bad("R4","설명 종류 "+z);if(ca.sec&&ez.sec&&ca.sec!==ez.sec)bad("R5","설명 대단원");});}}
  if(fresh.length&&!nameish&&ans){var la=String(ans).length,lo=o.filter(function(z){return gN(z)!==gN(ans);}).map(function(z){return String(z).length;});var mx=Math.max.apply(null,lo);if(la>=mx*1.8&&la-mx>=12)bad("R8","정답만 김");}
  var e=String(y.e||""),hb=e.split("헷갈리지 말기")[1];if(hb&&(t==="mcq"||t==="cloze")){hb.split("\n").forEach(function(l){var mm=l.match(/^· (.+?): (.*)$/);if(!mm)return;var shown=o.some(function(z){return gN(z)===gN(mm[1])||gN(z)===gN(mm[2]);});if(!shown)bad("R9","해설 보기 불일치 "+mm[1]);});}
  var m=e.match(/✅ ([^\n]+)/);if(m&&ans&&t==="mcq"&&nameish&&gN(m[1])!==gN(ans)&&!gSameName(cid,m[1],ans))bad("R9",m[1]);}
 else if(t==="match"){var L0={},R0={};(y.pairs||[]).forEach(function(p){var a=gN(p[0]),b=gN(p[1]);if(L0[a]||R0[b])bad("R1","짝 겹침 "+p[0]);L0[a]=1;R0[b]=1;});if(!y.pairs||y.pairs.length<3)bad("R1","짝 "+(y.pairs||[]).length+"개");
  if(cid==="hk"||cid==="ss"){var ps=y.pairs||[];for(var i=0;i<ps.length;i++)for(var j=i+1;j<ps.length;j++){if(gSameName(cid,ps[i][0],ps[j][0]))bad("R6","같은 개념 짝 "+ps[i][0]+"/"+ps[j][0]);var a1=gEntQ(cid,ps[i][1]),a2=gEntQ(cid,ps[j][1]);if(a1&&a2&&gSim(a1.q,a2.q)>=0.5)bad("R6","설명 겹침");}}}
 else if(t==="bogi"){var s2={};(y.st||[]).forEach(function(z){var k=gN(z);if(s2[k])bad("R1","같은 보기 문장");s2[k]=1;});(y.a||[]).forEach(function(k){if(k<0||k>=(y.st||[]).length)bad("R1","bogi 범위");});}
 else if(t==="order"){var s3={};(y.it||[]).forEach(function(z){var k=gN(z);if(s3[k])bad("R1","순서 항목 겹침");s3[k]=1;});if(!y.it||y.it.length<2)bad("R1","순서 항목");}
 else if(t==="ox"){if(!String(y.q||"").trim())bad("R1","OX 빈 문장");
  /* 개념학습 '틀린 짝' OX('X' = 다른 개념 설명): 그 설명이 X에도 맞으면 실제로는 옳은 문장 */
  if(y.cg&&y.a===false&&y.ck&&y.ck.length===2&&(cid==="hk"||cid==="ss")){var e1=gEnt(cid,y.ck[0]),e2=gEnt(cid,y.ck[1]);if(e1&&e2){if(gSame(e1,e2)||gSim(e1.q,e2.q)>=0.45)bad("R6","짝 설명 겹침");if(gTypeOK(e1,e2)<0)bad("R4","짝 종류");if(e1.sec&&e2.sec&&e1.sec!==e2.sec)bad("R5","짝 대단원");}}}
 else if(t==="spot"){if(!y.tk||y.w==null||y.tk[y.w]==null)bad("R1","틀린 곳");}
 else if(t==="drag"){if(!y.it||!y.c||y.it.length!==y.c.length)bad("R1","분류");}
 return v;}
/* 다시 만들기: 이름 보기(고르기·빈칸)는 사전으로 오답을 새로, 빈칸 조사는 함께 적기 */
function gRepairDesc(y,x,fresh){var cid=UNIT_OF[y.u],o=y.o||[],ans=o[y.a];var ca=gEntQ(cid,ans)||(y.ck&&gEnt(cid,y.ck[0]));if(!ca||!ca.q)return null;
 var A=gAuthored(x),keep=o.filter(function(z){return gN(z)!==gN(ans)&&A[gN(z)];}),need=Math.max(2,Math.min(3,o.length-1))-keep.length;
 var pk=need>0?gPick(ca,{n:need,desc:true,ex:(fresh?keep:o).map(function(z){var e=gEntQ(cid,z);return e?e.a:"";}).filter(Boolean)}):[];var ds=keep.concat(pk.map(function(z){return z.q;})).slice(0,3);if(ds.length<2)return null;
 var no=[ans].concat(ds),r=Object.assign({},y);if(y.a===0&&y.cg)r.o=no;else{no=shuf(no);r.o=no;r.a=no.indexOf(ans);}
 if(/헷갈리지 말기/.test(String(y.e||""))){var lines=ds.map(function(d){var ez=gEntQ(cid,d);return ez?"\n· "+ez.a+": "+ez.q:"";}).join("");r.e=String(y.e).split("\n\n헷갈리지 말기")[0]+(lines?"\n\n헷갈리지 말기"+lines:"");}return r;}
function gRepair(y,x,fresh){var cid=UNIT_OF[y.u];if(!(cid==="hk"||cid==="ss"))return null;var t=y.t;if(t!=="mcq"&&t!=="cloze")return null;var o=y.o||[],ans=t==="mcq"?o[y.a]:y.a;if(ans==null)return null;if(!o.every(gNameish))return t==="mcq"&&y.cg?gRepairDesc(y,x,fresh):null;
 var ea=gEnt(cid,ans)||{a:String(ans),q:"",_u:y.u},A=gAuthored(x),keep=o.filter(function(z){return gN(z)!==gN(ans)&&A[gN(z)];});
 var stem=String(y.q).replace(/\n?→ .*$/,"").replace(/___/," ");var k=String(y.q).indexOf("___");
 var need=Math.max(2,Math.min(3,o.length-1))-keep.length;var pk=need>0?gPick(ea,{n:need,stem:stem,ex:fresh?keep:o,pre:t==="cloze"?String(y.q).slice(0,k):null,post:t==="cloze"?String(y.q).slice(k+3):""}):[];
 var ds=keep.concat(pk.map(function(z){return z.a;})).slice(0,3);if(ds.length<2)return null;var no=[ans].concat(ds);
 var r=Object.assign({},y);if(t==="mcq"){if(y.cg&&y.a===0)r.o=no;else{no=shuf(no);r.o=no;r.a=no.indexOf(ans);}}else{r.o=no;r.q=gJosaFix(y.q,no);}
 if(y.cg&&/헷갈리지 말기/.test(String(y.e||""))){r.e=String(y.e).split("\n\n헷갈리지 말기")[0]+"\n\n헷갈리지 말기"+pk.map(function(z){return "\n· "+z.a+(z.q?": "+z.q:"");}).join("");}
 return r;}
/* 설명 → 이름 문제를 이름 → 설명 고르기로 뒤집기(개념학습) */
function gFlip(y){var cid=UNIT_OF[y.u];if(!(cid==="hk"||cid==="ss")||!y.cg)return null;var o=y.o||[],ans=y.t==="mcq"?o[y.a]:y.a;if(ans==null||!o.every(gNameish))return null;var e=gEnt(cid,ans);if(!e||!e.q||e.q.length<6)return null;
 var pk=gPick(e,{n:2,desc:true});if(pk.length<2)return null;var r=Object.assign({},y,{t:"mcq",q:"'"+e.a+"'에 해당하는 설명은?",o:[e.q].concat(pk.map(function(z){return z.q;})),a:0,_flip:1});delete r.p;delete r.src;
 r.e="✅ "+e.a+"\n= "+e.q+"\n\n헷갈리지 말기"+pk.map(function(z){return "\n· "+z.a+": "+z.q;}).join("");return r;}
/* 반복 출제 변형 거름망: 통과 못 하면 고쳐 보고, 안 되면 원래 문제 */
var GSTAT={gen:0,ok:0,fix:0,back:0,why:{},rej:[]};function gRej(y,v){if(GSTAT.rej.length<400)GSTAT.rej.push({u:y.u,t:y.t,id:String(y.id||"").slice(0,40),q:String(y.q||"").slice(0,90),o:y.o||y.pairs,a:y.a,v:v});}
function gGate(y,x){if(!y||y===x)return y;var cid=UNIT_OF[y.u];if(y.t==="cloze"&&y.o)y=Object.assign({},y,{q:gJosaFix(y.q,y.o)});GSTAT.gen++;var v=gAudit(y,x);if(!v.length){GSTAT.ok++;return y;}
 var r=gRepair(y,x);if(r&&!gAudit(r,x).length){GSTAT.fix++;return r;}GSTAT.back++;gRej(y,v);v.forEach(function(c){var k=c.split(":")[0];GSTAT.why[k]=(GSTAT.why[k]||0)+1;});return x;}
/* 개념학습 거름망: 고치고, 안 되면 첫 문제는 읽기 카드·나머지는 뺌 */
function gCgFix(seq,uid){var out=[];seq.forEach(function(y){if(!y||y.t==="learn"||y.lrn||/\|ca\|/.test(String(y.id||"")))return out.push(y);if(y.t==="cloze"&&y.o)y.q=gJosaFix(y.q,y.o);
  /* 2.16.0: 개념학습 이름·설명 보기는 gPick으로 새로 고름(오답 고르는 곳을 하나로) → 통과하면 그걸 씀 */
  if((y.t==="mcq"||y.t==="cloze")&&!y.pick&&!y.flq&&!y.flk&&!y.ovc&&!y.map){var f0=gRepair(y,null,1);if(f0&&!gAudit(f0,null).length){GSTAT.gen++;GSTAT.ok++;return out.push(f0);}}
  var v=gAudit(y,null);GSTAT.gen++;if(!v.length){GSTAT.ok++;return out.push(y);}
  /* 이름이 설명에 드러나(R2) 너무 쉬우면 → 반대 방향('이름 → 설명 고르기')으로 */
  var fl=gFlip(y);if(fl&&!gAudit(fl,null).length){GSTAT.fix++;return out.push(fl);}
  var r=gRepair(y,null);if(r&&!gAudit(r,null).length){GSTAT.fix++;return out.push(r);}GSTAT.back++;gRej(y,v);v.forEach(function(c){var k=c.split(":")[0];GSTAT.why[k]=(GSTAT.why[k]||0)+1;});
  if(y.nw){var t=null;cgTerms(uid).forEach(function(z){if(z.a===y.nw)t=z;});out.push({u:uid,t:"ox",cg:1,nw:y.nw,lrn:1,q:"새 개념을 읽고 ⭕를 눌러 넘어가!\n\n'"+y.nw+"'\n= "+(t?t.q:""),a:true,e:y.e,ck:y.ck,id:y.id});}});
 /* 고치거나 뒤집다가 같은 문제(같은 유형·같은 문제 글)가 두 번 생기면 뒤의 것은 뺌 */
 var seen={};return out.filter(function(y){if(!y||y.t==="learn"||y.lrn)return true;var k=y.t+"|"+String(y.q);if(seen[k])return false;seen[k]=1;return true;});}
/* 오답 고르기 + 문제 만들기 도우미(엔진 안에서 쓰는 것) */
function gDistractNames(cid,uid,ans,stem,ex,n,pre,post){var ea=gEnt(cid,ans)||{a:ans,q:"",_u:uid};if(!ea._u)ea=Object.assign({},ea,{_u:uid});return gPick(ea,{n:n||3,stem:stem,ex:ex||[],pre:pre,post:post}).map(function(z){return z.a;});}
