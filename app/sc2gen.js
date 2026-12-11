/* 통합과학2 문제 생성기 (지식 그래프 sc2/kb.js → 앱 문제 형식)
 * 출력: {t, q, o, a, ..., p(파트), gid(생성기), kc(핵심 키워드), kn(비핵심 키워드), e(해설), d(난이도 1~5), tier}
 *  - 핵심(kc): 빼면 문제가 성립하지 않거나 모르면 풀 수 없는 개념(묻는 대상·정답·발문 속 개념)
 *  - 비핵심(kn): 오답 보기나 짝·순서·분류 항목처럼 빼도 문제가 성립하는 개념
 *  → 앱 '시험 범위 밖 개념': kc에 있으면 문제 제외, kn에만 있으면 그 보기·항목만 뺌.
 * SC2.make(part, seed) · SC2.audit(item) · SC2.diff(item) · SC2.builders
 */
function SC2ENG(KB) {
  "use strict";
  /* ---------- 기초 ---------- */
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  function shuf(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { var k = nz(x); if (!s[k]) { s[k] = 1; o.push(x); } }); return o; }
  function nz(s) { return String(s).replace(/[\s·'"‘’“”()]/g, "").toLowerCase(); }
  /* 받침 판정(한글 + 숫자·로마자·첨자 읽기) */
  var NUMB = { "0": 1, "1": 1, "2": 0, "3": 1, "4": 0, "5": 0, "6": 1, "7": 1, "8": 1, "9": 0 }, SUBN = "₀₁₂₃₄₅₆₇₈₉", SUPN = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function batchim(w) {
    w = String(w).replace(/\s*\([^()]*\)\s*$/, "").replace(/[\s'"’”)\]」』]+$/, ""); if (!w) return 0; var c = w.charAt(w.length - 1), k = c.charCodeAt(0);
    if (k >= 0xAC00 && k <= 0xD7A3) return (k - 0xAC00) % 28 ? ((k - 0xAC00) % 28 === 8 ? 2 : 1) : 0; /* 2 = ㄹ받침 */
    if (NUMB[c] !== undefined) return NUMB[c] ? (c === "1" || c === "7" || c === "8" ? 2 : 1) : 0;
    var i = SUBN.indexOf(c); if (i < 0) i = SUPN.indexOf(c); if (i >= 0) return NUMB[String(i)] ? (i === 1 || i === 7 || i === 8 ? 2 : 1) : 0;
    if (/[⁺⁻]/.test(c)) return 1; /* H⁺ = 수소 이온 */
    if (/[lLrR]/.test(c)) return 2; if (/[mMnN]/.test(c)) return 1; return 0;
  }
  var JS = { "은": ["은", "는"], "는": ["은", "는"], "이": ["이", "가"], "가": ["이", "가"], "을": ["을", "를"], "를": ["을", "를"], "과": ["과", "와"], "와": ["과", "와"], "이다": ["이다", "다"], "이라고": ["이라고", "라고"] };
  /* 명사형(-ㅁ/-음/-임)을 서술형(-다)으로: 받침 ㅁ을 떼서 줄기를 찾고 동사·형용사로 나눔 */
  var DA_ADJ_H = "약 강 따뜻 비슷 중요 필요 일정 다양 풍부 활발 깨끗 건조 습 부족 충분 가능 불가능 유리 불리 안정 적당 똑같 편리 불편 간단 복잡 정확 희박 투명 독특 뚜렷 적합 단단 무색 미미 유사 일정 거대 빈약 온화 한랭 온난 저렴 위험 안전 취약 소중 유일 무수 동일 상이 막대 엄청 비슷비슷 평평 둥글".split(" ");
  var DA_ADJ_V = "크 빠르 느리 흐리 바쁘 아프 기쁘 슬프 나쁘 고프 예쁘 다르 이르 푸르 노르 누르 가파르 드물".split(" ");
  var DA_VB_EUM = "놓 받 먹 잡 막 찾 읽 씻 입 쌓 녹 묻 얻 잃 뽑 닮 남 앉 숨 웃 신 감 담 품 넘 옮 심 꺾 겪 엮 섞 볶 깎 낚 닦 묶 갖".split(" ");
  var DA_IR = { "어려움": "어렵다", "쉬움": "쉽다", "가까움": "가깝다", "무거움": "무겁다", "가벼움": "가볍다", "뜨거움": "뜨겁다", "차가움": "차갑다", "아름다움": "아름답다", "새로움": "새롭다", "해로움": "해롭다", "이로움": "이롭다", "날카로움": "날카롭다", "부드러움": "부드럽다", "두려움": "두렵다", "아님": "아니다", "없음": "없다", "있음": "있다", "같음": "같다" };
  function hjamo(ch) { var c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return null; return [Math.floor(c / 588), Math.floor(c % 588 / 28), c % 28]; }
  function hjoin(a, b, t) { return String.fromCharCode(0xAC00 + a * 588 + b * 28 + t); }
  function daForm(w) { w = String(w); var m = w.match(/^(.*?)(\s*\([^)]*\))?$/), body = m[1], par = m[2] || ""; if (!body) return w;
    for (var k in DA_IR) if (body.slice(-k.length) === k && (body.length === k.length || /[\s가-힣]/.test(body.charAt(body.length - k.length - 1)))) return body.slice(0, -k.length) + DA_IR[k] + par;
    var last = body.charAt(body.length - 1), J = hjamo(last); if (!J) return w; var pre = body.slice(0, -1), wd = (pre.match(/[가-힣]*$/) || [""])[0];
    if (last === "임" && wd) return pre + "이다" + par;                       /* 중성임 → 중성이다 */
    if (last === "음") { var st = wd, base = pre;                              /* 높음·먹음·않음 */
      if (/않$/.test(st)) return base + (/(크|작|많|적|높|낮|길|짧|넓|좁|같|다르|빠르|느리|고르|강하|약하|중요하|필요하|일정하|충분하|깨끗하|안정하|비슷하|쉽|어렵|있|없)지 않$/.test(pre) ? "다" : "는다") + par;
      if (DA_VB_EUM.indexOf(st.slice(-1)) >= 0 && !/(높|낮|많|좋|넓|좁|짧|얕|깊|굵|작|적|싫|괜찮|옳|맑|밝|붉|검|늙|젊|얇|같|있|없)$/.test(st)) return base + "는다" + par;
      return base + "다" + par; }
    if (J[2] === 16) { var stem = pre + hjoin(J[0], J[1], 0);                   /* 받침 ㅁ 떼기: 만듦→만들? 나름→나르 */
      if (J[0] === 5 && J[1] === 18 && false) {}
      var w2 = (stem.match(/[가-힣]*$/) || [""])[0];
      if (last === "함") { var hb = w2.slice(0, -1); return DA_ADJ_H.indexOf(hb) >= 0 || /(롭|스럽)$/.test(hb) ? pre + "하다" + par : pre + "한다" + par; }
      if (DA_ADJ_V.indexOf(w2) >= 0 || DA_ADJ_V.some(function (a) { return w2.slice(-a.length) === a && a.length > 1; })) return stem + "다" + par;
      var L = hjamo(stem.charAt(stem.length - 1)); return stem.slice(0, -1) + hjoin(L[0], L[1], 4) + "다" + par; }
    if (J[2] === 10) { var st2 = pre + hjoin(J[0], J[1], 8), w3 = (st2.match(/[가-힣]*$/) || [""])[0];  /* ㄻ: 만듦·삶·앎 → 만들다 */
      return pre + hjoin(J[0], J[1], 4) + "다" + par; }
    return w; }
  function josa(w, j) { if (j === "da") return daForm(w); if (j === "로" || j === "으로") { var b = batchim(w); return w + (b === 1 ? "으로" : "로"); } var p = JS[j]; if (!p) return w + j; return w + (batchim(w) ? p[0] : p[1]); }
  function josaB(j) { return { "은": "은(는)", "는": "은(는)", "이": "이(가)", "가": "이(가)", "을": "을(를)", "를": "을(를)", "과": "과(와)", "와": "과(와)", "로": "(으)로", "으로": "(으)로", "이다": "(이)다", "이라고": "(이)라고", "da": "" }[j] != null ? { "은": "은(는)", "는": "은(는)", "이": "이(가)", "가": "이(가)", "을": "을(를)", "를": "을(를)", "과": "과(와)", "와": "과(와)", "로": "(으)로", "으로": "(으)로", "이다": "(이)다", "이라고": "(이)라고", "da": "" }[j] : j; }
  var BL = "___";
  /* 문장 틀 채우기: {r} {v} {key} {x|조사}; ctx.blank = 빈칸으로 둘 키 */
  function fill(tpl, ctx) {
    return tpl.replace(/\{(\w+)(?:\|([^}]+))?\}/g, function (m, k, j) {
      if (ctx.blank === k) return BL + (j ? josaB(j) : "");
      var v = ctx[k]; if (v == null) return m; return j ? josa(String(v), j) : String(v);
    }).replace(/'([^']+)'(은|는|이|가|을|를|과|와)(?=[\s.,?!]|$)/g, function (m, w, j) { return "'" + w + "'" + (/___/.test(w.slice(-4)) ? josaB(j) : josa(w, j).slice(w.length)); });
  }
  /* 문장 안 조사 고치기: 낱말 w 바로 뒤의 조사를 받침에 맞게 */
  var PJ = [["이라고", "라고"], ["이다", "다"], ["으로", "로"], ["은", "는"], ["이", "가"], ["을", "를"], ["과", "와"]];
  function swapJosa(w, rest, blank) {
    for (var i = 0; i < PJ.length; i++) { var pr = PJ[i]; for (var s = 0; s < 2; s++) { var j = pr[s]; if (rest.indexOf(j) === 0 && !/^[가-힣]/.test(rest.slice(j.length)) || rest.indexOf(j) === 0 && (j === "이라고" || j === "라고" || j === "이다" || j === "으로" || j === "로")) {
      if (j === "다" && /^다[가-힣]/.test(rest)) continue;
      var base = pr[0], tail = rest.slice(j.length); if (blank) return josaB(base === "으로" ? "로" : base) + tail;
      if (base === "으로") return josa(w, "로").slice(w.length) + tail; return josa(w, base).slice(w.length) + tail; } } }
    return rest;
  }
  function fillF(sent, word, blank) { var i = sent.indexOf("[["), j = sent.indexOf("]]"), pre = sent.slice(0, i), rest = sent.slice(j + 2); return pre + (blank ? BL : word) + swapJosa(word, rest, blank); }

  /* ---------- 개념 사전 ---------- */
  var CI = {}, NAMES = [];
  KB.C.forEach(function (a) { CI[a[0]] = { id: a[0], n: a[1], k: a[2], p: a[3], d: a[4], lv: a[5], pg: a[6], al: a[7] || [], g: a[8] }; });
  Object.keys(CI).forEach(function (id) { var c = CI[id]; [c.n].concat(c.al).forEach(function (n) { NAMES.push([n, id]); }); });
  NAMES.sort(function (a, b) { return b[0].length - a[0].length; });
  var TTM = {}, NFC = {}; NAMES.forEach(function (nm, i) { nm[2] = i; var c = nm[0].charAt(0); (NFC[c] = NFC[c] || []).push(nm); }); /* 첫 글자별 이름(빠르게) */
  var JOSA_AFTER = /^(은|는|이|가|을|를|의|에|과|와|도|로|으로|만|에서|까지|처럼|보다|이다|다|라고|이라고|이나|나|\)|\]|'|’|"|,|\.|·|\s|$)/;
  var NOTAG = { "종": /^종이/, "산": /^산(이 높|을 오|에 오|속)/, "전자": /^전자기/, "염": /^염(분|화)/, "개체": /^개체군/ };
  function tagText(s) { /* 글 속 개념 id들(긴 이름 먼저, 겹침 제외, 앞은 한글 아님·뒤는 조사/끝) */
    s = String(s || ""); if (TTM[s]) return TTM[s].slice(); var used = [], out = [], seenC = {}, cand = [];
    for (var ci = 0; ci < s.length; ci++) { var ch = s.charAt(ci); if (seenC[ch]) continue; seenC[ch] = 1; var l = NFC[ch]; if (l) cand = cand.concat(l); }
    cand.sort(function (a, b) { return a[2] - b[2]; });
    cand.forEach(function (nm) { var n = nm[0], from = 0, i;
      while ((i = s.indexOf(n, from)) >= 0) { from = i + 1; var e = i + n.length;
        if (i > 0 && /[가-힣A-Za-z]/.test(s.charAt(i - 1))) continue;
        if (!JOSA_AFTER.test(s.slice(e))) continue; if (NOTAG[n] && NOTAG[n].test(s.slice(i))) continue;
        if (used.some(function (u) { return i < u[1] && e > u[0]; })) continue;
        used.push([i, e]); if (out.indexOf(nm[1]) < 0) out.push(nm[1]); } });
    if (s.length < 300) TTM[s] = out.slice(); return out;
  }
  function idOf(name) { for (var i = 0; i < NAMES.length; i++) if (NAMES[i][0] === name) return NAMES[i][1]; return null; }
  function sec(p) { return KB.SEC(p); }
  function nm(id) { return CI[id] ? CI[id].n : id; }

  /* 같은 종류 오답 개념 고르기: 같은 종류(k) + 같은 섹션 → 같은 묶음(g) 먼저 */
  var KREL = { "발전": ["에너지원"], "에너지원": ["발전"], "장치": ["기술"], "기술": ["장치", "검사"], "검사": ["기술"], "협약": ["기술"], "인물": [] }; if (KB.KREL) Object.keys(KB.KREL).forEach(function (k) { KREL[k] = (KREL[k] || []).concat(KB.KREL[k]); }); /* 2.17.2.t19 과목별 가까운 종류(같은 섹션 안에서만 오답 후보) */
  /* 혼동 가능성(희성, 2.17.1.t2): a의 정의를 보고 b를 골라도 말이 되면 true. ① b의 이름이 a 정의에 나옴 ② 상하위 관계 ③ a 정의의 낱말이 b의 정의·특징·현상에 거의 다 들어 있고, 빠진 낱말이 일반어·뜻이 같은 말뿐이며 반대말로 갈리지도 않음 */
  var CSYN = [["줄이", "감축", "줄여", "줄인"], ["약속", "협약", "협정", "의정서"], ["나라", "국가", "당사국"], ["전류", "전기"], ["변할", "변화", "변하"], ["흐르", "흐름", "흐르는"], ["만드", "만들", "생기", "생긴"], ["비율", "효율"]];
  var CGEN = { "여러": 1, "맺은": 1, "위해": 1, "위한": 1, "국제": 1, "모든": 1, "정도": 1, "현상": 1, "물질": 1, "방법": 1, "기술": 1, "일": 1, "것": 1, "주로": 1, "생물": 1, "말": 1 };
  var CANT = [["높", "낮"], ["강", "약"], ["얻", "잃"], ["늘", "줄"], ["올라", "내려"], ["내놓", "흡수"], ["많", "적"], ["같", "다르"], ["(+)", "(-)"], ["양이온", "음이온"], ["산소를 얻", "산소를 잃"], ["처음", "이후"], ["저위도", "고위도"], ["서쪽", "동쪽"], ["밀물", "파도"]];
  function cstem(w) { for (var i = 0; i < CSYN.length; i++) for (var j = 0; j < CSYN[i].length; j++) if (w.indexOf(CSYN[i][j]) === 0) return "#" + i; return w.replace(/(는|은|한|된|던|하는|하며|해|하여|하고|이며|으로|로)$/, ""); }
  function ctok(s) { return (String(s).match(/[가-힣A-Za-z0-9⁺⁻₀-₉]+/g) || []).map(function (w) { return w.replace(/(은|는|이|가|을|를|의|에|과|와|로|으로|에서|이다|이라고|라고|이며|이고|도|만)$/, ""); }).filter(function (w) { return w && !STOPW[w] && !/^(및|등|수|것|때|곳|중|더|또|그|이|좀)$/.test(w); }); }
  function ctext(id) { var c = CI[id], e = KB.EX && KB.EX[id] || {}; return [c.d, e.s || "", e.r || ""].join(" "); }
  var CFM = {}, CSTM = {}, CBW = {}, CAW = {}, ISAK = null;
  function cstemM(w) { var r = CSTM[w]; if (r === undefined) r = CSTM[w] = cstem(w); return r; }
  /* 결과 기억: 개념 짝마다 한 번만 계산(켤 때·문제 만들 때 수만 번 불림) */
  function confus(a, b) { var k = a + "|" + b, r = CFM[k]; if (r === undefined) r = CFM[k] = confus0(a, b); return r; }
  function confus0(a, b) { if (!ISAK) { ISAK = {}; (KB.ISA || []).forEach(function (q) { ISAK[q[0] + "|" + q[1]] = ISAK[q[1] + "|" + q[0]] = 1; }); } var A = CI[a], Bc = CI[b]; if (!A || !Bc || a === b) return "";
    if (!ISAK) { ISAK = {}; (KB.ISA || []).forEach(function (q) { ISAK[q[0] + "|" + q[1]] = ISAK[q[1] + "|" + q[0]] = 1; }); } if (ISAK[a + "|" + b]) return "상하위";
    var bt = ctext(b), bw = CBW[b] || (CBW[b] = ctok(bt).map(cstemM)), aw = CAW[a] || (CAW[a] = uniq(ctok(A.d)).filter(function (w) { return !CGEN[w]; }));
    for (var i = 0; i < CANT.length; i++) { var x = CANT[i]; if ((A.d.indexOf(x[0]) >= 0 && bt.indexOf(x[1]) >= 0 && bt.indexOf(x[0]) < 0) || (A.d.indexOf(x[1]) >= 0 && bt.indexOf(x[0]) >= 0 && bt.indexOf(x[1]) < 0)) return ""; }
    if (aw.length < 2) return ""; var miss = aw.filter(function (w) { return bw.indexOf(cstemM(w)) < 0; });
    return !miss.length ? "낱말 " + aw.length + "/" + aw.length : ""; }
  function confusOld(a, b) { var A = CI[a], Bc = CI[b]; if (!A || !Bc || a === b) return ""; if ((KB.ISA || []).some(function (q) { return (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a); })) return "상하위";
    var bt = ctext(b), bw = ctok(bt).map(cstem), aw = uniq(ctok(A.d)).filter(function (w) { return !CGEN[w]; });
    for (var i = 0; i < CANT.length; i++) { var x = CANT[i]; if ((A.d.indexOf(x[0]) >= 0 && bt.indexOf(x[1]) >= 0 && bt.indexOf(x[0]) < 0) || (A.d.indexOf(x[1]) >= 0 && bt.indexOf(x[0]) >= 0 && bt.indexOf(x[1]) < 0)) return ""; }
    if (aw.length < 2) return ""; var miss = aw.filter(function (w) { return bw.indexOf(cstem(w)) < 0; });
    return !miss.length ? "낱말 " + aw.length + "/" + aw.length : ""; }
  var NT = ["coolfog", "mitig", "adaptc", "extremewx", "latimb", "anoxia", "asteroid", "volcano", "habloss", "rust", "isleroyale", "digitool", "passive", "active", "effgrade", "fakenews", "palm", "natpark", "sealevel", "smelt"], NTN = {};
  NT.forEach(function (id) { var c = CI[id]; if (c) [c.n].concat(c.al || []).forEach(function (n) { NTN[n] = id; }); });
  /* 오답 후보 판정(짝마다 같은 결과) 기억 */
  var TCAND = {}, DOKM = {}, CNZ = {}, CTG = {}, CWD = {};
  function cnz(id) { return CNZ[id] || (CNZ[id] = [nz(CI[id].n), nz(CI[id].d)]); }
  function ctag(id) { return CTG[id] || (CTG[id] = tagText(CI[id].d)); }
  function cwords(id) { return CWD[id] || (CWD[id] = words(CI[id].n)); }
  function dok0(ans, a, id, x) { var A = cnz(ans), X = cnz(id); if (X[0] === A[0] || X[1] === A[1]) return false; if (ctag(id).indexOf(ans) >= 0 || ctag(ans).indexOf(id) >= 0) return false;
    if (!ISAK) confus0("", ""); if (ISAK && ISAK[id + "|" + ans]) return false; if (confus(ans, id) || confus(id, ans)) return false; return true; }
  function distractC(R, ans, n, opt) {
    opt = opt || {}; var a = CI[ans], lure = opt.lure || [], pref = opt.pref || [], seen = {};
    function ok(id, x) { if (id === ans || seen[id]) return false; if (opt.notIn && opt.notIn.indexOf(id) >= 0) return false; var k = ans + "|" + id, r = DOKM[k]; if (r === undefined) r = DOKM[k] = dok0(ans, a, id, x); return r; }
    var out = [], tiers = [function (x) { return x.k === a.k && sec(x.p) === sec(a.p); }, function (x) { return x.k === a.k; }, function (x) { return (KREL[a.k] || []).indexOf(x.k) >= 0 && sec(x.p) === sec(a.p); }];
    for (var ti = 0; ti < tiers.length && out.length < n; ti++) { var c = [];
      var tk = ans + "|" + ti, base = TCAND[tk]; if (!base) { base = TCAND[tk] = []; Object.keys(CI).forEach(function (id) { var x = CI[id]; if (id !== ans && tiers[ti](x) && ok(id, x)) base.push(x); }); }
      base.forEach(function (x) { if (!seen[x.id] && !(opt.notIn && opt.notIn.indexOf(x.id) >= 0)) c.push(x); });
      c = shuf(R, c); var LZ = {}; c.forEach(function (x) { LZ[x.id] = lure.length ? cwords(x.id).filter(function (w) { return lure.indexOf(w) >= 0; }).length : 0; }); c.sort(function (x, y) { var lx = LZ[x.id], ly = LZ[y.id]; return (pref.indexOf(y.id) >= 0) - (pref.indexOf(x.id) >= 0) || ly - lx || (y.g === a.g) - (x.g === a.g) || (y.p === a.p) - (x.p === a.p); });
      c.slice(0, n - out.length).forEach(function (x) { seen[x.id] = 1; out.push(x.id); }); }
    return out.slice(0, n);
  }
  function qj(s) { return s == null ? s : String(s).replace(/(['‘])([^'’]+)(['’])(은|는|이|가|과|와|을|를)(?![가-힣])/g, function (m, a, w, c, j) { if (/___$/.test(w)) return m; return a + w + c + josa(w, j).slice(w.length); }); }
  var DOWN = {}; Object.keys(CI).forEach(function (id) { DOWN[nz(CI[id].d)] = id; });
  function mk(t, p, gid) { return { t: t, pt: p, gid: gid, _kc: [], _kn: [], e: "" }; }
  /* 서술 문장이 명사형(-ㅁ/-음)으로 끝나면 '-다'로 */
  function endDa(s) { if (typeof s !== "string") return s; var m = s.match(/^([\s\S]*?)(\S+)(\.?)\s*$/); if (!m) return s; var lw = m[2], c = lw.charCodeAt(lw.length - 1) - 0xAC00; if (c < 0 || c > 11171 || c % 28 !== 16 && c % 28 !== 10 || /___/.test(lw)) return s; var d = daForm(lw); return d === lw ? s : m[1] + d + "."; }
  /* 2.17.1.t14 '은(는)' 같은 조사 괄호 풀기: 앞말이 보이면 받침대로, 빈칸 뒤면 보기 전부 같은 조사일 때만 */
  var JPH = [["은(는)", "은"], ["이(가)", "이"], ["을(를)", "을"], ["과(와)", "과"], ["와(과)", "과"], ["(으)로", "로"], ["(이)라고", "이라고"], ["(이)다", "이다"], ["(이)나", "이나"], ["(이)며", "이며"]];
  function jRe() { return new RegExp("([^\\s_]+?)(" + JPH.map(function (z) { return z[0].replace(/[()]/g, "\\$&"); }).join("|") + ")", "g"); }
  function jEnd(w, ph) { var k = JPH.filter(function (z) { return z[0] === ph; })[0][1]; if (k === "이나" || k === "이며") return batchim(w) ? k : k.slice(1); return josa(w, k).slice(String(w).length); }
  function jFix(s) { if (s == null) return s; return String(s).replace(jRe(), function (m, w, ph) { if (!/[가-힣A-Za-z0-9]/.test(w)) return m; return w + jEnd(w, ph); }); }
  function jBlank(x) { if (x.t !== "cloze" || !Array.isArray(x.o) || typeof x.q !== "string") return; var i = x.q.indexOf("___"); if (i < 0) return; var rest = x.q.slice(i + 3), qq = /^['’]/.test(rest) ? rest.charAt(0) : ""; if (qq) { rest = rest.slice(1); i++; } var ph = JPH.map(function (z) { return z[0]; }).filter(function (z) { return rest.indexOf(z) === 0; })[0]; if (!ph) return; var ends = uniq(x.o.concat([x.a]).map(function (o) { return jEnd(o, ph); })); if (ends.length === 1) x.q = x.q.slice(0, i + 3) + ends[0] + rest.slice(ph.length); }
  function finalize(x) {
    jBlank(x); x.q = jFix(x.q); if (x.e) x.e = jFix(x.e); if (Array.isArray(x.o)) x.o = x.o.map(function (o) { return typeof o === "string" ? jFix(o) : o; }); if (Array.isArray(x.st)) x.st = x.st.map(jFix);
    x.q = qj(x.q); x.e = qj(x.e); if (x.st) x.st = x.st.map(qj).map(endDa); if (x.t === "ox" && x.q.indexOf("→") < 0) x.q = endDa(x.q); if (!x.fam) x.fam = x.gid === "bogi" ? "b:" + x.pt : x._calc ? (x.gid === "dataEff" || x.gid === "dataNeut" ? "d:" + x._calc.k.replace("data", "").toLowerCase() : "x:" + x.gid) : LASTFAM; x.form = x.gid;
    /* 글에 나오는데 태그가 없는 개념(설명 속 낱말 등)은 비핵심으로 + 보기마다 개념(이름이 안 보이는 설명 보기는 그 설명의 주인) */
    var vis = [x.q, x.p, x.tb ? JSON.stringify(x.tb) : "", x.talk ? x.talk.map(function (t) { return t[1]; }).join(" ") : ""]; ["o", "it", "st"].forEach(function (k) { if (Array.isArray(x[k])) x[k].forEach(function (v) { vis.push(Array.isArray(v) ? v.join(" ") : String(v)); }); }); if (x.pairs) x.pairs.forEach(function (q) { vis.push(q.join(" ")); });
    x._kn = x._kn.slice(); tagText(vis.join(" | ")).forEach(function (id) { if (x._kc.indexOf(id) < 0) x._kn.push(id); });
    if (Array.isArray(x.o)) x.okw = x.o.map(function (o) { var s = String(o), ids = tagText(s); var w = DOWN[nz(s)]; if (w && ids.indexOf(w) < 0) ids.unshift(w); return ids.map(nm); });
    x.kc = uniq(x._kc).map(nm); x.kn = uniq(x._kn.filter(function (k) { return x._kc.indexOf(k) < 0; })).map(nm);
    var d = diff(x); x.d = d.d; x.sig = sigOf(x); x.ds = d.s; x.tier = d.d <= 2 ? "기본" : d.d === 3 ? "심화" : "극난도"; return x;
  }
  function setMcq(x, R, ans, ds) { var o = shuf(R, [ans].concat(ds)); x.t = "mcq"; x.o = o; x.a = o.indexOf(ans); }

  /* ---------- 묶음(family) ---------- */
  var LASTFAM = null;
  function fpick(R, cand, famFn, W) { var c = cand; if (W && W.fam) c = cand.filter(function (z) { return famFn(z) === W.fam; }); if (!c.length) return null; var z = pick(R, c); LASTFAM = famFn(z); return z; }
  /* ---------- 생성기 ---------- */
  var B = {};
  function partC(p) { return Object.keys(CI).filter(function (id) { return CI[id].p === p; }); }

  /* 1. 이름 → 설명 고르기 */
  B.defMcq = function (R, p, W) { var ids = partC(p).filter(function (id) { return distractC(R, id, 3).length >= 3; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3), x = mk("mcq", p, "defMcq");
    x.q = josa(CI[id].n, "에") + " 대한 설명으로 알맞은 것은?"; x.q = CI[id].n + "에 대한 설명으로 알맞은 것은?";
    setMcq(x, R, CI[id].d, ds.map(function (d) { return CI[d].d; })); x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds;
    x.e = CI[id].n + ": " + CI[id].d + "."; return x; };
  /* 2. 설명 → 이름 고르기 */
  B.nameMcq = function (R, p, W) { var ids = partC(p).filter(function (id) { return distractC(R, id, 3).length >= 3; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3, { lure: words(CI[id].d), pref: W && W.pref }), x = mk("mcq", p, "nameMcq");
    x.q = "이 설명에 해당하는 것은?"; x.p = CI[id].d; setMcq(x, R, CI[id].n, ds.map(nm)); x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds;
    x.e = CI[id].n + ": " + CI[id].d + "."; return x; };
  /* 3. 설명 OX */
  B.defOx = function (R, p, W) { var ids = partC(p).filter(function (id) { return distractC(R, id, 1).length; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var tr = R() < 0.5, o = tr ? id : distractC(R, id, 1)[0], x = mk("ox", p, "defOx");
    /* '…을 말한다'는 정의일 때만 어울려서(신고 106) 설명 문장은 '…이다'로 */
    x.q = josa(CI[id].n, "은") + " " + (/다$/.test(CI[o].d) ? CI[o].d : CI[o].d + "이다") + "."; x.a = tr; x._kc = tr ? [id] : [id, o]; x._truth = { def: [id, o] };
    x.e = CI[id].n + ": " + CI[id].d + "." + (tr ? "" : " (문장의 설명은 " + CI[o].n + "에 대한 것)"); return x; };
  /* 4. 이름-설명 짝 */
  B.defMatch = function (R, p, W) { LASTFAM = "m:" + p; if (W && W.fam && W.fam !== "m:" + p) return null; var ids = shuf(R, partC(p)), pk = [];
    ids.forEach(function (id) { if (pk.length < 4 && pk.every(function (q) { return !confus(q, id) && !confus(id, q); })) pk.push(id); });
    if (pk.length < 3) return null; var x = mk("match", p, "defMatch"); x.q = "개념과 설명을 짝지어 봐.";
    x.pairs = pk.map(function (id) { return [CI[id].n, CI[id].d]; }); x._kn = pk; x.e = pk.map(function (id) { return CI[id].n + ": " + CI[id].d; }).join(" / "); return x; };

  /* 비교표 도우미 */
  function rowName(r) { return r.c.charAt(0) === "@" ? r.c.slice(1) : nm(r.c); }
  function rowId(r) { return r.c.charAt(0) === "@" ? null : r.c; }
  function vals(r, k) { var v = r[k]; if (v == null) return []; return Array.isArray(v) ? v : [v]; }
  function species(r) { if (r.sp) return r.sp; var s = r.c.slice(1).replace(/→/g, "+").split("+").map(function (t) { return t.trim().replace(/^\d+/, ""); }); return uniq(s.filter(Boolean)); }
  function colPool(T, k, row) { /* 이 칸의 오답 후보: 같은 영역(dom) 열의 값들, 정답 행의 값·제외값 빼고 */
    var col = T.cols[k], ks = col.dom ? Object.keys(T.cols).filter(function (c) { return T.cols[c].dom === col.dom; }) : [k], own = vals(row, k), pool = [];
    if (col.own) { pool = species(row).filter(function (s) { return own.indexOf(s) < 0; }); return uniq(pool); }
    T.rows.forEach(function (r) { ks.forEach(function (c) { vals(r, c).forEach(function (v) { pool.push(v); }); }); if (col.pair) pool.push(r[col.pair]); });
    var ex = own.concat(row.x || []); if (col.pair) ex.push(row[col.pair]); if (col.xh && own.indexOf("열에너지") < 0) ex.push("열에너지");
    return uniq(pool.filter(function (v) { return ex.map(nz).indexOf(nz(v)) < 0; }));
  }
  function tabs(p) { return KB.T.filter(function (T) { return T.p === p; }); }
  function tabCells(T, needRq) { var out = []; T.rows.forEach(function (r, ri) { Object.keys(T.cols).forEach(function (k) { if (needRq && !T.cols[k].rq) return; vals(r, k).forEach(function (v) { if (!T.cols[k].own && (nz(rowName(r)).indexOf(nz(v)) >= 0 || nz(v).indexOf(nz(rowName(r))) >= 0)) return; out.push([ri, k, v]); }); }); }); return out; }
  function ctxOf(T, r, k, v) { var c = {}; Object.keys(r).forEach(function (kk) { if (typeof r[kk] === "string" && kk !== "c") c[kk] = r[kk]; }); c.r = rowName(r); c.v = v; var oth = T.rows.filter(function (o) { return o !== r; }); if (oth.length === 1) c.o = rowName(oth[0]); return c; } /* {o} = 행이 둘뿐인 표의 다른 행(비교 문장용) */
  function impKw(T, k) { return (T.kw || []).concat(k && T.cols[k].kw || []); }
  function cellIds(T, r, v, k) { var a = (T.kw || []).concat(k && T.cols[k].kw || []); var rid = rowId(r); if (rid) a.push(rid); tagText(v).forEach(function (i) { a.push(i); }); tagText(rowName(r)).forEach(function (i) { a.push(i); }); return a; }

  /* 5. 표: 행 → 값 */
  B.tab = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { tabCells(T).forEach(function (c) { if (colPool(T, c[1], T.rows[c[0]]).length >= 2) cand.push([T].concat(c)); }); }); if (!cand.length) return null;
    var c = fpick(R, cand, function (z) { return "t:" + z[0].id + ":" + z[1] + ":" + z[2]; }, W); if (!c) return null; var T = c[0], r = T.rows[c[1]], k = c[2], v = c[3], col = T.cols[k], pool = shuf(R, colPool(T, k, r)).slice(0, 3), x = mk("mcq", p, "tab");
    x.q = fill(col.q, ctxOf(T, r, k, v)); setMcq(x, R, v, pool); x._imp = impKw(T, k); x._own = col.own; x._kc = cellIds(T, r, v, k).concat(tagText(x.q)); x._kn = [].concat.apply([], pool.map(tagText));
    x._truth = { tab: [T.id, c[1], k, v], ds: pool }; x.e = fill(col.s, ctxOf(T, r, k, v)); return x; };
  /* 6. 표: 값 → 행 */
  function rowDs(T, k, v, ri) { var r0 = T.rows[ri], col = T.cols[k]; return T.rows.filter(function (r, i) { if (i === ri) return false; var vs = vals(r, k); if (!vs.length && !col.pair) return false; if (vs.map(nz).indexOf(nz(v)) >= 0 && (!col.pair || r[col.pair] === r0[col.pair])) return false; return true; }); }
  B.tabR = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { tabCells(T, 1).forEach(function (c) { var n = rowDs(T, c[1], c[2], c[0]).length; if (n >= 2 || (n === 1 && T.rows.length === 2)) cand.push([T].concat(c)); }); }); if (!cand.length) return null;
    var c = fpick(R, cand, function (z) { return "t:" + z[0].id + ":" + z[1] + ":" + z[2]; }, W); if (!c) return null; var T = c[0], r = T.rows[c[1]], k = c[2], v = c[3], col = T.cols[k], ds = shuf(R, rowDs(T, k, v, c[1])).slice(0, 3), x = mk("mcq", p, "tabR");
    x.q = fill(col.rq, ctxOf(T, r, k, v)); setMcq(x, R, rowName(r), ds.map(rowName)); x._imp = impKw(T, k); x._kc = cellIds(T, r, v, k).concat(tagText(x.q)); x._kn = [].concat.apply([], ds.map(function (d) { return rowId(d) ? [rowId(d)] : tagText(rowName(d)); }));
    x._truth = { tabR: [T.id, c[1], k, v] }; x.e = fill(col.s, ctxOf(T, r, k, v)); return x; };
  /* 7. 표: OX */
  B.tabOx = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { tabCells(T).forEach(function (c) { if (T.cols[c[1]].s && colPool(T, c[1], T.rows[c[0]]).length) cand.push([T].concat(c)); }); }); if (!cand.length) return null;
    var c = fpick(R, cand, function (z) { return "t:" + z[0].id + ":" + z[1] + ":" + z[2]; }, W); if (!c) return null; var T = c[0], r = T.rows[c[1]], k = c[2], v = c[3], tr = R() < 0.5, w = tr ? v : pick(R, colPool(T, k, r)), x = mk("ox", p, "tabOx");
    x.q = "[" + T.t + "] " + fill(T.cols[k].s, ctxOf(T, r, k, w)); x.a = tr; x._imp = impKw(T, k); x._kc = cellIds(T, r, w, k).concat(tagText(x.q)); x._truth = { tabOx: [T.id, c[1], k, w] };
    x.e = fill(T.cols[k].s, ctxOf(T, r, k, v)); return x; };
  /* 8. 표: 빈칸 카드 */
  B.tabCloze = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { tabCells(T).forEach(function (c) { var s = T.cols[c[1]].s; if (s && s.indexOf("{v") >= 0 && colPool(T, c[1], T.rows[c[0]]).length >= 2) cand.push([T].concat(c)); }); }); if (!cand.length) return null;
    var c = fpick(R, cand, function (z) { return "t:" + z[0].id + ":" + z[1] + ":" + z[2]; }, W); if (!c) return null; var T = c[0], r = T.rows[c[1]], k = c[2], v = c[3], pool = shuf(R, colPool(T, k, r)).slice(0, 3), x = mk("cloze", p, "tabCloze"), ctx = ctxOf(T, r, k, v);
    ctx.blank = "v"; x.q = "[" + T.t + "] " + fill(T.cols[k].s, ctx); x._imp = impKw(T, k); x.o = shuf(R, [v].concat(pool)); x.a = v; if (/\{v\|da\}/.test(T.cols[k].s)) { x.o = x.o.map(daForm); x.a = daForm(v); } x._kc = cellIds(T, r, v, k).concat(tagText(x.q)); x._kn = [].concat.apply([], pool.map(tagText));
    x._truth = { tab: [T.id, c[1], k, v], ds: pool }; delete ctx.blank; x.e = fill(T.cols[k].s, ctx); return x; };
  /* 9. 표: 짝 */
  B.tabMatch = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { Object.keys(T.cols).forEach(function (k) { if (T.cols[k].own) return; var rs = T.rows.filter(function (r) { return vals(r, k).length; }); if (rs.length >= 3) cand.push([T, k, rs]); }); }); if (!cand.length) return null;
    var c = fpick(R, cand, function (z) { return "tt:" + z[0].id + ":" + z[1]; }, W); if (!c) return null; var T = c[0], k = c[1], rs = shuf(R, c[2]).slice(0, 4), used = {}, pairs = [];
    rs.forEach(function (r) { var vs = shuf(R, vals(r, k)).filter(function (v) { return !used[nz(v)] && T.rows.every(function (o) { return o === r || vals(o, k).map(nz).indexOf(nz(v)) < 0; }); }); if (vs.length) { used[nz(vs[0])] = 1; pairs.push([rowName(r), vs[0], r]); } });
    if (pairs.length < 3) return null; var x = mk("match", p, "tabMatch"); x.q = "[" + T.t + "] " + josa(T.cols[k].l, "을") + " 짝지어 봐."; x.q = T.t + " - " + josa(T.cols[k].l, "을") + " 짝지어 봐.";
    x.pairs = pairs.map(function (q) { return [q[0], q[1]]; }); x._kc = (T.kw || []).concat(T.cols[k].kw || []); x._imp = x._kc.slice(); x._kn = [].concat.apply([], pairs.map(function (q) { return (rowId(q[2]) ? [rowId(q[2])] : tagText(q[0])).concat(tagText(q[1])); })); x._truth = { match: [T.id, k] };
    x.e = pairs.map(function (q) { return q[0] + " - " + q[1]; }).join(" / "); return x; };

  /* 순서 */
  function seqs(p) { return KB.S.filter(function (s) { return s.p === p && !s.cyc; }); } /* cyc = 계속 되풀이되는 과정(온실 효과): 순서·앞뒤·원인으로 안 묻고 도식 채우기로(신고 112·117·118) */
  function itemIsConcept(it) { return it.every(function (s) { return idOf(s); }); }
  B.order = function (R, p, W) { var ss = seqs(p).filter(function (s) { return s.it.length >= 3; }); if (!ss.length) return null; var S = fpick(R, ss, function (s) { return "s:" + s.id; }, W); if (!S) return null; var n = S.it.length, len = n <= 5 ? n : 4 + Math.floor(R() * (n - 3)), st = Math.floor(R() * (n - len + 1)), it = S.it.slice(st, st + len), x = mk("order", p, "order");
    x.q = S.q; x.it = it; x.oh = "순서대로 탭!"; if (itemIsConcept(it)) { x._kn = it.map(idOf); } else { x._kc = S.kw.slice(); x._kn = [].concat.apply([], it.map(tagText)); }
    x._truth = { seq: [S.id, st] }; x.e = it.join(" → "); return x; };
  B.next = function (R, p, W) { var ss = seqs(p).filter(function (s) { return s.it.length >= 4; }); if (!ss.length) return null; var S = fpick(R, ss, function (s) { return "s:" + s.id; }, W); if (!S) return null; var i = Math.floor(R() * (S.it.length - 1)), ans = S.it[i + 1], ds = shuf(R, S.it.filter(function (s, j) { return j !== i + 1 && j !== i; })).slice(0, 3);
    if (ds.length < 2) return null; var x = mk("mcq", p, "next"); x.q = S.t + " 과정에서 '" + S.it[i] + "' 바로 다음에 오는 것은?"; if (itemIsConcept(S.it)) x.q = S.t + " 순서에서 " + josa(S.it[i], "의") + " 바로 다음은?"; x.q = x.q.replace(/의의/, "의");
    if (itemIsConcept(S.it)) x.q = S.t + " 순서에서 '" + S.it[i] + "' 바로 다음은?";
    setMcq(x, R, ans, ds); x._kc = S.kw.concat(tagText(S.it[i]), tagText(ans)); x._kn = [].concat.apply([], ds.map(tagText)); x._truth = { next: [S.id, i] }; x.e = S.it.join(" → "); return x; };

  /* 분류 */
  function kls(p) { return KB.K.filter(function (k) { return k.p === p; }); }
  B.drag = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var by = K.lab.map(function (l, li) { return shuf(R, K.it.filter(function (t) { return t[1] === li; })); });
    var per = Math.max(2, Math.floor(6 / K.lab.length)), it = []; by.forEach(function (g) { it = it.concat(g.slice(0, per)); }); it = shuf(R, it); if (it.length < 4) return null;
    var x = mk("drag", p, "drag"); x.q = "[" + K.t + "] 알맞은 칸으로 나누어 봐."; x.cat = K.lab.slice(); x.it = it.map(function (t) { return t[0]; }); x.c = it.map(function (t) { return t[1]; });
    x._kc = (K.kw || []).concat([].concat.apply([], K.lab.map(tagText))); x._imp = (K.kw || []).slice(); x._kn = [].concat.apply([], it.map(function (t) { return tagText(t[0]); })); x._truth = { kls: K.id };
    x.e = K.lab.map(function (l, li) { return l + ": " + it.filter(function (t) { return t[1] === li; }).map(function (t) { return t[0]; }).join(", "); }).join(" / "); return x; };
  B.klsMcq = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var li = Math.floor(R() * K.lab.length), yes = K.it.filter(function (t) { return t[1] === li; }), no = K.it.filter(function (t) { return t[1] !== li; });
    if (!yes.length || no.length < 2) return null; var ans = pick(R, yes), ds = shuf(R, no).slice(0, 3), x = mk("mcq", p, "klsMcq");
    x.q = "[" + K.t + "] " + (/(이|가) 아님$/.test(K.lab[li]) ? "다음 중 " + K.lab[li].replace(/아님$/, "아닌 것은?") : /관계없음$/.test(K.lab[li]) ? "다음 중 " + K.lab[li].replace(/관계없음$/, "관계없는 것은?") : "다음 중 '" + K.lab[li] + "'에 해당하는 것은?"); setMcq(x, R, ans[0], ds.map(function (t) { return t[0]; }));
    x._kc = (K.kw || []).concat(tagText(K.lab[li]), tagText(ans[0])); x._imp = (K.kw || []).slice(); x._imp = (K.kw || []).slice(); x._kn = [].concat.apply([], ds.map(function (t) { return tagText(t[0]); })); x._truth = { kls: K.id, lab: li }; x.e = ans[0] + " → " + K.lab[li]; return x; };
  B.klsNeg = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var li = Math.floor(R() * K.lab.length), yes = K.it.filter(function (t) { return t[1] === li; }), no = K.it.filter(function (t) { return t[1] !== li; });
    if (yes.length < 3 || !no.length) return null; var ans = pick(R, no), ds = shuf(R, yes).slice(0, 3), x = mk("mcq", p, "klsNeg");
    if (/아님$|관계없음$/.test(K.lab[li])) return null; x.q = "[" + K.t + "] 다음 중 '" + K.lab[li] + "'에 해당하지 않는 것은?"; x.neg = 1; setMcq(x, R, ans[0], ds.map(function (t) { return t[0]; }));
    x._kc = (K.kw || []).concat(tagText(K.lab[li]), tagText(ans[0])); x._imp = (K.kw || []).slice(); x._imp = (K.kw || []).slice(); x._kn = [].concat.apply([], ds.map(function (t) { return tagText(t[0]); })); x._truth = { klsNeg: K.id, lab: li };
    x.e = josa(ans[0], "은") + " '" + K.lab[ans[1]] + "'에 해당해."; return x; };
  B.klsOx = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var t = pick(R, K.it), tr = R() < 0.5, li = tr ? t[1] : pick(R, K.lab.map(function (l, i) { return i; }).filter(function (i) { return i !== t[1]; })), x = mk("ox", p, "klsOx");
    var it0 = / /.test(t[0]) ? "'" + t[0] + "'" + josa(t[0], "은").slice(t[0].length) : josa(t[0], "은"); x.q = "[" + K.t + "] " + it0 + " '" + K.lab[li] + "'에 해당한다."; x.a = tr; x._kc = (K.kw || []).concat(tagText(t[0]), tagText(K.lab[li])); x._imp = (K.kw || []).slice(); x._truth = { klsOx: [K.id, t[0], li] }; x.e = t[0] + " → " + K.lab[t[1]]; return x; };

  /* 빈칸 문장 */
  function facts(p) { return KB.F.filter(function (f) { return f[0] === p; }); }
  function fAns(f) { return f[1].slice(f[1].indexOf("[[") + 2, f[1].indexOf("]]")); }
  B.fCloze = function (R, p, W) { var fs = facts(p).filter(function (f) { return f[2].length >= 1; }); if (!fs.length) return null; var f = fpick(R, fs, function (q) { return "f:" + KB.F.indexOf(q); }, W); if (!f) return null; var a = fAns(f), ds = shuf(R, f[2]).slice(0, 3), x = mk("cloze", p, "fCloze");
    x.q = fillF(f[1], a, true); x.o = shuf(R, [a].concat(ds)); x.a = a; x._kc = f[3].concat(tagText(fillF(f[1], a))); x._kn = [].concat.apply([], ds.map(tagText)); x._truth = { fact: f[1] }; x.e = fillF(f[1], a); return x; };
  B.fOx = function (R, p, W) { var fs = facts(p); if (!fs.length) return null; var f = fpick(R, fs, function (q) { return "f:" + KB.F.indexOf(q); }, W); if (!f) return null; var a = fAns(f), tr = R() < 0.5, w = tr ? a : pick(R, f[2]), x = mk("ox", p, "fOx");
    x.q = fillF(f[1], w); x.a = tr; x._kc = f[3].concat(tagText(x.q)); x._truth = { factOx: [f[1], w] }; x.e = fillF(f[1], a); return x; };

  /* ㄱㄴㄷ 보기 고르기: 같은 파트의 OX 문장 3개 */
  B.bogi = function (R, p, W) { var mks = [B.tabOx, B.fOx, B.klsOx, B.defOx], st = [], seen = {}, tries = 0;
    while (st.length < 3 && tries++ < 40) { var o = pick(R, mks)(R, p); if (!o || seen[nz(o.q)]) continue; if (o.gid === "klsOx") continue; seen[nz(o.q)] = 1; st.push(o); }
    if (st.length < 3 || !st.some(function (o) { return o.a; })) return null; var x = mk("bogi", p, "bogi");
    x.q = "<보기>에서 옳은 것을 모두 골라 봐."; x.st = st.map(function (o) { return o.q; }); x.a = []; st.forEach(function (o, i) { if (o.a) x.a.push(i); });
    x._kn = [].concat.apply([], st.map(function (o) { return o._kc; })); st.forEach(function (o) { finalize(o); }); x._sub = st; x.e = st.map(function (o, i) { return "ㄱㄴㄷㄹ".charAt(i) + ". " + (o.a ? "옳음" : "틀림 → " + o.e); }).join(" / "); return x; };

  /* ---------- 한국사식 형태: 틀린 곳 찾기·문장 완성·비교표 빈칸·원인 찾기·자료 해석 ---------- */
  /* 문장을 낱말 토큰으로: 표시(⟦…⟧)된 부분은 한 토큰 */
  function toks(s) { var out = [], re = /⟦([^⟧]+)⟧([^\s]*)|⟪([^⟫]+)⟫([^\s]*)|(\S+)/g, m, w = -1, rw = -1; while ((m = re.exec(s))) { if (m[1] != null) { w = out.length; out.push(m[1] + m[2]); } else if (m[3] != null) { rw = out.length; out.push(m[3] + m[4]); } else out.push(m[5]); } return { tk: out, w: w, rw: rw }; }
  /* 표 문장 틀린 곳 찾기 */
  B.tabSpot = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { tabCells(T).forEach(function (c) { var s = T.cols[c[1]].s; if (s && /\{v(\|[^}]*)?\}/.test(s) && !/'\{v/.test(s) && !T.cols[c[1]].own && colPool(T, c[1], T.rows[c[0]]).length && String(c[2]).split(" ").length <= 3) cand.push([T].concat(c)); }); }); 
    var c = fpick(R, cand, function (z) { return "t:" + z[0].id + ":" + z[1] + ":" + z[2]; }, W); if (!c) return null; var T = c[0], r = T.rows[c[1]], k = c[2], v = c[3], w = pick(R, colPool(T, k, r).filter(function (z) { return String(z).split(" ").length <= 3; })); if (!w) return null;
    var isDa = /\{v\|da\}/.test(T.cols[k].s), fixV = (isDa ? vals(r, k).map(daForm) : vals(r, k)).join(" 또는 "), ctx = ctxOf(T, r, k, "⟦" + w + "⟧"), rn = rowName(r), rws = rn.split(" ").length === 1 && !/\{r\|/.test(T.cols[k].s) ? 0 : 1, s = T.cols[k].s.replace(/\{v\|([^}]+)\}/, function (m, j) { return j === "da" ? "⟦" + daForm(w) + "⟧" : "⟦" + w + "⟧" + josa(w, j).slice(w.length); }).replace(/\{v\}/, "⟦" + w + "⟧");
    if (!rws) ctx.r = "⟪" + rn + "⟫"; var st = fill(s, ctx), tt = toks(st), x = mk("spot", p, "tabSpot"); if (tt.w < 0) return null;
    /* 다른 자리(행 이름)를 고쳐도 맞는 문장이 되면 그 자리도 정답(alt) */
    var pk = T.cols[k].pair, r2 = T.rows.filter(function (q) { return q !== r && vals(q, k).map(nz).indexOf(nz(w)) >= 0 && (!pk || q[pk] === r[pk]); }); if (r2.length) { if (tt.rw < 0) return null; x.alt = [[tt.rw, r2.map(rowName).join(" 또는 ")]]; } x.q = "[" + T.t + "] 틀린 부분을 찾아 고쳐 봐."; x.tk = tt.tk; x.w = tt.w; x.fix = fixV; x._imp = impKw(T, k); if (x.alt) x.e = fill(T.cols[k].s, ctxOf(T, r, k, v)) + " (또는 " + x.alt[0][1] + "로 고쳐도 맞음)";
    x._kc = cellIds(T, r, v, k).concat(tagText(st.replace(/[⟦⟧]/g, ""))); x._truth = { spot: [T.id, c[1], k, w] }; x.e = fill(T.cols[k].s, ctxOf(T, r, k, v)); return x; };
  /* 빈칸 문장 틀린 곳 찾기 */
  B.fSpot = function (R, p, W) { var fs = facts(p).filter(function (f) { return f[2].some(function (z) { return z.split(" ").length <= 3; }); }); var f = fpick(R, fs, function (q) { return "f:" + KB.F.indexOf(q); }, W); if (!f) return null;
    var a = fAns(f), w = pick(R, f[2].filter(function (z) { return z.split(" ").length <= 3; })), i = f[1].indexOf("[["), j = f[1].indexOf("]]"), rest = swapJosa(w, f[1].slice(j + 2)), st = f[1].slice(0, i) + "⟦" + w + "⟧" + rest, tt = toks(st);
    if (tt.w < 0 || a.split(" ").length > 3) return null; var x = mk("spot", p, "fSpot"); x.q = "틀린 부분을 찾아 고쳐 봐."; x.tk = tt.tk; x.w = tt.w; x.fix = a; x._kc = f[3].concat(tagText(fillF(f[1], a))); x._truth = { fSpot: [f[1], w] }; x.e = fillF(f[1], a); return x; };
  /* 개념 정의 빈칸 카드 */
  function dCore(d) { d = String(d); if (/[다요]$/.test(d)) { var m = /^(.*?\S)(?:으로|로), [^,]*$/.exec(d); if (m && !/[다요]$/.test(m[1])) return m[1]; } return d; } /* 2.17.2.t19 '…맡았다를 ___라고 한다' 막기: 뒤에 붙은 설명절을 떼고 명사로 끝나는 앞부분만 */
  B.defCloze = function (R, p, W) { var ids = partC(p).filter(function (id) { return distractC(R, id, 3).length >= 3; }); var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null;
    var ds = distractC(R, id, 3, { lure: words(CI[id].d) }), x = mk("cloze", p, "defCloze"); var dc = dCore(CI[id].d); if (/[다요]$/.test(dc)) return null; x.q = DEFLIKE(dc) ? josa(dc, "을") + " " + BL + josaB("이라고") + " 한다." : josa(dc, "은") + " " + BL + josaB("이다") + "."; x.o = shuf(R, [CI[id].n].concat(ds.map(nm))); x.a = CI[id].n; x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds; x.e = CI[id].n + ": " + CI[id].d + "."; return x; };
  /* 과정 사슬 빈칸(문장 완성) */
  B.seqSlot = function (R, p, W) { var ss = seqs(p).filter(function (s) { return s.it.length >= 4; }); var S = fpick(R, ss, function (s) { return "s:" + s.id; }, W); if (!S) return null;
    var n = S.it.length, bi = shuf(R, S.it.map(function (z, i) { return i; })).slice(0, n >= 5 ? 3 : 2).sort(), other = [];
    KB.S.forEach(function (o) { if (o !== S && sec(o.p) === sec(S.p) && itemIsConcept(o.it) === itemIsConcept(S.it)) other = other.concat(o.it); }); other = shuf(R, uniq(other).filter(function (z) { return S.it.indexOf(z) < 0; })).slice(0, 2); if (!other.length) return null;
    var x = mk("slot", p, "seqSlot"); x.kind = "sent"; x.q = josa(S.t + (itemIsConcept(S.it) ? " 순서" : " 과정"), "을") + " 빈칸 카드로 완성해 봐.";
    x.s = S.it.map(function (z, i) { return bi.indexOf(i) >= 0 ? "[[" + z + "]]" : z; }).join(" → "); x.o = other; x._ans = bi.map(function (i) { return S.it[i]; });
    if (itemIsConcept(S.it)) { x._kn = S.it.map(idOf); } else { x._kc = S.kw.slice(); x._kn = [].concat.apply([], other.map(tagText)); } x._imp = S.kw.slice(); x._truth = { seqSlot: S.id }; x.e = S.it.join(" → "); return x; };
  /* 원인 찾기(바로 앞 단계) */
  B.prev = function (R, p, W) { var ss = seqs(p).filter(function (s) { return s.pc && s.it.length >= 4; }); /* 원인 묻기는 인과가 분명한 사슬(pc)만 */ var S = fpick(R, ss, function (s) { return "s:" + s.id; }, W); if (!S) return null;
    var i = 1 + Math.floor(R() * (S.it.length - 1)), ans = S.it[i - 1], ds = shuf(R, S.it.filter(function (z, j) { return j !== i && j !== i - 1; })).slice(0, 3); if (ds.length < 2) return null;
    var x = mk("mcq", p, "prev"); x.q = S.t + " 과정에서 '" + S.it[i] + "'의 원인은?"; setMcq(x, R, ans, ds); x._kc = S.kw.concat(tagText(S.it[i]), tagText(ans)); x._kn = [].concat.apply([], ds.map(tagText)); x._imp = S.kw.slice(); x._truth = { prev: [S.id, i] }; x.e = S.it.join(" → "); return x; };
  /* 비교표 빈칸(행 3개 이상, 칸마다 빈칸 하나) */
  B.tabSlot = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { var ks = Object.keys(T.cols).filter(function (k) { return !T.cols[k].own; }); for (var a = 0; a < ks.length; a++) for (var b = a + 1; b < ks.length; b++) { var rs = T.rows.filter(function (r) { return vals(r, ks[a]).length === 1 && vals(r, ks[b]).length === 1; }); if (rs.length >= 4) cand.push([T, ks[a], ks[b], rs]); } if (ks.length === 1) { var r1 = T.rows.filter(function (r) { return vals(r, ks[0]).length >= 1; }); if (r1.length >= 4) cand.push([T, ks[0], null, r1]); } });
    var c = fpick(R, cand, function (z) { return "tt:" + z[0].id + ":" + z[1]; }, W); if (!c) return null; var T = c[0], k1 = c[1], k2 = c[2], rs = shuf(R, c[3]), show = rs.slice(0, 3), spare = rs.slice(3);
    var used = {}, ok = true, rowsOut = show.map(function (r, i) { var v1 = shuf(R, vals(r, k1))[0]; if (used[nz(v1)]) ok = false; used[nz(v1)] = 1; var cells = [rowName(r)], bl = !k2 || i % 2 === 0; cells.push(bl ? "[[" + v1 + "]]" : v1); if (k2) { var v2 = vals(r, k2)[0]; if (used[nz(v2)]) ok = false; used[nz(v2)] = 1; cells.push(bl ? v2 : "[[" + v2 + "]]"); } return cells; });
    if (!ok) return null; var ext = []; spare.forEach(function (r) { var kk = k2 && R() < 0.5 ? k2 : k1, v = vals(r, kk)[0]; if (v && !used[nz(v)] && show.every(function (s) { return vals(s, kk).map(nz).indexOf(nz(v)) < 0; })) ext.push(v); }); ext = uniq(ext).slice(0, 2); if (!ext.length) return null;
    var x = mk("slot", p, "tabSlot"); x.kind = "tbl"; x.q = T.t + " 비교표를 완성해 봐."; x.h = [T.rk === "개념" || T.rk === "현상" ? "구분" : T.rk].concat([T.cols[k1].l], k2 ? [T.cols[k2].l] : []); x.r = rowsOut; x.o = ext;
    x._kc = (T.kw || []).slice(); x._imp = x._kc.slice(); x._kn = [].concat.apply([], show.map(function (r) { return rowId(r) ? [rowId(r)] : tagText(rowName(r)); })).concat([].concat.apply([], ext.map(tagText)));
    x._truth = { tabSlot: [T.id, k1, k2] }; x.e = show.map(function (r) { return rowName(r) + ": " + vals(r, k1)[0] + (k2 ? " / " + vals(r, k2)[0] : ""); }).join(" · "); return x; };
  /* 자료 해석: 효율 표 */
  B.dataEff = function (R, p, W) { if (p !== "4-1") return null; LASTFAM = "d:eff"; if (W && W.fam && W.fam !== "d:eff") return null; var devs = shuf(R, ["전구", "선풍기", "전기 자동차", "전동기", "휴대용 발전기", "전기난로"]).slice(0, 4), L = "(가)(나)(다)(라)", rows = [], effs = {};
    devs.forEach(function (d, i) { var E, e; do { E = pick(R, [200, 400, 500, 800, 1000]); e = pick(R, [20, 25, 30, 40, 50, 60, 75, 80]); } while (effs[e]); effs[e] = 1; rows.push([L.substr(i * 3, 3) + " " + d, E, E * e / 100, e]); });
    var hi = R() < 0.5, best = rows.slice().sort(function (a, b) { return hi ? b[3] - a[3] : a[3] - b[3]; })[0], x = mk("mcq", p, "dataEff");
    x.q = "표는 기기 (가)~(라)에 공급한 에너지와 원하는 일에 쓰인 에너지이다. 에너지 효율이 가장 " + (hi ? "높은" : "낮은") + " 기기는?"; x.tb = [["기기", "공급한 에너지(J)", "쓰인 에너지(J)"]].concat(rows.map(function (r) { return [r[0], r[1], r[2]]; }));
    x.o = rows.map(function (r) { return r[0]; }); x.a = x.o.indexOf(best[0]); x._kc = ["effic"]; x._calc = { k: "dataEff", rows: rows, hi: hi }; x.e = rows.map(function (r) { return r[0] + " " + r[3] + " %"; }).join(", "); x.steps = 3; return x; };
  /* 자료 해석: 중화 혼합 표 */
  B.dataNeut = function (R, p, W) { if (p !== "3-4") return null; LASTFAM = "d:neut"; if (W && W.fam && W.fam !== "d:neut") return null; var h = pick(R, [2, 3, 4]), o = pick(R, [2, 3, 4, 6]), L = ["(가)", "(나)", "(다)", "(라)"], rows = [], seen = {};
    var tot = pick(R, [20, 30, 40]);
    for (var t = 0; t < 40 && rows.length < 4; t++) { var a = 5 * (1 + Math.floor(R() * (tot / 5 - 1))), b = tot - a; if (seen[a]) continue; seen[a] = 1; rows.push([L[rows.length], a, b, h * a, o * b]); }
    if (rows.length < 4) return null; var mode = pick(R, ["water", "neutral"]), x = mk("mcq", p, "dataNeut");
    var key = function (r) { return mode === "water" ? Math.min(r[3], r[4]) : (r[3] === r[4] ? 1 : 0); }, mx = Math.max.apply(null, rows.map(key)), win = rows.filter(function (r) { return key(r) === mx; }); if (win.length !== 1 || (mode === "neutral" && mx !== 1)) return null;
    x.q = "묽은 염산 1 mL에는 H⁺이 " + h + "개, 수산화 나트륨 수용액 1 mL에는 OH⁻이 " + o + "개 있다. 표처럼 섞었을 때 " + (mode === "water" ? "생성된 물 분자가 가장 많은 것은?" : "혼합 용액이 중성인 것은?");
    x.tb = [["혼합", "염산(mL)", "수산화 나트륨 수용액(mL)"]].concat(rows.map(function (r) { return [r[0], r[1], r[2]]; })); x.o = L.slice(); x.a = L.indexOf(win[0][0]); x._kc = ["neutral", "hion", "ohion"]; x._calc = { k: "dataNeut", rows: rows, mode: mode };
    x.e = rows.map(function (r) { return r[0] + " H⁺ " + r[3] + "개, OH⁻ " + r[4] + "개 → 물 " + Math.min(r[3], r[4]) + "개" + (r[3] === r[4] ? "(중성)" : ""); }).join(" / "); x.steps = 3; return x; };

  /* 이 묶음의 문장 하나 + 같은 파트 다른 문장 둘로 보기 고르기(복습 변형용) */
  B.bogiF = function (R, p, W) { if (!W || !W.fam) return null; var pre = W.fam.split(":")[0], mk1 = { c: [B.defOx], t: [B.tabOx], f: [B.fOx], k: [B.klsOx] }[pre]; if (!mk1) return null;
    var me = null; for (var t = 0; t < 8 && !me; t++) me = pick(R, mk1)(R, p, W); if (!me) return null; var st = [me], seen = {}; seen[nz(me.q)] = 1;
    for (var u = 0; u < 40 && st.length < 3; u++) { var o = pick(R, [B.tabOx, B.fOx, B.defOx])(R, p); if (!o || seen[nz(o.q)]) continue; seen[nz(o.q)] = 1; st.push(o); }
    if (st.length < 3) return null; st = shuf(R, st); if (!st.some(function (o) { return o.a; })) return null; LASTFAM = W.fam; var x = mk("bogi", p, "bogiF");
    x.q = "<보기>에서 옳은 것을 모두 골라 봐."; x.st = st.map(function (o) { return o.q; }); x.a = []; st.forEach(function (o, i) { if (o.a) x.a.push(i); });
    x._kc = me._kc.slice(); x._kn = [].concat.apply([], st.filter(function (o) { return o !== me; }).map(function (o) { return o._kc; })); st.forEach(function (o) { finalize(o); }); x._sub = st;
    x.e = st.map(function (o, i) { return "ㄱㄴㄷㄹ".charAt(i) + ". " + (o.a ? "옳음" : "틀림 → " + o.e); }).join(" / "); x.ed = st.map(function (o, i) { return "ㄱㄴㄷㄹ".charAt(i) + ". " + (o.a ? "옳아." : "틀려.") + " " + (o.a ? x.st[i] + (/[.]$/.test(x.st[i]) ? "" : ".") : o.e); }); return x; };
  /* ---------- 너무 쉬운 문제 판별 ---------- */
  var STOPW = { "것은": 1, "있다": 1, "한다": 1, "된다": 1, "에서": 1, "알맞은": 1, "무엇일까": 1, "어느": 1, "다음": 1, "때": 1, "중": 1, "이다": 1, "주로": 1 };
  // 정의가 아니라 특징(가장·많이·주로·대표적…)을 적은 설명은 "…을 ___(이)라고 한다"로 쓰면 애매함(신고 104) → "…은 ___(이)다."
  function DEFLIKE(d) { return !/가장|많이|주로|대표적|흔히|중 하나|예로|보통|특히|대부분/.test(d); }
  function words(s) { return (String(s).match(/[가-힣A-Za-z0-9⁺⁻₀-₉]{2,}/g) || []).map(function (w) { return w.replace(/(은|는|이|가|을|를|의|에|과|와|로|으로|에서|이다|이라고|라고)$/, ""); }).filter(function (w) { return w.length >= 2 && !STOPW[w]; }); }
  function easy(x) { var r = [];
    if ((x.t === "mcq" || x.t === "cloze") && x.o.length < 3) r.push("EZ1 보기 2개");
    if (x.t === "mcq" || x.t === "cloze") { var A = x.t === "mcq" ? x.o[x.a] : x.a, D = x.o.filter(function (o) { return o !== A; }), sw = words(x.q + " " + (x.p || ""));
      if (!x.neg && !x._own && !x._calc) { var hit = words(A).filter(function (w) { return sw.indexOf(w) >= 0 && !D.some(function (d) { return words(d).indexOf(w) >= 0; }); }); if (hit.length) r.push("EZ2 발문과 정답만 겹치는 말: " + hit.join(",")); }
      var la = String(A).length, ld = D.map(function (d) { return String(d).length; }); if (la >= 10 && (la >= 1.8 * Math.max.apply(null, ld) || la <= 0.45 * Math.min.apply(null, ld))) r.push("EZ3 정답 길이가 튐"); }
    if (x.t === "slot" && (!x.o || !x.o.length)) r.push("EZ4 남는 카드 없음");
    if (x.ds < 1.2) r.push("EZ5 난이도 점수 " + x.ds);
    return r; }

  /* ---------- 복습 변형 ---------- */
  var FORMS = { "c": ["defMcq", "nameMcq", "defOx", "defCloze", "bogiF"], "t": ["tab", "tabR", "tabOx", "tabCloze", "tabSpot", "bogiF"], "tt": ["tabMatch", "tabSlot"], "s": ["order", "next", "prev", "seqSlot"], "k": ["drag", "klsMcq", "klsNeg", "klsOx", "bogiF"], "f": ["fCloze", "fOx", "bogiF"], /* 빈칸 문장 틀린 곳 찾기(fSpot)는 다른 자리를 고쳐도 맞는지 자동 확인이 안 돼 꺼 둠 */ "b": ["bogi"], "m": ["defMatch"], "yr": ["yrMatch", "yrEdge", "decDrag"], "cm": ["causeMatch"], "mp": ["mapPick", "mapWhat"], "era": ["sceneEra"] }; FORMS.c.push("scene", "sceneDef", "talk", "sceneBogi"); FORMS.c.push("clue");
  function sigOf(x) { var o = x.o ? x.o.slice().sort() : x.it ? x.it : x.pairs ? x.pairs.map(String) : x.st || x.r || x.tk || []; return x.gid + "|" + nz(x.q) + "|" + nz(JSON.stringify(o)) + "|" + JSON.stringify(x.a); }
  function famsOf(p) { var seen = {}; for (var s = 1; s < 400; s++) { var x = make(p, 9e6 + s); if (x) seen[x.fam] = 1; } return Object.keys(seen); }
  /* hist: 같은 묶음에서 이미 본 문제들 [{form, a, sig, o}] → 다른 형태·반대 참/거짓·다른 오답으로 새 문제 */
  /* 2.17.1.t12: 극난도(h:) 묶음도 다시 볼 때 같은 생성기로 수치·보기를 새로(예전엔 원래 문제 그대로 다시 나옴) */
  function reviewHard(p, fam, hist, seed) { var key = fam.split(":").slice(0, 2).join(":"), sigs = (hist || []).map(function (h) { return h.sig; }), ks = Object.keys(HW).filter(function (k) { return HW[k] > 0; });
    for (var t = 0; t < 60; t++) { var R = rng(seed * 17 + t * 7919), k = ks[t % ks.length]; LASTFAM = null; var x = H[k](R, p); if (!x) continue; var f = LASTFAM || x.fam || ""; if (f.split(":").slice(0, 2).join(":") !== key) continue;
      finalize(x); x.fam = fam; x.hard = 1; if (easy(x).length || audit(x).length || sigs.indexOf(x.sig) >= 0) continue; x.seed = seed; return x; } return null; }
  function review(p, fam, hist, seed) { hist = hist || []; if (fam.split(":")[0] === "h") return reviewHard(p, fam, hist, seed); var pre = fam.split(":")[0], forms = (FORMS[pre] || []).slice(), used = {}, last = hist[hist.length - 1], lastOx = hist.filter(function (h) { return h.t === "ox"; }).pop();
    if (pre === "x" || pre === "d") forms = [fam.split(":")[1]]; hist.forEach(function (h) { used[h.form] = (used[h.form] || 0) + 1; }); used.bogiF = (used.bogiF || 0) + 1; /* 보기 고르기 변형은 다른 형태를 다 쓴 뒤에 */
    var R = rng(seed), order = shuf(R, forms).sort(function (a, b) { return (used[a] || 0) - (used[b] || 0) || ((last && last.form === a) - (last && last.form === b)); });
    if (order.length > 1 && last && order[0] === last.form) order.push(order.shift());
    var sigs = hist.map(function (h) { return h.sig; }), oldO = {}; hist.forEach(function (h) { (h.o || []).forEach(function (o) { oldO[nz(o)] = 1; }); });
    order = order.filter(function (f) { for (var t = 0; t < 8; t++) { var fn = B[f] || X[f], z = fn && fn(rng(seed + t * 131), p, { fam: fam }); if (z) { z.fam = fam; finalize(z); if (!easy(z).length && !audit(z).length) return true; } } return false; });
    var feas = order.length, fallback = null;
    for (var fi = 0; fi < order.length; fi++) { var best = null, bs = 1e9;
      for (var t = 0; t < 20; t++) { var RR = rng(seed * 31 + fi * 977 + t), fn = B[order[fi]] || X[order[fi]]; if (!fn) continue; var x = fn(RR, p, { fam: fam }); if (!x) continue; x.fam = fam; finalize(x); if (easy(x).length || audit(x).length) continue; if (sigs.indexOf(x.sig) >= 0) { if (!fallback || sigs.indexOf(x.sig) < sigs.indexOf(fallback.sig)) fallback = x; continue; }
        if (x.t === "ox" && lastOx && x.a === lastOx.a) { if (!fallback) fallback = x; continue; } var ov = (x.o || []).filter(function (o) { return oldO[nz(o)] && !(x.t === "mcq" ? o === x.o[x.a] : o === x.a); }).length; if (ov < bs) { bs = ov; best = x; } if (ov === 0) break; }
      if (best) { best.seed = seed; best._feas = feas; return best; } }
    if (fallback) { fallback.seed = seed; fallback._feas = feas; fallback.rep = 1; } return fallback; }
  /* ---------- 개념학습(카드 수집식) — 한국사 개념학습 방식 ----------
   * 개념마다: ✨ 새 개념 고르기(설명 보고 이름) → 📖 카드(보관소에 저장) → 연습 1문제 → (있으면) 🔗 연결고리 과정 문제.
   * 순서: 설명에 다른 개념이 나오면 그 개념 먼저(도미노) → 쉬운 수준 → 교과서 앞쪽.  레슨마다 개념 4개 + 마무리 짝 맞추기. */
  var KD = KB.KD || { "개념": "c", "현상": "e", "물질": "m", "장치": "t", "기술": "t", "검사": "t", "법칙": "l", "생물": "b", "시대": "y", "인물": "p", "에너지": "n", "에너지원": "n", "발전": "n", "협약": "d" };
  function cgOrder(p) { var ids = partC(p).filter(function (id) { return !(CI[id].pg.length === 0 && CI[id].lv >= 3 && !CI[id].al.length && false); }), done = [], left = ids.slice();
    if (KB.Y) { /* 한국사: 시간 순서(연도 → 설명 속 연도 → 이 개념을 언급한 다른 개념의 연도 → 맨 뒤) */
      var yk = {}; left.forEach(function (id) { var y = KB.Y[id]; if (!y) { var m = String(CI[id].d).match(/(1[89]\d\d|20\d\d)년/); if (m) y = +m[1]; }
        if (!y) ids.forEach(function (o) { if (o !== id && KB.Y[o] && tagText(CI[o].d).indexOf(id) >= 0 && (!y || KB.Y[o] < y)) y = KB.Y[o]; });
        yk[id] = y || 9999; });
      left.sort(function (a, b) { return yk[a] - yk[b] || CI[a].lv - CI[b].lv; }); }
    else left.sort(function (a, b) { return CI[a].lv - CI[b].lv || ((CI[a].pg[0] || 999) - (CI[b].pg[0] || 999)); });
    if (KB.Y) return left;
    while (left.length) { var k = 0; for (; k < left.length; k++) { var need = tagText(CI[left[k]].d).filter(function (q) { return q !== left[k] && left.indexOf(q) >= 0; }); if (!need.length) break; } if (k >= left.length) k = 0; done.push(left.splice(k, 1)[0]); }
    return done; }
  function okFact(s, known) { return tagText(s).every(function (q) { return known[q] || CI[q].p !== CI[known._me].p; }); }
  /* 카드: 이 개념이 행인 표 칸 문장, 이 개념이 핵심인 빈칸 문장(참), 상위 개념, 헷갈리는 개념 */
  /* 흐름 도식: 손으로 만든 KB.DG(원인·과정·결과·악순환을 한 장에) 먼저, 없으면 순서·과정(KB.S)을 세로 사슬로. hl = 이 개념이 들어간 칸 */
  function dgOf(id) { var c = CI[id], D = (KB.DG || []).filter(function (d) { return d.n.some(function (n) { return n[4].indexOf(id) >= 0; }); })[0];
    if (D) return { t: D.t, n: D.n.map(function (n) { return n.slice(0, 4); }), e: D.e, hl: D.n.map(function (n, i) { return n[4].indexOf(id) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; }) };
    var S = KB.S.filter(function (S) { return S.it.indexOf(c.n) >= 0 || S.kw.indexOf(id) >= 0; })[0]; if (!S) return null;
    var hl = S.it.map(function (t, i) { return t === c.n || tagText(t).indexOf(id) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; });
    return { t: S.t + (S.c ? " 과정" : " 순서"), n: S.it.map(function (t, i) { return [i, 0, 3, t]; }), e: S.it.slice(1).map(function (t, i) { return [i, i + 1]; }), hl: hl }; }
  /* 2.17.1.t13 거의 같은 말의 사실 두 줄은 하나만 */
  function simF(a, b) { var A = words(a.replace(/^(특징|그래서) · /, "")), Bw = words(b.replace(/^(특징|그래서) · /, "")); if (!A.length || !Bw.length) return false; var n = A.filter(function (w) { return Bw.indexOf(w) >= 0; }).length; return n / Math.min(A.length, Bw.length) >= 0.75; }
  function card(id, known) { var c = CI[id], facts = []; known = known || null;
    var EXI = KB.EX && KB.EX[id]; if (EXI && EXI.s) facts.push("특징 · " + EXI.s + ".".replace(/\.\.$/, ".")); if (EXI && EXI.r) facts.push("그래서 · " + EXI.r + ".");
    if (KB.DT && KB.DT[id]) facts.push(KB.DT[id]);
    KB.T.forEach(function (T) { T.rows.forEach(function (r, ri) { if (r.c !== id) return; Object.keys(T.cols).forEach(function (k) { var v = vals(r, k); if (!v.length || !T.cols[k].s) return; facts.push(fill(T.cols[k].s, ctxOf(T, r, k, v.join("·")))); }); }); });
    KB.F.forEach(function (f) { if (f[3][0] === id) facts.push(fillF(f[1], fAns(f))); });
    (KB.ISA || []).forEach(function (q) { if (q[0] === id && CI[q[1]] && nz(c.d).indexOf(nz(CI[q[1]].n)) < 0) facts.push(josa(c.n, "은") + " " + CI[q[1]].n + "에 속해."); });
    KB.K.forEach(function (K) { K.it.forEach(function (t) { if (t[0] === c.n || t[0] === c.n.replace(/ 발전$| 에너지$/, "")) { if (K.lab[t[1]] === K.t) return; facts.push(c.n + " → " + K.t + " 중 '" + K.lab[t[1]] + "'"); } }); });
    KB.S.forEach(function (S) { var i = S.it.indexOf(c.n); if (i >= 0) facts.push(S.t + " 순서: " + (i > 0 ? S.it[i - 1] + " → " : "") + "【" + c.n + "】" + (i < S.it.length - 1 ? " → " + S.it[i + 1] : ""));
      else if (S.kw.indexOf(id) >= 0) { var st = S.it.filter(function (s) { return tagText(s).indexOf(id) >= 0; })[0]; if (st) facts.push(S.t + " 과정 중: " + st); } });
    var kids = (KB.ISA || []).filter(function (q) { return q[1] === id && CI[q[0]] && (!known || known[q[0]] || CI[q[0]].p < c.p); }).map(function (q) { return CI[q[0]].n; }); if (kids.length) facts.push("예: " + kids.slice(0, 4).join(", "));
    Object.keys(CI).forEach(function (q) { if (q !== id && tagText(CI[q].d).indexOf(id) >= 0 && (!known || known[q])) facts.push("관련 개념 · " + CI[q].n + ": " + CI[q].d); });
    /* 특징·현상 줄과 같은 내용의 다른 사실 문장이 있으면 특징 줄은 뺌(같은 말 두 번) */
    facts = facts.filter(function (f) { var m = /^(특징|그래서) · (.*?)(이)?다?\.$/.exec(f); if (!m) return true; var core = nz(m[2]).replace(/(이)?다$/, ""); return !facts.some(function (g) { return g !== f && nz(g).indexOf(core) >= 0; }); });
    facts = uniq(facts.map(qj)).filter(function (s) { return nz(s) !== nz(c.d) && (!known || okFact(s.replace(/【|】/g, ""), known)); }); facts = facts.filter(function (s, i) { return !facts.slice(0, i).some(function (t) { return simF(s, t); }); }).slice(0, 3).map(function (s) { return s.replace(/【|】/g, ""); });
    var wd = words(c.d), tw = Object.keys(CI).filter(function (q) { return q !== id && CI[q].g === c.g && CI[q].k === c.k && CI[q].p === c.p && (!known || known[q]); }).map(function (q) { return [q, words(CI[q].d).filter(function (w) { return wd.indexOf(w) >= 0; }).length]; }).filter(function (z) { return z[1] >= 2; }).sort(function (a, b) { return b[1] - a[1]; }).map(function (z) { return z[0]; })[0];
    var dg = dgOf(id); if (dg) facts = facts.filter(function (f) { return !/ 순서: | 과정 중: /.test(f); });
    return { t: "learn", dt: 1, kd: KD[c.k] || "c", w: c.n, d: c.d, facts: facts, dg: dg, ex: tw ? "헷갈리지 말기 · " + CI[tw].n + ": " + CI[tw].d : "", yr: KB.Y && KB.Y[id] ? (Math.floor(KB.Y[id]) + "년" + (Math.round((KB.Y[id] % 1) * 100) ? " " + Math.round((KB.Y[id] % 1) * 100) + "월" : "")) : "", yy: KB.Y && KB.Y[id] || 0, ckey: (KB.CK || "sc") + "|" + id, cid: id }; }
  function cgPath(p, seed) { var R = rng(seed || 12345), ord = cgOrder(p), known = {}, lessons = [], cur = [], cnt = 0, usedSeq = {}, pend = null;
    function wrap(x, id, tag) { if (!x) return null; x.fam = x.fam || LASTFAM; finalize(x); if (audit(x).length) return null; var ez = easy(x).filter(function (e) { return !(tag === "nw" && /^EZ[25]/.test(e)); }); /* 2.17.2.t19 처음 만나는 개념 고르기는 설명 속 낱말이 힌트가 돼도 됨(감으로 골라 보는 문제) */ if (ez.length) return null; x.cg = 1; if (tag) x[tag] = id ? CI[id].n : 1; return x; }
    ord.forEach(function (id, n) { known._me = id;
      var first = null; for (var t = 0; t < 8 && !first; t++) { var z = B.nameMcq(rng(seed + n * 101 + t), p, { fam: "c:" + id, pref: Object.keys(known).filter(function (q) { return CI[q]; }) }); if (z) first = wrap(z, id, "nw"); }
      known[id] = 1; var cd = card(id, known);
      if (first) cur.push(first); else cd.lh0 = 1; cur.push(cd); if (pend) { cur.push(pend); pend = null; }
      /* 2.17.1.t13 카드 다음 연습: 정의를 또 베끼지 않게 카드 '알아 두기' 사실(표·사실 문장)로 먼저 묻고, 그 사실은 카드에 꼭 보이게 함. 정의 문제는 사실이 없을 때만 */
      var prac = null, forms = shuf(R, ["tabOx", "tabCloze", "fCloze", "fOx"]).concat(shuf(R, ["defOx", "defCloze"])); for (var f = 0; f < forms.length && !prac; f++) for (var t2 = 0; t2 < 6 && !prac; t2++) { var fam = forms[f].indexOf("def") === 0 ? "c:" + id : null, fn = B[forms[f]], w;
        if (fam) w = fn(rng(seed * 7 + n * 13 + t2), p, { fam: fam }); else if (forms[f][0] === "f") { var fl = []; KB.F.forEach(function (F, fi) { if (F[0] === p && F[3][0] === id) fl.push("f:" + fi); }); if (!fl.length) continue; w = fn(rng(seed * 11 + n * 17 + t2), p, { fam: pick(R, fl) }); } else { var cells = []; KB.T.forEach(function (T) { if (T.p !== p) return; T.rows.forEach(function (r, ri) { if (r.c === id) Object.keys(T.cols).forEach(function (k) { cells.push("t:" + T.id + ":" + ri + ":" + k); }); }); }); if (!cells.length) continue; w = fn(rng(seed * 11 + n * 17 + t2), p, { fam: pick(R, cells) }); }
        if (w && !(w.t === "mcq" && w.o.some(function (o) { var q = idOf(o); return q && !known[q] && CI[q].p === p; })) && tagText(w.q).every(function (q) { return known[q] || CI[q].p !== p; })) prac = wrap(w); }
      if (prac) { if (prac.e && prac.gid && prac.gid.indexOf("def") !== 0) { var pe = prac.e.replace(/^\[[^\]]*\]\s*/, ""); if (!cd.facts.some(function (z) { return nz(z) === nz(pe); })) { cd.facts = [pe].concat(cd.facts.filter(function (z) { return !simF(z, pe); })).slice(0, 3); } } if (prac.gid && prac.gid.indexOf("def") === 0) pend = prac; else cur.push(prac); } /* 2.17.2.t19 정의를 묻는 연습은 카드 바로 뒤에 두면 방금 본 문장 베끼기라, 다음 개념 카드 뒤로 미룸(한 번 잊었다 떠올리기) */
      /* 2.17.1.t13 리듬: 개념 3개마다 방금 모은 카드 3장 짝 맞추기(레슨 끝 짝 맞추기와 겹치지 않게 레슨 중간에만) */
      var nIn = cur.filter(function (z) { return z.t === "learn"; }).length; if (nIn % 3 === 0 && n < ord.length - 2) { var mi = cur.filter(function (z) { return z.t === "learn" && z.cid; }).slice(-3).map(function (z) { return z.cid; }); if (mi.length === 3 && mi.every(function (a) { return mi.every(function (b) { return a === b || (!confus(a, b) && !confus(b, a)); }); })) cur.push({ t: "match", q: "방금 모은 카드 3장의 이름과 설명을 짝지어 봐.", pairs: mi.map(function (q) { return [CI[q].n, CI[q].d]; }), kc: [], kn: mi.map(nm), cg: 1, fam: "m:" + p, form: "cgMatch", gid: "cgMatch", e: mi.map(function (q) { return CI[q].n + ": " + CI[q].d; }).join(" / ") }); }
      /* 연결고리: 이 개념이 들어간 과정을 이번에 처음 다 배웠으면 과정 문제 */
      seqs(p).forEach(function (S) { if (usedSeq[S.id] || S.kw.indexOf(id) < 0) return; if (!S.kw.every(function (q) { return known[q] || !CI[q] || CI[q].p !== p; })) return; usedSeq[S.id] = 1;
        var lk = null; for (var t3 = 0; t3 < 6 && !lk; t3++) { var g = S.c ? pick(R, [B.prev, B.next, B.order]) : pick(R, [B.order, B.next]); lk = wrap(g(rng(seed * 3 + n * 29 + t3), p, { fam: "s:" + S.id })); } if (lk) { lk.lk = 1; cur.push(lk); } });
      cnt++; var qn = cur.filter(function (z) { return z.t !== "learn"; }).length, rem = ord.length - 1 - n; if ((qn >= 11 && rem >= 3) || n === ord.length - 1) { if (pend) { cur.push(pend); pend = null; } var ids = ord.slice(n + 1 - cnt, n + 1).slice(-5), kp = []; ids.forEach(function (q) { if (kp.every(function (k) { return !confus(k, q) && !confus(q, k); })) kp.push(q); }); ids = kp; cnt = 0; var have = {}; cur.forEach(function (z) { if (z.sig) have[z.sig] = 1; }); for (var xt = 0; xt < 30 && cur.filter(function (z) { return z.t !== "learn"; }).length < 10; xt++) { var cid = pick(R, ids), fm = pick(R, ["defOx", "defCloze", "defMcq", "bogiF"]), ex = wrap(B[fm](rng(seed * 13 + n * 7 + xt), p, { fam: "c:" + cid })); if (ex && !have[ex.sig]) { have[ex.sig] = 1; cur.push(ex); } }
        if (ids.length >= 3) cur.push({ t: "match", q: "이번에 모은 카드의 이름과 설명을 짝지어 봐.", pairs: ids.map(function (q) { return [CI[q].n, CI[q].d]; }), kc: [], kn: ids.map(nm), cg: 1, fam: "m:" + p, form: "cgMatch", gid: "cgMatch", e: ids.map(function (q) { return CI[q].n + ": " + CI[q].d; }).join(" / ") }); lessons.push(cur); cur = []; } });
    return lessons; }
  /* ---------- 계산·규칙 ---------- */
  B.calc = function (R, p, W) { var g = { "4-1": ["eff"], "3-4": ["neut", "neutK"], "3-1": ["cuo"], "3-2": ["agcu"], "1-3": ["heatbud"], "2-4": ["pyr"], "4-2": ["induct", "indStr"], "4-3": ["power", "loss"] }[p]; if (!g) return null; return X[pick(R, g)](R, p); };
  var X = {};
  X.eff = function (R, p) { var dev = pick(R, ["전구", "선풍기", "전기 자동차", "휴대용 발전기", "전동기"]), E = pick(R, [200, 400, 500, 800, 1000, 1200, 2000]), e = pick(R, [10, 20, 25, 30, 40, 50, 60, 75, 80, 90]), U = E * e / 100, mode = Math.floor(R() * 3), x = mk("calc", p, "eff");
    if (U !== Math.round(U)) return null; x.un = mode === 0 ? "%" : "J"; x.tol = 1e-6;
    if (mode === 0) { x.q = josa(dev, "에") + " " + E + " J의 에너지를 공급했더니 " + U + " J가 원하는 일에 쓰였다. 에너지 효율은 몇 %일까?"; x.a = e; }
    else if (mode === 1) { x.q = "에너지 효율이 " + e + " %인 " + josa(dev, "에") + " " + E + " J의 에너지를 공급했다. 원하는 일에 쓰인 에너지는 몇 J일까?"; x.a = U; }
    else { x.q = "에너지 효율이 " + e + " %인 " + josa(dev, "에") + " " + E + " J의 에너지를 공급했다. 쓸모없이 버려진 에너지는 몇 J일까?"; x.a = E - U; }
    x.q = x.q.replace(/에 에/g, "에"); x.q = x.q.replace(dev + "에", dev + "에"); x._kc = ["effic"]; x._calc = { k: "eff", E: E, e: e, mode: mode }; x.e = "효율 = 쓰인 에너지 ÷ 공급 에너지 × 100. 공급 " + E + " J, 효율 " + e + " % → 쓰인 " + U + " J, 버려진 " + (E - U) + " J"; x.steps = mode === 2 ? 2 : 1; return x; };
  function neutSet(R) { var h = pick(R, [2, 3, 4, 5]), o = pick(R, [2, 3, 4, 5, 6]), a = pick(R, [5, 10, 15, 20]), b = pick(R, [5, 10, 15, 20, 25]); return { h: h, o: o, a: a, b: b, H: h * a, O: o * b }; }
  function neutStem(s) { return "묽은 염산 1 mL에는 H⁺이 " + s.h + "개, 수산화 나트륨 수용액 1 mL에는 OH⁻이 " + s.o + "개 들어 있다. 염산 " + s.a + " mL와 수산화 나트륨 수용액 " + s.b + " mL를 섞었다."; }
  X.neut = function (R, p) { var s = neutSet(R), x = mk("calc", p, "neut"); x.q = neutStem(s) + " 생성된 물 분자는 몇 개일까?"; x.a = Math.min(s.H, s.O); x.un = "개"; x.tol = 1e-6; x._kc = ["neutral", "hion", "ohion"]; x._calc = { k: "neut", s: s };
    x.e = "H⁺ " + s.H + "개, OH⁻ " + s.O + "개 → 1:1로 " + x.a + "개 반응해 물 " + x.a + "개"; x.steps = 2; return x; };
  X.neutK = function (R, p) { var s = neutSet(R), x = mk("mcq", p, "neutK"), ans = s.H > s.O ? "산성" : s.H < s.O ? "염기성" : "중성", m = R() < 0.5;
    var col = { "산성": "노란색", "중성": "초록색", "염기성": "파란색" };
    x.q = neutStem(s) + (m ? " 혼합 용액의 액성은?" : " 혼합 용액에 BTB 용액을 떨어뜨리면 무슨 색일까?"); var A = m ? ans : col[ans], O = m ? ["산성", "중성", "염기성"] : ["노란색", "초록색", "파란색"];
    x.o = O.slice(); x.a = O.indexOf(A); x._kc = ["neutral", "hion", "ohion"].concat(m ? [] : ["indic"]); x._calc = { k: "neutK", s: s, m: m }; x.e = "H⁺ " + s.H + "개, OH⁻ " + s.O + "개 → " + ans + (m ? "" : " → BTB " + col[ans]); x.steps = 2; return x; };
  X.cuo = function (R, p) { var a = pick(R, [4, 8, 12, 16, 20, 24]), m = R() < 0.5, x = mk("calc", p, "cuo"); x.q = "구리와 산소는 4 : 1의 질량비로 결합해 산화 구리(Ⅱ)가 된다. 구리 " + a + " g을 모두 산화시키면 " + (m ? "결합한 산소는 몇 g일까?" : "생긴 산화 구리(Ⅱ)는 몇 g일까?");
    x.a = m ? a / 4 : a * 5 / 4; x.un = "g"; x.tol = 1e-6; x._kc = ["oxid"]; x._calc = { k: "cuo", a: a, m: m }; x.e = "구리 " + a + " g : 산소 " + (a / 4) + " g → 산화 구리(Ⅱ) " + (a * 5 / 4) + " g"; x.steps = m ? 1 : 2; return x; };
  X.agcu = function (R, p) { var v = pick(R, [0, 1, 2]), x = mk("calc", p, "agcu"), n, N;
    if (v === 0) { n = 2 * (2 + Math.floor(R() * 8)); x.q = "구리줄을 질산 은 수용액에 넣었더니 은 이온(Ag⁺) " + n + "개가 반응했다(Cu + 2Ag⁺ → Cu²⁺ + 2Ag). 새로 생긴 구리 이온(Cu²⁺)은 몇 개일까?"; x.a = n / 2; x.steps = 1; }
    else if (v === 1) { N = 2 * (5 + Math.floor(R() * 6)); n = 2 * (1 + Math.floor(R() * (N / 2 - 1))); x.q = "은 이온(Ag⁺) " + N + "개가 든 질산 은 수용액에 구리줄을 넣었더니 Ag⁺ " + n + "개가 반응했다(Cu + 2Ag⁺ → Cu²⁺ + 2Ag). 이때 수용액 속 양이온은 모두 몇 개일까?"; x.a = N - n + n / 2; x.steps = 2; }
    else { n = 2 + Math.floor(R() * 10); x.q = "마그네슘 조각을 황산 구리(Ⅱ) 수용액에 넣었더니 구리 이온(Cu²⁺) " + n + "개가 반응했다(Mg + Cu²⁺ → Mg²⁺ + Cu). 새로 생긴 마그네슘 이온(Mg²⁺)은 몇 개일까?"; x.a = n; x.steps = 1; }
    x.un = "개"; x.tol = 1e-6; x._kc = ["oxid", "reduc"]; x._calc = { k: "agcu", v: v, n: n, N: N }; x.e = "반응식의 계수비대로 이온 수가 바뀐다 → " + x.a + "개"; return x; };
  /* 2.17.1.t12 신고 114: 교과서처럼 대기 흡수분이 우주·지표로 나뉘어 나가는 열수지 그림. 값은 늘 세 곳(우주·대기·지표) 수지가 맞게 만들고 한 칸을 ㉠으로 */
  function budV(R) { var r = pick(R, [28, 30, 32]), A = pick(R, [18, 20, 22, 24]), S = 100 - r - A, Us = pick(R, [4, 6, 8, 10]), L = pick(R, [24, 27, 30, 33]), D = pick(R, [86, 88, 92, 95]), Ua = 100 - r - Us, Ga = S + D - Us - L;
    return { r: r, A: A, S: S, Us: Us, L: L, D: D, Ua: Ua, Ga: Ga }; }
  var BUDN = { S: "지표가 흡수하는 태양 복사 에너지", Ua: "대기가 우주로 내보내는 에너지", Ga: "지표가 대기로 내보내는 복사 에너지", D: "대기가 지표로 내보내는 에너지" };
  function budSolve(v, ask) { return ask === "S" ? 100 - v.r - v.A : ask === "Ua" ? 100 - v.r - v.Us : ask === "Ga" ? v.S + v.D - v.Us - v.L : v.A + v.Ga + v.L - v.Ua; }
  var BUDE = { S: function (v) { return "들어온 100에서 반사된 양과 대기가 흡수한 양을 빼면 지표 흡수야 → 100 − " + v.r + " − " + v.A + " = " + v.S + "."; },
    Ua: function (v) { return "우주에서 보면 들어온 100 = 반사 " + v.r + " + 지표에서 바로 나간 " + v.Us + " + 대기에서 나간 ㉠ → ㉠ = 100 − " + v.r + " − " + v.Us + " = " + v.Ua + "."; },
    Ga: function (v) { return "지표에서 보면 들어온 양(태양 " + v.S + " + 대기에서 " + v.D + ") = 나간 양(우주로 " + v.Us + " + 전도·대류·숨은열 " + v.L + " + ㉠) → ㉠ = " + (v.S + v.D) + " − " + v.Us + " − " + v.L + " = " + v.Ga + "."; },
    D: function (v) { return "대기에서 보면 들어온 양(태양 " + v.A + " + 지표 복사 " + v.Ga + " + 전도·대류·숨은열 " + v.L + ") = 나간 양(우주로 " + v.Ua + " + ㉠) → ㉠ = " + (v.A + v.Ga + v.L) + " − " + v.Ua + " = " + v.D + "."; } };
  X.heatbud = function (R, p) { var v = budV(R), ask = pick(R, ["S", "S", "Ua", "Ga", "D"]), x = mk("calc", p, "heatbud");
    x.q = "그림은 지구의 열수지를 나타낸 것이다(들어오는 태양 복사 에너지 = 100). 지구가 복사 평형 상태일 때 ㉠ " + BUDN[ask] + "의 양은 얼마일까?";
    x.a = v[ask]; x.un = ""; x.tol = 1e-6; x._kc = ask === "S" ? ["heatbud", "solarrad"] : ["heatbud", "radeq", ask === "D" ? "greenhouse" : "earthrad"]; x._calc = { k: "heatbud", v: v, ask: ask };
    x.e = BUDE[ask](v); x.steps = ask === "S" ? 2 : 3; return x; };
  X.pyr = function (R, p) { var P = pick(R, [1000, 2000, 5000, 10000]), e1 = pick(R, [10, 20]), e2 = pick(R, [10, 20]), C1 = P * e1 / 100, C2 = C1 * e2 / 100, m = R() < 0.5, x = mk("calc", p, "pyr");
    x.q = "생산자의 에너지가 " + P + ", 1차 소비자가 " + C1 + ", 2차 소비자가 " + C2 + "일 때 " + (m ? "생산자에서 1차 소비자로 전달된 에너지 효율은 몇 %일까?" : "1차 소비자에서 2차 소비자로 전달된 에너지 효율은 몇 %일까?");
    x.a = m ? e1 : e2; x.un = "%"; x.tol = 1e-6; x._kc = ["pyramid", "trophic"]; x._calc = { k: "pyr", P: P, C1: C1, C2: C2, m: m }; x.e = "다음 단계 에너지 ÷ 앞 단계 에너지 × 100"; x.steps = 1; return x; };
  X.induct = function (R, p) { var base = pick(R, ["왼쪽", "오른쪽"]), op = base === "왼쪽" ? "오른쪽" : "왼쪽", pole = pick(R, ["N극", "S극"]), mv = pick(R, ["가까이 가져갈", "멀리 뗄", "코일 안에 넣고 가만히 둘"]), x = mk("mcq", p, "induct");
    var ans = mv.indexOf("가만히") >= 0 ? "움직이지 않는다" : ((pole === "N극") === (mv.indexOf("가까이") >= 0) ? base + "으로 움직인다" : op + "으로 움직인다");
    x.q = "자석의 N극을 코일에 가까이 가져갈 때 검류계 바늘이 " + base + "으로 움직였다. 자석의 " + pole + "을 코일에 " + mv + " 때 바늘은?";
    if (pole === "N극" && mv.indexOf("가까이") >= 0) return null; x.q = x.q.replace(pole + "을", josa(pole, "을"));
    x.o = ["왼쪽으로 움직인다", "오른쪽으로 움직인다", "움직이지 않는다"]; x.a = x.o.indexOf(ans); x._kc = ["eminduct", "indcur"]; x._calc = { k: "induct", base: base, pole: pole, mv: mv };
    x.e = "극이 바뀌거나 운동 방향이 바뀌면 유도 전류 방향이 반대, 자석이 멈추면 자기장 변화가 없어 전류가 흐르지 않는다."; x.steps = 2; return x; };
  X.indStr = function (R, p) { var ok = ["자석을 더 빠르게 움직인다", "코일을 더 많이 감는다", "더 센 자석을 쓴다"], no = ["자석을 코일 안에 넣고 가만히 둔다", "코일을 덜 감는다", "자석을 더 천천히 움직인다", "더 약한 자석을 쓴다"], neg = R() < 0.4, x = mk("mcq", p, "indStr");
    if (!neg) { var a = pick(R, ok); x.q = "코일에 흐르는 유도 전류를 더 세게 하는 방법은?"; setMcq(x, R, a, shuf(R, no).slice(0, 3)); }
    else { var b = pick(R, no); x.q = "코일에 흐르는 유도 전류를 더 세게 하는 방법이 아닌 것은?"; x.neg = 1; setMcq(x, R, b, ok); }
    x._kc = ["indcur"]; x._calc = { k: "indStr", neg: neg }; x.e = "자석을 빠르게, 코일을 많이, 자석을 세게 할수록 유도 전류가 세다."; x.steps = 1; return x; };
  X.power = function (R, p) { var V = pick(R, [100, 220, 110, 200]), I = pick(R, [2, 3, 4, 5, 10]), m = R() < 0.5, x = mk("calc", p, "power");
    if (m) { x.q = "전압 " + V + " V에서 전류 " + I + " A가 흐르는 전기 기구의 전력은 몇 W일까?"; x.a = V * I; x.un = "W"; }
    else { x.q = "전압 " + V + " V에서 전력 " + (V * I) + " W를 쓰는 전기 기구에 흐르는 전류는 몇 A일까?"; x.a = I; x.un = "A"; }
    x.tol = 1e-6; x._kc = ["power"]; x._calc = { k: "power", V: V, I: I, m: m }; x.e = "전력 = 전압 × 전류"; x.steps = 1; return x; };
  X.loss = function (R, p) { var n = pick(R, [2, 3, 4, 5, 10]), x = mk("mcq", p, "loss"), f = function (k) { return k === 1 ? "1배" : (k > 0 ? k + "배" : "1/" + (-k) + "배"); };
    x.q = "같은 전력을 같은 송전선으로 보낼 때 송전 전압을 " + n + "배로 높이면 송전 손실은 몇 배가 될까?"; var A = f(-n * n); setMcq(x, R, A, [f(-n), f(n), f(n * n)]);
    x._kc = ["loss", "transformer"].slice(0, 1).concat(["power"]); x._calc = { k: "loss", n: n }; x.e = "전류가 1/" + n + "배 → 손실(전류²×저항)은 1/" + (n * n) + "배"; x.steps = 2; return x; };

  /* ---------- 생성 진입점 ---------- */
  /* ===== 고난도 생성기(2.16.1.t27): 처음부터 어렵게 — 변인 통제·실험 해석·인과 사슬 가운데·같은 표 ㄱㄴㄷ·두 단계 계산 ===== */
  var HL = ["(가)", "(나)", "(다)", "(라)"];
  /* 실험: 변인(이름, 값들, 표시), 결과(이름, 계산) */
  /* 실험: 변인마다 값 생성기 g(R)(볼 때마다 새 수치)·표시 f·문제용 이름 n, 결과 계산 r(행) — r이 없으면 변인 통제 문제만 */
  function rint(R, lo, hi, st) { st = st || 1; return lo + st * Math.floor(R() * (Math.floor((hi - lo) / st) + 1)); }
  function cat(list) { return { g: function (R) { return Math.floor(R() * list.length); }, f: function (v) { return list[v]; } }; }
  function num(lo, hi, st) { return { g: function (R) { return rint(R, lo, hi, st); }, f: function (v) { return String(v); } }; }
  function V(h, n, gen) { return { h: h, n: n, g: gen.g, f: gen.f }; }
  var EXP = {
    "4-2": [{ t: "코일에 자석을 넣었다 빼는 실험", kc: ["eminduct", "indcur"], res: "검류계 바늘이 움직인 폭", big: ["크게", "작게"], v: [V("코일 감은 수(회)", "코일 감은 수", num(50, 500, 50)), V("자석 속력(cm/s)", "자석을 움직이는 속력", num(5, 40, 5)), V("자석 세기", "자석의 세기", cat(["약한 자석", "센 자석"]))], r: function (x) { return x[0] * x[1] * (x[2] + 1); }, why: "유도 전류는 코일을 많이 감을수록, 자석을 빠르게 움직일수록, 센 자석일수록 커져." }],
    "4-3": [{ t: "같은 전력을 송전하는 실험", kc: ["loss", "transformer"], res: "송전선에서 열로 잃는 전력", big: ["많게", "적게"], v: [V("송전 전압(kV)", "송전 전압", { g: function (R) { return pick(R, [11, 22, 33, 44, 66, 110, 154]); }, f: String }), V("송전선 저항(Ω)", "송전선 저항", num(1, 8))], r: function (x) { return x[1] / (x[0] * x[0]); }, why: "같은 전력이면 손실 전력은 전압의 제곱에 반비례하고 저항에 비례해." }],
    "3-4": [{ t: "농도가 같은 묽은 염산과 수산화 나트륨 수용액을 섞는 실험(처음 온도 같음)", kc: ["neutral", "neutheat"], res: "올라간 온도", big: ["높게", "낮게"], v: [V("염산(mL)", "염산의 부피", num(5, 40, 5)), V("수산화 나트륨 수용액(mL)", "수산화 나트륨 수용액의 부피", num(5, 40, 5))], r: function (x) { return Math.min(x[0], x[1]) / (x[0] + x[1]); }, why: "같은 농도면 적게 넣은 쪽만큼만 중화돼. 반응한 양 ÷ 전체 부피가 클수록 온도가 많이 올라가." }],
    "4-1": [{ t: "물체를 들어 올린 실험", kc: ["potential"], res: "물체가 가진 위치 에너지", big: ["크게", "작게"], v: [V("질량(kg)", "물체의 질량", num(1, 12)), V("높이(m)", "들어 올린 높이", num(1, 15))], r: function (x) { return x[0] * x[1]; }, why: "위치 에너지 = 9.8 × 질량 × 높이라서 질량과 높이를 곱한 값이 클수록 커." }],
    "3-5": [{ t: "물에 질산 암모늄을 녹이는 실험(처음 온도 같음)", kc: ["endo"], res: "내려간 온도", big: ["크게", "작게"], v: [V("물(mL)", "물의 양", num(50, 200, 25)), V("질산 암모늄(g)", "녹인 질산 암모늄의 양", num(2, 20, 2))], r: function (x) { return x[1] / x[0]; }, why: "질산 암모늄이 녹을 때 열을 흡수해. 녹인 양 ÷ 물의 양이 클수록 온도가 많이 내려가." },
            { t: "물에 염화 칼슘을 녹이는 실험(처음 온도 같음)", kc: ["exo"], res: "올라간 온도", big: ["높게", "낮게"], v: [V("물(mL)", "물의 양", num(50, 200, 25)), V("염화 칼슘(g)", "녹인 염화 칼슘의 양", num(2, 20, 2))], r: function (x) { return x[1] / x[0]; }, why: "염화 칼슘이 녹을 때 열을 내놓아. 녹인 양 ÷ 물의 양이 클수록 온도가 많이 올라가." }],
    "2-3": [{ t: "물풀에 빛을 비추어 1분 동안 나오는 기포 수를 세는 실험", kc: ["producer", "abiotic"], res: "기포 수", v: [V("전등과의 거리(cm)", "전등과의 거리", num(10, 60, 10)), V("탄산수소 나트륨(g)", "넣은 탄산수소 나트륨의 양", num(0, 4)), V("물 온도(℃)", "물 온도", num(15, 35, 5))] }],
    "1-5": [{ t: "물풀의 광합성 실험", kc: ["photosyn"], res: "1분 동안 나오는 기포 수", v: [V("전등과의 거리(cm)", "전등과의 거리", num(10, 60, 10)), V("빛의 색", "빛의 색", cat(["흰색", "빨간색", "초록색"])), V("물 온도(℃)", "물 온도", num(15, 35, 5))] }],
    "1-3": [{ t: "투명한 상자 두 종류에 전등을 비추는 온실 효과 실험", kc: ["greenhouse", "co2"], res: "상자 속 온도 변화", v: [V("상자 속 기체", "상자 속 기체", cat(["공기", "이산화 탄소"])), V("전등과의 거리(cm)", "전등과의 거리", num(20, 60, 10)), V("비춘 시간(분)", "비춘 시간", num(5, 20, 5))] }],
    "4-4": [{ t: "태양 전지로 만든 전류를 재는 실험", kc: ["solarcell", "solarpv"], res: "전류의 세기", v: [V("전등과의 거리(cm)", "전등과의 거리", num(10, 50, 10)), V("기울인 각도(°)", "태양 전지를 기울인 각도", num(0, 60, 15)), V("태양 전지 개수", "태양 전지 개수", num(1, 4))] }],
    "1-4": [{ t: "수조에 찬물·더운물을 넣고 바람을 불어 표층 해류를 만드는 실험", kc: ["trade", "upwell"], res: "가장자리에서 찬물이 올라오는 정도", v: [V("바람 세기", "바람 세기", cat(["약하게", "보통", "세게"])), V("바람 방향", "바람 방향", cat(["동→서", "서→동"])), V("물 깊이(cm)", "물 깊이", num(5, 20, 5))] }],
    "2-4": [{ t: "수조 속 물벼룩과 먹이(조류)의 개체 수를 관찰하는 실험", kc: ["predator", "prey"], res: "물벼룩 개체 수의 변화", v: [V("처음 물벼룩 수", "처음 물벼룩 수", num(10, 60, 10)), V("넣은 조류의 양(mL)", "넣은 조류의 양", num(5, 30, 5)), V("빛 비춘 시간(h)", "빛 비춘 시간", num(4, 16, 4))] }]
  };
  function expRows(R, E) { var rows = [], seen = {}; for (var t = 0; t < 80 && rows.length < 4; t++) { var r = E.v.map(function (v) { return v.g(R); }), k = r.join(","); if (seen[k]) continue; seen[k] = 1; rows.push(r); } return rows.length === 4 ? rows : null; }
  function expTb(E, rows) { return [["실험"].concat(E.v.map(function (v) { return v.h; }))].concat(rows.map(function (r, i) { return [HL[i]].concat(r.map(function (val, j) { return E.v[j].f(val); })); })); }
  function diffIdx(a, b) { var d = []; a.forEach(function (v, i) { if (v !== b[i]) d.push(i); }); return d; }
  var H = {};
  /* 1. 변인 통제: 이 변인의 영향을 알려면 어떤 두 실험을 비교? (딱 그 변인만 다른 짝이 하나뿐) */
  H.hVar = function (R, p) { var Es = EXP[p]; if (!Es) return null; var E = pick(R, Es);
    for (var t = 0; t < 40; t++) { var vi = Math.floor(R() * E.v.length), base = E.v.map(function (v) { return v.g(R); }), alt = base.slice(), u = 0; do { alt[vi] = E.v[vi].g(R); } while (alt[vi] === base[vi] && ++u < 20); if (alt[vi] === base[vi]) continue;
      /* 나머지 두 실험: 두 개 이상 다르게(새 값) */ var rows = [base, alt], g2 = 0; while (rows.length < 4 && g2++ < 60) { var r = E.v.map(function (v) { return v.g(R); }); if (rows.every(function (q) { return diffIdx(q, r).length >= 2; })) rows.push(r); } if (rows.length < 4) continue;
      rows = shuf(R, rows); var good = [], pairs = []; for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) { pairs.push([i, j]); var d = diffIdx(rows[i], rows[j]); if (d.length === 1 && d[0] === vi) good.push([i, j]); }
      if (good.length !== 1) continue; var g = good[0], bad = shuf(R, pairs.filter(function (q) { return !(q[0] === g[0] && q[1] === g[1]); })).slice(0, 3);
      var lab = function (q) { return HL[q[0]] + "와 " + HL[q[1]]; }, x = mk("mcq", p, "hVar"); LASTFAM = "h:var:" + p + ":" + vi;
      x.q = "[" + E.t + "] " + josa(E.v[vi].n, "이") + " " + josa(E.res, "에") + " 주는 영향만 알아보려면 어떤 두 실험을 비교해야 할까?";
      x.tb = expTb(E, rows); setMcq(x, R, lab(g), bad.map(lab)); x._kc = E.kc.slice(); x._imp = E.kc.slice(); x._calc = { k: "hVar", rows: rows, vi: vi, n: E.v.length, o: x.o, pairs: [g].concat(bad) };
      x.e = "다른 조건은 모두 같고 " + E.v[vi].n + "만 다른 짝은 " + lab(g) + "뿐이야. 두 가지 이상이 다르면 무엇 때문에 결과가 달라졌는지 알 수 없어."; x.steps = 3; return x; }
    return null; };
  H.hRes = function (R, p) { var Es = (EXP[p] || []).filter(function (E) { return E.r; }); if (!Es.length) return null; var ei = Math.floor(R() * Es.length), E = Es[ei];
    for (var t = 0; t < 60; t++) { var rows = expRows(R, E); if (!rows) continue; var hi = R() < 0.6, vs = rows.map(E.r), tgt = hi ? Math.max.apply(null, vs) : Math.min.apply(null, vs);
      if (vs.filter(function (v) { return Math.abs(v - tgt) < 1e-12; }).length !== 1) continue; var w = vs.indexOf(tgt);
      /* 한 변인만 보고 맞힐 수 있으면 버림: 어떤 열의 최댓값·최솟값이 혼자 정답 행이면 */
      var easyHit = E.v.some(function (v, j) { var col = rows.map(function (r) { return r[j]; }); return [Math.max.apply(null, col), Math.min.apply(null, col)].some(function (ext) { var who = col.map(function (c, i) { return c === ext ? i : -1; }).filter(function (i) { return i >= 0; }); return who.length === 1 && who[0] === w; }); });
      if (easyHit) continue; var x = mk("mcq", p, "hRes"); LASTFAM = "h:res:" + p + ":" + ei + ":" + (hi ? 1 : 0);
      x.q = "[" + E.t + "] " + josa(E.res, "이") + " 가장 " + E.big[hi ? 0 : 1] + " 나오는 실험은?";
      x.tb = expTb(E, rows); x.o = HL.slice(); x.a = w; x._kc = E.kc.slice(); x._imp = E.kc.slice(); x._calc = { k: "hRes", rows: rows, hi: hi, p: p, ei: ei };
      x.e = E.why + " → " + rows.map(function (r, i) { return HL[i]; }).join("·") + " 가운데 " + HL[w]; x.steps = 3; return x; }
    return null; };
  /* 3. 인과 사슬 가운데 빠진 단계 */
  H.hMid = function (R, p) { var ss = KB.S.filter(function (s) { return s.p === p && s.c && s.it.length >= 3 && s.id !== "natsel"; }); /* 자연 선택은 단계 순서가 엄격한 인과가 아니라(과잉 생산·변이는 순서 바꿔도 됨) 빼기 */ if (!ss.length) return null; var S = pick(R, ss), i = Math.floor(R() * (S.it.length - 2)), a = S.it[i], m = S.it[i + 1], b = S.it[i + 2];
    var others = [].concat.apply([], KB.S.filter(function (s) { return s !== S && s.c && sec(s.p) === sec(p); }).map(function (s) { return s.it; })).filter(function (t) { return S.it.indexOf(t) < 0; });
    var ds = S.it.filter(function (t, k) { return k < i || k > i + 2; }).slice(0, 3); var ab = words(a + " " + m + " " + b); others = shuf(R, others).filter(function (u) { return !words(u).some(function (w) { return ab.indexOf(w) >= 0; }); }); others.forEach(function (t) { if (ds.length < 3 && ds.indexOf(t) < 0 && nz(t) !== nz(m)) ds.push(t); }); if (ds.length < 3) return null;
    var x = mk("mcq", p, "hMid"); LASTFAM = "h:mid:" + S.id; x.q = "다음 흐름에서 ( ) 안에 들어갈 단계는?"; x.p = a + " → ( ) → " + b; setMcq(x, R, m, ds.slice(0, 3));
    x._kc = tagText(a).concat(tagText(m), tagText(b)); x._imp = (S.kw || []).slice(); x._kn = (S.kw || []).filter(function (k) { return x._kc.indexOf(k) < 0; }).concat([].concat.apply([], ds.map(tagText))); x._truth = { mid: [S.id, i] }; x.e = S.it.join(" → "); x.steps = 2; return x; };
  /* 4. 같은 표에서만 뽑은 ㄱㄴㄷ(헷갈리는 짝끼리) */
  H.hBogi = function (R, p) { var ts = tabs(p).map(function (T) { return { T: T, mk: B.tabOx, t: T.t, kw: T.kw, id: T.id }; }); if (!ts.length) ts = KB.K.filter(function (K) { return K.p === p; }).map(function (K) { return { T: K, mk: B.klsOx, t: K.t, kw: K.kw, id: K.id }; }); if (!ts.length) return null; var n4 = 4; var Z = pick(R, ts), T = { t: Z.t, kw: Z.kw, id: Z.id }, st = [], seen = {}, rowSeen = {};
    for (var u = 0; u < 200 && st.length < n4; u++) { var o = Z.mk(R, p); if (!o || o.q.indexOf("[" + T.t + "]") !== 0 || seen[nz(o.q)]) continue; var rk = o._truth && (o._truth.tabOx ? "r" + o._truth.tabOx[1] + ":" + o._truth.tabOx[2] : o._truth.klsOx ? "r" + o._truth.klsOx[1] : ""); if (rk && rowSeen[rk]) continue; seen[nz(o.q)] = 1; if (rk) rowSeen[rk] = 1; finalize(o); st.push(o); }
    if (st.length < 3) return null; var nt = st.filter(function (o) { return o.a; }).length; if (nt === 0 || nt === st.length) return null; LASTFAM = "h:bogi:" + T.id;
    var x = mk("bogi", p, "hBogi"); x.q = "[" + T.t + "] <보기>에서 옳은 것을 모두 골라 봐."; x.st = st.map(function (o) { return o.q.replace("[" + T.t + "] ", ""); }); x.a = []; st.forEach(function (o, i) { if (o.a) x.a.push(i); });
    x._kc = (T.kw || []).slice(); x._imp = x._kc.slice(); x._kn = [].concat.apply([], st.map(function (o) { return o._kc; })); x._sub = st; x.e = st.map(function (o, i) { return "ㄱㄴㄷㄹ".charAt(i) + ". " + (o.a ? "옳음" : "틀림 → " + o.e); }).join(" / "); x.ed = st.map(function (o, i) { return "ㄱㄴㄷㄹ".charAt(i) + ". " + (o.a ? "옳아." : "틀려.") + " " + (o.a ? x.st[i] + (/[.]$/.test(x.st[i]) ? "" : ".") : o.e); }); x.steps = 3; return x; };
  /* 5. 두 단계 계산 */
  H.hNeut2 = function (R, p) { if (p !== "3-4") return null; var s; for (var t = 0; t < 20; t++) { s = neutSet(R); if (s.H !== s.O) break; } var lk = function (H, O) { return H > O ? "산성" : H === O ? "중성" : "염기성"; };
    var w = Math.min(s.H, s.O), L = lk(s.H, s.O), alt = [Math.max(s.H, s.O), s.H + s.O].filter(function (v) { return v !== w; }), Ls = ["산성", "중성", "염기성"].filter(function (v) { return v !== L; });
    var ds = [w + "개 · " + Ls[0], alt[0] + "개 · " + L, alt[0] + "개 · " + Ls[1]]; var x = mk("mcq", p, "hNeut2"); LASTFAM = "h:neut2";
    x.q = neutStem(s) + " 생성된 물 분자 수와 혼합 용액의 액성을 바르게 짝지은 것은?"; setMcq(x, R, w + "개 · " + L, ds); x._kc = ["neutral", "hion", "ohion"]; x._calc = { k: "hNeut2", s: s, o: x.o };
    x.e = "H⁺ " + s.H + "개, OH⁻ " + s.O + "개 → 적은 쪽만큼 물 " + w + "개, 남는 이온이 " + (s.H > s.O ? "H⁺라 산성" : s.H === s.O ? "없어 중성" : "OH⁻라 염기성"); x.steps = 3; return x; };
  H.hEff2 = function (R, p) { if (p !== "4-1") return null; var E = pick(R, [200, 400, 500, 800, 1000]), e = pick(R, [20, 25, 40, 60, 75, 80]), U = E * e / 100, Q = E - U;
    var o2 = [[e, Q], [100 - e, U], [e, U], [100 - e, Q]], key = function (a) { return a[0] + " % · " + a[1] + " J"; }; var x = mk("mcq", p, "hEff2"); LASTFAM = "h:eff2";
    x.q = "어떤 전동기에 전기 에너지 " + E + " J를 넣었더니 " + U + " J가 물체를 들어 올리는 데 쓰이고 나머지는 열로 빠져나갔다. 이 전동기의 효율과 열로 빠져나간 에너지를 바르게 짝지은 것은?";
    if (e === 50) return null; setMcq(x, R, key(o2[0]), o2.slice(1).map(key)); x._kc = ["effic", "conserv"]; x._calc = { k: "hEff2", E: E, U: U, o: x.o };
    x.e = "효율 = " + U + " ÷ " + E + " × 100 = " + e + " %, 에너지 보존 → 열 = " + E + " − " + U + " = " + Q + " J"; x.steps = 3; return x; };
  /* 6. 일반 생성기에서 난이도 4 이상(ㄱㄴㄷ 아닌 것)만 — 실험·사슬이 없는 파트도 여러 형태가 나오게 */
  H.hPick = function (R, p) { for (var t = 0; t < 25; t++) { var x = make(p, Math.floor(R() * 1e9)); if (x && x.d >= 4 && x.t !== "bogi") { LASTFAM = x.fam; return x; } } return null; };
  /* 7. 표 빈칸 (가)(나)(다) 짝 고르기: 오답은 같은 값끼리 자리만 바꾼 것(자리마다 그 행에 틀린 값) */
  H.hCombo = function (R, p) { var cand = []; tabs(p).forEach(function (T) { Object.keys(T.cols).forEach(function (k) { var C = T.cols[k]; if (C.own || C.set) return; var rs = []; T.rows.forEach(function (r, ri) { var v = vals(r, k); if (v.length === 1 && String(v[0]).length <= 22) rs.push(ri); }); if (rs.length >= 3) cand.push([T, k, rs]); }); }); if (!cand.length) return null;
    var c = pick(R, cand), T = c[0], k = c[1], ri = shuf(R, c[2]).slice(0, 3), v = ri.map(function (i) { return vals(T.rows[i], k)[0]; }); if (uniq(v.map(nz)).length < 3) return null;
    var L = ["(가)", "(나)", "(다)"], perms = [[0, 2, 1], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1]], bad = [];
    perms.forEach(function (pm) { var ok = pm.every(function (src, dst) { return src === dst || !cellTrue(T.id, ri[dst], k, v[src]); }); if (ok) bad.push(pm); }); if (bad.length < 3) return null;
    var key = function (pm) { return pm.map(function (src, dst) { return L[dst] + " " + v[src]; }).join(", "); };
    var x = mk("mcq", p, "hCombo"); LASTFAM = "h:combo:" + T.id + ":" + k; x.q = "[" + T.t + "] 표의 (가)~(다)에 들어갈 말을 바르게 짝지은 것은?";
    x.tb = [[T.rk || "구분", T.cols[k].l]].concat(ri.map(function (i, j) { return [rowName(T.rows[i]), L[j]]; })); setMcq(x, R, key([0, 1, 2]), shuf(R, bad).slice(0, 3).map(key));
    x._kc = [].concat.apply([], ri.map(function (i) { return cellIds(T, T.rows[i], v[0], k); })).concat(T.kw || []); x._imp = (T.kw || []).slice(); x._truth = { combo: [T.id, k, ri, v] };
    x.e = ri.map(function (i, j) { return rowName(T.rows[i]) + " → " + v[j]; }).join(" / "); x.steps = 3; return x; };
  /* 8. 과정의 앞뒤 관계 중 옳지 않은 것(뒤집힌 한 쌍) */
  H.hSeqNeg = function (R, p) { return null; /* 2.17.1.t12 신고 111·115·118: '과정 설명으로 옳지 않은 것' 안 냄 */ var ss = KB.S.filter(function (S) { return S.p === p && S.c && S.it.length >= 4 && S.id !== "natsel"; }); if (!ss.length) return null; var S = pick(R, ss), n = S.it.length;
    var idx = shuf(R, Array.apply(null, { length: n - 1 }).map(function (_, i) { return i; })); if (idx.length < 4 && n - 1 < 3) return null; var tr = idx.slice(0, 3), f = idx[3] != null ? idx[3] : idx[0];
    var st = function (a, b) { return "'" + a + "' 다음에 '" + b + "'" + (batchim(b.slice(-1)) ? "이" : "가") + " 일어난다."; };
    var o = tr.map(function (i) { return st(S.it[i], S.it[i + 1]); }), wrong = st(S.it[f + 1], S.it[f]); if (o.indexOf(wrong) >= 0) return null;
    var x = mk("mcq", p, "hSeqNeg"); LASTFAM = "h:seqneg:" + S.id; x.q = S.t + " 과정에 대한 설명으로 옳지 않은 것은?"; setMcq(x, R, wrong, o);
    x._kc = (S.kw || []).slice(); x._imp = x._kc.slice(); x._truth = { seqneg: [S.id, f] }; x.e = S.it.join(" → "); x.steps = 3; return x; };
  /* ---------- 2.17.1.t10 학교 기출 모양 8개(정답률 10% 목표, 극난도 ㄱㄴㄷㄹ) ----------
   * 모양마다 모델 HM[gid](prm) → 사실 목록 [{k 묶음, s 문장, v 참거짓, w 이유}] 을 만들고, hBog가 4개(또는 3개)를 고름.
   * audit K3가 같은 prm으로 다시 계산해 문장·참거짓을 확인. 수치는 매번 새로. */
  var HM = {}, BGL = "ㄱㄴㄷㄹ";
  function cop(w) { return w + (batchim(w) ? "이다" : "다"); } function yaF(w) { return w + (batchim(w) ? "이야" : "야"); } function raF(w) { return w + (batchim(w) ? "이라서" : "라서"); }
  function hBog(R, p, gid, q, F, n, prm, kc) { var byK = {}, T = [], Fa = [];
    shuf(R, F).forEach(function (f) { if (!f || !f.s || byK[f.k + (f.v ? "t" : "f")]) return; byK[f.k + (f.v ? "t" : "f")] = 1; (f.v ? T : Fa).push(f); });
    var nt = R() < 0.12 ? n : 1 + Math.floor(R() * (n - 1)); if (nt > T.length) nt = T.length; var nf = n - nt; if (nf > Fa.length) { nf = Fa.length; nt = n - nf; } if (nt < 1 || nt > T.length) return null;
    var sel = [], usedK = {}; [[T, nt], [Fa, nf]].forEach(function (z) { var c = 0; z[0].forEach(function (f) { if (c < z[1] && !usedK[f.k]) { usedK[f.k] = 1; sel.push(f); c++; } }); });
    if (sel.length !== n) return null; sel = shuf(R, sel); var x = mk("bogi", p, gid); x.q = q + " <보기>에서 옳은 것을 모두 골라 봐."; x.st = sel.map(function (f) { return f.s; }); x.a = []; sel.forEach(function (f, i) { if (f.v) x.a.push(i); });
    x._sub = []; x._kc = kc.slice(); x._imp = kc.slice(); x._calc = { k: gid, prm: prm }; x.ed = sel.map(function (f, i) { return BGL.charAt(i) + ". " + (f.v ? "옳아." : "틀려.") + " " + f.w; });
    x.e = "정답: " + (x.a.length ? x.a.map(function (i) { return BGL.charAt(i); }).join(", ") : "없음") + " — " + sel.map(function (f, i) { return BGL.charAt(i) + " " + (f.v ? "○" : "×"); }).join(" · "); x.steps = 4; return x; }
  function nN(v) { return v === 0 ? "0" : (v === 1 ? "" : v) + "N"; }
  /* 1. 중화 반응 이온 수 추적: A, B는 Na⁺·Cl⁻ 중 하나와 OH⁻·H⁺ 중 하나 */
  var ION = { Na: "Na⁺", Cl: "Cl⁻", OH: "OH⁻", H: "H⁺" };
  HM.hIon = function (m) { var st = m.v.map(function (v) { var nb = m.a * m.Vn / 10, cb = m.b * v / 10; return { Na: nb, Cl: cb, OH: Math.max(nb - cb, 0), H: Math.max(cb - nb, 0), w: Math.min(nb, cb), lq: nb > cb ? "염기성" : nb === cb ? "중성" : "산성", t: Math.min(nb, cb) / (m.Vn + v) }; });
    var F = [], L = HL; [["A", m.id[0]], ["B", m.id[1]]].forEach(function (z) { Object.keys(ION).forEach(function (k) { if (k !== z[1] && (z[1] === "Na" || z[1] === "Cl") !== (k === "Na" || k === "Cl")) return;
      F.push({ k: "id" + z[0], s: z[0] + "는 " + ION[k] + "이다", v: k === z[1], w: z[0] + "는 " + ION[z[1]] + "야. " + (z[1] === "Na" ? "수산화 나트륨 수용액의 부피가 같으니 Na⁺ 수는 염산을 얼마나 넣든 그대로야." : z[1] === "Cl" ? "Cl⁻은 반응하지 않고 넣은 염산의 부피에 비례해 늘어나." : z[1] === "OH" ? "OH⁻은 H⁺와 만나 물이 되므로 염산을 넣을수록 줄다가 0이 돼." : "H⁺은 OH⁻이 다 없어지기 전까지는 0이다가 그 뒤부터 늘어나.") }); }); });
    st.forEach(function (o, i) { ["산성", "중성", "염기성"].forEach(function (lq) { F.push({ k: "lq" + i, s: L[i] + "는 " + cop(lq), v: o.lq === lq, w: L[i] + "에서 H⁺ " + nN(o.H) + ", OH⁻ " + nN(o.OH) + "라 " + o.lq + "이야." }); });
      F.push({ k: "mg" + i, s: L[i] + "에 마그네슘 조각을 넣으면 수소 기체가 발생한다", v: o.lq === "산성", w: "마그네슘과 반응해 수소를 내는 건 H⁺이 남은 산성 용액뿐이야. " + L[i] + "는 " + o.lq + "이야." }); });
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { if (i === j) continue; var a = st[i], b = st[j];
      if (i < j) F.push({ k: "tot" + i + j, s: "전체 이온 수는 " + L[i] + "와 " + L[j] + "가 같다", v: a.Na + a.Cl + a.OH + a.H === b.Na + b.Cl + b.OH + b.H, w: "전체 이온 수 = Na⁺+Cl⁻+OH⁻+H⁺ → " + L[i] + " " + nN(a.Na + a.Cl + a.OH + a.H) + ", " + L[j] + " " + nN(b.Na + b.Cl + b.OH + b.H) + "." });
      if (b.w > 0 && a.w > b.w && a.w % b.w === 0) [a.w / b.w, a.w / b.w + 1].forEach(function (r, z) { F.push({ k: "w" + i + j, s: "생성된 물 분자 수는 " + L[i] + "가 " + L[j] + "의 " + r + "배이다", v: z === 0, w: "물 분자 수 = 반응한 H⁺(=OH⁻) 수 → " + L[i] + " " + nN(a.w) + ", " + L[j] + " " + nN(b.w) + "라 " + (a.w / b.w) + "배야." }); }); }
    var ts = st.map(function (o) { return o.t; }), mx = Math.max.apply(null, ts); if (ts.filter(function (t) { return Math.abs(t - mx) < 1e-12; }).length === 1) [0, 1, 2].forEach(function (i) { F.push({ k: "tmp", s: "혼합 용액의 최고 온도는 " + L[i] + "가 가장 높다", v: Math.abs(ts[i] - mx) < 1e-12, w: "온도는 생성된 물 수 ÷ 전체 부피가 클수록 높아. " + [0, 1, 2].map(function (q) { return L[q] + " " + nN(st[q].w) + "/" + (m.Vn + m.v[q]) + " mL"; }).join(", ") + "." }); });
    return F; };
  H.hIon = function (R, p) { if (p !== "3-4") return null; for (var t = 0; t < 60; t++) { var a = rint(R, 1, 3), b = rint(R, 1, 3), Vn = pick(R, [10, 20, 30]), vs = shuf(R, [10, 20, 30, 40, 50]).slice(0, 3).sort(function (u, w) { return u - w; }), eq = a * Vn / b;
      if (!(vs[0] < eq && vs[2] > eq)) continue; var m = { a: a, b: b, Vn: Vn, v: vs, id: shuf(R, [pick(R, ["Na", "Cl"]), pick(R, ["OH", "H"])]) }, F = HM.hIon(m);
      var tb = [["혼합 용액", "수산화 나트륨 수용액(mL)", "묽은 염산(mL)", "A의 수", "B의 수"]].concat(vs.map(function (v, i) { var nb = a * Vn / 10, cb = b * v / 10, c = { Na: nb, Cl: cb, OH: Math.max(nb - cb, 0), H: Math.max(cb - nb, 0) }; return [HL[i], String(Vn), String(v), nN(c[m.id[0]]), nN(c[m.id[1]])]; }));
      var x = hBog(R, p, "hIon", "표는 수산화 나트륨 수용액에 묽은 염산의 부피를 달리하여 넣은 혼합 용액 (가)~(다)에 들어 있는 이온 A, B의 수를 나타낸 것이다. A, B는 Na⁺, Cl⁻, H⁺, OH⁻ 중 서로 다른 하나이고, 두 수용액의 농도는 각각 일정하다.", F, 4, m, ["neutral", "hion", "ohion"]); if (!x) continue; x.tb = tb; LASTFAM = "h:ion"; return x; } return null; };
  /* 2. 순서 없이 나타낸 표의 정체 판별 + 다른 칸 */
  HM.hIdent = function (m) { var T = tabT(m.T), F = [], ri = m.ri; ri.forEach(function (r, i) { ri.forEach(function (r2) { F.push({ k: "id" + i, s: HL[i] + "는 " + cop(rowName(T.rows[r2])), v: r2 === r, w: rowName(T.rows[r]) + "의 " + T.cols[m.k1].l + " → '" + vals(T.rows[r], m.k1)[0] + "'. 그래서 " + HL[i] + "는 " + yaF(rowName(T.rows[r])) + "." }); });
      ri.forEach(function (r2) { var v2 = vals(T.rows[r2], m.k2)[0], ok = cellTrue(m.T, r, m.k2, v2); if (r2 !== r && ok) return; F.push({ k: "c" + i, s: HL[i] + "의 " + josa(T.cols[m.k2].l, "은") + " '" + v2 + "'이다", v: ok, w: HL[i] + "는 " + rowName(T.rows[r]) + "(이)고, " + rowName(T.rows[r]) + "의 " + josa(T.cols[m.k2].l, "은") + " '" + vals(T.rows[r], m.k2)[0] + "'(이)야." }); }); }); return F; };
  H.hIdent = function (R, p) { var cand = []; tabs(p).forEach(function (T) { var ks = Object.keys(T.cols).filter(function (k) { var C = T.cols[k]; return !C.own && !C.set; }); if (ks.length < 2 || T.rows.length < 3) return; ks.forEach(function (k1) { ks.forEach(function (k2) { if (k1 !== k2) cand.push([T, k1, k2]); }); }); }); if (!cand.length) return null;
    for (var t = 0; t < 30; t++) { var c = pick(R, cand), T = c[0], k1 = c[1], k2 = c[2], ri = shuf(R, T.rows.map(function (_, i) { return i; })).slice(0, 3);
      if (!ri.every(function (i) { return vals(T.rows[i], k1).length === 1 && vals(T.rows[i], k2).length === 1 && String(vals(T.rows[i], k1)[0]).length <= 30 && String(vals(T.rows[i], k2)[0]).length <= 20; })) continue;
      var v1 = ri.map(function (i) { return vals(T.rows[i], k1)[0]; }), v2 = ri.map(function (i) { return vals(T.rows[i], k2)[0]; }); if (uniq(v1.map(nz)).length < 3 || uniq(v2.map(nz)).length < 3) continue;
      if (ri.some(function (i, j) { return ri.some(function (i2) { return i2 !== i && cellTrue(T.id, i2, k1, v1[j]); }); })) continue; /* 단서가 다른 행에도 맞으면 판별 불가 */
      if (ri.some(function (i, j) { return v1.concat(v2).some(function (v) { return nz(v).indexOf(nz(rowName(T.rows[i]))) >= 0; }); })) continue;
      var m = { T: T.id, k1: k1, k2: k2, ri: ri }, nm3 = ri.map(function (i) { return rowName(T.rows[i]); }).slice().sort();
      var x = hBog(R, p, "hIdent", "[" + T.t + "] 표의 (가)~(다)는 " + josa(nm3.join(", "), "을") + " 순서 없이 나타낸 것이다.", HM.hIdent(m), 4, m, (T.kw || []).slice()); if (!x) continue;
      x.tb = [[T.rk || "구분", T.cols[k1].l]].concat(ri.map(function (i, j) { return [HL[j], v1[j]]; })); x._kn = [].concat.apply([], ri.map(function (i) { return tagText(rowName(T.rows[i])); })); LASTFAM = "h:ident:" + T.id; return x; } return null; };
  /* 3. 엘니뇨·라니냐 편차 그래프 */
  var ENQ = [{ n: "동태평양 적도 부근 표층 수온 편차(℃)", sg: 1, u: [1.2, 2.4], r: "동태평양 수온이 평년보다 높으면 엘니뇨, 낮으면 라니냐" }, { n: "적도 부근 태평양의 무역풍 세기 편차", sg: -1, u: [1.0, 2.0], r: "무역풍이 평년보다 약하면 엘니뇨, 강하면 라니냐" }, { n: "동태평양 적도 부근 해면 기압 편차(hPa)", sg: -1, u: [1.0, 2.2], r: "엘니뇨 때 동태평양 해면 기압은 평년보다 낮아지고 라니냐 때는 높아져" }];
  HM.hEl = function (m) { var F = [], L = HL, nm = { E: "엘니뇨", L: "라니냐" }; m.s.forEach(function (s, i) { var o = s === "E" ? "L" : "E", why = "그래프에서 " + L[i] + "의 편차가 " + ((s === "E") === (ENQ[m.q].sg > 0) ? "(+)" : "(−)") + "라 " + nm[s] + " 시기야(" + ENQ[m.q].r + "). ";
      F.push({ k: "s" + i, s: L[i] + " 시기는 " + nm[s] + " 시기이다", v: true, w: why });
      F.push({ k: "s" + i, s: L[i] + " 시기는 " + nm[o] + " 시기이다", v: false, w: why });
      F.push({ k: "up" + i, s: L[i] + " 시기에 동태평양 적도 부근의 용승은 평년보다 " + (R0(i) ? "강하다" : "약하다"), v: (s === "L") === !!R0(i), w: why + nm[s] + " 때는 무역풍이 " + (s === "E" ? "약해져 용승도 약해져." : "강해져 용승도 강해져.") });
      F.push({ k: "rn" + i, s: L[i] + " 시기에 페루 연안의 강수량은 평년보다 " + (R0(i + 1) ? "많다" : "적다"), v: (s === "E") === !!R0(i + 1), w: why + nm[s] + " 때 동태평양 수온이 " + (s === "E" ? "높아 상승 기류가 생겨 페루 연안에 비가 많아져." : "낮아 하강 기류가 강해 페루 연안이 더 건조해져.") });
      F.push({ k: "id" + i, s: L[i] + " 시기에 인도네시아 부근은 평년보다 " + (R0(i + 2) ? "건조하다" : "강수량이 많다"), v: (s === "E") === !!R0(i + 2), w: why + nm[s] + " 때 서태평양은 " + (s === "E" ? "수온이 상대적으로 낮아져 가뭄이 들기 쉬워." : "따뜻한 물이 더 모여 비가 많아져.") });
      F.push({ k: "th" + i, s: L[i] + " 시기에 동태평양 적도 부근의 수온 약층이 나타나는 깊이는 평년보다 " + (R0(i + 3) ? "깊다" : "얕다"), v: (s === "E") === !!R0(i + 3), w: why + nm[s] + " 때 동태평양에 따뜻한 물이 " + (s === "E" ? "두꺼워져 수온 약층이 깊어져." : "얇아지고 찬물이 올라와 수온 약층이 얕아져.") }); });
    function R0(z) { return (m.r >> z) & 1; }
    for (var i = 0; i < m.s.length; i++) for (var j = 0; j < m.s.length; j++) if (i < j && m.s[i] !== m.s[j]) { var hi = m.s[i] === "E" ? i : j, lo = hi === i ? j : i; F.push({ k: "cmp", s: "동태평양 적도 부근 표층 수온은 " + L[i] + " 시기가 " + L[j] + " 시기보다 높다", v: hi === i, w: "엘니뇨 시기(" + L[hi] + ")가 라니냐 시기(" + L[lo] + ")보다 동태평양 수온이 높아." }); F.push({ k: "cmp2", s: "적도 부근 무역풍은 " + L[i] + " 시기가 " + L[j] + " 시기보다 강하다", v: lo === i, w: "무역풍은 라니냐 시기(" + L[lo] + ")에 더 강해." }); }
    return F; };
  H.hEl = function (R, p) { if (p !== "1-4") return null; var q = Math.floor(R() * ENQ.length), Q = ENQ[q], s = shuf(R, ["E", "L", pick(R, ["E", "L"])]), m = { q: q, s: s, r: Math.floor(R() * 64) };
    var xs = [1, 2, 3, 4, 5, 6, 7], pos = [1, 3, 5], ys = xs.map(function () { return 0; }), r1 = function () { return Math.round((Q.u[0] + R() * (Q.u[1] - Q.u[0])) * 10) / 10; };
    pos.forEach(function (ps, i) { ys[ps] = (s[i] === "E" ? 1 : -1) * Q.sg * r1(); }); [0, 2, 4, 6].forEach(function (z) { ys[z] = Math.round((R() - 0.5) * 4) / 10; });
    var x = hBog(R, p, "hEl", "그래프는 " + josa(Q.n, "을") + " 시기별로 나타낸 것이다. (편차 = 관측값 − 평년값) (가)~(다)는 각각 엘니뇨 시기와 라니냐 시기 중 하나이다.", HM.hEl(m), 4, m, ["elnino", "lanina", "trade", "upwell"]); if (!x) return null;
    x.svg = { xs: xs, labels: xs.map(function (z, i) { var k = pos.indexOf(i); return k >= 0 ? HL[k] : ""; }), lines: { "편차": ys }, x: "시기", y: "편차" + ((Q.n.match(/\([^)]*\)$/) || [""])[0]) }; LASTFAM = "h:el:" + q; return x; };
  /* 4. 전자기 유도 비교 */
  HM.hInd = function (m) { var F = [], L = HL, dir = function (r) { return r.mv === 2 ? 0 : (r.pl === 0 ? 1 : -1) * (r.mv === 0 ? 1 : -1); }, mag = function (r) { return r.mv === 2 ? 0 : r.n * r.sp; };
    m.r.forEach(function (r, i) { if (r.mv === 2) F.push({ k: "z" + i, s: L[i] + "에서는 유도 전류가 흐르지 않는다", v: true, w: L[i] + "는 자석이 코일 속에 멈춰 있어 코일을 지나는 자기장이 변하지 않아." }); else F.push({ k: "z" + i, s: L[i] + "에서는 유도 전류가 흐르지 않는다", v: false, w: L[i] + "는 자석이 움직여 코일을 지나는 자기장이 변하므로 전류가 흘러." }); });
    for (var i = 0; i < m.r.length; i++) for (var j = i + 1; j < m.r.length; j++) { var a = m.r[i], b = m.r[j], da = dir(a), db = dir(b), ma = mag(a), mb = mag(b);
      if (da && db) { F.push({ k: "d" + i + j, s: L[i] + "와 " + L[j] + "에서 검류계 바늘이 움직이는 방향은 " + (m.x & (1 << (i + j)) ? "같다" : "반대이다"), v: (da === db) === !!(m.x & (1 << (i + j))), w: ""}); F[F.length - 1].w = "N극을 넣을 때와 S극을 뺄 때 전류 방향이 같고, N극을 뺄 때·S극을 넣을 때는 그 반대야. 그래서 " + L[i] + "와 " + L[j] + "는 " + (da === db ? "같은 방향이야." : "반대 방향이야."); }
      if (ma && mb && ma !== mb) F.push({ k: "m" + i + j, s: "검류계 바늘이 움직이는 폭은 " + L[i] + "가 " + L[j] + "보다 크다", v: ma > mb, w: "같은 자석이면 감은 수 × 속력이 클수록 유도 전류가 커. " + L[i] + " " + a.n + "×" + a.sp + ", " + L[j] + " " + b.n + "×" + b.sp + "." }); }
    var ms = m.r.map(mag), mx = Math.max.apply(null, ms); if (ms.filter(function (v) { return v === mx; }).length === 1) m.r.forEach(function (r, i) { if (r.mv !== 2) F.push({ k: "mx", s: "검류계 바늘이 가장 크게 움직이는 것은 " + L[i] + "이다", v: ms[i] === mx, w: "감은 수 × 속력: " + m.r.map(function (q, z) { return L[z] + " " + (q.mv === 2 ? "0(멈춤)" : q.n * q.sp); }).join(", ") + "." }); }); return F; };
  H.hInd = function (R, p) { if (p !== "4-2") return null; for (var t = 0; t < 30; t++) { var rs = [], st = rint(R, 0, 3); for (var i = 0; i < 4; i++) rs.push({ n: pick(R, [100, 200, 300, 400]), pl: rint(R, 0, 1), mv: i === st ? 2 : rint(R, 0, 1), sp: pick(R, [1, 2, 3]) });
      var m = { r: rs, x: Math.floor(R() * 1024) }; var x = hBog(R, p, "hInd", "표는 같은 자석과 검류계를 연결한 코일로 한 실험 (가)~(라)를 나타낸 것이다.", HM.hInd(m), 4, m, ["eminduct", "indcur", "galvano"]); if (!x) continue;
      x.tb = [["실험", "코일 감은 수(회)", "코일 쪽을 향한 극", "자석의 움직임", "속력"]].concat(rs.map(function (r, i) { return [HL[i], String(r.n), r.pl ? "S극" : "N극", ["코일에 넣는다", "코일에서 뺀다", "코일 속에 멈춰 있다"][r.mv], r.mv === 2 ? "0" : (r.sp === 1 ? "" : r.sp) + "v"]; })); LASTFAM = "h:ind"; return x; } return null; };
  /* 5. 지층 대비(역전 없음, 응회암 = 열쇠층) */
  var FOSE = { trilob: ["삼엽충", "고생대"], ammon: ["암모나이트", "중생대"], nummul: ["화폐석", "신생대"] };
  function strLab(l) { return l.r + (l.f ? "(" + FOSE[l.f][0] + " 화석)" : ""); }
  HM.hStr = function (m) { var G = m.g, F = [], A = G.slice(m.a[0], m.a[1] + 1), B = G.slice(m.b[0], m.b[1] + 1), idx = function (l) { return G.indexOf(l); }, onlyA = A.filter(function (l) { return B.indexOf(l) < 0; }), onlyB = B.filter(function (l) { return A.indexOf(l) < 0; });
    onlyA.forEach(function (a) { onlyB.forEach(function (b) { var v = idx(a) < idx(b), rev = m.x & 1; F.push({ k: "o" + idx(a) + idx(b), s: m.n[0] + " 지역의 " + strLab(a) + "층은 " + m.n[1] + " 지역의 " + strLab(b) + "층보다 " + (rev ? "나중에" : "먼저") + " 쌓였다", v: rev ? !v : v, w: "두 지역에 모두 있는 " + strLab(G[m.k]) + "층으로 맞추면 오래된 것부터 " + G.slice(Math.min(m.a[0], m.b[0]), Math.max(m.a[1], m.b[1]) + 1).map(strLab).join(" → ") + " 순서야." }); }); });
    G.forEach(function (l, i) { if (!l.f || (A.indexOf(l) < 0 && B.indexOf(l) < 0)) return; ["고생대", "중생대", "신생대"].forEach(function (e) { F.push({ k: "e" + i, s: (A.indexOf(l) >= 0 ? m.n[0] : m.n[1]) + " 지역의 " + strLab(l) + "층은 " + e + "에 쌓였다", v: FOSE[l.f][1] === e, w: josa(FOSE[l.f][0], "은") + " " + FOSE[l.f][1] + "의 표준 화석이야." }); }); });
    var old = G[Math.min(m.a[0], m.b[0])]; [[m.n[0], A], [m.n[1], B]].forEach(function (z) { F.push({ k: "old", s: "두 지역에서 가장 먼저 쌓인 지층은 " + z[0] + " 지역에 있다", v: z[1].indexOf(old) >= 0, w: "대비하면 가장 아래(가장 오래된) 지층은 " + strLab(old) + "층이야." }); });
    var ov = A.filter(function (l) { return B.indexOf(l) >= 0; }).length; [ov, ov + 1].forEach(function (c, z) { F.push({ k: "ov", s: "두 지역에 공통으로 나타나는 지층은 " + c + "개이다", v: z === 0, w: "두 지역에 모두 있는 지층은 " + A.filter(function (l) { return B.indexOf(l) >= 0; }).map(strLab).join(", ") + "이야." }); });
    F.push({ k: "key", s: "응회암층은 두 지역의 지층을 대비하는 데 열쇠층으로 쓸 수 있다", v: true, w: "응회암(화산재)층은 넓은 지역에 짧은 시간 동안 쌓여 대비의 기준(열쇠층)이 돼." }); return F; };
  H.hStr = function (R, p) { if (p !== "1-1") return null; for (var t = 0; t < 40; t++) { var rk = shuf(R, ["사암", "셰일", "석회암", "역암", "이암"]), n = 6, k = rint(R, 2, 3), G = []; for (var i = 0, z = 0; i < n; i++) G.push(i === k ? { r: "응회암" } : { r: rk[z++] });
      var fs = ["trilob", "ammon", "nummul"], slots = shuf(R, G.map(function (_, i) { return i; }).filter(function (i) { return i !== k; })).slice(0, 2).sort(), fi = rint(R, 0, 1); G[slots[0]].f = fs[fi]; G[slots[1]].f = fs[fi + 1 + rint(R, 0, 1 - fi)];
      var m = { g: G, k: k, a: [rint(R, 0, 1), k + rint(R, 0, 1)], b: [k - rint(R, 0, 1), n - 1 - rint(R, 0, 1)], x: Math.floor(R() * 2), n: R() < 0.5 ? ["A", "B"] : ["B", "A"] };
      if (m.a[0] >= m.b[0] || m.a[1] >= m.b[1]) continue; var x = hBog(R, p, "hStr", "표는 멀리 떨어진 두 지역 A, B의 지층을 위에서부터 나타낸 것이다. 두 지역의 지층은 역전되지 않았고, 같은 이름의 층은 같은 시기에 쌓였다.", HM.hStr(m), 4, m, ["stratum", "fossil", "geotime"].concat(G.filter(function (l) { return l.f; }).map(function (l) { return l.f; }))); if (!x) continue;
      var A = G.slice(m.a[0], m.a[1] + 1).reverse(), B = G.slice(m.b[0], m.b[1] + 1).reverse(), nr = Math.max(A.length, B.length); var sw = m.n[0] === "B", P1 = sw ? B : A, P2 = sw ? A : B; x.tb = [["", "A 지역", "B 지역"]]; for (i = 0; i < nr; i++) x.tb.push([i === 0 ? "위" : i === nr - 1 ? "아래" : "", P1[i] ? strLab(P1[i]) : "", P2[i] ? strLab(P2[i]) : ""]); LASTFAM = "h:str"; return x; } return null; };
  /* 6. 예·아니요 흐름도 분류 */
  var FLD = [{ p: ["4-2", "4-4"], kc: ["eminduct", "renew"], it: { 화력: ["thermalpp", "화력 발전"], 핵: ["nuclearpp", "핵발전"], 수력: ["hydropp", "수력 발전"], 풍력: ["wind", "풍력 발전"], 태양광: ["solarpv", "태양광 발전"], 지열: ["geoth", "지열 발전"] },
      f: [["전자기 유도를 이용하여 전기를 만드는가?", "전자기 유도를 이용하여 전기를 만든다", ["화력", "핵", "수력", "풍력", "지열"]], ["화석 연료를 연소시키는가?", "화석 연료를 연소시킨다", ["화력"]], ["신재생 에너지를 이용하는가?", "신재생 에너지를 이용한다", ["수력", "풍력", "태양광", "지열"]], ["뜨거운 증기로 터빈을 돌리는가?", "뜨거운 증기로 터빈을 돌린다", ["화력", "핵", "지열"]], ["핵분열을 이용하는가?", "핵분열을 이용한다", ["핵"]]] },
    { p: ["3-3"], kc: ["acid", "base", "indic"], it: { 염산: ["acid", "묽은 염산"], 식초: ["acid", "식초"], 수산화나트륨: ["base", "수산화 나트륨 수용액"], 암모니아수: ["base", "암모니아수"], 설탕물: [null, "설탕물"], 소금물: ["salt", "소금물"] },
      f: [["수용액이 산성인가?", "수용액이 산성이다", ["염산", "식초"]], ["페놀프탈레인 용액을 붉게 만드는가?", "페놀프탈레인 용액을 붉게 만든다", ["수산화나트륨", "암모니아수"]], ["수용액에 전류가 흐르는가?", "수용액에 전류가 흐른다", ["염산", "식초", "수산화나트륨", "암모니아수", "소금물"]], ["BTB 용액을 초록색으로 만드는가?", "BTB 용액을 초록색으로 만든다", ["설탕물", "소금물"]]] },
    { p: ["1-1"], kc: ["fossil", "geotime"], it: { 삼엽충: ["trilob", "삼엽충"], 암모나이트: ["ammon", "암모나이트"], 화폐석: ["nummul", "화폐석"], 공룡: ["dino", "공룡"], 매머드: ["mammoth", "매머드"] },
      f: [["바다에서 살았는가?", "바다에서 살았다", ["삼엽충", "암모나이트", "화폐석"]], ["중생대에 번성하였는가?", "중생대에 번성하였다", ["암모나이트", "공룡"]], ["고생대에 번성하였는가?", "고생대에 번성하였다", ["삼엽충"]], ["신생대에 번성하였는가?", "신생대에 번성하였다", ["화폐석", "매머드"]]] }];
  HM.hFl = function (m) { var D = FLD[m.d], L = ["A", "B", "C", "D"], F = [], nm = function (k) { return D.it[k][1]; }, has = function (f, k) { return D.f[f][2].indexOf(k) >= 0; };
    m.lv.forEach(function (k, i) { m.lv.forEach(function (k2) { F.push({ k: "id" + i, s: L[i] + "는 " + cop(nm(k2)), v: k2 === k, w: L[i] + "는 " + [m.q[0], i < 2 ? m.q[1] : m.q[2]].map(function (f, z) { return "'" + D.f[f][0] + "'에 " + (has(f, k) ? "예" : "아니요"); }).join(", ") + " → " + yaF(nm(k)) + "." }); });
      D.f.forEach(function (f, fi) { if (fi === m.q[0] || fi === (i < 2 ? m.q[1] : m.q[2])) return; F.push({ k: "f" + i + fi, s: L[i] + "는 " + f[1], v: has(fi, k), w: L[i] + "는 " + nm(k) + (batchim(nm(k)) ? "이라" : "라") + " 이 설명은 " + (has(fi, k) ? "맞아." : "틀려.") }); }); });
    D.f.forEach(function (f, fi) { if (fi === m.q[0] || fi === m.q[2]) return; var yes = has(fi, m.lv[0]) && !has(fi, m.lv[1]); F.push({ k: "hid", s: "'" + f[0] + "'는 (가)에 들어갈 수 있다", v: yes, w: "(가)는 A에서 '예', B에서 '아니요'가 나와야 해. 이 질문에 " + nm(m.lv[0]) + "은(는) " + (has(fi, m.lv[0]) ? "예" : "아니요") + ", " + nm(m.lv[1]) + "은(는) " + (has(fi, m.lv[1]) ? "예" : "아니요") + "야." }); });
    return F; };
  H.hFl = function (R, p) { var ds = FLD.map(function (D, i) { return D.p.indexOf(p) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; }); if (!ds.length) return null; var d = pick(R, ds), D = FLD[d], keys = Object.keys(D.it);
    for (var t = 0; t < 80; t++) { var four = shuf(R, keys).slice(0, 4), f0 = Math.floor(R() * D.f.length), Y = four.filter(function (k) { return D.f[f0][2].indexOf(k) >= 0; }), N = four.filter(function (k) { return D.f[f0][2].indexOf(k) < 0; }); if (Y.length !== 2) continue;
      var sp = function (P) { var c = shuf(R, D.f.map(function (_, i) { return i; })).filter(function (i) { return i !== f0 && (D.f[i][2].indexOf(P[0]) >= 0) !== (D.f[i][2].indexOf(P[1]) >= 0); }); return c.length ? c[0] : -1; }, f1 = sp(Y), f2 = sp(N); if (f1 < 0 || f2 < 0) continue;
      var yy = function (f, P) { return D.f[f][2].indexOf(P[0]) >= 0 ? P : [P[1], P[0]]; }, a = yy(f1, Y), b = yy(f2, N), m = { d: d, q: [f0, f1, f2], lv: [a[0], a[1], b[0], b[1]] }, hid = R() < 0.5;
      var srcs = "질문 1: " + D.f[f0][0] + " → 예: 질문 2, 아니요: 질문 3\n질문 2: " + (hid ? "(가)" : D.f[f1][0]) + " → 예: A, 아니요: B\n질문 3: " + D.f[f2][0] + " → 예: C, 아니요: D";
      var F = HM.hFl(m); if (!hid) F = F.filter(function (f) { return f.k !== "hid"; }); 
      var x = hBog(R, p, "hFl", "다음은 " + josa(four.map(function (k) { return D.it[k][1]; }).sort().join(", "), "을") + " 질문에 따라 A~D로 분류한 흐름도이다.", F, 4, m, D.kc.concat(four.map(function (k) { return D.it[k][0]; }).filter(function (k) { return k; }))); if (!x) continue;
      if (hid && !x.st.some(function (s) { return s.indexOf("(가)") >= 0; }) && R() < 0.7) continue; x.p = srcs; x._calc.prm.hid = hid; LASTFAM = "h:fl:" + d; return x; } return null; };
  /* 7. 장일·단일 식물 개화 */
  HM.hFw = function (m) { var F = [], fl = function (pl, c) { var night = c.br ? Math.floor((24 - c.d) / 2) : 24 - c.d; return pl === "S" ? night >= 12 : night < 12; }, nm = { S: "단일 식물", L: "장일 식물" }, ex = { S: ["국화", "코스모스"], L: ["시금치", "상추"] };
    ["A", "B"].forEach(function (P, i) { var t = m.pl[i];
      F.push({ k: "id" + P, s: P + "는 " + cop(nm[t]), v: true, w: P + "는 연속된 밤이 " + (t === "S" ? "길 때만" : "짧을 때(밤 중간에 빛을 비춰 밤이 끊긴 경우 포함)") + " 꽃이 피었으니 " + nm[t] + "야." });
      F.push({ k: "id" + P, s: P + "는 " + cop(nm[t === "S" ? "L" : "S"]), v: false, w: P + "는 " + yaF(nm[t]) + ". 연속된 밤의 길이로 판단해." });
      ex.S.concat(ex.L).forEach(function (e) { F.push({ k: "ex" + P, s: josa(e, "는") + " " + P + "와 같은 방식으로 개화가 조절된다", v: ex[t].indexOf(e) >= 0, w: P + "는 " + nm[t] + "이고, " + josa(e, "는") + " " + yaF(nm[ex.S.indexOf(e) >= 0 ? "S" : "L"]) + "." }); });
      [true, false].forEach(function (yes) { F.push({ k: "hd" + P, s: "(라) 조건에서 " + P + "는 꽃이 " + (yes ? "핀다" : "피지 않는다"), v: fl(t, m.c[3]) === yes, w: "(라)의 연속된 밤은 " + (m.c[3].br ? Math.floor((24 - m.c[3].d) / 2) + "시간(밤 중간에 빛을 비춤)" : (24 - m.c[3].d) + "시간") + "이고, " + P + "는 " + nm[t] + (batchim(nm[t]) ? "이라" : "라") + " 꽃이 " + (fl(t, m.c[3]) ? "펴." : "안 펴.") }); }); });
    return F; };
  H.hFw = function (R, p) { if (p !== "2-3") return null; for (var t = 0; t < 30; t++) { var pl = shuf(R, ["S", "L"]), kinds = shuf(R, ["long", "short", "brk", pick(R, ["long", "short", "brk"])]), c = kinds.map(function (k) { return k === "short" ? { d: pick(R, [14, 15, 16]), br: false } : { d: pick(R, [8, 9, 10]), br: k === "brk" }; });
      var m = { pl: pl, c: c }, x = hBog(R, p, "hFw", "표는 식물 A, B를 빛 조건 (가)~(라)에서 키운 결과이다. A, B는 장일 식물과 단일 식물 중 서로 다른 하나이고, 두 식물이 꽃을 피우는 기준이 되는 밤의 길이는 모두 12시간이다.", HM.hFw(m), 4, m, ["shortday", "longday", "abiotic"]); if (!x) continue;
      var fl = function (P, cc) { var night = cc.br ? Math.floor((24 - cc.d) / 2) : 24 - cc.d; return P === "S" ? night >= 12 : night < 12; };
      if (c.slice(0, 3).every(function (cc) { return fl(pl[0], cc) === fl(pl[1], cc); })) continue;
      x.tb = [["조건", "낮(시간)", "밤(시간)", "밤 중간에 빛", "A", "B"]].concat(c.map(function (cc, i) { return [HL[i], String(cc.d), String(24 - cc.d), cc.br ? "비춤" : "-", i === 3 ? "?" : fl(pl[0], cc) ? "핌" : "안 핌", i === 3 ? "?" : fl(pl[1], cc) ? "핌" : "안 핌"]; })); LASTFAM = "h:fw"; return x; } return null; };
  /* 8. 에너지 피라미드 효율 */
  var PYN = ["생산자", "1차 소비자", "2차 소비자", "3차 소비자"];
  HM.hPy = function (m) { var E = m.E, ef = [1, 2, 3].map(function (i) { return E[i] / E[i - 1] * 100; }), F = [], h = m.h;
    [E[h], E[h] * 2, Math.round(E[h] / 2)].forEach(function (v, z) { if (z && (v === E[h] || !v)) return; F.push({ k: "A", s: "A는 " + v + "이다", v: z === 0, w: "A = " + (m.g === h ? E[h - 1] + " × " + ef[h - 1] + "% = " + E[h] : E[h + 1] + " ÷ " + ef[h] + "% = " + E[h]) + " (" + PYN[m.g] + " 효율 " + ef[m.g - 1] + "%를 이용)." }); });
    [1, 2, 3].forEach(function (i) { if (i === m.g) return; [ef[i - 1], ef[i - 1] + 5].forEach(function (v, z) { F.push({ k: "e" + i, s: PYN[i] + "의 에너지 효율은 " + v + "%이다", v: z === 0, w: PYN[i] + " 효율 = " + E[i] + " ÷ " + E[i - 1] + " × 100 = " + ef[i - 1] + "%." }); }); });
    var inc = ef[0] < ef[1] && ef[1] < ef[2]; F.push({ k: "inc", s: "에너지 효율은 상위 영양 단계로 갈수록 높아진다", v: inc, w: "효율은 " + ef.map(function (v, i) { return PYN[i + 1] + " " + v + "%"; }).join(", ") + "." });
    var r = E[3] / E[0] * 100; [r, r * 10].forEach(function (v, z) { F.push({ k: "tot", s: "생산자의 에너지 중 3차 소비자에게 전달되는 비율은 " + (Math.round(v * 100) / 100) + "%이다", v: z === 0, w: E[3] + " ÷ " + E[0] + " × 100 = " + (Math.round(r * 100) / 100) + "%." }); });
    return F; };
  H.hPy = function (R, p) { if (p !== "2-4") return null; for (var t = 0; t < 60; t++) { var P0 = pick(R, [1000, 2000, 4000, 5000, 10000]), es = [0, 1, 2].map(function () { return pick(R, [10, 15, 20, 25]); }), E = [P0];
      es.forEach(function (e) { E.push(E[E.length - 1] * e / 100); }); if (!E.every(function (v) { return v === Math.round(v) && v > 0; })) continue; var r = E[3] / E[0] * 100; if (Math.round(r * 100) !== r * 100) continue;
      var h = rint(R, 1, 3), g = h === 3 ? 3 : h + rint(R, 0, 1), m = { E: E, h: h, g: g }, x = hBog(R, p, "hPy", "표는 어떤 생태계의 영양 단계별 에너지양(상댓값)을 나타낸 것이고, " + PYN[g] + "의 에너지 효율은 " + (E[g] / E[g - 1] * 100) + "%이다. (에너지 효율 = 현재 영양 단계의 에너지양 ÷ 전 영양 단계의 에너지양 × 100)", HM.hPy(m), 4, m, ["epyr", "trophic", "producer", "consumer"]); if (!x) continue;
      x.tb = [["영양 단계", "에너지양"]].concat(E.map(function (v, i) { return [PYN[i], i === m.h ? "A" : String(v)]; })); LASTFAM = "h:py"; return x; } return null; };
  /* 9. 송전 손실 비교(4-3) */
  HM.hLs = function (m) { var F = [], L = HL, I = m.r.map(function (r) { return r.P / r.V; }), Ls = m.r.map(function (r, i) { return I[i] * I[i] * r.R; });
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { if (i === j) continue; if (I[i] > I[j] && I[i] % I[j] === 0) [I[i] / I[j], I[i] / I[j] * 2].forEach(function (k, z) { F.push({ k: "i" + i + j, s: "송전선에 흐르는 전류는 " + L[i] + "가 " + L[j] + "의 " + k + "배이다", v: z === 0, w: "전류 = 보내는 전력 ÷ 송전 전압 → " + L[i] + " " + I[i] + ", " + L[j] + " " + I[j] + "(상댓값)이라 " + (I[i] / I[j]) + "배야." }); });
      if (i < j && Ls[i] !== Ls[j]) F.push({ k: "l" + i + j, s: "송전선에서 손실되는 전력은 " + L[i] + "가 " + L[j] + "보다 크다", v: Ls[i] > Ls[j], w: "손실 전력 = 전류² × 저항 → " + L[i] + " " + I[i] + "²×" + m.r[i].R + "=" + Ls[i] + ", " + L[j] + " " + I[j] + "²×" + m.r[j].R + "=" + Ls[j] + "." }); }
    var mn = Math.min.apply(null, Ls); if (Ls.filter(function (v) { return v === mn; }).length === 1) [0, 1, 2].forEach(function (i) { F.push({ k: "mn", s: "손실 전력이 가장 작은 것은 " + L[i] + "이다", v: Ls[i] === mn, w: "손실 전력(상댓값): " + Ls.map(function (v, z) { return L[z] + " " + v; }).join(", ") + "." }); });
    [["4분의 1", true], ["2분의 1", false]].forEach(function (z) { F.push({ k: "v2", s: L[m.q] + "에서 다른 조건은 그대로 두고 송전 전압만 2배로 높이면 손실 전력은 " + z[0] + "이 된다", v: z[1], w: "전압이 2배면 전류는 2분의 1, 손실 전력(전류² × 저항)은 4분의 1이야." }); });
    return F; };
  H.hLs = function (R, p) { if (p !== "4-3") return null; for (var t = 0; t < 40; t++) { var rs = [0, 1, 2].map(function () { return { P: pick(R, [100, 200, 300, 400, 600]), V: pick(R, [50, 100, 200]), R: pick(R, [1, 2, 3, 4]) }; });
      if (!rs.every(function (r) { return r.P % r.V === 0; })) continue; var m = { r: rs, q: rint(R, 0, 2) }, x = hBog(R, p, "hLs", "표는 발전소에서 송전선으로 전력을 보내는 세 경우 (가)~(다)를 나타낸 것이다.", HM.hLs(m), 4, m, ["loss", "power", "transformer"]); if (!x) continue;
      x.tb = [["경우", "보내는 전력(kW)", "송전 전압(kV)", "송전선 저항(Ω)"]].concat(rs.map(function (r, i) { return [HL[i], String(r.P), String(r.V), String(r.R)]; })); LASTFAM = "h:ls"; return x; } return null; };
  /* 10. 자유 낙하와 역학적 에너지 보존(4-1, 공기 저항 무시) */
  HM.hEn = function (m) { var F = [], L = HL, Ep = m.r.map(function (r) { return r.m * r.h; });
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { if (i === j) continue; if (Ep[i] > Ep[j] && Ep[i] % Ep[j] === 0) [Ep[i] / Ep[j], Ep[i] / Ep[j] + 1].forEach(function (k, z) { F.push({ k: "k" + i + j, s: "지면에 닿기 직전의 운동 에너지는 " + L[i] + "가 " + L[j] + "의 " + k + "배이다", v: z === 0, w: "역학적 에너지가 보존돼 바닥 직전 운동 에너지 = 처음 위치 에너지(9.8 × 질량 × 높이) → " + L[i] + " " + m.r[i].m + "×" + m.r[i].h + ", " + L[j] + " " + m.r[j].m + "×" + m.r[j].h + "라 " + (Ep[i] / Ep[j]) + "배야." }); }); }
    var q = m.q, r = m.r[q]; F.push({ k: "half", s: L[q] + "가 처음 높이의 절반을 지날 때 운동 에너지와 위치 에너지는 같다", v: true, w: "절반 높이에서 위치 에너지가 처음의 절반으로 줄고, 줄어든 만큼이 운동 에너지가 돼서 둘이 같아." });
    F.push({ k: "half", s: L[q] + "가 처음 높이의 절반을 지날 때 운동 에너지는 위치 에너지의 2배이다", v: false, w: "절반 높이에서는 운동 에너지 = 위치 에너지야. 운동 에너지가 2배가 되는 건 처음 높이의 3분의 1 지점이야." });
    var E0 = Math.round(9.8 * r.m * r.h * 10) / 10; [[E0, true], [r.m * r.h * 10, false]].forEach(function (z) { if (!z[1] && z[0] === E0) return; F.push({ k: "e0", s: L[q] + "의 처음 위치 에너지는 " + z[0] + " J이다", v: z[1], w: "위치 에너지 = 9.8 × " + r.m + " × " + r.h + " = " + E0 + " J." }); });
    [["일정하다", true], ["줄어든다", false]].forEach(function (z) { F.push({ k: "me", s: "떨어지는 동안 " + L[m.q2] + "의 역학적 에너지는 " + z[0], v: z[1], w: "공기 저항을 무시하면 위치 에너지가 운동 에너지로 바뀔 뿐 합(역학적 에너지)은 일정해." }); });
    return F; };
  H.hEn = function (R, p) { if (p !== "4-1") return null; for (var t = 0; t < 40; t++) { var rs = [0, 1, 2].map(function () { return { m: pick(R, [1, 2, 3, 4, 6]), h: pick(R, [2, 3, 5, 10]) }; }); if (uniq(rs.map(function (r) { return r.m * r.h; })).length < 3) continue;
      var m = { r: rs, q: rint(R, 0, 2), q2: rint(R, 0, 2) }, x = hBog(R, p, "hEn", "표는 물체 (가)~(다)를 각각의 높이에서 가만히 놓아 떨어뜨린 실험이다. (공기 저항은 무시하고, 위치 에너지의 기준면은 지면이다)", HM.hEn(m), 4, m, ["kinetic", "potential", "conserv"]); if (!x) continue;
      x.tb = [["물체", "질량(kg)", "처음 높이(m)"]].concat(rs.map(function (r, i) { return [HL[i], String(r.m), String(r.h)]; })); LASTFAM = "h:en"; return x; } return null; };
  /* ---------- 2.17.1.t11 학교 기출 모양: 1-5 태양 에너지 · 3-5 에너지 출입 (극난도 ㄱㄴㄷㄹ) ---------- */
  /* 11. 핵반응 질량 결손 비교(1-5): (가)~(다) 반응 전·후 질량 합(상댓값) → 질량 결손·방출 에너지 */
  HM.hFus = function (m) { var F = [], L = HL, D = m.r.map(function (r) { return r.b - r.a; });
    m.r.forEach(function (r, i) {
      [[D[i], true], [D[i] + 1, false], [D[i] * 2, false]].forEach(function (z) { F.push({ k: "d" + i, s: L[i] + "의 질량 결손은 " + z[0] + "이다", v: z[1], w: "질량 결손 = 반응 전 질량 합 − 반응 후 질량 합 → " + L[i] + " " + r.b + " − " + r.a + " = " + D[i] + "." }); });
      [["작다", true], ["크다", false]].forEach(function (z) { F.push({ k: "af" + i, s: L[i] + "에서 반응 후 질량 합은 반응 전 질량 합보다 " + z[0], v: z[1], w: "핵반응에서 질량의 일부가 에너지로 바뀌어 반응 후 질량 합이 " + D[i] + "만큼 줄어." }); }); });
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { if (i === j) continue;
      if (i < j && D[i] !== D[j]) F.push({ k: "c" + i + j, s: "방출되는 에너지는 " + L[i] + "가 " + L[j] + "보다 많다", v: D[i] > D[j], w: "E = Δm × c²이라 질량 결손이 클수록 에너지가 많아. 질량 결손 " + L[i] + " " + D[i] + ", " + L[j] + " " + D[j] + "." });
      if (D[i] > D[j] && D[i] % D[j] === 0) { var k = D[i] / D[j]; [[k, true], [k * k, false], [k + 1, false]].forEach(function (z) { if (!z[1] && z[0] === k) return; F.push({ k: "x" + i + j, s: "방출되는 에너지는 " + L[i] + "가 " + L[j] + "의 " + z[0] + "배이다", v: z[1], w: "에너지는 질량 결손에 비례해(E = Δm × c²). " + D[i] + " ÷ " + D[j] + " = " + k + "배야. 빛의 속력을 제곱하는 건 질량에 곱하는 수라서 비율은 그대로야." }); }); } }
    var mx = Math.max.apply(null, D); if (D.filter(function (v) { return v === mx; }).length === 1) [0, 1, 2].forEach(function (i) { F.push({ k: "mx", s: "방출되는 에너지가 가장 많은 것은 " + L[i] + "이다", v: D[i] === mx, w: "질량 결손: " + D.map(function (v, z) { return L[z] + " " + v; }).join(", ") + ". 결손이 가장 큰 쪽이 에너지도 가장 많아." }); });
    [["보존된다", false], ["보존되지 않는다", true]].forEach(function (z) { F.push({ k: "cons", s: "세 반응 모두 반응 전과 후의 질량 합이 " + z[0], v: z[1], w: "핵반응에서는 줄어든 질량만큼 에너지가 나오므로 질량 합이 보존되지 않아." }); });
    return F; };
  H.hFus = function (R, p) { if (p !== "1-5") return null; for (var t = 0; t < 40; t++) { var rs = [0, 1, 2].map(function () { var b = rint(R, 40, 400, 2), d = pick(R, [1, 2, 3, 4, 6, 8]); return { b: b, a: b - d }; });
      if (uniq(rs.map(function (r) { return r.b - r.a; })).length < 2) continue;
      var m = { r: rs }, x = hBog(R, p, "hFus", "표는 핵반응 (가)~(다)에서 반응 전과 반응 후 입자들의 질량 합(상댓값)을 나타낸 것이다.", HM.hFus(m), 4, m, ["massdef", "emc2", "fusion"]); if (!x) continue;
      x.tb = [["반응", "반응 전 질량 합", "반응 후 질량 합"]].concat(rs.map(function (r, i) { return [HL[i], String(r.b), String(r.a)]; })); LASTFAM = "h:fus"; return x; } return null; };
  /* 12. 태양 내부 층 판별(1-5): 중심으로부터 거리만 주고 (가)~(다) = 중심핵·복사층·대류층 */
  var SUNL = { core: { n: "중심핵", lo: 0.05, hi: 0.2, how: "수소 핵융합 반응이 일어난다" }, radzone: { n: "복사층", lo: 0.3, hi: 0.65, how: "에너지가 복사로 전달된다" }, convzone: { n: "대류층", lo: 0.75, hi: 0.95, how: "물질이 오르내리는 대류로 에너지가 전달된다" } };
  HM.hSunL = function (m) { var F = [], L = HL, ks = ["core", "radzone", "convzone"], who = function (k) { return m.s.indexOf(k); };
    m.s.forEach(function (k, i) { var why = L[i] + "는 중심으로부터 거리가 " + m.d[i] + "인 곳이라 " + yaF(SUNL[k].n) + ".";
      ks.forEach(function (k2) { F.push({ k: "id" + i, s: L[i] + "는 " + SUNL[k2].n + "이다", v: k2 === k, w: L[i] + "는 " + yaF(SUNL[k].n) + ". 중심에서 가까운 순서는 중심핵 → 복사층 → 대류층이고, 거리는 " + m.s.map(function (q, z) { return L[z] + " " + m.d[z]; }).join(", ") + "." }); });
      ks.forEach(function (k2) { F.push({ k: "how" + k2, s: L[i] + "에서는 " + SUNL[k2].how, v: k2 === k, w: why + " " + SUNL[k].n + "에서는 " + SUNL[k].how + "." }); }); });
    var c = who("core"), r = who("radzone"), v = who("convzone");
    [[c, v, true], [v, c, false]].forEach(function (z) { F.push({ k: "tmp", s: "온도는 " + L[z[0]] + "가 " + L[z[1]] + "보다 높다", v: z[2], w: "태양은 중심으로 갈수록 온도가 높아. 중심핵(" + L[c] + ")이 가장 뜨겁고 대류층(" + L[v] + ")이 가장 바깥이야." }); });
    [[c, true], [r, false], [v, false]].forEach(function (z) { F.push({ k: "he", s: "헬륨 원자핵이 만들어지는 곳은 " + L[z[0]] + "이다", v: z[1], w: "수소 원자핵이 융합해 헬륨 원자핵이 되는 곳은 중심핵(" + L[c] + ")이야." }); });
    [["먼저", true], ["나중에", false]].forEach(function (z) { F.push({ k: "ord", s: "중심핵에서 만든 에너지는 " + L[v] + "보다 " + L[r] + "를 " + z[0] + " 지난다", v: z[1], w: "에너지는 중심핵 → 복사층(" + L[r] + ") → 대류층(" + L[v] + ") → 표면 순서로 나와." }); });
    return F; };
  H.hSunL = function (R, p) { if (p !== "1-5") return null; var s = shuf(R, ["core", "radzone", "convzone"]), d = s.map(function (k) { return Math.round((SUNL[k].lo + R() * (SUNL[k].hi - SUNL[k].lo)) * 20) / 20; });
    var m = { s: s, d: d }, x = hBog(R, p, "hSunL", "표는 태양 내부의 세 층 (가)~(다)가 있는 대략적인 위치를 태양 중심으로부터의 거리로 나타낸 것이다. (태양 반지름 = 1) (가)~(다)는 중심핵, 복사층, 대류층을 순서 없이 나타낸 것이다.", HM.hSunL(m), 4, m, ["core", "radzone", "convzone", "fusion"]); if (!x) return null;
    x.tb = [["층", "중심으로부터 거리"]].concat(s.map(function (k, i) { return [HL[i], String(d[i])]; })); LASTFAM = "h:sunl"; return x; };
  /* 13. 녹일 때 온도 변화(3-5): 물 100 g에 A~C를 녹인 뒤 온도 → 열 출입 방향·크기·이용 */
  HM.hDis = function (m) { var F = [], N = ["A", "B", "C"], dT = m.r.map(function (r) { return r.t1 - r.t0; });
    m.r.forEach(function (r, i) { var ex = dT[i] > 0, why = N[i] + "를 녹인 물의 온도가 " + r.t0 + " ℃에서 " + r.t1 + " ℃로 " + (ex ? "올라갔으니 녹을 때 열을 방출해." : "내려갔으니 녹을 때 주위의 열을 흡수해.");
      [["방출한다", ex], ["흡수한다", !ex]].forEach(function (z) { F.push({ k: "dir" + i, s: N[i] + "가 물에 녹을 때 주위로 열을 " + z[0], v: z[1], w: why }); });
      F.push({ k: "use" + i, s: N[i] + "는 냉찜질 팩을 만드는 데 이용하기에 알맞다", v: !ex, w: why + " 냉찜질 팩에는 녹을 때 열을 흡수하는 물질이 알맞아." });
      F.push({ k: "use" + i, s: N[i] + "는 발열 팩을 만드는 데 이용하기에 알맞다", v: ex, w: why + " 발열 팩에는 녹을 때 열을 방출하는 물질이 알맞아." });
      F.push({ k: "tc" + i, s: N[i] + "를 녹인 비커의 바깥을 만지면 처음보다 " + (ex ? "따뜻하게" : "차갑게") + " 느껴진다", v: true, w: why });
      F.push({ k: "tc" + i, s: N[i] + "를 녹인 비커의 바깥을 만지면 처음보다 " + (ex ? "차갑게" : "따뜻하게") + " 느껴진다", v: false, w: why }); });
    for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) { var a = Math.abs(dT[i]), b = Math.abs(dT[j]);
      if (a !== b) F.push({ k: "q" + i + j, s: "물이 얻거나 잃은 열의 양은 " + N[i] + "를 녹일 때가 " + N[j] + "를 녹일 때보다 많다", v: a > b, w: "물의 양(100 g)이 같으니 온도 변화가 클수록 출입한 열이 많아. 온도 변화 " + N[i] + " " + a + " ℃, " + N[j] + " " + b + " ℃." });
      F.push({ k: "s" + i + j, s: N[i] + "와 " + N[j] + "는 물에 녹을 때 열이 출입하는 방향이 같다", v: (dT[i] > 0) === (dT[j] > 0), w: N[i] + "는 녹일 때 온도가 " + (dT[i] > 0 ? "올라" : "내려") + "가고 " + N[j] + ((dT[i] > 0) === (dT[j] > 0) ? "도 " : "는 ") + (dT[j] > 0 ? "올라" : "내려") + "가." }); }
    return F; };
  H.hDis = function (R, p) { if (p !== "3-5") return null; for (var t = 0; t < 40; t++) { var sg = shuf(R, [1, -1, pick(R, [1, -1])]), rs = sg.map(function (g) { var t0 = rint(R, 18, 25), d = rint(R, 2, 14); return { t0: t0, t1: t0 + g * d }; });
      if (uniq(rs.map(function (r) { return Math.abs(r.t1 - r.t0); })).length < 3) continue;
      var m = { r: rs }, x = hBog(R, p, "hDis", "표는 물 100 g이 든 비커 세 개에 고체 A~C를 각각 같은 질량씩 녹이면서 잰 처음 온도와 가장 많이 변했을 때의 온도이다.", HM.hDis(m), 4, m, ["exo", "endo"]); if (!x) continue;
      x.tb = [["물질", "처음 온도(℃)", "녹인 뒤 온도(℃)"]].concat(rs.map(function (r, i) { return [["A", "B", "C"][i], String(r.t0), String(r.t1)]; })); LASTFAM = "h:dis"; return x; } return null; };
  /* 14. 반응물·생성물 에너지(3-5): (가)~(다) 에너지(상댓값) → 발열·흡열, 출입 에너지 크기 */
  HM.hEdg = function (m) { var F = [], L = HL, d = m.r.map(function (r) { return r.p - r.r; });
    m.r.forEach(function (r, i) { var ex = d[i] < 0, why = L[i] + "는 생성물(" + r.p + ")이 반응물(" + r.r + ")보다 에너지가 " + (ex ? "작아 차이 " + (-d[i]) + "만큼 열을 방출해." : "커서 차이 " + d[i] + "만큼 열을 흡수해.");
      [["발열 반응", ex], ["흡열 반응", !ex]].forEach(function (z) { F.push({ k: "k" + i, s: L[i] + "는 " + cop(z[0]), v: z[1], w: why }); });
      [["올라간다", ex], ["내려간다", !ex]].forEach(function (z) { F.push({ k: "t" + i, s: L[i] + "가 일어나면 주위의 온도가 " + z[0], v: z[1], w: why }); });
      [[Math.abs(d[i]), true], [r.p, false], [Math.abs(d[i]) * 2, false]].forEach(function (z) { if (!z[1] && z[0] === Math.abs(d[i])) return; F.push({ k: "e" + i, s: L[i] + "에서 출입하는 열에너지는 " + z[0] + "이다", v: z[1], w: "출입하는 에너지 = 생성물과 반응물의 에너지 차이 → |" + r.p + " − " + r.r + "| = " + Math.abs(d[i]) + "." }); }); });
    for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) { var a = Math.abs(d[i]), b = Math.abs(d[j]); if (a !== b) F.push({ k: "c" + i + j, s: "출입하는 열에너지의 크기는 " + L[i] + "가 " + L[j] + "보다 크다", v: a > b, w: "에너지 차이: " + L[i] + " " + a + ", " + L[j] + " " + b + "." }); }
    return F; };
  H.hEdg = function (R, p) { if (p !== "3-5") return null; for (var t = 0; t < 40; t++) { var sg = shuf(R, [1, -1, pick(R, [1, -1])]), rs = sg.map(function (g) { var a = rint(R, 20, 90, 5), dd = rint(R, 10, 50, 5); return g > 0 ? { r: a, p: a + dd } : { r: a + dd, p: a }; });
      if (uniq(rs.map(function (r) { return Math.abs(r.p - r.r); })).length < 3) continue;
      var m = { r: rs }, x = hBog(R, p, "hEdg", "표는 화학 반응 (가)~(다)에서 반응물과 생성물이 가진 에너지(상댓값)를 나타낸 것이다.", HM.hEdg(m), 4, m, ["exo", "endo", "chemch"]); if (!x) continue;
      x.tb = [["반응", "반응물의 에너지", "생성물의 에너지"]].concat(rs.map(function (r, i) { return [HL[i], String(r.r), String(r.p)]; })); LASTFAM = "h:edg"; return x; } return null; };
  /* ---------- 2.17.1.t12 신고 111~118: 1-3 자료 해석·도식 문제 다양화 (손으로 짠 문장 + 매번 새 수치) ---------- */
  /* 15. 열수지 그림 ㄱㄴㄷㄹ: 세 층 수지가 맞는 값, 한 칸은 (가) */
  HM.hBud = function (m) { var v = m.v, F = [], h = m.h, hv = v[h], nm = { S: "지표가 흡수하는 태양 복사 에너지", Ua: "대기가 우주로 내보내는 에너지", Ga: "지표가 대기로 내보내는 복사 에너지", D: "대기가 지표로 내보내는 에너지" };
    [[hv, true], [hv + 4, false], [hv - 6, false]].forEach(function (z) { F.push({ k: "h", s: "(가)는 " + z[0] + "이다", v: z[1], w: "(가)는 " + nm[h] + "야. " + BUDE[h](v).replace(/㉠/g, "(가)") }); });
    [[v.Us + v.Ua, true], [v.Ua, false]].forEach(function (z) { F.push({ k: "out", s: "지구가 우주로 내보내는 지구 복사 에너지는 " + z[0] + "이다", v: z[1], w: "지표에서 바로 나가는 " + v.Us + "와 대기에서 나가는 " + v.Ua + "를 합쳐 " + (v.Us + v.Ua) + "야. 흡수한 " + (100 - v.r) + "과 같아서 복사 평형이야." }); });
    [[v.A + v.Ga + v.L, true], [v.A + v.Ga, false]].forEach(function (z) { F.push({ k: "atm", s: "대기가 흡수하는 에너지의 합은 " + z[0] + "이다", v: z[1], w: "대기는 태양 복사 " + v.A + ", 지표 복사 " + v.Ga + ", 전도·대류·숨은열 " + v.L + "을 받아 모두 " + (v.A + v.Ga + v.L) + "이야." }); });
    [["많다", v.D > v.S], ["적다", v.D < v.S]].forEach(function (z) { F.push({ k: "ds", s: "지표가 대기에서 받는 에너지는 태양에서 직접 받는 에너지보다 " + z[0], v: z[1], w: "대기에서 " + v.D + ", 태양에서 직접 " + v.S + "을 받아. 온실 효과 때문에 대기에서 오는 양이 더 커." }); });
    [["늘어난다", true], ["줄어든다", false]].forEach(function (z) { F.push({ k: "ghg", s: "대기 중 온실 기체가 많아지면 대기가 지표로 내보내는 에너지가 " + z[0], v: z[1], w: "온실 기체가 지표 복사를 더 많이 흡수해 다시 지표로 내보내니까 늘어나." }); });
    [[v.r, true], [v.r + 10, false]].forEach(function (z) { F.push({ k: "alb", s: "지구의 반사율은 " + z[0] + " %이다", v: z[1], w: "들어온 100 중 " + v.r + "이 반사되니 반사율은 " + v.r + " %야." }); });
    [["같다", true], ["다르다", false]].forEach(function (z) { F.push({ k: "bal", s: "지표가 얻는 에너지의 합과 잃는 에너지의 합은 " + z[0], v: z[1], w: "복사 평형이라 지표도 얻는 양(" + (v.S + v.D) + ")과 잃는 양(" + (v.Us + v.Ga + v.L) + ")이 같아." }); });
    return F; };
  H.hBud = function (R, p) { if (p !== "1-3") return null; var v = budV(R), h = pick(R, ["S", "Ua", "Ga", "D"]), m = { v: v, h: h };
    var x = hBog(R, p, "hBud", "그림은 지구의 열수지를 나타낸 것이다. 들어오는 태양 복사 에너지를 100으로 하고, 지구는 복사 평형 상태이다.", HM.hBud(m), 4, m, ["heatbud", "radeq", "greenhouse"]); if (!x) return null;
    x._hd = { k: "heatbud", v: v, ask: h, lab: "(가)" }; LASTFAM = "h:bud"; return x; };
  /* 16. 온실 효과 상자 실험: (가)·(나) 상자 = 공기·이산화 탄소 중 하나, 시간별 온도 → 무엇을 알 수 있나·정체·통제 변인 */
  HM.hBox = function (m) { var F = [], L = ["(가)", "(나)"], c = m.c, a = 1 - c, T = m.T, d = [T[0][3] - T[0][0], T[1][3] - T[1][0]];
    [0, 1].forEach(function (i) { [["이산화 탄소", i === c], ["공기", i !== c]].forEach(function (z) { F.push({ k: "id" + i, s: L[i] + " 상자에는 " + z[0] + "가 들어 있다", v: z[1], w: "15분 동안 " + L[c] + "는 " + d[c] + " ℃, " + L[a] + "는 " + d[a] + " ℃ 올랐어. 적외선을 잘 흡수하는 이산화 탄소가 든 쪽이 더 많이 올라." }); }); });
    [["크다", d[0] > d[1]], ["작다", d[0] < d[1]]].forEach(function (z) { F.push({ k: "dt", s: "15분 동안 온도 변화는 (가)가 (나)보다 " + z[0], v: z[1], w: "(가) " + T[0][0] + " → " + T[0][3] + " ℃(" + d[0] + " ℃), (나) " + T[1][0] + " → " + T[1][3] + " ℃(" + d[1] + " ℃)." }); });
    var g = T[c][3] - T[a][3]; [[g, true], [g + 2, false]].forEach(function (z) { F.push({ k: "gap", s: "15분일 때 두 상자의 온도 차는 " + z[0] + " ℃이다", v: z[1], w: T[c][3] + " − " + T[a][3] + " = " + g + " ℃." }); });
    [["태양", true], ["지표", false]].forEach(function (z) { F.push({ k: "lamp", s: "이 실험에서 전등은 " + z[0] + " 역할을 한다", v: z[1], w: "전등이 비추는 빛 에너지가 태양 복사 에너지를 대신해." }); });
    [["같게", true], ["다르게", false]].forEach(function (z) { F.push({ k: "ctl", s: "두 상자의 크기와 전등까지의 거리는 " + z[0] + " 해야 한다", v: z[1], w: "상자 속 기체만 다르게 하고 나머지 조건은 모두 같게 해야 기체의 영향만 알 수 있어(통제 변인)." }); });
    [["이산화 탄소가 많으면 기온이 더 많이 올라간다는", true], ["기체의 종류와 관계없이 온도 변화가 같다는", false]].forEach(function (z) { F.push({ k: "con", s: "이 실험으로 " + z[0] + " 것을 알 수 있다", v: z[1], w: "기체만 다르게 한 두 상자의 온도 변화가 달랐으니 기체가 온도 변화에 영향을 준다는 걸 알 수 있어." }); });
    return F; };
  H.hBox = function (R, p) { if (p !== "1-3") return null; var c = Math.floor(R() * 2), t0 = rint(R, 18, 24), T = [[], []];
    [0, 1].forEach(function (i) { var s = i === c ? rint(R, 6, 9) : rint(R, 3, 5); T[i] = [t0, t0 + s, t0 + Math.round(s * 1.7), t0 + Math.round(s * 2.2)]; }); if (T[0][3] === T[1][3]) return null;
    var m = { c: c, T: T }, x = hBog(R, p, "hBox", "투명한 상자 (가)와 (나)에 공기와 이산화 탄소를 하나씩 채우고 같은 전등을 비추며 상자 속 온도를 잰 것이다.", HM.hBox(m), 4, m, ["greenhouse", "co2", "ghg"]); if (!x) return null;
    x.tb = [["시간(분)", "0", "5", "10", "15"], ["(가) 온도(℃)"].concat(T[0].map(String)), ["(나) 온도(℃)"].concat(T[1].map(String))]; LASTFAM = "h:box"; return x; };
  /* 17. 이산화 탄소 농도 그래프 + 기온 편차 표: 경향 읽기·계산·지나친 단정 거르기 */
  HM.hCo2 = function (m) { var F = [], y = m.y, c = m.c, t = m.t, n = y.length, i0 = m.i, j0 = m.j;
    var d1 = c[i0 + 1] - c[i0], d2 = c[j0 + 1] - c[j0];
    if (d1 !== d2) [["많다", d1 > d2], ["적다", d1 < d2]].forEach(function (z) { F.push({ k: "inc", s: y[i0] + "~" + y[i0 + 1] + "년의 이산화 탄소 농도 증가량은 " + y[j0] + "~" + y[j0 + 1] + "년보다 " + z[0], v: z[1], w: y[i0] + "~" + y[i0 + 1] + "년 " + d1 + " ppm, " + y[j0] + "~" + y[j0 + 1] + "년 " + d2 + " ppm 늘었어." }); });
    var k = -1; for (var q = 0; q < n; q++) if (t[q] >= 0.5) { k = q; break; }
    if (k > 0) [[y[k], true], [y[k - 1], false]].forEach(function (z) { F.push({ k: "t5", s: "표에서 기온 편차가 처음으로 0.5 ℃ 이상이 된 해는 " + z[0] + "년이다", v: z[1], w: "기온 편차: " + y.map(function (a, b) { return a + "년 " + t[b]; }).join(", ") + "." }); });
    [["대체로 함께 커졌다", true], ["서로 반대로 변했다", false]].forEach(function (z) { F.push({ k: "tr", s: "이산화 탄소 농도와 기온 편차는 " + z[0], v: z[1], w: "두 값 모두 시간이 지날수록 대체로 커지는 경향이야." }); });
    F.push({ k: "cs", s: "이 자료만으로 기온 상승이 모두 이산화 탄소 때문이라고 단정할 수 있다", v: false, w: "두 값이 같이 커진다는 건 경향일 뿐이야. 다른 원인도 함께 따져야 해서 '모두 이산화 탄소 때문'이라고 단정할 순 없어." });
    var a = 0; for (q = 0; q < n; q++) if (c[q] > 400) { a = y[q]; break; }
    if (a) [[a, true], [y[y.indexOf(a) - 1], false]].forEach(function (z) { F.push({ k: "c4", s: "그래프에서 이산화 탄소 농도가 처음으로 400 ppm을 넘은 해는 " + z[0] + "년이다", v: z[1], w: "농도: " + y.map(function (aa, b) { return aa + "년 " + c[b]; }).join(", ") + "." }); });
    return F; };
  H.hCo2 = function (R, p) { if (p !== "1-3") return null; var y = [1960, 1970, 1980, 1990, 2000, 2010, 2020], c = [], t = [], cv = rint(R, 314, 320), tv = -0.1 + 0.1 * Math.floor(R() * 2);
    for (var q = 0; q < y.length; q++) { c.push(cv); t.push(Math.round(tv * 10) / 10); cv += rint(R, 9, 24); tv += 0.1 * rint(R, 0, 3); }
    if (c[c.length - 1] <= 400) c[c.length - 1] = 401 + rint(R, 0, 20); var i = rint(R, 0, 2), j = rint(R, 3, 5), m = { y: y, c: c, t: t, i: i, j: j };
    var x = hBog(R, p, "hCo2", "그래프는 대기 중 이산화 탄소 농도를, 표는 같은 해의 지구 평균 기온 편차(평년보다 높은 정도)를 나타낸 것이다.", HM.hCo2(m), 4, m, ["co2", "warming"]); if (!x) return null;
    x.svg = { xs: y.map(String), lines: { "이산화 탄소 농도": c }, x: "연도", y: "농도(ppm)" }; x.tb = [["연도", "기온 편차(℃)"]].concat(y.map(function (a, b) { return [String(a), String(t[b])]; })); LASTFAM = "h:co2"; return x; };
  /* 18. 흐름 도식 빈칸 (가)~(다) 짝 고르기(신고 112·118: 되풀이 과정은 앞뒤·원인 대신 도식 채우기). 같은 줄(나란한 원인) 칸은 서로 바꿔도 맞을 수 있어 한 줄에 하나만 */
  function dgClean(t) { return String(t).replace(/·\n/g, "·").replace(/\n/g, " ").replace(/\s+/g, " ").trim(); }
  function dgPickBlank(R, g, n) { var rows = {}, cand = shuf(R, g.n.map(function (z, i) { return i; }).filter(function (i) { var t = dgClean(g.n[i][3]); return t.length >= 4 && t.length <= 26 && !/=|→/.test(t); })), out = [];
    cand.forEach(function (i) { if (out.length < n && !rows[g.n[i][0]]) { rows[g.n[i][0]] = 1; out.push(i); } }); return out.length === n ? out.sort(function (a, b) { return g.n[a][0] - g.n[b][0] || g.n[a][1] - g.n[b][1]; }) : null; }
  function dgMask(g, bl, labs) { var n = g.n.map(function (z, i) { var k = bl.indexOf(i); return k >= 0 ? [z[0], z[1], z[2], labs[k], []] : z.slice(); }); return { t: g.t, n: n, e: g.e, hl: bl, q: 1 }; }
  H.hDg = function (R, p) { var gs = Object.keys(KB.DG).map(function (k) { return KB.DG[k]; }).filter(function (g) { return g.p === p; }); if (!gs.length) return null; var g = pick(R, gs), bl = dgPickBlank(R, g, 3); if (!bl) return null;
    var ans = bl.map(function (i) { return dgClean(g.n[i][3]); }), good = ans.join(" / "), alts = [[1, 0, 2], [0, 2, 1], [2, 1, 0], [1, 2, 0], [2, 0, 1]].map(function (o) { return o.map(function (k) { return ans[k]; }).join(" / "); });
    var ds = shuf(R, alts).slice(0, 4), x = mk("mcq", p, "hDg"); x.q = "도식의 (가)~(다)에 들어갈 내용을 순서대로 바르게 짝지은 것은?"; setMcq(x, R, good, ds); x.dg = dgMask(g, bl, ["(가)", "(나)", "(다)"]);
    x._kc = [].concat.apply([], bl.map(function (i) { return g.n[i][4] || []; })); x._own = 1; x.e = "(가) " + ans[0] + " · (나) " + ans[1] + " · (다) " + ans[2] + " — 화살표를 따라 원인 → 과정 → 결과 순서로 읽어 봐."; x.steps = 4; x._truth = { dg: [g.id, bl] }; LASTFAM = "h:dg:" + g.id; return x; };
  /* 도식 한 칸 채우기(보통 난이도): 다른 도식의 칸을 오답으로 */
  B.dgFill = function (R, p, W) { var gs = Object.keys(KB.DG).map(function (k) { return KB.DG[k]; }).filter(function (g) { return g.p === p; }); if (!gs.length) return null; var g = pick(R, gs), bl = dgPickBlank(R, g, 1); if (!bl) return null;
    var ans = dgClean(g.n[bl[0]][3]), mine = g.n.map(function (z) { return nz(dgClean(z[3])); }), pool = [];
    Object.keys(KB.DG).forEach(function (k) { var o = KB.DG[k]; if (o === g) return; o.n.forEach(function (z) { var t = dgClean(z[3]); if (t.length >= 4 && t.length <= 26 && !/=|→/.test(t) && mine.indexOf(nz(t)) < 0) pool.push({ t: t, s: sec(o.p) === sec(p) ? 0 : 1 }); }); });
    pool = shuf(R, pool).sort(function (a, b) { return a.s - b.s; }); var ds = uniq(pool.map(function (z) { return z.t; })).slice(0, 3); if (ds.length < 3) return null;
    var x = mk("mcq", p, "dgFill"); x.q = "도식의 (가)에 들어갈 알맞은 내용은?"; setMcq(x, R, ans, ds); x.dg = dgMask(g, bl, ["(가)"]); x._kc = (g.n[bl[0]][4] || []).slice(); x._own = 1; x.fam = "x:dgFill:" + g.id; x.e = "(가)는 '" + ans + "'야. 앞뒤 칸과 화살표를 이어 읽으면 흐름이 맞아."; x.steps = 2; return x; };
  /* ---------- 2.17.2.t4 한국사 시기 판단(KB.Y가 있을 때만): 사건 4개의 앞뒤·기준 연도 ㄱㄴㄷㄹ / 두 사건 사이에 있었던 일 ---------- */
  var YK = /^(사건|운동|전투|피해|문서|법령|조약|회의|개헌|선거|정책)$/;
  function yEv(p) { if (!KB.Y) return []; var s = sec(p); return KB.C.filter(function (c) { var y = KB.Y[c[0]]; return y && sec(c[3]) === s && YK.test(c[2]) && c[3] <= p; }).map(function (c) { return c[0]; }); }
  function yI(id) { return Math.floor(KB.Y[id]); }
  function qn(id) { return "'" + CI[id].n + "'"; }
  var YAN = { "1": [1919, 1926, 1931, 1937, 1941], "2": [1948, 1950, 1953, 1960, 1961, 1972, 1979, 1980, 1987], "3": [1991, 1993, 1997, 2000, 2007, 2017] };
  HM.hYr = function (m) { var F = [], ids = m.ids; ids.forEach(function (a) { ids.forEach(function (b) { if (a === b || yI(a) === yI(b)) return; var v = yI(a) < yI(b), k = [a, b].sort().join("|");
      F.push({ k: k, s: qn(a) + (batchim(CI[a].n) ? "은" : "는") + " " + qn(b) + "보다 앞선 일이다.", v: v, w: CI[a].n + " " + yI(a) + "년, " + CI[b].n + " " + yI(b) + "년이야." }); }); });
    (YAN[sec(CI[ids[0]].p)] || []).forEach(function (Y0) { ids.forEach(function (a) { if (yI(a) === Y0) return; var v = yI(a) > Y0;
      F.push({ k: "an|" + a, s: qn(a) + (batchim(CI[a].n) ? "은" : "는") + " " + Y0 + "년보다 뒤의 일이다.", v: v, w: CI[a].n + "은(는) " + yI(a) + "년의 일이야." }); }); });
    return F; };
  H.hYr = function (R, p) { if (!KB.Y) return null; var pool = yEv(p), mine = pool.filter(function (id) { return CI[id].p === p; }); if (mine.length < 2 || pool.length < 4) return null;
    for (var t = 0; t < 20; t++) { var ids = shuf(R, mine).slice(0, 2); shuf(R, pool).forEach(function (id) { if (ids.length < 4 && ids.indexOf(id) < 0 && ids.every(function (q) { return !confus(q, id) && !confus(id, q); })) ids.push(id); }); if (ids.length < 4) continue;
      var ys = ids.map(yI); if (uniq(ys.map(String)).length < 3) continue; var prm = { ids: ids }, x = hBog(R, p, "hYr", "다음 사건들의 시기에 대한 설명으로", HM.hYr(prm), 4, prm, ids); if (x) { LASTFAM = "h:yr:" + ids.slice().sort().join(","); x.e = ids.map(function (id) { return CI[id].n + "(" + yI(id) + ")"; }).join(" · ") + " — " + x.e; return x; } }
    return null; };
  H.hBet = function (R, p) { if (!KB.Y) return null; var pool = yEv(p); if (pool.length < 6) return null;
    for (var t = 0; t < 30; t++) { var a = pick(R, pool), b = pick(R, pool), ya = yI(a), yb = yI(b); if (yb - ya < 3) continue;
      var mid = pool.filter(function (q) { return yI(q) > ya && yI(q) < yb && CI[q].p === p; }), out = pool.filter(function (q) { return (yI(q) < ya || yI(q) > yb) && q !== a && q !== b; }); if (!mid.length || out.length < 3) continue;
      var ans = pick(R, mid), ds = shuf(R, out).sort(function (u, v) { var du = Math.min(Math.abs(yI(u) - ya), Math.abs(yI(u) - yb)), dv = Math.min(Math.abs(yI(v) - ya), Math.abs(yI(v) - yb)); return du - dv; }).filter(function (q) { return !confus(q, ans) && !confus(ans, q); }).slice(0, 3); if (ds.length < 3) continue;
      var x = mk("mcq", p, "hBet"); LASTFAM = "h:bet:" + a + ":" + b; x.q = qn(a) + "(" + ya + "년)부터 " + qn(b) + "(" + yb + "년)까지, 그 사이에 있었던 일은?"; x.tlv = [[ya, CI[a].n], [yb, CI[b].n]]; setMcq(x, R, CI[ans].n, ds.map(function (q) { return CI[q].n; }));
      x._kc = [ans]; x._imp = [ans]; x._kn = ds.concat([a, b]); x._truth = { bet: [a, b, ans] }; x.e = CI[ans].n + "은(는) " + yI(ans) + "년. 다른 보기: " + ds.map(function (q) { return CI[q].n + " " + yI(q); }).join(", "); x.ed = [CI[ans].n + " " + yI(ans) + "년 → " + ya + "~" + yb + "년 사이"].concat(ds.map(function (q) { return CI[q].n + " " + yI(q) + "년 → 범위 밖"; })); x.steps = 4; return x; }
    return null; };
  var HW = { hVar: 2, hRes: 2, hMid: 1.5, hBogi: 3, hPick: 1, hNeut2: 1, hEff2: 1, hCombo: 2, hSeqNeg: 1.5, hIon: 6, hIdent: 3, hEl: 6, hInd: 6, hStr: 6, hFl: 5, hFw: 6, hPy: 6, hLs: 6, hEn: 5, hFus: 6, hSunL: 5, hDis: 6, hEdg: 5, hBud: 5, hBox: 5, hCo2: 5, hDg: 2 }; if (KB.HIST) { HW.hYr = 4; HW.hBet = 3; }
  function makeHard(p, seed) { var R = rng(seed), names = Object.keys(HW);
    for (var tries = 0; tries < 30; tries++) { var tot = 0; names.forEach(function (n) { tot += HW[n]; }); var r = R() * tot, i; for (i = 0; i < names.length; i++) { r -= HW[names[i]]; if (r <= 0) break; } var k = names[Math.min(i, names.length - 1)];
      LASTFAM = null; var x = H[k](R, p); if (!x) continue; finalize(x); x.fam = LASTFAM || x.fam; x.hard = 1; if (easy(x).length || audit(x).length) continue; x.seed = seed; return x; }
    return null; }
  /* ---------- 2.17.2.t7 문제 유형 더하기: 단서 추론·원인 결과 짝·연도 짝·가장 먼저/나중·연대 나누기 ---------- */
  function fClue(id) { var n = CI[id].n; return KB.F.filter(function (f) { return f[3].indexOf(id) >= 0; }).map(function (f) { return f[1].replace(/\[\[|\]\]/g, ""); }).filter(function (t) { return t.indexOf(n) >= 0 && t.split(n).length === 2; }).map(function (t) { var JM = { "를": "을", "가": "이", "는": "은", "와": "과", "로": "으로", "를 ": "을 " }; return t.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(을|를|이|가|은|는|과|와|으로|로)?"), function (m0, j) { return "이것" + (j ? (JM[j] || j) : ""); }).replace(/이것라고/g, "이것이라고").replace(/이것라는/g, "이것이라는"); }); }
  B.clue = function (R, p, W) { var ids = partC(p).filter(function (id) { return fClue(id).length && distractC(R, id, 3).length >= 3; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3); if (ds.length < 3) return null;
    var rows = [], fc = shuf(R, fClue(id)); if (KB.Y && KB.Y[id]) rows.push(["시기", Math.floor(KB.Y[id]) + "년 무렵"]); rows.push(["단서", fc[0]]); if (fc[1]) rows.push(["단서", fc[1]]);
    var bad = ds.some(function (d) { return rows.some(function (r) { return r[1].indexOf(CI[d].n) >= 0; }); }); if (bad) return null;
    var x = mk("mcq", p, "clue"); x.q = "다음 단서가 모두 가리키는 것은?"; x.tb = [["구분", "내용"]].concat(rows); setMcq(x, R, CI[id].n, ds.map(function (d) { return CI[d].n; }));
    x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds; x.e = CI[id].n + ": " + CI[id].d + "."; return x; };
  B.causeMatch = function (R, p, W) { var ch = KB.S.filter(function (s) { return sec(s.p) === sec(p) && s.c && !s.cyc && s.it.length >= 3; }); if (ch.length < 3) return null;
    var pk = shuf(R, ch).slice(0, 4), pairs = [], seen = {}; pk.forEach(function (S) { var i = Math.floor(R() * (S.it.length - 1)), a = S.it[i], b = S.it[i + 1]; if (seen[nz(a)] || seen[nz(b)]) return; seen[nz(a)] = seen[nz(b)] = 1; pairs.push([a, b, S]); });
    if (pairs.length < 3 || !pairs.some(function (q) { return q[2].p === p; })) return null;
    LASTFAM = "cm:" + p; var x = mk("match", p, "causeMatch"); x.q = "앞의 일과 그 뒤에 이어진 일을 짝지어 봐."; x.pairs = pairs.map(function (q) { return [q[0], q[1]]; });
    x._kc = []; x._kn = [].concat.apply([], pairs.map(function (q) { return tagText(q[0]).concat(tagText(q[1])); })); x.e = pairs.map(function (q) { return q[0] + " → " + q[1]; }).join(" / "); return x; };
  function yPick(R, p, n, gap) { if (!KB.Y) return null; var pool = yEv(p); if (pool.length < n) return null; for (var t = 0; t < 12; t++) { var out = []; shuf(R, pool).forEach(function (id) { if (out.length < n && out.every(function (o) { return Math.abs(yI(o) - yI(id)) >= gap; })) out.push(id); }); if (out.length === n && out.some(function (id) { return CI[id].p === p; })) return out; } return null; }
  B.yrMatch = function (R, p) { var ids = yPick(R, p, 4, 2); if (!ids) return null; LASTFAM = "yr:" + p; var x = mk("match", p, "yrMatch"); x.q = "사건과 일어난 해를 짝지어 봐."; x.pairs = ids.map(function (id) { return [CI[id].n, yI(id) + "년"]; }); x._kc = []; x._kn = ids; x.e = ids.map(function (id) { return CI[id].n + " " + yI(id); }).join(" / "); return x; };
  B.yrEdge = function (R, p) { var ids = yPick(R, p, 4, 2); if (!ids) return null; var last = R() < 0.5, srt = ids.slice().sort(function (a, b) { return yI(a) - yI(b); }), ans = last ? srt[3] : srt[0];
    LASTFAM = "yr:" + p; var x = mk("mcq", p, "yrEdge"); x.q = "다음 중 가장 " + (last ? "나중에" : "먼저") + " 있었던 일은?"; setMcq(x, R, CI[ans].n, ids.filter(function (i) { return i !== ans; }).map(function (i) { return CI[i].n; }));
    x._kc = [ans]; x._kn = ids.filter(function (i) { return i !== ans; }); x._ans = ans; x.e = srt.map(function (id) { return CI[id].n + "(" + yI(id) + ")"; }).join(" → "); return x; };
  B.decDrag = function (R, p) { if (!KB.Y) return null; var pool = yEv(p), by = {}; pool.forEach(function (id) { var d = Math.floor(yI(id) / 10) * 10; if (yI(id) % 10 === 0) return; (by[d] = by[d] || []).push(id); });
    var ds = Object.keys(by).filter(function (d) { return by[d].length >= 2; }).map(Number).sort(); if (ds.length < 2) return null; var st = Math.floor(R() * (ds.length - 1)), pickD = ds.slice(st, st + (ds.length - st >= 3 && R() < 0.5 ? 3 : 2));
    var it = [], c = []; pickD.forEach(function (d, j) { shuf(R, by[d]).slice(0, 3).forEach(function (id) { it.push(id); c.push(j); }); }); if (!it.some(function (id) { return CI[id].p === p; })) return null;
    LASTFAM = "yr:" + p; var x = mk("drag", p, "decDrag"); x.q = "일어난 시기에 맞게 나누어 봐."; x.cat = pickD.map(function (d) { return d + "년대"; }); var ord = shuf(R, it.map(function (_, i) { return i; }));
    x.it = ord.map(function (i) { return CI[it[i]].n; }); x.c = ord.map(function (i) { return c[i]; }); x._truth = { dec: ord.map(function (i) { return it[i]; }) }; x._kc = []; x._kn = it; x.e = it.map(function (id) { return CI[id].n + " " + yI(id); }).join(" / "); return x; };
  /* ---------- 2.17.2.t11 지도 문제(희성: 지도로 직관적으로): KB.MAP[id]=[위도,경도] → 한반도/만주 지도에 (가)~(라) ---------- */
  var MBB = { kr: [124.4, 130.9, 34.3, 42.6], mc: [122.5, 131.5, 40.3, 46.5] };
  function mReg(id) { var c = KB.MAP && KB.MAP[id]; if (!c) return null; for (var k in MBB) { var b = MBB[k]; if (c[1] > b[0] + .15 && c[1] < b[1] - .15 && c[0] > b[2] + .1 && c[0] < b[3] - .1) return k; } return null; }
  function mDist(a, b) { var A = KB.MAP[a], Bq = KB.MAP[b]; return Math.abs(A[0] - Bq[0]) + Math.abs(A[1] - Bq[1]) * .8; }
  function mPool(p) { return Object.keys(KB.MAP || {}).filter(function (id) { return CI[id] && sec(CI[id].p) === sec(p) && mReg(id); }); }
  var MLB = ["(가)", "(나)", "(다)", "(라)"];
  B.mapPick = function (R, p, W) { var pool = mPool(p), mine = pool.filter(function (id) { return CI[id].p === p; }); if (!mine.length) return null;
    var ans = fpick(R, mine, function (i) { return "mp:" + i; }, W) || mine[0], reg = mReg(ans), out = [ans];
    shuf(R, pool).forEach(function (id) { if (out.length < 4 && mReg(id) === reg && out.every(function (o) { return mDist(o, id) >= .9; })) out.push(id); }); if (out.length < 3) return null;
    var lb = shuf(R, out.map(function (_, i) { return i; })), pts = out.map(function (id, i) { var c = KB.MAP[id]; return [c[0], c[1], MLB[lb[i]]]; });
    LASTFAM = "mp:" + ans; var x = mk("mcq", p, "mapPick"); x.q = "지도의 " + MLB[0] + "~" + MLB[out.length - 1] + " 중 「" + CI[ans].n + "」" + josa(CI[ans].n, "과").slice(CI[ans].n.length) + " 관련된 곳은?";
    x.map = { map: reg, pts: pts }; x.o = MLB.slice(0, out.length); x.a = lb[0]; x._kc = [ans]; x._kn = out.slice(1); x._ans = ans;
    x.e = out.map(function (id, i) { return MLB[lb[i]] + " " + CI[id].n; }).join(" / "); return x; };
  B.mapWhat = function (R, p, W) { var pool = mPool(p), mine = pool.filter(function (id) { return CI[id].p === p; }); if (!mine.length) return null;
    var ans = fpick(R, mine, function (i) { return "mp:" + i; }, W) || mine[0], reg = mReg(ans), ds = [];
    shuf(R, pool).forEach(function (id) { if (ds.length < 3 && id !== ans && mDist(ans, id) >= 1.0 && ds.every(function (d) { return mDist(d, id) >= .3; })) ds.push(id); }); if (ds.length < 3) return null;
    var c = KB.MAP[ans]; LASTFAM = "mp:" + ans; var x = mk("mcq", p, "mapWhat"); x.q = "지도의 (가)에서 있었던 일로 알맞은 것은?"; x.map = { map: reg, pts: [[c[0], c[1], "(가)"]] };
    setMcq(x, R, CI[ans].n, ds.map(function (d) { return CI[d].n; })); x._kc = [ans]; x._kn = ds; x._ans = ans; x._ds = ds; x.e = "(가) = " + CI[ans].n + ". " + CI[ans].d + "."; return x; };
  /* 장면 그림 보고 고르기(수능 사진 문항식, 2.17.2.t15) — 그림 = img/sc/<CK>_<id>.png */
  var IMGS = {}; (KB.IMG || []).forEach(function (id) { if (CI[id]) IMGS[id] = 1; });
  function imgSrc(id) { return "img/sc/" + (KB.CK || "sc") + "_" + id + ".png"; }
  B.scene = function (R, p, W) { var ids = partC(p).filter(function (id) { return IMGS[id] && distractC(R, id, 3).length >= 3; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3, { pref: W && W.pref }), x = mk("mcq", p, "scene");
    x.q = KB.HIST ? "그림과 가장 관련 깊은 것은?" : "그림이 나타내는 것으로 가장 알맞은 것은?"; x.img = imgSrc(id); setMcq(x, R, CI[id].n, ds.map(nm)); x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds;
    x.e = "그림은 「" + CI[id].n + "」 장면이야. " + CI[id].n + ": " + CI[id].d + "."; return x; };
  /* 그림 + 설명 고르기: 그림 속 개념의 설명으로 옳은 것 */
  B.sceneDef = function (R, p, W) { var ids = partC(p).filter(function (id) { return IMGS[id] && distractC(R, id, 3).length >= 3; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3), x = mk("mcq", p, "sceneDef");
    x.q = "그림이 나타내는 것에 대한 설명으로 옳은 것은?"; x.img = imgSrc(id); setMcq(x, R, CI[id].d, ds.map(function (d) { return CI[d].d; })); x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds;
    x.e = "그림은 「" + CI[id].n + "」이야. 다른 보기는 " + ds.map(function (d) { return CI[d].n; }).join("·") + "에 대한 설명이야."; return x; };
  /* 지질 시대 장면 A·B·C 순서(자료집 21번식) */
  var ERA = ["precam", "paleo", "meso", "ceno"].filter(function (id) { return IMGS[id]; });
  B.sceneEra = function (R, p, W) { if (ERA.length < 4 || !ERA.some(function (id) { return CI[id].p === p; })) return null;
    var three = shuf(R, ERA).slice(0, 3), lab = ["A", "B", "C"], x = mk("mcq", p, "sceneEra"); LASTFAM = "era";
    function str(a) { return a.map(function (id, k) { return lab[k] + " " + CI[id].n; }).join(" · "); }
    var ans = str(three), seen = {}, ds = []; seen[ans] = 1;
    for (var t = 0; t < 60 && ds.length < 3; t++) { var a = shuf(R, ERA).slice(0, 3), s = str(a); if (!seen[s]) { seen[s] = 1; ds.push(s); } }
    if (ds.length < 3) return null;
    x.q = "그림 A~C는 서로 다른 지질 시대의 모습이야. 각 그림에 알맞은 시대를 바르게 짝지은 것은?"; x.imgs = three.map(function (id, k) { return [imgSrc(id), lab[k]]; });
    setMcq(x, R, ans, ds); x._kc = three.slice(); x._kn = []; x._own = 1; x.e = ans + ". 오래된 순서는 " + ERA.map(function (id) { return CI[id].n; }).join(" → ") + "이야."; return x; };
  /* 대화 삽화(수능 한국사 최다 유형): 학생들이 말풍선으로 단서를 주고 (가)를 맞힘 */
  B.talk = function (R, p, W) { var ids = partC(p).filter(function (id) { return fClue(id).length && distractC(R, id, 3).length >= 3; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3); if (ds.length < 3) return null;
    var fc = shuf(R, fClue(id)).map(function (t) { return t.replace(/이것/g, "(가)").replace(/\(가\)(으로|은|을|과|이(?!다))/g, function (m, j) { return "(가)" + ({ "은": "는", "을": "를", "과": "와", "으로": "로", "이": "가" })[j]; }); }), lines = [];
    if (KB.Y && KB.Y[id]) lines.push("(가)는 " + Math.floor(KB.Y[id]) + "년 무렵의 일이야.");
    lines.push(fc[0] + (/[.!?]$/.test(fc[0]) ? "" : ".")); if (fc[1] && lines.length < 3) lines.push(fc[1] + (/[.!?]$/.test(fc[1]) ? "" : "."));
    if (lines.length < 2) { var w = String(CI[id].d).split(/\s+/); var dd0 = String(CI[id].d).replace(CI[id].n, "(가)"), lc = dd0.charCodeAt(dd0.length - 1); lines.push("뜻을 풀면 '" + dd0 + "'" + (lc >= 0xAC00 && lc <= 0xD7A3 && (lc - 0xAC00) % 28 ? "이야." : "야.")); }
    var bad = ds.some(function (d) { return lines.some(function (l) { return l.indexOf(CI[d].n) >= 0; }); }) || lines.some(function (l) { return l.indexOf(CI[id].n) >= 0; }); if (bad) return null;
    var who = shuf(R, [0, 1, 2, 3]), x = mk("mcq", p, "talk"); x.q = "대화의 (가)에 해당하는 것은?"; x.talk = lines.map(function (l, k) { return [who[k], l]; });
    setMcq(x, R, CI[id].n, ds.map(function (d) { return CI[d].n; })); x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds; x.e = "(가) = " + CI[id].n + ". " + CI[id].d + "."; return x; };
  /* 그림 + <보기> ㄱㄴㄷ(통합과학 장치·순환 그림 문항식): 그림 속 개념에 대한 옳은 설명 고르기 */
  B.sceneBogi = function (R, p, W) { var ids = partC(p).filter(function (id) { return IMGS[id] && fClue(id).length >= 1 && distractC(R, id, 3).length >= 2; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var ds = distractC(R, id, 3);
    var tr = shuf(R, fClue(id)).slice(0, 2).map(function (t) { return [t.replace(/이것라고/g, "이것이라고"), 1]; }), fa = [];
    function bc(s) { var ch = String(s).charCodeAt(String(s).length - 1); return ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 > 0; }
    ds.forEach(function (d) { var dd = String(CI[d].d).replace(/[.]$/, ""); if (/다$/.test(dd)) return; fa.push(["이것은 " + dd + (bc(dd) ? "이다" : "다") + ".", 0]); });
    var st = shuf(R, tr.concat(shuf(R, fa).slice(0, 4 - tr.length))).slice(0, 4); if (st.length < 3 || !st.some(function (s) { return s[1]; }) || st.every(function (s) { return s[1]; })) return null;
    var seen = {}; if (st.some(function (s) { var k = nz(s[0]); if (seen[k]) return 1; seen[k] = 1; return CI[id].n && s[0].indexOf(CI[id].n) >= 0; })) return null;
    var x = mk("bogi", p, "sceneBogi"); x.q = "그림이 나타내는 것('이것')에 대한 설명으로 옳은 것을 <보기>에서 모두 골라 봐."; x._sub = []; x.img = imgSrc(id); x.st = st.map(function (s) { return s[0].replace(/[.]?$/, "."); }); x.a = []; st.forEach(function (s, i) { if (s[1]) x.a.push(i); });
    x._kc = [id]; x._kn = ds; LASTFAM = "c:" + id; x.e = "그림은 「" + CI[id].n + "」이야. " + st.map(function (s, i) { return "ㄱㄴㄷㄹ".charAt(i) + " " + (s[1] ? "옳음" : "틀림"); }).join(", ") + ".";
    x.ed = st.map(function (s, i) { return "ㄱㄴㄷㄹ".charAt(i) + ". " + (s[1] ? "옳아. 「" + CI[id].n + "」에 대한 설명이야." : "틀려. 다른 개념에 대한 설명이야."); }); return x; };
  var W = { defMcq: 3, nameMcq: 3, defOx: 2, defMatch: 1, tab: 4, tabR: 3, tabOx: 3, tabCloze: 3, tabMatch: 2, order: 2, next: 2, drag: 2, klsMcq: 2, klsNeg: 1.5, klsOx: 1.5, fCloze: 3, fOx: 2.5, bogi: 2, calc: 2.5, tabSpot: 2.5, defCloze: 2, seqSlot: 2, prev: 1.5, tabSlot: 2, dataEff: 1.5, dataNeut: 1.5, dgFill: 1.5, clue: 2, causeMatch: 1.2 }; if (KB.HIST) { W.yrMatch = 1.5; W.yrEdge = 1.5; W.decDrag = 1.2; } if (KB.MAP) { W.mapPick = 2; W.mapWhat = 1.6; } W.talk = KB.HIST ? 2.5 : 1; if (KB.IMG) { W.sceneBogi = 1.6; W.scene = 3; W.sceneDef = 2; if (!KB.HIST) W.sceneEra = 0.8; }
  function make(p, seed, only) {
    var R = rng(seed), names = only ? [only] : Object.keys(W), tot = 0, i, k;
    for (var tries = 0; tries < 30; tries++) {
      if (only) k = only; else { tot = 0; names.forEach(function (n) { tot += W[n]; }); var r = R() * tot; for (i = 0; i < names.length; i++) { r -= W[names[i]]; if (r <= 0) break; } k = names[Math.min(i, names.length - 1)]; }
      LASTFAM = null; var x = B[k](R, p); if (x) { finalize(x); if (easy(x).length || audit(x).length) continue; x.seed = seed; return x; }
    }
    return null;
  }

  /* ---------- 난이도 ---------- */
  var BASE = { defMcq: 1.3, nameMcq: 1.2, defOx: 0.9, defMatch: 1.9, tab: 1.6, tabR: 1.8, tabOx: 1.2, tabCloze: 1.5, tabMatch: 2.0, order: 1.8, next: 2.0, drag: 1.9, klsMcq: 1.4, klsNeg: 2.0, klsOx: 0.9, fCloze: 1.4, fOx: 1.0, bogi: 2.4, eff: 1.7, neut: 2.0, neutK: 1.8, cuo: 1.6, agcu: 1.8, heatbud: 1.7, pyr: 1.6, induct: 2.1, indStr: 1.4, power: 1.3, loss: 2.3, tabSpot: 2.0, fSpot: 1.8, defCloze: 1.5, seqSlot: 2.2, prev: 2.2, tabSlot: 2.3, dataEff: 2.3, dataNeut: 2.6, bogiF: 2.4 };
  BASE.hIon = 3.6; BASE.hIdent = 3.3; BASE.hEl = 3.4; BASE.hInd = 3.4; BASE.hStr = 3.4; BASE.hFl = 3.3; BASE.hFw = 3.3; BASE.hPy = 3.5; BASE.hLs = 3.5; BASE.hEn = 3.3; BASE.hFus = 3.4; BASE.hBud = 3.4; BASE.hBox = 3.2; BASE.hCo2 = 3.3; BASE.hDg = 3.2; BASE.hSunL = 3.2; BASE.hDis = 3.3; BASE.hEdg = 3.3; BASE.hVar = 3.0; BASE.hRes = 2.8; BASE.hMid = 2.7; BASE.hBogi = 2.6; BASE.hNeut2 = 2.5; BASE.hEff2 = 2.4; BASE.hCombo = 2.8; BASE.clue = 1.9; BASE.causeMatch = 2.2; BASE.yrMatch = 2.1; BASE.yrEdge = 2.0; BASE.decDrag = 2.0; BASE.mapPick = 2.2; BASE.mapWhat = 2.0; BASE.hSeqNeg = 2.7; BASE.scene = 1.6; BASE.sceneDef = 2.0; BASE.sceneEra = 2.3; BASE.talk = 2.0; BASE.sceneBogi = 2.6;
  function diff(x) {
    var f = {}, s = BASE[x.gid] != null ? BASE[x.gid] : 1.5, ids = x._kc.length ? x._kc : x._kn, lv = 0, n = 0, pg = 0;
    uniq(ids).forEach(function (id) { if (CI[id]) { lv += CI[id].lv; pg += CI[id].pg.length; n++; } });
    var avl = n ? lv / n : 1.5, apg = n ? pg / n : 2;
    f.lv = 0.55 * (avl - 1);
    f.emph = apg >= 4 ? -0.3 : apg === 0 ? 0.3 : 0;
    var sim = 0; if (x._ans && x._ds) x._ds.forEach(function (d) { if (CI[d].g === CI[x._ans].g) sim++; }); f.sim = Math.min(0.6, sim * 0.2);
    if (x._truth && (x._truth.tab || x._truth.tabR)) f.sim += 0.15;
    f.neg = x.neg ? 0.5 : 0;
    f.items = x.t === "order" ? 0.25 * Math.max(0, x.it.length - 3) : x.t === "drag" ? 0.12 * Math.max(0, x.it.length - 4) + (x.cat.length > 2 ? 0.3 : 0) : x.t === "match" ? 0.2 * Math.max(0, x.pairs.length - 3) : 0;
    f.core = 0.15 * Math.min(4, Math.max(0, uniq(x._kc).length - 1));
    f.len = String(x.q || "").length + String(x.p || "").length > 70 ? 0.2 : 0;
    f.steps = x.steps ? 0.3 * (x.steps - 1) : 0;
    if (x.t === "bogi" && x._sub) f.items = 0.25 * x.a.length + (x._sub.some(function (o) { return o.gid === "defOx"; }) ? 0.1 : 0);
    Object.keys(f).forEach(function (k) { s += (WF[k] == null ? 1 : WF[k]) * f[k]; });
    var d = 1; DCUT.forEach(function (c) { if (s >= c) d++; }); return { d: d, s: Math.round(s * 100) / 100, f: f };
  }
  /* 점수 → 1~5 경계(6000개 생성 분포로 정함: 대략 25·27·23·17·8 %) */
  var DCUT = [1.45, 1.95, 2.45, 2.95], WF = {};
  /* 실제 정답률이 쌓이면 가중치 다시 맞추기: rows = [{x: 문제, p: 정답률(0~1)}] → 특징별 가중치(WF)를 최소제곱으로 갱신.
     목표 점수 = 1 + 4 × (1 − 정답률) 로 보고 각 특징의 배수를 경사 하강으로 맞춤. */
  function calib(rows, it) { var keys = ["lv", "emph", "sim", "neg", "items", "core", "len", "steps"], w = {}; keys.forEach(function (k) { w[k] = WF[k] == null ? 1 : WF[k]; });
    for (var n = 0; n < (it || 400); n++) { var gr = {}; keys.forEach(function (k) { gr[k] = 0; });
      rows.forEach(function (r) { var d = diff(r.x), base = BASE[r.x.gid] || 1.5, pred = base; keys.forEach(function (k) { pred += w[k] * (d.f[k] || 0); }); var err = pred - (1 + 4 * (1 - r.p)); keys.forEach(function (k) { gr[k] += err * (d.f[k] || 0); }); });
      keys.forEach(function (k) { w[k] -= 0.05 * gr[k] / rows.length; }); }
    return w; }
  function setWeights(w) { Object.keys(w).forEach(function (k) { WF[k] = w[k]; }); }

  /* ---------- 검사(감사) ---------- */
  function cellTrue(Tid, ri, k, v) { var T = KB.T.filter(function (t) { return t.id === Tid; })[0], r = T.rows[ri]; return vals(r, k).map(nz).indexOf(nz(v)) >= 0; }
  function tabT(Tid) { return KB.T.filter(function (t) { return t.id === Tid; })[0]; }
  function audit(x) {
    var E = [], push = function (c, m) { E.push(c + ": " + m); };
    if (!x) return ["G0: 생성 실패"];
    var txt = JSON.stringify([x.q, x.o, x.st, x.it, x.pairs, x.cat, x.p, x.e].filter(function (v) { return v != null; }));
    var strs = [];(function fl(v) { if (v == null) return; if (Array.isArray(v)) v.forEach(fl); else strs.push(String(v)); })([x.q, x.o, x.st, x.it, x.pairs, x.cat, x.p, x.e]); txt = strs.join(" ¦ ");
    if (/undefined|NaN|null|\{[a-z]+(\|[^}]*)?\}|\[\[|\]\]/.test(txt)) push("A1", "틀 찌꺼기 " + txt.slice(0, 120));
    if (!x.kc || !x.kn) push("A2", "키워드 없음");
    /* V1 비교 대상 없는 상대 표현(신고 103: '신속 항원 검사의 정확도는 높다' — 무엇보다?): 높다·낮다·빠르다·많다… 로 끝나는 문장에 '보다·가장·수록·비해·상대적·비교' 없음 */
    var VREL = /(높|낮|빠르|느리|많|적|크|작|길|짧|강하|약하|넓|좁|두껍|얇|비싸|싸|빨리 나온|느리게 나온)(다|음)\.?$/, VOK = /경우가|가능성이|보다|가장|수록|비해|비교|상대적|대부분|평상시|평소|보통 때|일정|0이|두 배|배로|이상|이하|만큼|변하지/;
    [x.t === "cloze" && typeof x.a === "string" ? String(x.q).replace(BL, x.a) : x.q].concat(x.st || [], x.t === "mcq" && x.o ? x.o : []).forEach(function (t) { t = String(t || "").replace(/\s+$/, ""); if (t.length > 6 && VREL.test(t) && !VOK.test(t)) push("V1", "비교 대상 없는 상대 표현: " + t.slice(-40)); });
    x._kc.concat(x._kn).forEach(function (id) { if (!CI[id]) push("A3", "모르는 개념 " + id); });
    if (x.kc.some(function (k) { return x.kn.indexOf(k) >= 0; })) push("A4", "핵심·비핵심 겹침");
    var setType = x.t === "match" || x.t === "order" || x.t === "drag" || x.t === "bogi" || x.gid === "tabSlot" || (x.gid === "seqSlot" && !x._kc.length);
    if (!setType && !x.kc.length) push("A5", "핵심 키워드 없음");
    if (setType && !(x.kc.length + x.kn.length)) push("A5", "키워드 없음");
    /* 핵심 키워드는 화면(발문·자료·정답·항목) 어딘가에 실제로 나와야 함(설명 고르기는 정답 설명이 그 개념) */
    var screen = [x.q, x.p, x.t === "mcq" ? x.o[x.a] : "", x.t === "cloze" ? x.a : "", (x.st || []).join(" "), (x.it || []).join(" "), (x.cat || []).join(" "), (x.pairs || []).map(function (q) { return q.join(" "); }).join(" "), (x.tk || []).join(" "), x.s || "", (x.r || []).map(function (q) { return q.join(" "); }).join(" "), (x.h || []).join(" "), x.fix || "", (x.tb || []).map(function (q) { return q.join(" "); }).join(" ")].join(" ");
    x._kc.forEach(function (id) { var c = CI[id]; if (!c) return; var shown = [c.n].concat(c.al).some(function (n) { return screen.indexOf(n) >= 0; }) || (x.gid === "nameMcq" && id === x._ans) || (x.p === c.d) || screen.indexOf(c.d) >= 0 || (x.t === "mcq" && x.o[x.a] === c.d) || (x._imp && x._imp.indexOf(id) >= 0) || x._calc || (x.gid === "order" || x.gid === "next" || x.gid === "drag" || x.gid === "prev" || x.gid === "seqSlot");
      if (!shown && x.gid !== "fCloze" && x.gid !== "fOx" && x.gid !== "fSpot" && x.gid !== "sceneBogi") push("A6", "핵심 키워드가 화면에 없음 " + c.n); });
    if (x.t === "mcq") {
      if (!Array.isArray(x.o) || x.o.length < 2) push("M1", "보기 부족");
      var minO = (x._truth && (x._truth.tab || x._truth.tabR) && tabT((x._truth.tab || x._truth.tabR)[0]).rows.length === 2) || x.gid === "induct" || x.gid === "neutK" ? 2 : 3; if (x.o.length < minO) push("M2", "보기 " + x.o.length + "개");
      if (x.a < 0 || x.a >= x.o.length) push("M3", "정답 번호");
      if (uniq(x.o).length !== x.o.length) push("M4", "보기 중복 " + x.o.join("|"));
      var A = x.o[x.a];
      if (x.gid !== "next" && x.gid !== "klsMcq" && x.gid !== "klsNeg" && x.gid !== "induct" && x.gid !== "neutK" && x.gid !== "indStr" && x.gid !== "loss" && !x._own && nz(x.q + (x.p || "")).indexOf(nz(A)) >= 0 && nz(A).length > 1) push("M5", "정답이 발문에 보임: " + A);
      if (x.gid === "defMcq" && x.o.some(function (o) { return tagText(o).indexOf(x._ans) >= 0; })) push("M6", "설명 보기에 정답 이름");
      if (x.gid === "nameMcq" && tagText(x.p).indexOf(x._ans) >= 0) push("M6", "설명에 정답 이름");
      /* 정답 유일성: 오답이 사실은 맞는지 지식 그래프로 다시 확인 */
      var T = x._truth || {};
      if (T.tab) { if (!cellTrue(T.tab[0], T.tab[1], T.tab[2], A)) push("U1", "정답이 표와 다름"); x.o.forEach(function (o, i) { if (i !== x.a && cellTrue(T.tab[0], T.tab[1], T.tab[2], o)) push("U2", "오답도 참: " + o); }); }
      if (T.tabR) { var Tb = tabT(T.tabR[0]), col = Tb.cols[T.tabR[2]], r0 = Tb.rows[T.tabR[1]]; x.o.forEach(function (o, i) { Tb.rows.forEach(function (r) { if (rowName(r) !== o) return; var hit = vals(r, T.tabR[2]).map(nz).indexOf(nz(T.tabR[3])) >= 0 && (!col.pair || r[col.pair] === r0[col.pair]); if (i === x.a && !hit) push("U1", "정답 행이 값과 안 맞음"); if (i !== x.a && hit) push("U2", "오답 행도 참: " + o); }); }); }
      if (x.gid === "defMcq") x.o.forEach(function (o, i) { if (i !== x.a && o === CI[x._ans].d) push("U2", "설명 중복"); });
      if (x.gid === "nameMcq") x.o.forEach(function (o, i) { var id = idOf(o); if (i !== x.a && id && CI[id].d === x.p) push("U2", "이름 중복"); });
      if (T.next) { var S = KB.S.filter(function (s) { return s.id === T.next[0]; })[0]; if (A !== S.it[T.next[1] + 1]) push("U1", "다음 단계 틀림"); }
      if (T.kls != null || T.klsNeg != null) { var K = KB.K.filter(function (k) { return k.id === (T.kls || T.klsNeg); })[0], lab = T.lab; x.o.forEach(function (o, i) { var it = K.it.filter(function (t) { return t[0] === o; })[0]; if (!it) { push("U3", "분류에 없는 보기 " + o); return; } var inL = it[1] === lab, should = T.klsNeg ? (i !== x.a) : (i === x.a); if (inL !== should) push("U2", "분류 판정 어긋남 " + o); }); }
      if (x._calc) chkCalc(x, push);
      if (x.gid === "indStr") { var OK = ["자석을 더 빠르게 움직인다", "코일을 더 많이 감는다", "더 센 자석을 쓴다"]; x.o.forEach(function (o, i) { var good = OK.indexOf(o) >= 0; if ((i === x.a) !== (x.neg ? !good : good)) push("U2", "유도 전류 판정 " + o); }); }
    }
    if (x.t === "cloze") { if (x.o.indexOf(x.a) < 0) push("C1", "정답 카드 없음"); if (uniq(x.o).length !== x.o.length) push("C2", "카드 중복"); if (x.o.length < 2) push("C3", "카드 부족"); if ((x.q.match(/___/g) || []).length !== 1) push("C4", "빈칸 개수");
      if (x._truth && x._truth.tab) x.o.forEach(function (o) { if (o !== x.a && cellTrue(x._truth.tab[0], x._truth.tab[1], x._truth.tab[2], o)) push("U2", "카드도 참: " + o); });
      if (x._truth && x._truth.fact) { var f = KB.F.filter(function (q) { return q[1] === x._truth.fact; })[0]; x.o.forEach(function (o) { if (o !== x.a && f[2].indexOf(o) < 0) push("U3", "모르는 카드 " + o); }); }
      if (/___(은|는|이|가|을|를|과|와|로|으로|라고|이다)[^(]/.test(x.q) && !/___\(/.test(x.q)) push("J2", "빈칸 뒤 조사가 답을 알려 줌 " + x.q); }
    if (x.t === "ox") { if (typeof x.a !== "boolean") push("O1", "OX 답"); var t = x._truth || {};
      if (t.tabOx && cellTrue(t.tabOx[0], t.tabOx[1], t.tabOx[2], t.tabOx[3]) !== x.a) push("U1", "OX 판정 틀림");
      if (t.factOx) { var ff = KB.F.filter(function (q) { return q[1] === t.factOx[0]; })[0]; if ((t.factOx[1] === fAns(ff)) !== x.a) push("U1", "OX 판정 틀림"); }
      if (t.klsOx) { var KK = KB.K.filter(function (k) { return k.id === t.klsOx[0]; })[0], it2 = KK.it.filter(function (q) { return q[0] === t.klsOx[1]; })[0]; if ((it2[1] === t.klsOx[2]) !== x.a) push("U1", "OX 판정 틀림"); }
      if (t.def && (t.def[0] === t.def[1]) !== x.a) push("U1", "OX 판정 틀림"); }
    if (x.t === "order") { if (x.it.length < 3) push("R1", "순서 항목 부족"); if (uniq(x.it).length !== x.it.length) push("R2", "순서 항목 중복"); var Sq = KB.S.filter(function (s) { return s.id === x._truth.seq[0]; })[0]; var idx = x.it.map(function (s) { return Sq.it.indexOf(s); }); for (var i = 1; i < idx.length; i++) if (!(idx[i] > idx[i - 1])) push("R3", "순서 어긋남"); }
    if (x.t === "drag") { if (x.it.length !== x.c.length) push("D1", "분류 길이"); if (uniq(x.it).length !== x.it.length) push("D2", "분류 항목 중복"); x.cat.forEach(function (c, i) { if (x.c.indexOf(i) < 0) push("D3", "빈 칸: " + c); }); if (x.gid === "decDrag") { x._truth.dec.forEach(function (id, i) { if (x.cat[x.c[i]] !== Math.floor(yI(id) / 10) * 10 + "년대") push("U1", "연대 틀림 " + CI[id].n); }); } else { var Kd = KB.K.filter(function (k) { return k.id === x._truth.kls; })[0]; x.it.forEach(function (s, i) { var q = Kd.it.filter(function (t) { return t[0] === s; })[0]; if (!q || q[1] !== x.c[i]) push("U1", "분류 정답 어긋남 " + s); }); } }
    if (x.t === "match") { if (x.pairs.length < 3) push("P1", "짝 부족"); var L = x.pairs.map(function (q) { return nz(q[0]); }), Rr = x.pairs.map(function (q) { return nz(q[1]); }); if (uniq(L).length !== L.length || uniq(Rr).length !== Rr.length) push("P2", "짝 중복");
      if (x.gid === "tabMatch") { var Tm = tabT(x._truth.match[0]); x.pairs.forEach(function (q) { Tm.rows.forEach(function (r) { var has = vals(r, x._truth.match[1]).map(nz).indexOf(nz(q[1])) >= 0; if (rowName(r) === q[0] && !has) push("U1", "짝 틀림"); if (rowName(r) !== q[0] && has && x.pairs.some(function (z) { return z[0] === rowName(r); })) push("U2", "다른 짝도 참 " + q[1]); }); }); } }
    if (x.t === "bogi") { if (x.st.length < 3 || x.st.length > 4) push("B1", "보기 수"); if (x._calc && HM[x._calc.k]) { var Fm = HM[x._calc.k](x._calc.prm), mp = {}; Fm.forEach(function (f) { var k = nz(endDa(qj(f.s))); if (k in mp && mp[k] !== f.v) push("K4", "같은 문장 참거짓 충돌 " + f.s); mp[k] = f.v; }); x.st.forEach(function (t, i) { var k = nz(t); if (!(k in mp)) push("K3", "모델에 없는 보기 " + t); else if (mp[k] !== (x.a.indexOf(i) >= 0)) push("K3", "참거짓 틀림 " + t); }); } if (!x.a.length) push("B2", "옳은 것 없음"); x._sub.forEach(function (o) { audit(o).forEach(function (e) { push("B3", e); }); }); if (uniq(x.st).length !== x.st.length) push("B4", "보기 중복"); }
    if (x.t === "calc") { if (typeof x.a !== "number" || !isFinite(x.a) || x.a < 0) push("K1", "계산 답 " + x.a); if (Math.round(x.a * 100) !== x.a * 100) push("K2", "답이 깔끔하지 않음 " + x.a); chkCalc(x, push); }
    if (x.t === "spot") { if (!Array.isArray(x.tk) || x.w < 0 || x.w >= x.tk.length) push("S1", "틀린 곳 위치"); var wt = x.tk[x.w] || "";
      if (wt.indexOf(x.fix) === 0 && nz(wt).length - nz(x.fix).length <= 1) push("S2", "틀린 곳이 이미 정답");
      if (x._truth.spot) { var sp = x._truth.spot; x.fix.split(" 또는 ").forEach(function (f) { if (!cellTrue(sp[0], sp[1], sp[2], f) && !vals(tabT(sp[0]).rows[sp[1]], sp[2]).some(function (v) { return daForm(v) === f; })) push("U1", "고친 말이 표와 다름 " + f); });
      var Tsp = tabT(sp[0]), pk2 = Tsp.cols[sp[2]].pair, others = Tsp.rows.filter(function (q, i) { return i !== sp[1] && vals(q, sp[2]).map(nz).indexOf(nz(sp[3])) >= 0 && (!pk2 || q[pk2] === Tsp.rows[sp[1]][pk2]); }); if (others.length && !(x.alt && x.alt.length)) push("U4", "행을 고쳐도 맞는데 alt 없음");
      (x.alt || []).forEach(function (al) { al[1].split(" 또는 ").forEach(function (nmv) { if (!others.some(function (q) { return rowName(q) === nmv; })) push("U4", "alt 틀림 " + nmv); }); if (x.tk[al[0]].indexOf(rowName(Tsp.rows[sp[1]])) !== 0) push("U4", "alt 자리 어긋남"); }); if (cellTrue(sp[0], sp[1], sp[2], sp[3])) push("U2", "틀린 곳이 사실 맞음 " + sp[3]); if (wt.indexOf(sp[3]) !== 0 && wt.indexOf(daForm(sp[3])) !== 0) push("S3", "토큰 어긋남"); }
      if (x._truth.fSpot) { var fq = KB.F.filter(function (q) { return q[1] === x._truth.fSpot[0]; })[0]; if (x.fix !== fAns(fq) || fq[2].indexOf(x._truth.fSpot[1]) < 0) push("U1", "빈칸 문장 틀린 곳 판정"); }
      x.tk.forEach(function (t, i) { if (i !== x.w && nz(t) === nz(x.fix)) push("S4", "고친 말이 다른 자리에 이미 있음"); }); if (x.gid === "fSpot" && !x._allowF) push("S5", "빈칸 문장 틀린 곳 찾기는 꺼 둠"); }
    if (x.t === "slot") { var ans = []; (x.kind === "tbl" ? [].concat.apply([], x.r) : [x.s]).forEach(function (s) { String(s).replace(/\[\[([^\]]+)\]\]/g, function (m, a) { ans.push(a); }); });
      if (!ans.length) push("L2", "빈칸 없음"); if (uniq(ans).length !== ans.length) push("L3", "빈칸 답 중복"); (x.o || []).forEach(function (o) { if (ans.map(nz).indexOf(nz(o)) >= 0) push("L4", "남는 카드가 답과 같음"); });
      if (x._truth.seqSlot) { var Ss = KB.S.filter(function (s) { return s.id === x._truth.seqSlot; })[0]; if (x.s.replace(/\[\[|\]\]/g, "") !== Ss.it.join(" → ")) push("U1", "사슬 순서 어긋남"); x.o.forEach(function (o) { if (Ss.it.indexOf(o) >= 0) push("U2", "남는 카드가 이 과정 단계"); }); }
      if (x._truth.tabSlot) { var Tt = tabT(x._truth.tabSlot[0]), ks2 = [x._truth.tabSlot[1], x._truth.tabSlot[2]].filter(Boolean);
        x.r.forEach(function (row) { var rr = Tt.rows.filter(function (q) { return rowName(q) === row[0]; })[0]; if (!rr) { push("U3", "표에 없는 행"); return; } ks2.forEach(function (k, ci) { var cell = String(row[ci + 1]).replace(/\[\[|\]\]/g, ""); if (vals(rr, k).map(nz).indexOf(nz(cell)) < 0) push("U1", "표 칸 틀림 " + cell); });
          if ((row.join("").match(/\[\[/g) || []).length !== 1) push("L5", "행마다 빈칸 하나가 아님");
          (x.o || []).forEach(function (o) { ks2.forEach(function (k) { if (vals(rr, k).map(nz).indexOf(nz(o)) >= 0) push("U2", "남는 카드도 이 행에 맞음 " + o); }); }); }); } }
    if (x.t === "mcq" && x._truth && x._truth.prev) { var Sp = KB.S.filter(function (s) { return s.id === x._truth.prev[0]; })[0]; if (x.o[x.a] !== Sp.it[x._truth.prev[1] - 1]) push("U1", "원인 단계 틀림"); }
    /* 조사 검사: 낱말 + 조사 쌍이 받침과 맞는지 */
    chkJosa([x.q, x.p, x.e].concat(x.st || []).join(" "), push);
    [x.q, x.e].concat(x.st || []).forEach(function (s) { if (s && qj(s) !== s) push("J3", "따옴표 뒤 조사 " + s); if (s && /(함|음|짐|김)\.$/.test(s) && x.t === "ox") push("J4", "문장 끝이 명사형 " + s); });
    var isa = function (p, q) { return (KB.ISA || []).some(function (z) { return (z[0] === p && z[1] === q) || (z[1] === p && z[0] === q); }); };
    if (x._ans && x._ds) x._ds.forEach(function (d) { if (isa(x._ans, d)) push("U5", "사례·하위 관계 오답 " + d); });
    /* N1 딱 정해진 과학 용어가 아닌 이름(기후 변화 완화·극단적인 날씨 등)은 빈칸·단답으로 묻지 않음(신고 107) */
    if (x.t === "cloze" || x.t === "fill" || x.t === "type" || x.t === "slot") { var NA = [].concat(x.a == null ? [] : x.a, x.ans || []).join(" / ").split(" / "); NA.forEach(function (a) { var id = NTN[String(a).trim()]; if (id) push("N1", "용어 아닌 말을 빈칸으로 " + a); }); }
    /* C1 보기 혼동: 정답 정의로 오답 개념을 골라도 말이 되는지(또는 반대) */
    if (x._ans && x._ds) x._ds.forEach(function (d) { var r = confus(x._ans, d) || confus(d, x._ans); if (r) push("C1", "보기 혼동 " + CI[x._ans].n + "↔" + CI[d].n + " (" + r + ")"); });
    if (x._truth && x._truth.def && isa(x._truth.def[0], x._truth.def[1])) push("U5", "사례·하위 관계 OX");
    if (!(x.d >= 1 && x.d <= 5)) push("Y1", "난이도 범위");
    if (String(x.q).length > 260) push("L1", "발문이 너무 김");
    return E;
  }
  function chkCalc(x, push) { var c = x._calc, a;
    if (c.k === "hVar") { var gi = c.pairs.filter(function (q) { var d = diffIdx(c.rows[q[0]], c.rows[q[1]]); return d.length === 1 && d[0] === c.vi; }); if (gi.length !== 1 || x.o[x.a] !== HL[gi[0][0]] + "와 " + HL[gi[0][1]]) push("K3", "변인 통제 짝 틀림"); var all = 0; for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) { var d2 = diffIdx(c.rows[i], c.rows[j]); if (d2.length === 1 && d2[0] === c.vi) all++; } if (all !== 1) push("K3", "변인 통제 짝 여러 개"); return; }
    if (c.k === "hRes") { var vs = c.rows.map(EXP[c.p].filter(function (E) { return E.r; })[c.ei].r), tg = c.hi ? Math.max.apply(null, vs) : Math.min.apply(null, vs); if (vs.filter(function (v) { return Math.abs(v - tg) < 1e-12; }).length !== 1 || Math.abs(vs[x.a] - tg) > 1e-12) push("K3", "실험 결과 판정 틀림"); return; }
    if (c.k === "hNeut2") { var Hh = c.s.h * c.s.a, Oo = c.s.o * c.s.b, want = Math.min(Hh, Oo) + "개 · " + (Hh > Oo ? "산성" : Hh === Oo ? "중성" : "염기성"); if (x.o[x.a] !== want || x.o.filter(function (o) { return o === want; }).length !== 1) push("K3", "중화 두 단계 틀림"); return; }
    if (c.k === "hEff2") { var want2 = (c.U / c.E * 100) + " % · " + (c.E - c.U) + " J"; if (x.o[x.a] !== want2 || new Set(x.o).size !== 4) push("K3", "효율 두 단계 틀림"); return; }
    if (c.k === "eff") a = c.mode === 0 ? c.e : c.mode === 1 ? c.E * c.e / 100 : c.E - c.E * c.e / 100;
    else if (c.k === "neut") a = Math.min(c.s.h * c.s.a, c.s.o * c.s.b);
    else if (c.k === "neutK") { var H = c.s.h * c.s.a, O = c.s.o * c.s.b, l = H > O ? 0 : H === O ? 1 : 2; a = l; if (x.a !== a) push("K3", "액성 판정 틀림"); return; }
    else if (c.k === "cuo") a = c.m ? c.a / 4 : c.a + c.a / 4;
    else if (c.k === "agcu") a = c.v === 0 ? c.n / 2 : c.v === 1 ? c.N - c.n / 2 : c.n;
    else if (c.k === "heatbud") a = c.v ? budSolve(c.v, c.ask) : (c.m ? 100 - c.r - c.A : 100 - c.r);
    else if (c.k === "pyr") a = c.m ? c.C1 / c.P * 100 : c.C2 / c.C1 * 100;
    else if (c.k === "power") a = c.m ? c.V * c.I : c.I;
    else if (c.k === "induct") { var st = c.mv.indexOf("가만히") >= 0, same = (c.pole === "N극") === (c.mv.indexOf("가까이") >= 0), want = st ? "움직이지 않는다" : (same ? c.base : (c.base === "왼쪽" ? "오른쪽" : "왼쪽")) + "으로 움직인다"; if (x.o[x.a] !== want) push("K3", "유도 전류 방향 틀림"); return; }
    else if (c.k === "loss") { if (x.o[x.a] !== "1/" + (c.n * c.n) + "배") push("K3", "손실 배수 틀림"); return; }
    else if (c.k === "indStr") return;
    else if (c.k === "dataEff") { var es = c.rows.map(function (r) { return r[2] / r[1]; }), tgt = c.hi ? Math.max.apply(null, es) : Math.min.apply(null, es), w = es.filter(function (e) { return e === tgt; }); if (w.length !== 1 || es[x.a] !== tgt) push("K3", "효율 판정 틀림"); return; }
    else if (c.k === "dataNeut") { var ws = c.rows.map(function (r) { return c.mode === "water" ? Math.min(r[3], r[4]) : (r[3] === r[4] ? 1 : 0); }), mx = Math.max.apply(null, ws); if (ws.filter(function (v) { return v === mx; }).length !== 1 || ws[x.a] !== mx) push("K3", "혼합 판정 틀림"); return; }
    if (Math.abs(a - x.a) > 1e-9) push("K3", "계산 다시 해 보니 " + a + " ≠ " + x.a);
  }
  /* 조사 검사: '받침 있는 낱말 + 는/가/를/와/로', '받침 없는 낱말 + 은/이/을/과/으로' 찾기 (고유 낱말 경계만) */
  var JCK = [["은", "는"], ["이", "가"], ["을", "를"], ["과", "와"]];
  function chkJosa(s, push) {
    NAMES.forEach(function (nmx) { var n = nmx[0], i = -1; while ((i = s.indexOf(n, i + 1)) >= 0) { if (i > 0 && /[가-힣]/.test(s.charAt(i - 1))) continue; var nx = s.slice(i + n.length, i + n.length + 2); if (/[가-힣]/.test(nx.charAt(1)) && nx.charAt(0) !== "로") continue;
      var b = batchim(n); JCK.forEach(function (pr) { if (nx.charAt(0) === pr[0] && !b && !/[가-힣]/.test(nx.charAt(1))) push("J1", n + pr[0]); if (nx.charAt(0) === pr[1] && b && !/[가-힣]/.test(nx.charAt(1))) push("J1", n + pr[1]); }); } });
  }

  return { confus: confus, makeHard: makeHard, H: H, make: make, cgPath: cgPath, card: card, cgOrder: cgOrder, KD: KD, finalize: finalize, rng: rng, review: review, easy: easy, famsOf: famsOf, FORMS: FORMS, audit: audit, diff: diff, calib: calib, setWeights: setWeights, DCUT: DCUT, B: B, X: X, W: W, CI: CI, tagText: tagText, josa: josa, batchim: batchim, parts: Object.keys(KB.P), KB: KB };
}
var SC2 = SC2ENG(typeof SC2KB !== "undefined" ? SC2KB : require("./kb.js"));
if (typeof module !== "undefined") { module.exports = SC2; SC2.ENG = SC2ENG; }
