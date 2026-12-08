/* 통합과학2 문제 생성기 (지식 그래프 sc2/kb.js → 앱 문제 형식)
 * 출력: {t, q, o, a, ..., p(파트), gid(생성기), kc(핵심 키워드), kn(비핵심 키워드), e(해설), d(난이도 1~5), tier}
 *  - 핵심(kc): 빼면 문제가 성립하지 않거나 모르면 풀 수 없는 개념(묻는 대상·정답·발문 속 개념)
 *  - 비핵심(kn): 오답 보기나 짝·순서·분류 항목처럼 빼도 문제가 성립하는 개념
 *  → 앱 '시험 범위 밖 개념': kc에 있으면 문제 제외, kn에만 있으면 그 보기·항목만 뺌.
 * SC2.make(part, seed) · SC2.audit(item) · SC2.diff(item) · SC2.builders
 */
var SC2 = (function (KB) {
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
  function daForm(w) { w = String(w); var m = w.match(/^(.*?)(\([^)]*\))?$/), body = m[1], par = m[2] || ""; var IR = { "어려움": "어렵다", "줄어듦": "줄어든다", "바뀜": "바뀐다", "듦": "든다", "빠름": "빠르다", "느림": "느리다", "큼": "크다", "약함": "약하다", "강함": "강하다", "따뜻함": "따뜻하다", "같음": "같다" };
    for (var k in IR) if (body.slice(-k.length) === k) return body.slice(0, -k.length) + IR[k] + par;
    if (/해짐$/.test(body)) return body.replace(/짐$/, "진다") + par; if (/짐$/.test(body)) return body.replace(/짐$/, "진다") + par; if (/함$/.test(body)) return body.replace(/함$/, "한다") + par; if (/김$/.test(body)) return body.replace(/김$/, "긴다") + par; if (/냄$/.test(body)) return body.replace(/냄$/, "낸다") + par; if (/음$/.test(body)) return body.replace(/음$/, "다") + par; return w; }
  function josa(w, j) { if (j === "da") return daForm(w); if (j === "로" || j === "으로") { var b = batchim(w); return w + (b === 1 ? "으로" : "로"); } var p = JS[j]; if (!p) return w + j; return w + (batchim(w) ? p[0] : p[1]); }
  function josaB(j) { return { "은": "은(는)", "는": "은(는)", "이": "이(가)", "가": "이(가)", "을": "을(를)", "를": "을(를)", "과": "과(와)", "와": "과(와)", "로": "(으)로", "으로": "(으)로", "이다": "(이)다", "이라고": "(이)라고" }[j] || j; }
  var BL = "___";
  /* 문장 틀 채우기: {r} {v} {key} {x|조사}; ctx.blank = 빈칸으로 둘 키 */
  function fill(tpl, ctx) {
    return tpl.replace(/\{(\w+)(?:\|([^}]+))?\}/g, function (m, k, j) {
      if (ctx.blank === k) return BL + (j ? josaB(j) : "");
      var v = ctx[k]; if (v == null) return m; return j ? josa(String(v), j) : String(v);
    });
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
  var KREL = { "발전": ["에너지원"], "에너지원": ["발전"], "장치": ["기술"], "기술": ["장치", "검사"], "검사": ["기술"], "협약": ["기술"], "인물": [] };
  function distractC(R, ans, n, opt) {
    opt = opt || {}; var a = CI[ans], lure = opt.lure || [], pref = opt.pref || [], seen = {};
    function ok(id, x) { if (id === ans || seen[id]) return false; if (nz(x.n) === nz(a.n) || nz(x.d) === nz(a.d)) return false; if (tagText(x.d).indexOf(ans) >= 0 || tagText(a.d).indexOf(id) >= 0) return false;
      if ((KB.ISA || []).some(function (q) { return (q[0] === id && q[1] === ans) || (q[1] === id && q[0] === ans); })) return false; if (opt.notIn && opt.notIn.indexOf(id) >= 0) return false; return true; }
    var out = [], tiers = [function (x) { return x.k === a.k && sec(x.p) === sec(a.p); }, function (x) { return x.k === a.k; }, function (x) { return (KREL[a.k] || []).indexOf(x.k) >= 0 && sec(x.p) === sec(a.p); }];
    for (var ti = 0; ti < tiers.length && out.length < n; ti++) { var c = [];
      Object.keys(CI).forEach(function (id) { var x = CI[id]; if (tiers[ti](x) && ok(id, x)) c.push(x); });
      c = shuf(R, c); c.sort(function (x, y) { var lx = words(x.n).filter(function (w) { return lure.indexOf(w) >= 0; }).length, ly = words(y.n).filter(function (w) { return lure.indexOf(w) >= 0; }).length; return (pref.indexOf(y.id) >= 0) - (pref.indexOf(x.id) >= 0) || ly - lx || (y.g === a.g) - (x.g === a.g) || (y.p === a.p) - (x.p === a.p); });
      c.slice(0, n - out.length).forEach(function (x) { seen[x.id] = 1; out.push(x.id); }); }
    return out.slice(0, n);
  }
  function qj(s) { return s == null ? s : String(s).replace(/(['‘])([^'’]+)(['’])(은|는|이|가|과|와|을|를)(?![가-힣])/g, function (m, a, w, c, j) { return a + w + c + josa(w, j).slice(w.length); }); }
  var DOWN = {}; Object.keys(CI).forEach(function (id) { DOWN[nz(CI[id].d)] = id; });
  function mk(t, p, gid) { return { t: t, pt: p, gid: gid, _kc: [], _kn: [], e: "" }; }
  function finalize(x) {
    x.q = qj(x.q); x.e = qj(x.e); if (x.st) x.st = x.st.map(qj); if (!x.fam) x.fam = x.gid === "bogi" ? "b:" + x.pt : x._calc ? (x.gid === "dataEff" || x.gid === "dataNeut" ? "d:" + x._calc.k.replace("data", "").toLowerCase() : "x:" + x.gid) : LASTFAM; x.form = x.gid;
    /* 글에 나오는데 태그가 없는 개념(설명 속 낱말 등)은 비핵심으로 + 보기마다 개념(이름이 안 보이는 설명 보기는 그 설명의 주인) */
    var vis = [x.q, x.p, x.tb ? JSON.stringify(x.tb) : ""]; ["o", "it", "st"].forEach(function (k) { if (Array.isArray(x[k])) x[k].forEach(function (v) { vis.push(Array.isArray(v) ? v.join(" ") : String(v)); }); }); if (x.pairs) x.pairs.forEach(function (q) { vis.push(q.join(" ")); });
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
    x.q = "다음 설명에 해당하는 것은?"; x.p = CI[id].d; setMcq(x, R, CI[id].n, ds.map(nm)); x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds;
    x.e = CI[id].n + ": " + CI[id].d + "."; return x; };
  /* 3. 설명 OX */
  B.defOx = function (R, p, W) { var ids = partC(p).filter(function (id) { return distractC(R, id, 1).length; }); if (!ids.length) return null;
    var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null; var tr = R() < 0.5, o = tr ? id : distractC(R, id, 1)[0], x = mk("ox", p, "defOx");
    x.q = josa(CI[id].n, "은") + " '" + CI[o].d + "'" + "을(를) 말한다.".replace("을(를)", batchim(CI[o].d + "'") ? "을" : "를");
    x.q = josa(CI[id].n, "은") + " " + josa(CI[o].d, "을") + " 말한다."; x.a = tr; x._kc = tr ? [id] : [id, o]; x._truth = { def: [id, o] };
    x.e = CI[id].n + ": " + CI[id].d + "." + (tr ? "" : " (문장의 설명은 " + CI[o].n + "에 대한 것)"); return x; };
  /* 4. 이름-설명 짝 */
  B.defMatch = function (R, p, W) { LASTFAM = "m:" + p; if (W && W.fam && W.fam !== "m:" + p) return null; var ids = shuf(R, partC(p)), pk = [];
    ids.forEach(function (id) { if (pk.length < 4 && pk.every(function (q) { return CI[q].k === CI[id].k || true; })) pk.push(id); });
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
    ctx.blank = "v"; x.q = "[" + T.t + "] " + fill(T.cols[k].s, ctx); x._imp = impKw(T, k); x.o = shuf(R, [v].concat(pool)); x.a = v; x._kc = cellIds(T, r, v, k).concat(tagText(x.q)); x._kn = [].concat.apply([], pool.map(tagText));
    x._truth = { tab: [T.id, c[1], k, v], ds: pool }; delete ctx.blank; x.e = fill(T.cols[k].s, ctx); return x; };
  /* 9. 표: 짝 */
  B.tabMatch = function (R, p, W) { var cand = []; tabs(p).forEach(function (T) { Object.keys(T.cols).forEach(function (k) { if (T.cols[k].own) return; var rs = T.rows.filter(function (r) { return vals(r, k).length; }); if (rs.length >= 3) cand.push([T, k, rs]); }); }); if (!cand.length) return null;
    var c = fpick(R, cand, function (z) { return "tt:" + z[0].id + ":" + z[1]; }, W); if (!c) return null; var T = c[0], k = c[1], rs = shuf(R, c[2]).slice(0, 4), used = {}, pairs = [];
    rs.forEach(function (r) { var vs = shuf(R, vals(r, k)).filter(function (v) { return !used[nz(v)] && T.rows.every(function (o) { return o === r || vals(o, k).map(nz).indexOf(nz(v)) < 0; }); }); if (vs.length) { used[nz(vs[0])] = 1; pairs.push([rowName(r), vs[0], r]); } });
    if (pairs.length < 3) return null; var x = mk("match", p, "tabMatch"); x.q = T.t + ": " + T.cols[k].l + "을(를) 짝지어 봐."; x.q = T.t + " - " + josa(T.cols[k].l, "을") + " 짝지어 봐.";
    x.pairs = pairs.map(function (q) { return [q[0], q[1]]; }); x._kc = (T.kw || []).concat(T.cols[k].kw || []); x._imp = x._kc.slice(); x._kn = [].concat.apply([], pairs.map(function (q) { return (rowId(q[2]) ? [rowId(q[2])] : tagText(q[0])).concat(tagText(q[1])); })); x._truth = { match: [T.id, k] };
    x.e = pairs.map(function (q) { return q[0] + " - " + q[1]; }).join(" / "); return x; };

  /* 순서 */
  function seqs(p) { return KB.S.filter(function (s) { return s.p === p; }); }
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
    var x = mk("drag", p, "drag"); x.q = K.t + ": 알맞은 칸으로 나누어 봐."; x.cat = K.lab.slice(); x.it = it.map(function (t) { return t[0]; }); x.c = it.map(function (t) { return t[1]; });
    x._kc = (K.kw || []).concat([].concat.apply([], K.lab.map(tagText))); x._imp = (K.kw || []).slice(); x._kn = [].concat.apply([], it.map(function (t) { return tagText(t[0]); })); x._truth = { kls: K.id };
    x.e = K.lab.map(function (l, li) { return l + ": " + it.filter(function (t) { return t[1] === li; }).map(function (t) { return t[0]; }).join(", "); }).join(" / "); return x; };
  B.klsMcq = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var li = Math.floor(R() * K.lab.length), yes = K.it.filter(function (t) { return t[1] === li; }), no = K.it.filter(function (t) { return t[1] !== li; });
    if (!yes.length || no.length < 2) return null; var ans = pick(R, yes), ds = shuf(R, no).slice(0, 3), x = mk("mcq", p, "klsMcq");
    x.q = K.t + " - 다음 중 '" + K.lab[li] + "'에 해당하는 것은?"; setMcq(x, R, ans[0], ds.map(function (t) { return t[0]; }));
    x._kc = (K.kw || []).concat(tagText(K.lab[li]), tagText(ans[0])); x._imp = (K.kw || []).slice(); x._imp = (K.kw || []).slice(); x._kn = [].concat.apply([], ds.map(function (t) { return tagText(t[0]); })); x._truth = { kls: K.id, lab: li }; x.e = ans[0] + " → " + K.lab[li]; return x; };
  B.klsNeg = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var li = Math.floor(R() * K.lab.length), yes = K.it.filter(function (t) { return t[1] === li; }), no = K.it.filter(function (t) { return t[1] !== li; });
    if (yes.length < 3 || !no.length) return null; var ans = pick(R, no), ds = shuf(R, yes).slice(0, 3), x = mk("mcq", p, "klsNeg");
    x.q = K.t + " - 다음 중 '" + K.lab[li] + "'에 해당하지 않는 것은?"; x.neg = 1; setMcq(x, R, ans[0], ds.map(function (t) { return t[0]; }));
    x._kc = (K.kw || []).concat(tagText(K.lab[li]), tagText(ans[0])); x._imp = (K.kw || []).slice(); x._imp = (K.kw || []).slice(); x._kn = [].concat.apply([], ds.map(function (t) { return tagText(t[0]); })); x._truth = { klsNeg: K.id, lab: li };
    x.e = josa(ans[0], "은") + " '" + K.lab[ans[1]] + "'에 해당해."; return x; };
  B.klsOx = function (R, p, W) { var ks = kls(p); if (!ks.length) return null; var K = fpick(R, ks, function (k) { return "k:" + k.id; }, W); if (!K) return null; var t = pick(R, K.it), tr = R() < 0.5, li = tr ? t[1] : pick(R, K.lab.map(function (l, i) { return i; }).filter(function (i) { return i !== t[1]; })), x = mk("ox", p, "klsOx");
    x.q = "[" + K.t + "] " + t[0] + " → " + K.lab[li]; x.a = tr; x._kc = (K.kw || []).concat(tagText(t[0]), tagText(K.lab[li])); x._imp = (K.kw || []).slice(); x._truth = { klsOx: [K.id, t[0], li] }; x.e = t[0] + " → " + K.lab[t[1]]; return x; };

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
    x.q = "옳은 것만을 <보기>에서 있는 대로 골라 봐."; x.st = st.map(function (o) { return o.q; }); x.a = []; st.forEach(function (o, i) { if (o.a) x.a.push(i); });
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
  B.defCloze = function (R, p, W) { var ids = partC(p).filter(function (id) { return distractC(R, id, 3).length >= 3; }); var id = fpick(R, ids, function (i) { return "c:" + i; }, W); if (!id) return null;
    var ds = distractC(R, id, 3, { lure: words(CI[id].d) }), x = mk("cloze", p, "defCloze"); x.q = DEFLIKE(CI[id].d) ? josa(CI[id].d, "을") + " " + BL + josaB("이라고") + " 한다." : josa(CI[id].d, "은") + " " + BL + josaB("이다") + "."; x.o = shuf(R, [CI[id].n].concat(ds.map(nm))); x.a = CI[id].n; x._kc = [id]; x._kn = ds; x._ans = id; x._ds = ds; x.e = CI[id].n + ": " + CI[id].d + "."; return x; };
  /* 과정 사슬 빈칸(문장 완성) */
  B.seqSlot = function (R, p, W) { var ss = seqs(p).filter(function (s) { return s.it.length >= 4; }); var S = fpick(R, ss, function (s) { return "s:" + s.id; }, W); if (!S) return null;
    var n = S.it.length, bi = shuf(R, S.it.map(function (z, i) { return i; })).slice(0, n >= 5 ? 3 : 2).sort(), other = [];
    KB.S.forEach(function (o) { if (o !== S && sec(o.p) === sec(S.p) && itemIsConcept(o.it) === itemIsConcept(S.it)) other = other.concat(o.it); }); other = shuf(R, uniq(other).filter(function (z) { return S.it.indexOf(z) < 0; })).slice(0, 2); if (!other.length) return null;
    var x = mk("slot", p, "seqSlot"); x.kind = "sent"; x.q = josa(S.t + (itemIsConcept(S.it) ? " 순서" : " 과정"), "을") + " 빈칸 카드로 완성해 봐.";
    x.s = S.it.map(function (z, i) { return bi.indexOf(i) >= 0 ? "[[" + z + "]]" : z; }).join(" → "); x.o = other; x._ans = bi.map(function (i) { return S.it[i]; });
    if (itemIsConcept(S.it)) { x._kn = S.it.map(idOf); } else { x._kc = S.kw.slice(); x._kn = [].concat.apply([], other.map(tagText)); } x._imp = S.kw.slice(); x._truth = { seqSlot: S.id }; x.e = S.it.join(" → "); return x; };
  /* 원인 찾기(바로 앞 단계) */
  B.prev = function (R, p, W) { var ss = seqs(p).filter(function (s) { return s.c && s.it.length >= 4; }); var S = fpick(R, ss, function (s) { return "s:" + s.id; }, W); if (!S) return null;
    var i = 1 + Math.floor(R() * (S.it.length - 1)), ans = S.it[i - 1], ds = shuf(R, S.it.filter(function (z, j) { return j !== i && j !== i - 1; })).slice(0, 3); if (ds.length < 2) return null;
    var x = mk("mcq", p, "prev"); x.q = S.t + " 과정에서 '" + S.it[i] + "'의 바로 앞 단계(직접적인 원인)는?"; setMcq(x, R, ans, ds); x._kc = S.kw.concat(tagText(S.it[i]), tagText(ans)); x._kn = [].concat.apply([], ds.map(tagText)); x._imp = S.kw.slice(); x._truth = { prev: [S.id, i] }; x.e = S.it.join(" → "); return x; };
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
    x.q = "옳은 것만을 <보기>에서 있는 대로 골라 봐."; x.st = st.map(function (o) { return o.q; }); x.a = []; st.forEach(function (o, i) { if (o.a) x.a.push(i); });
    x._kc = me._kc.slice(); x._kn = [].concat.apply([], st.filter(function (o) { return o !== me; }).map(function (o) { return o._kc; })); st.forEach(function (o) { finalize(o); }); x._sub = st;
    x.e = st.map(function (o, i) { return "ㄱㄴㄷ".charAt(i) + ". " + (o.a ? "옳음" : "틀림 → " + o.e); }).join(" / "); return x; };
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
  var FORMS = { "c": ["defMcq", "nameMcq", "defOx", "defCloze", "bogiF"], "t": ["tab", "tabR", "tabOx", "tabCloze", "tabSpot", "bogiF"], "tt": ["tabMatch", "tabSlot"], "s": ["order", "next", "prev", "seqSlot"], "k": ["drag", "klsMcq", "klsNeg", "klsOx", "bogiF"], "f": ["fCloze", "fOx", "bogiF"], /* 빈칸 문장 틀린 곳 찾기(fSpot)는 다른 자리를 고쳐도 맞는지 자동 확인이 안 돼 꺼 둠 */ "b": ["bogi"], "m": ["defMatch"] };
  function sigOf(x) { var o = x.o ? x.o.slice().sort() : x.it ? x.it : x.pairs ? x.pairs.map(String) : x.st || x.r || x.tk || []; return x.gid + "|" + nz(x.q) + "|" + nz(JSON.stringify(o)) + "|" + JSON.stringify(x.a); }
  function famsOf(p) { var seen = {}; for (var s = 1; s < 400; s++) { var x = make(p, 9e6 + s); if (x) seen[x.fam] = 1; } return Object.keys(seen); }
  /* hist: 같은 묶음에서 이미 본 문제들 [{form, a, sig, o}] → 다른 형태·반대 참/거짓·다른 오답으로 새 문제 */
  function review(p, fam, hist, seed) { hist = hist || []; var pre = fam.split(":")[0], forms = (FORMS[pre] || []).slice(), used = {}, last = hist[hist.length - 1], lastOx = hist.filter(function (h) { return h.t === "ox"; }).pop();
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
  var KD = { "개념": "c", "현상": "e", "물질": "m", "장치": "t", "기술": "t", "검사": "t", "법칙": "l", "생물": "b", "시대": "y", "인물": "p", "에너지": "n", "에너지원": "n", "발전": "n", "협약": "d" };
  function cgOrder(p) { var ids = partC(p).filter(function (id) { return !(CI[id].pg.length === 0 && CI[id].lv >= 3 && !CI[id].al.length && false); }), done = [], left = ids.slice();
    left.sort(function (a, b) { return CI[a].lv - CI[b].lv || ((CI[a].pg[0] || 999) - (CI[b].pg[0] || 999)); });
    while (left.length) { var k = 0; for (; k < left.length; k++) { var need = tagText(CI[left[k]].d).filter(function (q) { return q !== left[k] && left.indexOf(q) >= 0; }); if (!need.length) break; } if (k >= left.length) k = 0; done.push(left.splice(k, 1)[0]); }
    return done; }
  function okFact(s, known) { return tagText(s).every(function (q) { return known[q] || CI[q].p !== CI[known._me].p; }); }
  /* 카드: 이 개념이 행인 표 칸 문장, 이 개념이 핵심인 빈칸 문장(참), 상위 개념, 헷갈리는 개념 */
  function card(id, known) { var c = CI[id], facts = []; known = known || null;
    if (KB.DT && KB.DT[id]) facts.push(KB.DT[id]);
    KB.T.forEach(function (T) { T.rows.forEach(function (r, ri) { if (r.c !== id) return; Object.keys(T.cols).forEach(function (k) { var v = vals(r, k); if (!v.length || !T.cols[k].s) return; facts.push(fill(T.cols[k].s, ctxOf(T, r, k, v.join("·")))); }); }); });
    KB.F.forEach(function (f) { if (f[3][0] === id) facts.push(fillF(f[1], fAns(f))); });
    (KB.ISA || []).forEach(function (q) { if (q[0] === id && CI[q[1]]) facts.push(josa(c.n, "은") + " " + CI[q[1]].n + "에 속해."); });
    KB.K.forEach(function (K) { K.it.forEach(function (t) { if (t[0] === c.n || t[0] === c.n.replace(/ 발전$| 에너지$/, "")) facts.push(c.n + " → " + K.t + " 중 '" + K.lab[t[1]] + "'"); }); });
    KB.S.forEach(function (S) { var i = S.it.indexOf(c.n); if (i >= 0) facts.push(S.t + " 순서: " + (i > 0 ? S.it[i - 1] + " → " : "") + "【" + c.n + "】" + (i < S.it.length - 1 ? " → " + S.it[i + 1] : ""));
      else if (S.kw.indexOf(id) >= 0) { var st = S.it.filter(function (s) { return tagText(s).indexOf(id) >= 0; })[0]; if (st) facts.push(S.t + " 과정 중: " + st); } });
    var kids = (KB.ISA || []).filter(function (q) { return q[1] === id && CI[q[0]] && (!known || known[q[0]] || CI[q[0]].p < c.p); }).map(function (q) { return CI[q[0]].n; }); if (kids.length) facts.push("예: " + kids.slice(0, 4).join(", "));
    Object.keys(CI).forEach(function (q) { if (q !== id && tagText(CI[q].d).indexOf(id) >= 0 && (!known || known[q])) facts.push("관련 개념 · " + CI[q].n + ": " + CI[q].d); });
    facts = uniq(facts.map(qj)).filter(function (s) { return nz(s) !== nz(c.d) && (!known || okFact(s.replace(/【|】/g, ""), known)); }).slice(0, 3).map(function (s) { return s.replace(/【|】/g, ""); });
    var wd = words(c.d), tw = Object.keys(CI).filter(function (q) { return q !== id && CI[q].g === c.g && CI[q].k === c.k && CI[q].p === c.p && (!known || known[q]); }).map(function (q) { return [q, words(CI[q].d).filter(function (w) { return wd.indexOf(w) >= 0; }).length]; }).filter(function (z) { return z[1] >= 2; }).sort(function (a, b) { return b[1] - a[1]; }).map(function (z) { return z[0]; })[0];
    return { t: "learn", dt: 1, kd: KD[c.k] || "c", w: c.n, d: c.d, facts: facts, ex: tw ? "헷갈리지 말기 · " + CI[tw].n + ": " + CI[tw].d : "", yr: c.pg.length ? "교과서 " + c.pg[0] + "쪽" : "심화", ckey: "sc|" + id, cid: id }; }
  function cgPath(p, seed) { var R = rng(seed || 12345), ord = cgOrder(p), known = {}, lessons = [], cur = [], cnt = 0, usedSeq = {};
    function wrap(x, id, tag) { if (!x) return null; x.fam = x.fam || LASTFAM; finalize(x); if (audit(x).length) return null; var ez = easy(x).filter(function (e) { return !(tag === "nw" && /^EZ5/.test(e)); }); if (ez.length) return null; x.cg = 1; if (tag) x[tag] = id ? CI[id].n : 1; return x; }
    ord.forEach(function (id, n) { known._me = id;
      var first = null; for (var t = 0; t < 8 && !first; t++) { var z = B.nameMcq(rng(seed + n * 101 + t), p, { fam: "c:" + id, pref: Object.keys(known).filter(function (q) { return CI[q]; }) }); if (z) first = wrap(z, id, "nw"); }
      known[id] = 1; var cd = card(id, known);
      if (first) cur.push(first); else cd.lh0 = 1; cur.push(cd);
      var prac = null, forms = shuf(R, ["defOx", "defCloze", "tab", "tabOx", "tabCloze"]); for (var f = 0; f < forms.length && !prac; f++) for (var t2 = 0; t2 < 6 && !prac; t2++) { var fam = forms[f].indexOf("def") === 0 ? "c:" + id : null, fn = B[forms[f]], w;
        if (fam) w = fn(rng(seed * 7 + n * 13 + t2), p, { fam: fam }); else { var cells = []; KB.T.forEach(function (T) { if (T.p !== p) return; T.rows.forEach(function (r, ri) { if (r.c === id) Object.keys(T.cols).forEach(function (k) { cells.push("t:" + T.id + ":" + ri + ":" + k); }); }); }); if (!cells.length) continue; w = fn(rng(seed * 11 + n * 17 + t2), p, { fam: pick(R, cells) }); }
        if (w && !(w.t === "mcq" && w.o.some(function (o) { var q = idOf(o); return q && !known[q] && CI[q].p === p; })) && tagText(w.q).every(function (q) { return known[q] || CI[q].p !== p; })) prac = wrap(w); }
      if (prac) cur.push(prac);
      /* 연결고리: 이 개념이 들어간 과정을 이번에 처음 다 배웠으면 과정 문제 */
      seqs(p).forEach(function (S) { if (usedSeq[S.id] || S.kw.indexOf(id) < 0) return; if (!S.kw.every(function (q) { return known[q] || !CI[q] || CI[q].p !== p; })) return; usedSeq[S.id] = 1;
        var lk = null; for (var t3 = 0; t3 < 6 && !lk; t3++) { var g = S.c ? pick(R, [B.prev, B.next, B.order]) : pick(R, [B.order, B.next]); lk = wrap(g(rng(seed * 3 + n * 29 + t3), p, { fam: "s:" + S.id })); } if (lk) { lk.lk = 1; cur.push(lk); } });
      cnt++; var qn = cur.filter(function (z) { return z.t !== "learn"; }).length, rem = ord.length - 1 - n; if ((qn >= 11 && rem >= 3) || n === ord.length - 1) { var ids = ord.slice(n + 1 - cnt, n + 1).slice(-5); cnt = 0; var have = {}; cur.forEach(function (z) { if (z.sig) have[z.sig] = 1; }); for (var xt = 0; xt < 30 && cur.filter(function (z) { return z.t !== "learn"; }).length < 10; xt++) { var cid = pick(R, ids), fm = pick(R, ["defOx", "defCloze", "defMcq", "bogiF"]), ex = wrap(B[fm](rng(seed * 13 + n * 7 + xt), p, { fam: "c:" + cid })); if (ex && !have[ex.sig]) { have[ex.sig] = 1; cur.push(ex); } }
        if (ids.length >= 3) cur.push({ t: "match", q: "이번에 모은 카드: 이름과 설명을 짝지어 봐.", pairs: ids.map(function (q) { return [CI[q].n, CI[q].d]; }), kc: [], kn: ids.map(nm), cg: 1, fam: "m:" + p, form: "cgMatch", gid: "cgMatch", e: ids.map(function (q) { return CI[q].n + ": " + CI[q].d; }).join(" / ") }); lessons.push(cur); cur = []; } });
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
  X.heatbud = function (R, p) { var r = pick(R, [25, 28, 30, 32, 35]), A = pick(R, [18, 20, 22, 24]), S = 100 - r - A, m = Math.floor(R() * 2), x = mk("calc", p, "heatbud");
    x.q = "지구에 들어오는 태양 복사 에너지를 100이라 할 때 " + r + "은(는) 반사되고 " + A + "은(는) 대기가 흡수한다. " + (m ? "지표가 흡수하는 양은 얼마일까?" : "지구가 복사 평형 상태라면 지구가 우주로 내보내는 지구 복사 에너지는 얼마일까?");
    x.q = x.q.replace(r + "은(는)", josa(String(r), "은")).replace(A + "은(는)", josa(String(A), "은")); x.a = m ? S : 100 - r; x.un = ""; x.tol = 1e-6; x._kc = m ? ["heatbud", "solarrad"] : ["radeq", "earthrad"]; x._calc = { k: "heatbud", r: r, A: A, m: m };
    x.e = m ? "100 − 반사 " + r + " − 대기 흡수 " + A + " = " + S : "흡수한 " + (100 - r) + "만큼 내보내야 온도가 일정하다"; x.steps = m ? 2 : 2; return x; };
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
    var others = [].concat.apply([], KB.S.filter(function (s) { return s !== S && s.c && s.p !== p; }).map(function (s) { return s.it; })).filter(function (t) { return S.it.indexOf(t) < 0; });
    var ds = S.it.filter(function (t, k) { return k < i || k > i + 2; }).slice(0, 3); var ab = words(a + " " + m + " " + b); others = shuf(R, others).filter(function (u) { return !words(u).some(function (w) { return ab.indexOf(w) >= 0; }); }); others.forEach(function (t) { if (ds.length < 3 && ds.indexOf(t) < 0 && nz(t) !== nz(m)) ds.push(t); }); if (ds.length < 3) return null;
    var x = mk("mcq", p, "hMid"); LASTFAM = "h:mid:" + S.id; x.q = "다음 흐름에서 ( ) 안에 들어갈 단계는?"; x.p = a + " → ( ) → " + b; setMcq(x, R, m, ds.slice(0, 3));
    x._kc = tagText(a).concat(tagText(m), tagText(b)); x._imp = (S.kw || []).slice(); x._kn = (S.kw || []).filter(function (k) { return x._kc.indexOf(k) < 0; }).concat([].concat.apply([], ds.map(tagText))); x._truth = { mid: [S.id, i] }; x.e = S.it.join(" → "); x.steps = 2; return x; };
  /* 4. 같은 표에서만 뽑은 ㄱㄴㄷ(헷갈리는 짝끼리) */
  H.hBogi = function (R, p) { var ts = tabs(p).map(function (T) { return { T: T, mk: B.tabOx, t: T.t, kw: T.kw, id: T.id }; }); if (!ts.length) ts = KB.K.filter(function (K) { return K.p === p; }).map(function (K) { return { T: K, mk: B.klsOx, t: K.t, kw: K.kw, id: K.id }; }); if (!ts.length) return null; var n4 = R() < 0.5 ? 4 : 3; var Z = pick(R, ts), T = { t: Z.t, kw: Z.kw, id: Z.id }, st = [], seen = {}, rowSeen = {};
    for (var u = 0; u < 200 && st.length < n4; u++) { var o = Z.mk(R, p); if (!o || o.q.indexOf("[" + T.t + "]") !== 0 || seen[nz(o.q)]) continue; var rk = o._truth && (o._truth.tabOx ? "r" + o._truth.tabOx[1] + ":" + o._truth.tabOx[2] : o._truth.klsOx ? "r" + o._truth.klsOx[1] : ""); if (rk && rowSeen[rk]) continue; seen[nz(o.q)] = 1; if (rk) rowSeen[rk] = 1; finalize(o); st.push(o); }
    if (st.length < 3) return null; var nt = st.filter(function (o) { return o.a; }).length; if (nt === 0 || nt === st.length) return null; LASTFAM = "h:bogi:" + T.id;
    var x = mk("bogi", p, "hBogi"); x.q = "[" + T.t + "] 옳은 것만을 <보기>에서 있는 대로 골라 봐."; x.st = st.map(function (o) { return o.q.replace("[" + T.t + "] ", ""); }); x.a = []; st.forEach(function (o, i) { if (o.a) x.a.push(i); });
    x._kc = (T.kw || []).slice(); x._imp = x._kc.slice(); x._kn = [].concat.apply([], st.map(function (o) { return o._kc; })); x._sub = st; x.e = st.map(function (o, i) { return "ㄱㄴㄷ".charAt(i) + ". " + (o.a ? "옳음" : "틀림 → " + o.e); }).join(" / "); x.steps = 3; return x; };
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
  var HW = { hVar: 4, hRes: 3, hMid: 3, hBogi: 1, hPick: 3, hNeut2: 2, hEff2: 2 };
  function makeHard(p, seed) { var R = rng(seed), names = Object.keys(HW);
    for (var tries = 0; tries < 30; tries++) { var tot = 0; names.forEach(function (n) { tot += HW[n]; }); var r = R() * tot, i; for (i = 0; i < names.length; i++) { r -= HW[names[i]]; if (r <= 0) break; } var k = names[Math.min(i, names.length - 1)];
      LASTFAM = null; var x = H[k](R, p); if (!x) continue; finalize(x); x.fam = LASTFAM || x.fam; x.hard = 1; if (easy(x).length || audit(x).length) continue; x.seed = seed; return x; }
    return null; }
  var W = { defMcq: 3, nameMcq: 3, defOx: 2, defMatch: 1, tab: 4, tabR: 3, tabOx: 3, tabCloze: 3, tabMatch: 2, order: 2, next: 2, drag: 2, klsMcq: 2, klsNeg: 1.5, klsOx: 1.5, fCloze: 3, fOx: 2.5, bogi: 2, calc: 2.5, tabSpot: 2.5, defCloze: 2, seqSlot: 2, prev: 1.5, tabSlot: 2, dataEff: 1.5, dataNeut: 1.5 };
  function make(p, seed, only) {
    var R = rng(seed), names = only ? [only] : Object.keys(W), tot = 0, i, k;
    for (var tries = 0; tries < 30; tries++) {
      if (only) k = only; else { tot = 0; names.forEach(function (n) { tot += W[n]; }); var r = R() * tot; for (i = 0; i < names.length; i++) { r -= W[names[i]]; if (r <= 0) break; } k = names[Math.min(i, names.length - 1)]; }
      LASTFAM = null; var x = B[k](R, p); if (x) { finalize(x); if (easy(x).length) continue; x.seed = seed; return x; }
    }
    return null;
  }

  /* ---------- 난이도 ---------- */
  var BASE = { defMcq: 1.3, nameMcq: 1.2, defOx: 0.9, defMatch: 1.9, tab: 1.6, tabR: 1.8, tabOx: 1.2, tabCloze: 1.5, tabMatch: 2.0, order: 1.8, next: 2.0, drag: 1.9, klsMcq: 1.4, klsNeg: 2.0, klsOx: 0.9, fCloze: 1.4, fOx: 1.0, bogi: 2.4, eff: 1.7, neut: 2.0, neutK: 1.8, cuo: 1.6, agcu: 1.8, heatbud: 1.7, pyr: 1.6, induct: 2.1, indStr: 1.4, power: 1.3, loss: 2.3, tabSpot: 2.0, fSpot: 1.8, defCloze: 1.5, seqSlot: 2.2, prev: 2.2, tabSlot: 2.3, dataEff: 2.3, dataNeut: 2.6, bogiF: 2.4 };
  BASE.hVar = 3.0; BASE.hRes = 2.8; BASE.hMid = 2.7; BASE.hBogi = 2.6; BASE.hNeut2 = 2.5; BASE.hEff2 = 2.4;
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
      if (!shown && x.gid !== "fCloze" && x.gid !== "fOx" && x.gid !== "fSpot") push("A6", "핵심 키워드가 화면에 없음 " + c.n); });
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
    if (x.t === "drag") { if (x.it.length !== x.c.length) push("D1", "분류 길이"); if (uniq(x.it).length !== x.it.length) push("D2", "분류 항목 중복"); x.cat.forEach(function (c, i) { if (x.c.indexOf(i) < 0) push("D3", "빈 칸: " + c); }); var Kd = KB.K.filter(function (k) { return k.id === x._truth.kls; })[0]; x.it.forEach(function (s, i) { var q = Kd.it.filter(function (t) { return t[0] === s; })[0]; if (!q || q[1] !== x.c[i]) push("U1", "분류 정답 어긋남 " + s); }); }
    if (x.t === "match") { if (x.pairs.length < 3) push("P1", "짝 부족"); var L = x.pairs.map(function (q) { return nz(q[0]); }), Rr = x.pairs.map(function (q) { return nz(q[1]); }); if (uniq(L).length !== L.length || uniq(Rr).length !== Rr.length) push("P2", "짝 중복");
      if (x.gid === "tabMatch") { var Tm = tabT(x._truth.match[0]); x.pairs.forEach(function (q) { Tm.rows.forEach(function (r) { var has = vals(r, x._truth.match[1]).map(nz).indexOf(nz(q[1])) >= 0; if (rowName(r) === q[0] && !has) push("U1", "짝 틀림"); if (rowName(r) !== q[0] && has && x.pairs.some(function (z) { return z[0] === rowName(r); })) push("U2", "다른 짝도 참 " + q[1]); }); }); } }
    if (x.t === "bogi") { if (x.st.length !== 3) push("B1", "보기 수"); if (!x.a.length) push("B2", "옳은 것 없음"); x._sub.forEach(function (o) { audit(o).forEach(function (e) { push("B3", e); }); }); if (uniq(x.st).length !== x.st.length) push("B4", "보기 중복"); }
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
    else if (c.k === "heatbud") a = c.m ? 100 - c.r - c.A : 100 - c.r;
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

  return { makeHard: makeHard, H: H, make: make, cgPath: cgPath, card: card, cgOrder: cgOrder, KD: KD, finalize: finalize, rng: rng, review: review, easy: easy, famsOf: famsOf, FORMS: FORMS, audit: audit, diff: diff, calib: calib, setWeights: setWeights, DCUT: DCUT, B: B, X: X, W: W, CI: CI, tagText: tagText, josa: josa, batchim: batchim, parts: Object.keys(KB.P), KB: KB };
})(typeof SC2KB !== "undefined" ? SC2KB : require("./kb.js"));
if (typeof module !== "undefined") module.exports = SC2;
