/* 한국사2 문제 생성기 = sc2 엔진(SC2ENG) + 한국사 지식 그래프(hk2/kb.js)
 * 교과서마다 다른 이름(KB.BN): 앱에서 고른 교과서(S.tbk.hk)를 읽어, 엔진을 만들기 전에 개념 이름과 문장 속 이름을 바꿈 */
function HB(w) { var k = String(w).charCodeAt(String(w).length - 1); return k >= 0xAC00 && k <= 0xD7A3 ? (k - 0xAC00) % 28 !== 0 : false; }
function HK2BOOK(KB, bk) {
  var M = KB.BN && KB.BN[bk]; if (!M) return KB;
  var rep = [];
  KB.C.forEach(function (c) { var n = M[c[0]]; if (!n || n === c[1]) return; rep.push([c[1], n]); c[7] = [c[1]].concat((c[7] || []).filter(function (a) { return a !== n; })); c[1] = n; });
  function fix(s) { if (typeof s !== "string") return s; rep.forEach(function (r) { var o = r[0], n = r[1], out = "", i = 0, j;
      while ((j = s.indexOf(o, i)) >= 0) { var pre = s.slice(Math.max(0, j - (n.length - o.length)), j); if (n.length > o.length && n.slice(-o.length) === o && pre === n.slice(0, n.length - o.length)) { out += s.slice(i, j + o.length); } else { out += s.slice(i, j) + n; var nx = s.charAt(j + o.length), J = { "은": "는", "는": "은", "이": "가", "가": "이", "을": "를", "를": "을", "과": "와", "와": "과" }, bo = HB(o), bn = HB(n); if (bo !== bn && J[nx] && !/[가-힣]/.test(s.charAt(j + o.length + 1))) { out += (bn ? { "는": "은", "가": "이", "를": "을", "와": "과" }[nx] || nx : { "은": "는", "이": "가", "을": "를", "과": "와" }[nx] || nx); i = j + o.length + 1; continue; } } i = j + o.length; }
      s = out + s.slice(i); }); return s; }
  function walk(v) { if (typeof v === "string") return fix(v); if (Array.isArray(v)) return v.map(walk); if (v && typeof v === "object") { Object.keys(v).forEach(function (k) { v[k] = walk(v[k]); }); return v; } return v; }
  ["F", "S", "K", "DG", "T"].forEach(function (k) { KB[k] = walk(KB[k]); });
  Object.keys(KB.DT || {}).forEach(function (k) { KB.DT[k] = fix(KB.DT[k]); });
  Object.keys(KB.EX || {}).forEach(function (k) { KB.EX[k] = walk(KB.EX[k]); });
  KB.C.forEach(function (c) { c[4] = fix(c[4]); });
  KB.BOOK = bk; return KB;
}
var HK2 = (function () {
  var KB = typeof HK2KB !== "undefined" ? HK2KB : require("./kb.js");
  var bk = typeof process !== "undefined" && process.env && process.env.HKBOOK;
  try { if (typeof localStorage !== "undefined") { var st = JSON.parse(localStorage.getItem("hsk_v1") || "{}"); bk = (st.tbk || {}).hk || bk; } } catch (e) {}
  if (bk) HK2BOOK(KB, bk);
  var ENG = typeof SC2ENG !== "undefined" ? SC2ENG : require("../sc2/gen.js").ENG;
  return ENG(KB);
})();
if (typeof module !== "undefined") module.exports = HK2;
