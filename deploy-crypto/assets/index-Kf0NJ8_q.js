var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { R as React, j as jsxRuntimeExports, r as reactExports, e as each, c as callback, g as getRelativePosition, v as valueOrDefault, a as almostEquals, s as sign, _ as _isPointInArea, C as Chart, b as CategoryScale, L as LinearScale, P as PointElement, d as LineElement, f as LineController, p as plugin_title, h as plugin_tooltip, i as plugin_legend, T as TimeScale, S as ScatterController, k as Chart$1 } from "../js/chunk-DoCe81OW.js";
import { a as requireReactDom, g as getDefaultExportFromCjs } from "../js/chunk-Q6PcW28w.js";
import "../js/chunk-DwQuZU3s.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
var client = {};
var hasRequiredClient;
function requireClient() {
  if (hasRequiredClient) return client;
  hasRequiredClient = 1;
  var m = requireReactDom();
  {
    client.createRoot = m.createRoot;
    client.hydrateRoot = m.hydrateRoot;
  }
  return client;
}
var clientExports = requireClient();
const searilizeError = (error) => {
  if (error instanceof Error) {
    return error.message + "\n" + error.stack;
  }
  return JSON.stringify(error, null, 2);
};
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error
    };
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border border-red-500 rounded", "data-matrix-id": "src/components/ErrorBoundary.tsx:26:8", "data-matrix-name": "div", "data-component-path": "src/components/ErrorBoundary.tsx", "data-component-line": "26", "data-component-file": "ErrorBoundary.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-4%20border%20border-red-500%20rounded%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-red-500", "data-matrix-id": "src/components/ErrorBoundary.tsx:27:10", "data-matrix-name": "h2", "data-component-path": "src/components/ErrorBoundary.tsx", "data-component-line": "27", "data-component-file": "ErrorBoundary.tsx", "data-component-name": "h2", "data-component-content": "%7B%22className%22%3A%22text-red-500%22%7D", children: "Something went wrong." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "mt-2 text-sm", "data-matrix-id": "src/components/ErrorBoundary.tsx:28:10", "data-matrix-name": "pre", "data-component-path": "src/components/ErrorBoundary.tsx", "data-component-line": "28", "data-component-file": "ErrorBoundary.tsx", "data-component-name": "pre", "data-component-content": "%7B%22className%22%3A%22mt-2%20text-sm%22%7D", children: searilizeError(this.state.error) })
      ] });
    }
    return this.props.children;
  }
}
const scriptRel = "modulepreload";
const assetsURL = function(dep) {
  return "/" + dep;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    let allSettled2 = function(promises) {
      return Promise.all(
        promises.map(
          (p2) => Promise.resolve(p2).then(
            (value) => ({ status: "fulfilled", value }),
            (reason) => ({ status: "rejected", reason })
          )
        )
      );
    };
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = allSettled2(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e2 = new Event("vite:preloadError", {
      cancelable: true
    });
    e2.payload = err;
    window.dispatchEvent(e2);
    if (!e2.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
function b(...e2) {
  if (e2.length > 0) {
    let r = e2[0].length;
    for (let o = 1; o < e2.length; o++) if (e2[o].length !== r) throw new Error(`values length at ${o} not ${r}`);
  }
}
function L(e2) {
  return e2.map((r) => Math.abs(r));
}
function C(e2, r) {
  b(e2, r);
  let o = new Array(e2.length);
  for (let t = 0; t < o.length; t++) o[t] = e2[t] + r[t];
  return o;
}
function M(e2, r) {
  let o = new Array(r.length);
  for (let t = 0; t < r.length; t++) o[t] = r[t] + e2;
  return o;
}
function l(e2, r) {
  b(e2, r);
  let o = new Array(e2.length);
  for (let t = 0; t < o.length; t++) o[t] = e2[t] / r[t];
  return o;
}
function R(e2, r) {
  let o = new Array(r.length);
  for (let t = 0; t < r.length; t++) o[t] = r[t] / e2;
  return o;
}
function h(e2, r) {
  b(e2, r);
  let o = new Array(e2.length);
  for (let t = 0; t < o.length; t++) o[t] = e2[t] * r[t];
  return o;
}
function p(e2, r) {
  let o = new Array(r.length);
  for (let t = 0; t < o.length; t++) o[t] = r[t] * e2;
  return o;
}
function u(e2, r) {
  b(e2, r);
  let o = new Array(e2.length);
  for (let t = 0; t < o.length; t++) o[t] = e2[t] - r[t];
  return o;
}
function O(e2, r, o) {
  let t = new Array(o.length);
  for (let i = 0; i < t.length; i++) i < e2 ? t[i] = r : t[i] = o[i - e2];
  return t;
}
function F(e2, r) {
  return O(e2, 0, r);
}
function Ct(e2, r, o) {
  let t = o.length, i = Array(t).fill(r);
  for (let n = e2; n < t; n++) {
    let m = (n - e2 + t) % t;
    i[m] = o[n];
  }
  return i;
}
function ge(e2, r) {
  return Ct(e2, 0, r);
}
function E(e2, r) {
  return u(r, F(e2, r));
}
function de(e2) {
  return e2.map((r) => r >= 0 ? 1 : -1);
}
function At(...e2) {
  b(...e2);
  let r = new Array(e2[0].length);
  for (let o = 0; o < r.length; o++) {
    r[o] = new Array(e2.length);
    for (let t = 0; t < r[o].length; t++) r[o][t] = e2[t][o];
  }
  return r;
}
function V(...e2) {
  return At(...e2).map((r) => Math.max(...r));
}
function T(e2, r, o) {
  let t = new Array((r - e2) / o);
  for (let i = 0; i < t.length; i++) t[i] = e2 + o * i;
  return t;
}
function be(e2, r) {
  return e2.map((o) => Math.pow(o, r));
}
function xe(e2) {
  return e2.map((r) => Math.sqrt(r));
}
var x = ((t) => (t[t.SELL = -1] = "SELL", t[t.HOLD = 0] = "HOLD", t[t.BUY = 1] = "BUY", t))(x || {});
var yt = ((n) => (n[n.SYMBOL = 0] = "SYMBOL", n[n.NAME = 1] = "NAME", n[n.STRATEGY = 2] = "STRATEGY", n[n.GAIN = 3] = "GAIN", n[n.ACTION = 4] = "ACTION", n))(yt || {});
var St = { period: 2 };
function d(e2, r = {}) {
  let { period: o } = { ...St, ...r }, t = new Array(e2.length), i = 0;
  for (let n = 0; n < e2.length; n++) i += e2[n], n >= o ? (i -= e2[n - o], t[n] = i / o) : t[n] = i / (n + 1);
  return t;
}
var Y = { fast: 5, slow: 34 };
function Ae(e2, r, o = {}) {
  let { fast: t, slow: i } = { ...Y, ...o }, n = R(2, C(r, e2)), m = d(n, { period: t }), s = d(n, { period: i });
  return u(m, s);
}
function ye(e2, r = {}) {
  let o = { ...Y, ...r };
  return Ae(e2.highs, e2.lows, o).map((i) => i > 0 ? 1 : i < 0 ? -1 : 0);
}
var G = { short: 9, medium: 26, long: 52, close: 26 }, W = ({ period: e2, highs: r, lows: o, projection: t = 0 }) => (i, n, m) => {
  if (m < e2 - 1) return [...i, 0];
  let s = m + 1 - e2, c = m - t + 1, a = Math.max(...r.slice(s, c)), f = Math.min(...o.slice(s, c));
  return [...i, (a + f) / 2];
}, Rt = ({ highs: e2, lows: r, short: o }) => e2.reduce(W({ period: o, highs: e2, lows: r }), []), wt = ({ highs: e2, lows: r, medium: o }) => e2.reduce(W({ period: o, highs: e2, lows: r }), []), Mt = ({ tenkanSen: e2, kijunSen: r, medium: o }) => {
  let t = new Array(r.length + o).fill(0);
  return r.forEach((i, n) => {
    i && (t[n + o] = (i + e2[n]) / 2);
  }), t;
}, Dt = ({ highs: e2, lows: r, long: o, medium: t }) => new Array(e2.length + t).fill(0).reduce(W({ period: o + t, highs: e2, lows: r, projection: t }), []);
function Se(e2, r, o, t = {}) {
  b(e2, r, o);
  let { short: i, medium: n, long: m, close: s } = { ...G, ...t }, c = Rt({ highs: e2, lows: r, short: i }), a = wt({ highs: e2, lows: r, medium: n });
  return { tenkan: c, kijun: a, ssa: Mt({ tenkanSen: c, kijunSen: a, medium: n }), ssb: Dt({ highs: e2, lows: r, medium: n, long: m }), laggingSpan: ge(s, o) };
}
function Re(e2, r = {}) {
  let o = { ...G, ...r }, t = Se(e2.highs, e2.lows, e2.closings, o), i = new Array(t.kijun.length);
  for (let n = 0; n < i.length; n++) t.ssa[n] > t.ssb[n] ? i[n] = 1 : t.ssa[n] < t.ssb[n] ? i[n] = -1 : i[n] = 0;
  return i;
}
var Lt = { period: 4 };
function j(e2, r = {}) {
  let { period: o } = { ...Lt, ...r }, t = new Array(e2.length), i = 0;
  for (let n = 0; n < e2.length; n++) {
    let m = n + 1;
    n < o ? i += e2[n] : (i = t[n - 1] * (o - 1) + e2[n], m = o), t[n] = i / m;
  }
  return t;
}
var vt = { period: 14 };
function we(e2, r = {}) {
  let { period: o } = { ...vt, ...r }, t = new Array(e2.length), i = new Array(e2.length);
  t[0] = i[0] = 0;
  for (let a = 1; a < e2.length; a++) {
    let f = e2[a] - e2[a - 1];
    f > 0 ? (t[a] = f, i[a] = 0) : (i[a] = -f, t[a] = 0);
  }
  let n = j(t, { period: o }), m = j(i, { period: o }), s = new Array(e2.length), c = new Array(e2.length);
  s[0] = c[0] = 0;
  for (let a = 1; a < e2.length; a++) c[a] = n[a] / m[a], s[a] = 100 - 100 / (1 + c[a]);
  return s;
}
function Me(e2) {
  let r = we(e2.closings, { period: 2 }), o = new Array(r.length);
  for (let t = 0; t < o.length; t++) r[t] < 10 ? o[t] = 1 : r[t] > 90 ? o[t] = -1 : o[t] = 0;
  return o;
}
var P = class e {
  constructor() {
    this.root = null;
  }
  insert(r) {
    let o = { value: r, left: null, right: null };
    if (this.root === null) {
      this.root = o;
      return;
    }
    let t = this.root, i = false;
    for (; !i; ) o.value <= t.value ? t.left === null ? (t.left = o, i = true) : t = t.left : t.right === null ? (t.right = o, i = true) : t = t.right;
  }
  remove(r) {
    let o = { node: this.root, parent: null };
    for (; o.node !== null; ) {
      if (r === o.node.value) return this.removeNode(o), true;
      o.parent = o.node, r < o.node.value ? o.node = o.node.left : o.node = o.node.right;
    }
    return false;
  }
  min() {
    let r = e.minNode(this.root);
    if (r.node === null) throw new Error("Tree empty");
    return r.node.value;
  }
  max() {
    let r = e.maxNode(this.root);
    if (r.node === null) throw new Error("Tree empty");
    return r.node?.value;
  }
  removeNode(r) {
    if (r.node !== null) if (r.node.left !== null && r.node.right !== null) {
      let o = e.minNode(r.node.right);
      o.parent === null && (o.parent = r.node), this.removeNode(o), o.node !== null && (r.node.value = o.node.value);
    } else {
      let o = null;
      r.node.left !== null ? o = r.node.left : o = r.node.right, r.parent === null ? this.root = o : r.parent.left === r.node ? r.parent.left = o : r.parent.right = o;
    }
  }
  static minNode(r) {
    let o = { node: null, parent: null };
    if (r !== null) for (o.node = r; o.node.left !== null; ) o.parent = o.node, o.node = o.node.left;
    return o;
  }
  static maxNode(r) {
    let o = { node: null, parent: null };
    if (r !== null) for (o.node = r; o.node.right !== null; ) o.parent = o.node, o.node = o.node.right;
    return o;
  }
};
var It = { period: 4 };
function S(e2, r = {}) {
  let { period: o } = { ...It, ...r }, t = new Array(e2.length), i = new P();
  for (let n = 0; n < e2.length; n++) i.insert(e2[n]), n >= o && i.remove(e2[n - o]), t[n] = i.min();
  return t;
}
var Ot = { period: 4 };
function y(e2, r = {}) {
  let { period: o } = { ...Ot, ...r }, t = new Array(e2.length), i = new P();
  for (let n = 0; n < e2.length; n++) i.insert(e2[n]), n >= o && i.remove(e2[n - o]), t[n] = i.max();
  return t;
}
var K = { kPeriod: 14, dPeriod: 3 };
function De(e2, r, o, t = {}) {
  let { kPeriod: i, dPeriod: n } = { ...K, ...t }, m = y(e2, { period: i }), s = S(r, { period: i }), c = p(100, l(u(o, s), u(m, s))), a = d(c, { period: n });
  return { k: c, d: a };
}
function Le(e2, r = {}) {
  let o = { ...K, ...r }, t = De(e2.highs, e2.lows, e2.closings, o), i = new Array(t.k.length);
  for (let n = 0; n < i.length; n++) t.k[n] >= 80 && t.d[n] >= 80 ? i[n] = -1 : t.k[n] <= 20 && t.d[n] <= 20 ? i[n] = 1 : i[n] = 0;
  return i;
}
var X = { period: 14 };
function ve(e2, r, o, t = {}) {
  let { period: i } = { ...X, ...t }, n = y(e2, { period: i }), m = S(r, { period: i });
  return p(-100, l(u(n, o), u(n, m)));
}
function Ie(e2, r = {}) {
  let o = { ...X, ...r };
  return ve(e2.highs, e2.lows, e2.closings, o).map((i) => i <= -80 ? 1 : i >= -20 ? -1 : 0);
}
var Bt = { period: 12 };
function g(e2, r = {}) {
  let { period: o } = { ...Bt, ...r }, t = new Array(e2.length);
  if (t.length > 0) {
    let i = 2 / (1 + o), n = 1 - i;
    t[0] = e2[0];
    for (let m = 1; m < t.length; m++) t[m] = e2[m] * i + t[m - 1] * n;
  }
  return t;
}
var J = { fast: 14, slow: 30 };
function Oe(e2, r = {}) {
  let { fast: o, slow: t } = { ...J, ...r }, i = g(e2, { period: o }), n = g(e2, { period: t });
  return u(i, n);
}
function Be(e2, r = {}) {
  let { fast: o, slow: t } = { ...J, ...r }, i = Oe(e2.closings, { fast: o, slow: t }), n = new Array(i.length);
  for (let m = 0; m < n.length; m++) i[m] > 0 ? n[m] = 1 : i[m] < 0 ? n[m] = -1 : n[m] = 0;
  return n;
}
function _(e2) {
  let r = new Array(e2.length);
  if (e2.length > 0) {
    let o = null, t = 0;
    for (let i = 0; i < e2.length; i++) o !== e2[i] ? (o = e2[i], t = 0) : t++, r[i] = t;
  }
  return r;
}
var Q = { period: 25 };
function Ee(e2, r, o = {}) {
  b(e2, r);
  let { period: t } = { ...Q, ...o }, i = _(y(e2, { period: t })), n = _(S(r, { period: t })), m = p(100, R(t, M(t, p(-1, i)))), s = p(100, R(t, M(t, p(-1, n))));
  return { up: m, down: s };
}
function Pe(e2, r = {}) {
  let o = { ...Q, ...r }, t = Ee(e2.highs, e2.lows, o), i = new Array(t.up.length);
  for (let n = 0; n < i.length; n++) t.up[n] > t.down[n] ? i[n] = 1 : t.down[n] > t.up[n] ? i[n] = -1 : i[n] = 0;
  return i;
}
function ke(e2, r, o, t) {
  return l(u(t, e2), u(r, o));
}
function Fe(e2) {
  return ke(e2.openings, e2.highs, e2.lows, e2.closings).map((o) => o > 0 ? 1 : o < 0 ? -1 : 0);
}
function Et(e2, r) {
  b(e2, r);
  let o = 0, t = 0, i = 0, n = 0;
  for (let a = 0; a < e2.length; a++) o += e2[a], t += e2[a] * e2[a], i += r[a], n += e2[a] * r[a];
  let m = e2.length, s = (m * n - o * i) / (m * t - o * o), c = (i - s * o) / m;
  return { m: s, b: c };
}
function N(e2, r, o) {
  b(r, o);
  let t = new Array(r.length), i = new Array(r.length), n = 0, m = 0, s = 0, c = 0;
  for (let a = 0; a < r.length; a++) {
    n += r[a], m += r[a] * r[a], s += o[a], c += r[a] * o[a];
    let f = a + 1;
    a >= e2 && (n -= r[a - e2], m -= r[a - e2] * r[a - e2], s -= o[a - e2], c -= r[a - e2] * o[a - e2], f = e2), a > 0 ? (t[a] = (f * c - n * s) / (f * m - n * n), i[a] = (s - t[a] * n) / f) : (t[a] = 0, i[a] = 0);
  }
  return { m: t, b: i };
}
function Te(e2, r) {
  let o = Et(e2, r);
  return M(o.b, p(o.m, e2));
}
function Ne(e2) {
  let r = T(0, e2.length, 1), o = Te(r, e2);
  return p(100, l(u(e2, o), e2));
}
function qe(e2) {
  return Ne(e2.closings).map((o) => o > 0 ? 1 : o < 0 ? -1 : 0);
}
var $ = { rPeriod: 9, kPeriod: 3, dPeriod: 3 };
function He(e2, r, o, t = {}) {
  let { rPeriod: i, kPeriod: n, dPeriod: m } = { ...$, ...t }, s = y(e2, { period: i }), c = S(r, { period: i }), a = p(100, l(u(o, c), u(s, c))), f = d(a, { period: n }), w = d(f, { period: m }), I = u(p(3, f), p(2, w));
  return { k: f, d: w, j: I };
}
function Ue(e2, r = {}) {
  let o = { ...$, ...r }, t = He(e2.highs, e2.lows, e2.closings, o), i = new Array(t.k.length);
  for (let n = 0; n < i.length; n++) t.k[n] > t.d[n] && t.k[n] <= 20 ? i[n] = 1 : t.k[n] < t.d[n] && t.k[n] >= 80 ? i[n] = -1 : i[n] = 0;
  return i;
}
var z = { fast: 12, slow: 26, signal: 9 };
function Ye(e2, r = {}) {
  let { fast: o, slow: t, signal: i } = { ...z, ...r }, n = g(e2, { period: o }), m = g(e2, { period: t }), s = u(n, m), c = g(s, { period: i });
  return { macdLine: s, signalLine: c };
}
function Ge(e2, r = {}) {
  let o = { ...z, ...r }, t = Ye(e2.closings, o), i = new Array(t.macdLine.length);
  for (let n = 0; n < i.length; n++) t.macdLine[n] > t.signalLine[n] ? i[n] = 1 : t.macdLine[n] < t.signalLine[n] ? i[n] = -1 : i[n] = 0;
  return i;
}
var Z = ((t) => (t[t.FALLING = -1] = "FALLING", t[t.STABLE = 0] = "STABLE", t[t.RISING = 1] = "RISING", t))(Z || {});
var ee = { step: 0.02, max: 0.2 };
function We(e2, r, o, t = {}) {
  b(e2, r, o);
  let { step: i, max: n } = { ...ee, ...t }, m = new Array(e2.length), s = new Array(e2.length);
  m[0] = -1, s[0] = e2[0];
  let c = i, a = r[0];
  for (let f = 1; f < s.length; f++) {
    s[f] = s[f - 1] - (s[f - 1] - a) * c, m[f - 1] === -1 ? (s[f] = Math.max(s[f], e2[f - 1]), f > 1 && (s[f] = Math.max(s[f], e2[f - 2])), e2[f] >= s[f] && (s[f] = a)) : (s[f] = Math.min(s[f], r[f - 1]), f > 1 && (s[f] = Math.min(s[f], r[f - 2])), r[f] <= s[f] && (s[f] = a));
    let w = a;
    s[f] > o[f] ? (m[f] = -1, a = Math.min(a, r[f])) : (m[f] = 1, a = Math.max(a, e2[f])), m[f] !== m[f - 1] ? c = i : w !== a && c < n && (c += i);
  }
  return { trends: m, psarResult: s };
}
function je(e2, r = {}) {
  let o = { ...ee, ...r };
  return We(e2.highs, e2.lows, e2.closings, o).trends.map((i) => {
    switch (i) {
      case -1:
        return -1;
      case 1:
        return 1;
      case 0:
        return 0;
      default:
        return 0;
    }
  });
}
function k(e2, r, o) {
  return R(3, C(C(e2, r), o));
}
function Ke(e2) {
  let r = k(e2.highs, e2.lows, e2.closings), o = new Array(r.length);
  o[0] = 0;
  for (let t = 1; t < o.length; t++) r[t] > r[t - 1] ? o[t] = 1 : r[t] < r[t - 1] ? o[t] = -1 : o[t] = 0;
  return o;
}
var kt = { period: 4 };
function A(e2, r = {}) {
  let { period: o } = { ...kt, ...r }, t = new Array(e2.length), i = 0;
  for (let n = 0; n < e2.length; n++) i += e2[n], n >= o && (i -= e2[n - o]), t[n] = i;
  return t;
}
var te = { period: 14 };
function Xe(e2, r, o, t = {}) {
  b(e2, r, o);
  let { period: i } = { ...te, ...t }, n = F(1, o), m = L(u(e2, F(1, r))), s = L(u(r, F(1, e2))), c = A(m, { period: i }), a = A(s, { period: i }), f = V(u(e2, r), L(u(e2, n)), L(u(r, n))), w = A(f, { period: i }), I = l(c, w), D = l(a, w);
  return { plus: I, minus: D };
}
function Je(e2, r = {}) {
  let o = { ...te, ...r }, t = Xe(e2.highs, e2.lows, e2.closings, o), i = new Array(t.plus.length);
  for (let n = 0; n < i.length; n++) t.plus[n] > t.minus[n] ? i[n] = 1 : t.plus[n] < t.minus[n] ? i[n] = -1 : i[n] = 0;
  return i;
}
var re = { period: 20, multiplier: 4 };
function _e(e2, r, o, t = {}) {
  b(e2, r, o);
  let { period: i, multiplier: n } = { ...re, ...t }, m = l(u(e2, r), C(e2, r)), s = d(h(e2, M(1, p(n, m))), { period: i }), c = d(o, { period: i }), a = d(h(r, M(1, p(-1 * n, m))), { period: i });
  return { upper: s, middle: c, lower: a };
}
function Qe(e2, r = {}) {
  let o = { ...re, ...r }, t = _e(e2.highs, e2.lows, e2.closings, o), i = new Array(t.upper.length);
  for (let n = 0; n < i.length; n++) e2.closings[n] >= t.upper[n] ? i[n] = 1 : i[n] = -1;
  return i;
}
var Ft = { period: 4 };
function $e(e2, r = {}) {
  let { period: o } = { ...Ft, ...r }, t = new Array(e2.length), i = d(e2, { period: o });
  for (let n = 0; n < e2.length; n++) if (t[n] = 0, n >= o - 1) {
    let m = 0;
    for (let s = n - (o - 1); s <= n; s++) m += (e2[s] - i[n]) * (e2[s] - i[n]);
    t[n] = Math.sqrt(m / o);
  }
  return t;
}
var oe = { period: 20 };
function ze(e2, r = {}) {
  let { period: o } = { ...oe, ...r }, t = p(2, $e(e2, { period: o })), i = d(e2, { period: o }), n = C(i, t), m = u(i, t);
  return { upper: n, middle: i, lower: m };
}
function Ze(e2, r = {}) {
  let o = { ...oe, ...r }, t = ze(e2.closings, o), i = new Array(t.upper.length);
  for (let n = 0; n < i.length; n++) e2.closings[n] > t.upper[n] ? i[n] = -1 : e2.closings[n] < t.lower[n] ? i[n] = 1 : i[n] = 0;
  return i;
}
var ne = { period: 14, smooth: 3 };
function et(e2, r, o, t = {}) {
  let { period: i, smooth: n } = { ...ne, ...t }, m = T(0, o.length, 1), s = N(i, m, e2), c = N(i, m, r), a = C(e2, h(s.m, m)), f = C(r, h(c.m, m)), w = y(a, { period: i }), I = S(f, { period: i }), D = l(p(100, u(o, I)), u(w, I)), ht = g(D, { period: n });
  return { poResult: D, spoResult: ht };
}
function tt(e2, r = {}) {
  let o = { ...ne, ...r }, t = et(e2.highs, e2.lows, e2.closings, o), i = new Array(t.poResult.length);
  for (let n = 0; n < i.length; n++) t.poResult[n] > t.spoResult[n] ? i[n] = 1 : t.poResult[n] < t.spoResult[n] ? i[n] = -1 : i[n] = 0;
  return i;
}
var ie = { period: 20 };
function rt(e2, r, o, t, i = {}) {
  let { period: n } = { ...ie, ...i }, m = l(u(u(o, r), u(e2, o)), u(e2, r)), s = h(m, t);
  return l(A(s, { period: n }), A(t, { period: n }));
}
function ot(e2, r = {}) {
  let o = { ...ie, ...r };
  return rt(e2.highs, e2.lows, e2.closings, e2.volumes, o).map((i) => i < 0 ? 1 : i > 0 ? -1 : 0);
}
var me = { period: 14 };
function nt(e2, r, o, t = {}) {
  let { period: i } = { ...me, ...t }, n = E(1, R(2, C(e2, r))), m = l(R(1e8, o), u(e2, r));
  return d(l(n, m), { period: i });
}
function it(e2, r = {}) {
  let o = { ...me, ...r };
  return nt(e2.highs, e2.lows, e2.volumes, o).map((i) => i > 0 ? 1 : i < 0 ? -1 : 0);
}
var se = { period: 13 };
function mt(e2, r, o = {}) {
  let { period: t } = { ...se, ...o };
  return g(h(E(1, e2), r), { period: t });
}
function st(e2, r = {}) {
  let o = { ...se, ...r };
  return mt(e2.closings, e2.volumes, o).map((i) => i > 0 ? 1 : i < 0 ? -1 : 0);
}
var ue = { period: 14 };
function ut(e2, r, o, t, i = {}) {
  let { period: n } = { ...ue, ...i }, m = h(k(e2, r, o), t), s = de(E(1, m)), c = h(s, m), a = c.map((D) => D >= 0 ? D : 0), f = c.map((D) => D < 0 ? D : 0), w = l(A(a, { period: n }), A(p(-1, f), { period: n }));
  return M(100, p(-100, be(M(1, w), -1)));
}
function at(e2, r = {}) {
  let o = { ...ue, ...r };
  return ut(e2.highs, e2.lows, e2.closings, e2.volumes, o).map((i) => i >= 80 ? -1 : 1);
}
var ae = { start: 1e3, period: 255 };
function ft(e2, r, o = {}) {
  b(e2, r);
  let { start: t } = { ...ae, ...o }, i = new Array(e2.length);
  for (let n = 0; n < i.length; n++) n === 0 ? i[n] = t : r[n - 1] < r[n] ? i[n] = i[n - 1] : i[n] = i[n - 1] + (e2[n] - e2[n - 1]) / e2[n - 1] * i[n - 1];
  return i;
}
function ct(e2, r = {}) {
  let o = { ...ae, ...r }, t = ft(e2.closings, e2.volumes, o), i = g(t, { period: o.period }), n = new Array(t.length);
  for (let m = 0; m < n.length; m++) t[m] < i[m] ? n[m] = 1 : t[m] > i[m] ? n[m] = -1 : n[m] = 0;
  return n;
}
var fe = { period: 14 };
function lt(e2, r, o = {}) {
  let { period: t } = { ...fe, ...o };
  return l(A(h(e2, r), { period: t }), A(r, { period: t }));
}
function pt(e2, r = {}) {
  let o = { ...fe, ...r }, t = lt(e2.closings, e2.volumes, o);
  return u(t, e2.closings).map((n) => n > 0 ? 1 : n < 0 ? -1 : 0);
}
var Nt = ((n) => (n[n.STRATEGY = 0] = "STRATEGY", n[n.SCORE = 1] = "SCORE", n[n.MIN = 2] = "MIN", n[n.MAX = 3] = "MAX", n[n.AVERAGE = 4] = "AVERAGE", n))(Nt || {});
function dt(e2, r, o, t) {
  let i = l(u(u(o, r), u(e2, o)), u(e2, r)), n = h(i, t), m = new Array(n.length);
  for (let s = 0; s < m.length; s++) m[s] = n[s], s > 0 && (m[s] += m[s - 1]);
  return m;
}
var jt = { fast: 3, slow: 10 };
function zm(e2, r, o, t, i = {}) {
  let { fast: n, slow: m } = { ...jt, ...i }, s = dt(e2, r, o, t), c = u(g(s, { period: n }), g(s, { period: m }));
  return { adResult: s, cmoResult: c };
}
var Kt = { fast: 12, slow: 26, signal: 9 };
function rs(e2, r = {}) {
  let { fast: o, slow: t, signal: i } = { ...Kt, ...r }, n = g(e2, { period: o }), m = g(e2, { period: t }), s = p(100, l(u(n, m), m)), c = g(s, { period: i }), a = u(s, c);
  return { ppoResult: s, signal: c, histogram: a };
}
var Xt = { fast: 12, slow: 26, signal: 9 };
function ms(e2, r = {}) {
  let { fast: o, slow: t, signal: i } = { ...Xt, ...r }, n = g(e2, { period: o }), m = g(e2, { period: t }), s = p(100, l(u(n, m), m)), c = g(s, { period: i }), a = u(s, c);
  return { pvoResult: s, signal: c, histogram: a };
}
var Jt = { period: 3 };
function us(e2, r = {}) {
  let { period: o } = { ...Jt, ...r }, t = new Array(e2.length);
  for (let i = 0; i < e2.length; i++) i < o ? t[i] = 0 : t[i] = (e2[i] / e2[i - o] - 1) * 100;
  return t;
}
var _t = { period: 20 };
function Rs(e2, r, o, t = {}) {
  let { period: i } = { ..._t, ...t }, n = k(e2, r, o), m = d(n, { period: i }), s = d(L(u(n, m)), { period: i });
  return l(u(n, m), p(0.015, s));
}
var Qt = { period: 12 };
function Ls(e2, r = {}) {
  let { period: o } = { ...Qt, ...r }, t = g(e2, { period: o }), i = g(t, { period: o });
  return u(p(2, t), i);
}
var $t = { emaPeriod: 9, miPeriod: 25 };
function Es(e2, r, o = {}) {
  let { emaPeriod: t, miPeriod: i } = { ...$t, ...o }, n = g(u(e2, r), { period: t }), m = g(n, { period: t }), s = l(n, m);
  return A(s, { period: i });
}
var zt = { period: 14 };
function Ts(e2, r, o = {}) {
  let { period: t } = { ...zt, ...o };
  return d(u(r, e2), { period: t });
}
var Zt = { period: 4 };
function qs(e2, r = {}) {
  let { period: o } = { ...Zt, ...r }, t = 0, i = 0;
  return o % 2 === 0 ? (t = o / 2, i = t + 1) : (t = (o + 1) / 2, i = t), d(d(e2, { period: i }), { period: t });
}
var er = { period: 4 };
function Gs(e2, r = {}) {
  let { period: o } = { ...er, ...r }, t = g(e2, { period: o }), i = g(t, { period: o }), n = g(i, { period: o }), m = O(1, n[0], n);
  return l(u(n, m), m);
}
var tr = { period: 2 };
function Xs(e2, r = {}) {
  let { period: o } = { ...tr, ...r }, t = g(e2, { period: o }), i = g(t, { period: o }), n = g(i, { period: o });
  return C(u(p(3, t), p(3, i)), n);
}
var pe = { period: 20 };
function bt(e2, r, o = {}) {
  let { period: t } = { ...pe, ...o };
  return l(A(h(e2, r), { period: t }), A(r, { period: t }));
}
function xt(e2, r, o) {
  b(e2, r, o);
  let t = O(1, o[0], o);
  return V(u(e2, r), L(u(e2, t)), L(u(r, t)));
}
var rr = { period: 14 };
function H(e2, r, o, t = {}) {
  let { period: i } = { ...rr, ...t }, n = xt(e2, r, o), m = d(n, { period: i });
  return { trLine: n, atrLine: m };
}
var or = { period: 90 };
function Ou(e2, r = {}) {
  let { period: o } = { ...or, ...r }, t = l(u(e2.upper, e2.lower), e2.middle), i = g(t, { period: o });
  return { width: t, widthEma: i };
}
var nr = { period: 22 };
function Tu(e2, r, o, t = {}) {
  let { period: i } = { ...nr, ...t }, n = H(e2, r, o, { period: i }), m = p(3, n.atrLine), s = y(e2, { period: i }), c = S(r, { period: i }), a = u(s, m), f = C(c, m);
  return { long: a, short: f };
}
var ir = { period: 4 };
function Uu(e2, r = {}) {
  let { period: o } = { ...ir, ...r }, t = y(e2, { period: o }), i = S(e2, { period: o }), n = R(2, C(t, i));
  return { upper: t, middle: n, lower: i };
}
var mr = { period: 20 };
function Ku(e2, r, o, t = {}) {
  let { period: i } = { ...mr, ...t }, n = H(e2, r, o, { period: i }), m = p(2, n.atrLine), s = g(o, { period: i }), c = C(s, m), a = u(s, m);
  return { middle: s, upper: c, lower: a };
}
var sr = { period: 14 };
function $u(e2, r = {}) {
  let { period: o } = { ...sr, ...r }, t = y(e2, { period: o }), i = p(100, l(u(e2, t), t)), n = d(h(i, i), { period: o });
  return xe(n);
}
function la(e2, r) {
  b(e2, r);
  let o = new Array(e2.length);
  o[0] = 0;
  for (let t = 1; t < o.length; t++) o[t] = o[t - 1], e2[t] > e2[t - 1] ? o[t] += r[t] : e2[t] < e2[t - 1] && (o[t] -= r[t]);
  return o;
}
function ba(e2, r) {
  let o = O(1, e2[0], e2), t = h(r, l(u(e2, o), o));
  return A(t, { period: t.length });
}
function Wa(e2, r = {}) {
  let o = { ...pe, ...r }, t = d(e2.closings, o), i = bt(e2.closings, e2.volumes, o), n = new Array(i.length);
  for (let m = 0; m < n.length; m++) i[m] > t[m] ? n[m] = 1 : i[m] < t[m] ? n[m] = -1 : n[m] = 0;
  return n;
}
function calculateAllIndicators(data) {
  const results = {
    trend: {},
    momentum: {},
    volatility: {},
    volume: {}
  };
  try {
    results.trend.apo = Oe(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.aroon = Ee(data.highs, data.lows);
  } catch (e2) {
  }
  try {
    results.trend.bop = ke(data.openings, data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.trend.cfo = Ne(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.cci = Rs(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.trend.dema = Ls(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.ema = g(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.massIndex = Es(data.highs, data.lows);
  } catch (e2) {
  }
  try {
    results.trend.macd = Ye(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.mmax = y(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.mmin = S(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.msum = A(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.psar = We(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.trend.qstick = Ts(data.openings, data.closings);
  } catch (e2) {
  }
  try {
    results.trend.kdj = He(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.trend.rma = j(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.sma = d(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.since = _(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.trima = qs(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.trix = Gs(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.tema = Xs(data.closings);
  } catch (e2) {
  }
  try {
    results.trend.typicalPrice = k(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.trend.vwma = bt(data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.trend.vortex = Xe(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.momentum.ao = Ae(data.highs, data.lows);
  } catch (e2) {
  }
  try {
    results.momentum.cmo = zm(data.highs, data.lows, data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.momentum.ichimoku = Se(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.momentum.ppo = rs(data.closings);
  } catch (e2) {
  }
  try {
    results.momentum.pvo = ms(data.volumes);
  } catch (e2) {
  }
  try {
    results.momentum.roc = us(data.closings);
  } catch (e2) {
  }
  try {
    results.momentum.rsi = we(data.closings);
  } catch (e2) {
  }
  try {
    results.momentum.stoch = De(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.momentum.willr = ve(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.ab = _e(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.atr = H(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.bb = ze(data.closings);
  } catch (e2) {
  }
  try {
    const bb = ze(data.closings);
    results.volatility.bbw = Ou(bb);
  } catch (e2) {
  }
  try {
    results.volatility.ce = Tu(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.dc = Uu(data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.kc = Ku(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.mstd = $e(data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.po = et(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.tr = xt(data.highs, data.lows, data.closings);
  } catch (e2) {
  }
  try {
    results.volatility.ui = $u(data.closings);
  } catch (e2) {
  }
  try {
    results.volume.ad = dt(data.highs, data.lows, data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.cmf = rt(data.highs, data.lows, data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.emv = nt(data.highs, data.lows, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.fi = mt(data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.mfi = ut(data.highs, data.lows, data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.nvi = ft(data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.obv = la(data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.vpt = ba(data.closings, data.volumes);
  } catch (e2) {
  }
  try {
    results.volume.vwap = lt(data.closings, data.volumes);
  } catch (e2) {
  }
  return results;
}
function getLatestValue(value) {
  if (value === null || value === void 0) return "--";
  if (typeof value === "number") return value.toFixed(4);
  if (Array.isArray(value) && value.length > 0) {
    const last = value[value.length - 1];
    return typeof last === "number" ? last.toFixed(4) : "--";
  }
  if (typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length > 0) {
      const firstKey = keys[0];
      const subValue = value[firstKey];
      if (Array.isArray(subValue) && subValue.length > 0) {
        const last = subValue[subValue.length - 1];
        return typeof last === "number" ? last.toFixed(4) : "--";
      }
    }
  }
  return "--";
}
const INDICATOR_CATEGORIES = {
  trend: {
    name: "Trend Indicators",
    indicators: {
      apo: "APO",
      aroon: "Aroon",
      bop: "BOP",
      cfo: "CFO",
      cci: "CCI",
      dema: "DEMA",
      ema: "EMA",
      massIndex: "Mass Index",
      macd: "MACD",
      mmax: "MMAX",
      mmin: "MMIN",
      msum: "MSUM",
      psar: "PSAR",
      qstick: "Qstick",
      kdj: "KDJ",
      rma: "RMA",
      sma: "SMA",
      since: "Since Change",
      trima: "TRIMA",
      trix: "TRIX",
      tema: "TEMA",
      typicalPrice: "Typical Price",
      vwma: "VWMA",
      vortex: "Vortex"
    }
  },
  momentum: {
    name: "Momentum Indicators",
    indicators: {
      ao: "AO",
      cmo: "CMO",
      ichimoku: "Ichimoku Cloud",
      ppo: "PPO",
      pvo: "PVO",
      roc: "ROC",
      rsi: "RSI",
      stoch: "Stochastic",
      willr: "Williams %R"
    }
  },
  volatility: {
    name: "Volatility Indicators",
    indicators: {
      ab: "Acceleration Bands",
      atr: "ATR",
      bb: "Bollinger Bands",
      bbw: "BB Width",
      ce: "Chandelier Exit",
      dc: "Donchian Channel",
      kc: "Keltner Channel",
      mstd: "Moving Std Dev",
      po: "Projection Oscillator",
      tr: "True Range",
      ui: "Ulcer Index"
    }
  },
  volume: {
    name: "Volume Indicators",
    indicators: {
      ad: "A/D",
      cmf: "CMF",
      emv: "EMV",
      fi: "Force Index",
      mfi: "MFI",
      nvi: "NVI",
      obv: "OBV",
      vpt: "VPT",
      vwap: "VWAP"
    }
  }
};
function createAsset(data) {
  return {
    dates: data.timestamps,
    // Already Date[]
    openings: data.openings,
    highs: data.highs,
    lows: data.lows,
    closings: data.closings,
    volumes: data.volumes
  };
}
function calculateAllStrategies(data) {
  const asset = createAsset(data);
  const results = {
    trend: {},
    momentum: {},
    volatility: {},
    volume: {}
  };
  try {
    results.trend.apo = Be(asset, { fast: 12, slow: 26 });
  } catch (e2) {
    console.warn("APO strategy failed:", e2);
    results.trend.apo = [];
  }
  try {
    results.trend.aroon = Pe(asset, { period: 14 });
  } catch (e2) {
    console.warn("Aroon strategy failed:", e2);
    results.trend.aroon = [];
  }
  try {
    results.trend.bop = Fe(asset);
  } catch (e2) {
    console.warn("BOP strategy failed:", e2);
    results.trend.bop = [];
  }
  try {
    results.trend.cfo = qe(asset);
  } catch (e2) {
    console.warn("CFO strategy failed:", e2);
    results.trend.cfo = [];
  }
  try {
    results.trend.kdj = Ue(asset, { kPeriod: 9, dPeriod: 3 });
  } catch (e2) {
    console.warn("KDJ strategy failed:", e2);
    results.trend.kdj = [];
  }
  try {
    results.trend.macd = Ge(asset, { fast: 12, slow: 26, signal: 9 });
  } catch (e2) {
    console.warn("MACD strategy failed:", e2);
    results.trend.macd = [];
  }
  try {
    results.trend.psar = je(asset, { step: 0.02, max: 0.2 });
  } catch (e2) {
    console.warn("PSAR strategy failed:", e2);
    results.trend.psar = [];
  }
  try {
    results.trend.typprice = Ke(asset);
  } catch (e2) {
    console.warn("TypPrice strategy failed:", e2);
    results.trend.typprice = [];
  }
  try {
    results.trend.vwma = Wa(asset, { period: 14 });
  } catch (e2) {
    console.warn("VWMA strategy failed:", e2);
    results.trend.vwma = [];
  }
  try {
    results.trend.vortex = Je(asset, { period: 14 });
  } catch (e2) {
    console.warn("Vortex strategy failed:", e2);
    results.trend.vortex = [];
  }
  try {
    results.momentum.ao = ye(asset, { fast: 5, slow: 34 });
  } catch (e2) {
    console.warn("AO strategy failed:", e2);
    results.momentum.ao = [];
  }
  try {
    results.momentum.ichimoku = Re(asset, { short: 9, medium: 26, long: 52 });
  } catch (e2) {
    console.warn("Ichimoku strategy failed:", e2);
    results.momentum.ichimoku = [];
  }
  try {
    results.momentum.rsi2 = Me(asset);
  } catch (e2) {
    console.warn("RSI2 strategy failed:", e2);
    results.momentum.rsi2 = [];
  }
  try {
    results.momentum.stoch = Le(asset, { kPeriod: 14, dPeriod: 3 });
  } catch (e2) {
    console.warn("Stochastic strategy failed:", e2);
    results.momentum.stoch = [];
  }
  try {
    results.momentum.willr = Ie(asset, { period: 14 });
  } catch (e2) {
    console.warn("Williams %R strategy failed:", e2);
    results.momentum.willr = [];
  }
  try {
    results.volatility.ab = Qe(asset, { period: 20 });
  } catch (e2) {
    console.warn("Acceleration Bands strategy failed:", e2);
    results.volatility.ab = [];
  }
  try {
    results.volatility.bb = Ze(asset, { period: 20 });
  } catch (e2) {
    console.warn("Bollinger Bands strategy failed:", e2);
    results.volatility.bb = [];
  }
  try {
    results.volatility.po = tt(asset, { period: 14 });
  } catch (e2) {
    console.warn("Projection Oscillator strategy failed:", e2);
    results.volatility.po = [];
  }
  try {
    results.volume.cmf = ot(asset, { period: 20 });
  } catch (e2) {
    console.warn("CMF strategy failed:", e2);
    results.volume.cmf = [];
  }
  try {
    results.volume.emv = it(asset, { period: 14 });
  } catch (e2) {
    console.warn("EMV strategy failed:", e2);
    results.volume.emv = [];
  }
  try {
    results.volume.fi = st(asset, { period: 13 });
  } catch (e2) {
    console.warn("Force Index strategy failed:", e2);
    results.volume.fi = [];
  }
  try {
    results.volume.mfi = at(asset, { period: 14 });
  } catch (e2) {
    console.warn("MFI strategy failed:", e2);
    results.volume.mfi = [];
  }
  try {
    results.volume.nvi = ct(asset, { period: 14 });
  } catch (e2) {
    console.warn("NVI strategy failed:", e2);
    results.volume.nvi = [];
  }
  try {
    results.volume.vwap = pt(asset, { period: 14 });
  } catch (e2) {
    console.warn("VWAP strategy failed:", e2);
    results.volume.vwap = [];
  }
  return results;
}
function getLatestSignal(signals) {
  if (!signals || signals.length === 0) return null;
  const signal = signals[signals.length - 1];
  return signal === -1 || signal === 0 || signal === 1 ? signal : 0;
}
function getSignalText$1(signal) {
  if (signal === 1) return "BUY";
  if (signal === -1) return "SELL";
  return "HOLD";
}
const STRATEGY_CATEGORIES = {
  trend: {
    name: "Trend Strategies",
    strategies: {
      apo: "APO",
      aroon: "Aroon",
      bop: "BOP",
      cfo: "CFO",
      kdj: "KDJ",
      macd: "MACD",
      psar: "PSAR",
      typprice: "Typical Price",
      vwma: "VWMA",
      vortex: "Vortex"
    }
  },
  momentum: {
    name: "Momentum Strategies",
    strategies: {
      ao: "AO",
      ichimoku: "Ichimoku",
      rsi2: "RSI2",
      stoch: "Stochastic",
      willr: "Williams %R"
    }
  },
  volatility: {
    name: "Volatility Strategies",
    strategies: {
      ab: "Acceleration Bands",
      bb: "Bollinger Bands",
      po: "Projection Oscillator"
    }
  },
  volume: {
    name: "Volume Strategies",
    strategies: {
      cmf: "CMF",
      emv: "EMV",
      fi: "Force Index",
      mfi: "MFI",
      nvi: "NVI",
      vwap: "VWAP"
    }
  }
};
function calculateRSI(prices, period = 14) {
  if (prices.length < period + 1) {
    throw new Error(`Not enough data. Need at least ${period + 1} prices`);
  }
  const changes = [];
  for (let i = 1; i < prices.length; i++) {
    changes.push(prices[i] - prices[i - 1]);
  }
  const gains = changes.map((change) => change > 0 ? change : 0);
  const losses = changes.map((change) => change < 0 ? -change : 0);
  let avgGain = gains.slice(0, period).reduce((a, b2) => a + b2) / period;
  let avgLoss = losses.slice(0, period).reduce((a, b2) => a + b2) / period;
  const rsiValues = [];
  let rs2 = avgLoss === 0 ? 100 : avgGain / avgLoss;
  let rsi = 100 - 100 / (1 + rs2);
  rsiValues.push(rsi);
  for (let i = period; i < changes.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;
    rs2 = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi = 100 - 100 / (1 + rs2);
    rsiValues.push(rsi);
  }
  return rsiValues;
}
function calculateMACD(prices, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  if (prices.length < slowPeriod) {
    throw new Error(`Not enough data for MACD calculation`);
  }
  function calculateEMA(prices2, period) {
    const k2 = 2 / (period + 1);
    const ema = [prices2[0]];
    for (let i = 1; i < prices2.length; i++) {
      ema.push(prices2[i] * k2 + ema[i - 1] * (1 - k2));
    }
    return ema;
  }
  const fastEMA = calculateEMA(prices, fastPeriod);
  const slowEMA = calculateEMA(prices, slowPeriod);
  const macd = [];
  for (let i = 0; i < fastEMA.length; i++) {
    macd.push(fastEMA[i] - slowEMA[i]);
  }
  const signal = calculateEMA(macd, signalPeriod);
  const histogram = [];
  for (let i = 0; i < macd.length; i++) {
    histogram.push(macd[i] - signal[i]);
  }
  return { macd, signal, histogram };
}
function detectMarketCondition(prices, volumes, timeframe = "1h") {
  if (prices.length < 20) {
    return { condition: "ranging", strength: 0, adx: 0 };
  }
  const sma20 = calculateSMA(prices, 20);
  const sma10 = calculateSMA(prices, 10);
  if (sma20.length < 2 || sma10.length < 2) {
    return { condition: "ranging", strength: 0, adx: 0 };
  }
  const sma20Slope = (sma20[sma20.length - 1] - sma20[sma20.length - 10]) / sma20[sma20.length - 10];
  (sma10[sma10.length - 1] - sma10[sma10.length - 5]) / sma10[sma10.length - 5];
  prices.slice(-14);
  prices.slice(-14);
  const closeDiff = prices.map((p2, i) => i > 0 ? Math.abs(p2 - prices[i - 1]) : 0);
  closeDiff.slice(-14).reduce((a, b2) => a + b2, 0) / 14;
  const priceChange = (prices[prices.length - 1] - prices[prices.length - 14]) / prices[prices.length - 14];
  const volatility = (Math.max(...prices.slice(-14)) - Math.min(...prices.slice(-14))) / prices[prices.length - 14];
  const adx = Math.min(100, Math.abs(priceChange) * 1e3 + volatility * 500);
  const recentVolume = volumes.slice(-10).reduce((a, b2) => a + b2, 0) / 10;
  const averageVolume = volumes.slice(0, -10).reduce((a, b2) => a + b2, 0) / Math.max(1, volumes.length - 10);
  const volumeRatio = recentVolume / averageVolume;
  if (volatility > 0.05 || volumeRatio > 2) {
    return { condition: "high_volatility", strength: volatility * 10, adx };
  } else if (adx > 25 && Math.abs(sma20Slope) > 0.01) {
    return { condition: "trending", strength: Math.abs(sma20Slope) * 100, adx };
  } else {
    return { condition: "ranging", strength: adx, adx };
  }
}
function checkVolumeConfirmation(volumes, currentVolume) {
  if (volumes.length < 20) {
    return { confirmed: false, ratio: 1, strength: 0 };
  }
  const averageVolume = volumes.slice(-20).reduce((a, b2) => a + b2, 0) / 20;
  const recentVolumes = volumes.slice(-5);
  const recentAverage = recentVolumes.reduce((a, b2) => a + b2, 0) / 5;
  const ratio = currentVolume / averageVolume;
  const strength = Math.min(100, (ratio - 1) * 50);
  const confirmed = ratio >= 1.2 && recentAverage >= averageVolume * 0.9;
  return { confirmed, ratio, strength };
}
function calculateROC(prices, period = 12) {
  if (prices.length < period + 1) {
    throw new Error(`Not enough data for ROC calculation`);
  }
  const rocValues = [];
  for (let i = period; i < prices.length; i++) {
    const currentPrice = prices[i];
    const pastPrice = prices[i - period];
    const roc = (currentPrice - pastPrice) / pastPrice * 100;
    rocValues.push(roc);
  }
  return rocValues;
}
function analyzeMarketMomentum(prices, rsiValues, macdData, signal) {
  if (prices.length < 13 || rsiValues.length === 0) {
    return { momentumAligned: false, momentumStrength: 0, momentumDirection: "neutral" };
  }
  const rocValues = calculateROC(prices, 12);
  const currentROC = rocValues[rocValues.length - 1];
  const currentRSI = rsiValues[rsiValues.length - 1];
  const currentMACD = macdData.macd[macdData.macd.length - 1];
  const currentSignalLine = macdData.signal[macdData.signal.length - 1];
  const currentHistogram = macdData.histogram[macdData.histogram.length - 1];
  let bullishCount = 0;
  let bearishCount = 0;
  if (currentROC > 0.5) bullishCount++;
  else if (currentROC < -0.5) bearishCount++;
  if (currentRSI > 50) bullishCount++;
  else if (currentRSI < 50) bearishCount++;
  if (currentMACD > currentSignalLine && currentHistogram > 0) bullishCount++;
  else if (currentMACD < currentSignalLine && currentHistogram < 0) bearishCount++;
  let momentumDirection;
  if (bullishCount >= 2) momentumDirection = "bullish";
  else if (bearishCount >= 2) momentumDirection = "bearish";
  else momentumDirection = "neutral";
  const rocStrength = Math.min(100, Math.abs(currentROC) * 5);
  const rsiStrength = Math.abs(currentRSI - 50) * 2;
  const macdStrength = Math.min(100, Math.abs(currentHistogram) * 20);
  const momentumStrength = (rocStrength + rsiStrength + macdStrength) / 3;
  let momentumAligned = false;
  if (signal > 0.1 && momentumDirection === "bullish") {
    momentumAligned = true;
  } else if (signal < -0.1 && momentumDirection === "bearish") {
    momentumAligned = true;
  } else if (Math.abs(signal) <= 0.1 && momentumDirection === "neutral") {
    momentumAligned = true;
  }
  return { momentumAligned, momentumStrength, momentumDirection };
}
function calculateMovingAverages(prices) {
  const ma20 = prices.length >= 20 ? calculateSMA(prices, 20) : [];
  const ma50 = prices.length >= 50 ? calculateSMA(prices, 50) : [];
  const ma200 = prices.length >= 200 ? calculateSMA(prices, 200) : [];
  return { ma20, ma50, ma200 };
}
function confirmTrend(prices, signal) {
  if (prices.length < 20) {
    return {
      trendConfirmed: false,
      trendStrength: 0,
      trendDirection: "sideways",
      maAlignment: "mixed"
    };
  }
  const { ma20, ma50, ma200 } = calculateMovingAverages(prices);
  const currentPrice = prices[prices.length - 1];
  const currentMA20 = ma20.length > 0 ? ma20[ma20.length - 1] : currentPrice;
  const currentMA50 = ma50.length > 0 ? ma50[ma50.length - 1] : currentPrice;
  const currentMA200 = ma200.length > 0 ? ma200[ma200.length - 1] : currentPrice;
  let maAlignment;
  let alignmentScore = 0;
  if (ma50.length > 0 && ma200.length > 0) {
    if (currentMA20 > currentMA50 && currentMA50 > currentMA200) {
      maAlignment = "bullish";
      alignmentScore = 100;
    } else if (currentMA20 < currentMA50 && currentMA50 < currentMA200) {
      maAlignment = "bearish";
      alignmentScore = 100;
    } else if (currentMA20 > currentMA50) {
      maAlignment = "bullish";
      alignmentScore = 60;
    } else if (currentMA20 < currentMA50) {
      maAlignment = "bearish";
      alignmentScore = 60;
    } else {
      maAlignment = "mixed";
      alignmentScore = 30;
    }
  } else if (ma50.length > 0) {
    if (currentMA20 > currentMA50) {
      maAlignment = "bullish";
      alignmentScore = 50;
    } else if (currentMA20 < currentMA50) {
      maAlignment = "bearish";
      alignmentScore = 50;
    } else {
      maAlignment = "mixed";
      alignmentScore = 30;
    }
  } else {
    if (currentPrice > currentMA20 * 1.01) {
      maAlignment = "bullish";
      alignmentScore = 40;
    } else if (currentPrice < currentMA20 * 0.99) {
      maAlignment = "bearish";
      alignmentScore = 40;
    } else {
      maAlignment = "mixed";
      alignmentScore = 20;
    }
  }
  let trendDirection;
  if (currentPrice > currentMA20 && maAlignment === "bullish") {
    trendDirection = "uptrend";
  } else if (currentPrice < currentMA20 && maAlignment === "bearish") {
    trendDirection = "downtrend";
  } else {
    trendDirection = "sideways";
  }
  const priceDistanceFromMA20 = Math.abs((currentPrice - currentMA20) / currentMA20) * 100;
  const trendStrength = Math.min(100, alignmentScore * 0.6 + priceDistanceFromMA20 * 4);
  let trendConfirmed = false;
  if (signal > 0.1 && (trendDirection === "uptrend" || maAlignment === "bullish")) {
    trendConfirmed = true;
  } else if (signal < -0.1 && (trendDirection === "downtrend" || maAlignment === "bearish")) {
    trendConfirmed = true;
  } else if (Math.abs(signal) <= 0.1) {
    trendConfirmed = true;
  }
  return { trendConfirmed, trendStrength, trendDirection, maAlignment };
}
function getHigherTimeframeSignal(prices, rsiValues, macdData, currentTimeframe, aggregationFactor) {
  if (prices.length < aggregationFactor * 2) {
    return 0;
  }
  const aggregatedPrices = [];
  const aggregatedRSI = [];
  const aggregatedMACD = { macd: [], signal: [], histogram: [] };
  for (let i = 0; i < prices.length; i += aggregationFactor) {
    if (i + aggregationFactor <= prices.length) {
      aggregatedPrices.push(prices[i + aggregationFactor - 1]);
      if (i + aggregationFactor - 1 < rsiValues.length) {
        aggregatedRSI.push(rsiValues[i + aggregationFactor - 1]);
      }
      if (i + aggregationFactor - 1 < macdData.macd.length) {
        aggregatedMACD.macd.push(macdData.macd[i + aggregationFactor - 1]);
        aggregatedMACD.signal.push(macdData.signal[i + aggregationFactor - 1]);
        aggregatedMACD.histogram.push(macdData.histogram[i + aggregationFactor - 1]);
      }
    }
  }
  if (aggregatedRSI.length === 0 || aggregatedMACD.macd.length === 0) {
    return 0;
  }
  const currentRSI = aggregatedRSI[aggregatedRSI.length - 1];
  const currentMACD = aggregatedMACD.macd[aggregatedMACD.macd.length - 1];
  const currentSignalLine = aggregatedMACD.signal[aggregatedMACD.signal.length - 1];
  let signal = 0;
  if (currentRSI <= 35) signal += 0.5;
  else if (currentRSI >= 65) signal -= 0.5;
  if (currentMACD > currentSignalLine) signal += 0.5;
  else if (currentMACD < currentSignalLine) signal -= 0.5;
  return signal;
}
function validateMultiTimeframe(prices, rsiValues, macdData, currentSignal, currentTimeframe) {
  if (prices.length < 50 || Math.abs(currentSignal) < 0.1) {
    return {
      multiFrameConfirmed: true,
      confirmingTimeframes: 1,
      conflictingTimeframes: 0,
      validationStrength: 50
    };
  }
  const timeframeFactors = {
    "1m": [5, 15, 60],
    // 5m, 15m, 1h
    "5m": [3, 12, 48],
    // 15m, 1h, 4h
    "15m": [2, 4, 16],
    // 30m, 1h, 4h
    "30m": [2, 4, 8],
    // 1h, 2h, 4h
    "1h": [4, 24, 168],
    // 4h, 1d, 1w
    "4h": [6, 42, 168],
    // 1d, 1w, 1mo
    "1d": [3, 7, 30],
    // 3d, 1w, 1mo
    "3d": [2, 4, 10],
    // 1w, 2w, 1mo
    "1w": [2, 4, 12]
    // 2w, 1mo, 3mo
  };
  const factors = timeframeFactors[currentTimeframe] || [4, 24, 168];
  let confirmingTimeframes = 1;
  let conflictingTimeframes = 0;
  for (const factor of factors) {
    const higherSignal = getHigherTimeframeSignal(prices, rsiValues, macdData, currentTimeframe, factor);
    if (currentSignal > 0.1 && higherSignal > -0.2) {
      confirmingTimeframes++;
    } else if (currentSignal < -0.1 && higherSignal < 0.2) {
      confirmingTimeframes++;
    } else if (Math.abs(higherSignal) > 0.3) {
      if (currentSignal > 0 && higherSignal < -0.3 || currentSignal < 0 && higherSignal > 0.3) {
        conflictingTimeframes++;
      }
    }
  }
  const multiFrameConfirmed = confirmingTimeframes >= 2 && conflictingTimeframes === 0;
  const validationStrength = Math.min(100, confirmingTimeframes / (factors.length + 1) * 100);
  return {
    multiFrameConfirmed,
    confirmingTimeframes,
    conflictingTimeframes,
    validationStrength
  };
}
function checkTimeframeAlignment(currentTimeframe, signal, marketCondition) {
  let confidence = 1;
  let aligned = true;
  switch (marketCondition) {
    case "trending":
      confidence = signal > 0.3 ? 1.2 : 0.9;
      break;
    case "ranging":
      confidence = signal > 0.5 ? 1.1 : 0.8;
      break;
    case "high_volatility":
      confidence = 0.85;
      break;
  }
  return { aligned, confidence };
}
function checkSignalClustering(combinedSignals) {
  if (combinedSignals.length < 5) {
    return { isClustered: false, adjustment: 1 };
  }
  const recentSignals = combinedSignals.slice(-5);
  const signalChanges = [];
  for (let i = 1; i < recentSignals.length; i++) {
    const change = Math.abs(recentSignals[i] - recentSignals[i - 1]);
    signalChanges.push(change);
  }
  const avgChange = signalChanges.reduce((a, b2) => a + b2, 0) / signalChanges.length;
  const recentChange = Math.abs(recentSignals[recentSignals.length - 1] - recentSignals[recentSignals.length - 2]);
  if (recentChange > avgChange * 1.5) {
    return { isClustered: true, adjustment: 0.8 };
  }
  return { isClustered: false, adjustment: 1 };
}
function calculateSMA(prices, period) {
  if (prices.length < period) {
    throw new Error(`Not enough data for SMA calculation`);
  }
  const sma = [];
  for (let i = period - 1; i < prices.length; i++) {
    const sum = prices.slice(i - period + 1, i + 1).reduce((a, b2) => a + b2);
    sma.push(sum / period);
  }
  return sma;
}
function calculateRSIStrategy(rsiValues, timeframe = "1h", period = 3) {
  const getTimeframeThresholds = (tf) => {
    switch (tf) {
      case "1m":
        return { oversold: 25, overbought: 75 };
      // Much looser for scalping
      case "5m":
        return { oversold: 28, overbought: 72 };
      case "15m":
        return { oversold: 30, overbought: 70 };
      // Standard
      case "30m":
        return { oversold: 30, overbought: 70 };
      case "1h":
        return { oversold: 32, overbought: 68 };
      case "4h":
        return { oversold: 35, overbought: 65 };
      case "1d":
        return { oversold: 35, overbought: 65 };
      case "3d":
        return { oversold: 37, overbought: 63 };
      case "1w":
        return { oversold: 40, overbought: 60 };
      // Strictest for long-term
      default:
        return { oversold: 30, overbought: 70 };
    }
  };
  const { oversold, overbought } = getTimeframeThresholds(timeframe);
  const signals = [];
  for (let i = 0; i < rsiValues.length; i++) {
    const rsi = rsiValues[i];
    let signal = 0;
    if (rsi <= oversold) {
      if (i >= period) {
        const recentRSI = rsiValues.slice(i - period, i);
        const reversalThreshold = timeframe === "1m" ? 0.5 : timeframe === "5m" ? 1 : 1.5;
        const isReversing = recentRSI.every((val) => val <= oversold + 2) && rsi > recentRSI[recentRSI.length - 1] - reversalThreshold;
        signal = isReversing ? 1 : 0.5;
      } else {
        signal = 1;
      }
    } else if (rsi >= overbought) {
      if (i >= period) {
        const recentRSI = rsiValues.slice(i - period, i);
        const reversalThreshold = timeframe === "1m" ? 0.5 : timeframe === "5m" ? 1 : 1.5;
        const isReversing = recentRSI.every((val) => val >= overbought - 2) && rsi < recentRSI[recentRSI.length - 1] + reversalThreshold;
        signal = isReversing ? -1 : -0.5;
      } else {
        signal = -1;
      }
    } else {
      if (timeframe === "1m" && (rsi <= 35 || rsi >= 65)) {
        signal = rsi <= 35 ? 0.5 : -0.5;
      } else if (timeframe === "5m" && (rsi <= 32 || rsi >= 68)) {
        signal = rsi <= 32 ? 0.5 : -0.5;
      }
    }
    signals.push(signal);
  }
  return signals;
}
function calculateMACDStrategy(macdData, timeframe = "1h", fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const { macd, signal, histogram } = macdData;
  const signals = [];
  const getSensitivityMultiplier = (tf) => {
    switch (tf) {
      case "1m":
        return 0.3;
      // Very sensitive for scalping
      case "5m":
        return 0.5;
      case "15m":
        return 0.7;
      case "30m":
        return 0.8;
      case "1h":
        return 1;
      // Standard
      case "4h":
        return 1.2;
      case "1d":
        return 1.5;
      case "3d":
        return 1.8;
      case "1w":
        return 2;
      // Least sensitive
      default:
        return 1;
    }
  };
  const sensitivity = getSensitivityMultiplier(timeframe);
  for (let i = 1; i < macd.length; i++) {
    let signal_val = 0;
    const crossThreshold = sensitivity * 0.5;
    if (macd[i] > signal[i] + crossThreshold && macd[i - 1] <= signal[i - 1] + crossThreshold) {
      signal_val = 1;
    } else if (macd[i] < signal[i] - crossThreshold && macd[i - 1] >= signal[i - 1] - crossThreshold) {
      signal_val = -1;
    } else if (histogram[i] > 0 && histogram[i - 1] <= 0) {
      signal_val = timeframe === "1m" || timeframe === "5m" ? 0.7 : 0.5;
    } else if (histogram[i] < 0 && histogram[i - 1] >= 0) {
      signal_val = timeframe === "1m" || timeframe === "5m" ? -0.7 : -0.5;
    } else if (Math.abs(histogram[i]) > sensitivity * 10) {
      signal_val = histogram[i] > 0 ? 0.3 : -0.3;
    }
    signals.push(signal_val);
  }
  signals.unshift(0);
  return signals;
}
function calculateCombinedStrategy(prices, timeframe = "1h", rsiPeriod = 14, macdFast = 12, macdSlow = 26, macdSignal = 9) {
  const data = {
    timestamps: prices.map((_2, i) => new Date(Date.now() - (prices.length - i) * 6e4)),
    openings: prices,
    highs: prices.map((p2) => p2 * 1.02),
    // Approximate for now
    lows: prices.map((p2) => p2 * 0.98),
    // Approximate for now
    closings: prices,
    volumes: prices.map(() => 1e6),
    // Default volume
    symbol: "BTC/USDT",
    timeframe
  };
  calculateAllIndicators(data);
  const allStrategies = calculateAllStrategies(data);
  const rsiValues = calculateRSI(prices, rsiPeriod);
  const macdData = calculateMACD(prices, macdFast, macdSlow, macdSignal);
  const rsiSignals = calculateRSIStrategy(rsiValues, timeframe);
  const macdSignals = calculateMACDStrategy(macdData, timeframe, macdFast, macdSlow, macdSignal);
  const combinedSignals = [];
  const getSignalThresholds = (tf) => {
    switch (tf) {
      case "1m":
        return { strong: 0.4, weak: 0.2 };
      // Scalping - more sensitive
      case "5m":
        return { strong: 0.5, weak: 0.25 };
      // Short-term - balanced
      case "15m":
        return { strong: 0.6, weak: 0.3 };
      // Day trading - moderate
      case "30m":
        return { strong: 0.7, weak: 0.35 };
      // Swing trading
      case "1h":
        return { strong: 0.7, weak: 0.35 };
      // FIXED: Was 0.9/0.45, now realistic
      case "4h":
        return { strong: 0.8, weak: 0.4 };
      // FIXED: Was 1.0/0.5, now achievable
      case "1d":
        return { strong: 0.85, weak: 0.45 };
      // FIXED: Was 1.1/0.55, now realistic
      case "3d":
        return { strong: 0.9, weak: 0.5 };
      // FIXED: Was 1.2/0.6, now achievable
      case "1w":
        return { strong: 0.95, weak: 0.55 };
      // FIXED: Was 1.4/0.7, now realistic
      default:
        return { strong: 0.7, weak: 0.35 };
    }
  };
  const { strong, weak } = getSignalThresholds(timeframe);
  for (let i = 0; i < prices.length; i++) {
    const strategySignals = [];
    Object.values(allStrategies.trend).forEach((strategy) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === "number") strategySignals.push(signal);
      }
    });
    Object.values(allStrategies.momentum).forEach((strategy) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === "number") strategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volatility).forEach((strategy) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === "number") strategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volume).forEach((strategy) => {
      if (strategy && strategy.length > i) {
        const signal = strategy[i];
        if (typeof signal === "number") strategySignals.push(signal);
      }
    });
    const rsiSignal = rsiSignals[i] || 0;
    const macdSignal2 = macdSignals[i] || 0;
    const strategyConsensus = strategySignals.length > 0 ? strategySignals.reduce((a, b2) => a + b2, 0) / strategySignals.length : 0;
    const traditionalSignal = (rsiSignal + macdSignal2) / 2;
    const totalSignal = strategyConsensus * 0.6 + traditionalSignal * 0.4;
    let finalSignal2 = 0;
    const buySignals = strategySignals.filter((s) => s === 1).length;
    const sellSignals = strategySignals.filter((s) => s === -1).length;
    const totalSignals = strategySignals.length;
    if (Math.abs(totalSignal) >= strong && (buySignals >= totalSignals * 0.35 || sellSignals >= totalSignals * 0.35)) {
      finalSignal2 = totalSignal > 0 ? 1 : -1;
    } else if (Math.abs(totalSignal) >= weak && (buySignals >= totalSignals * 0.25 || sellSignals >= totalSignals * 0.25)) {
      finalSignal2 = totalSignal > 0 ? 0.8 : -0.8;
    } else if (Math.abs(totalSignal) >= 0.2) {
      if (buySignals >= totalSignals * 0.15 || sellSignals >= totalSignals * 0.15) {
        finalSignal2 = totalSignal > 0 ? 0.5 : -0.5;
      }
    } else if (Math.abs(totalSignal) >= 0.1) {
      if (buySignals >= totalSignals * 0.1 || sellSignals >= totalSignals * 0.1) {
        finalSignal2 = totalSignal > 0 ? 0.3 : -0.3;
      }
    }
    combinedSignals.push(finalSignal2);
  }
  const marketCondition = detectMarketCondition(prices, data.volumes, timeframe);
  const currentVolume = data.volumes[data.volumes.length - 1];
  const volumeConfirmation = checkVolumeConfirmation(data.volumes, currentVolume);
  const alignment = checkTimeframeAlignment(timeframe, combinedSignals[combinedSignals.length - 1], marketCondition.condition);
  const clustering = checkSignalClustering(combinedSignals);
  const momentumAnalysis = analyzeMarketMomentum(
    prices,
    rsiValues,
    macdData,
    combinedSignals[combinedSignals.length - 1]
  );
  const trendConfirmation = confirmTrend(
    prices,
    combinedSignals[combinedSignals.length - 1]
  );
  const multiFrameValidation = validateMultiTimeframe(
    prices,
    rsiValues,
    macdData,
    combinedSignals[combinedSignals.length - 1],
    timeframe
  );
  let validatedSignal = combinedSignals[combinedSignals.length - 1];
  if (marketCondition.condition === "high_volatility" && !volumeConfirmation.confirmed) {
    validatedSignal *= 0.7;
  }
  if (Math.abs(validatedSignal) < 0.4 && !volumeConfirmation.confirmed) {
    validatedSignal *= 0.5;
  }
  if (marketCondition.condition === "ranging" && Math.abs(validatedSignal) < 0.3) {
    validatedSignal = 0;
  }
  if (clustering.isClustered) {
    validatedSignal *= clustering.adjustment;
  }
  if (!momentumAnalysis.momentumAligned) {
    validatedSignal *= 0.75;
  }
  if (momentumAnalysis.momentumAligned && momentumAnalysis.momentumStrength > 60) {
    validatedSignal *= 1.1;
  }
  if (!trendConfirmation.trendConfirmed) {
    validatedSignal *= 0.7;
  }
  if (trendConfirmation.trendConfirmed && trendConfirmation.trendStrength > 70) {
    validatedSignal *= 1.15;
  }
  if (!multiFrameValidation.multiFrameConfirmed) {
    validatedSignal *= 0.6;
  }
  if (multiFrameValidation.multiFrameConfirmed && multiFrameValidation.confirmingTimeframes >= 3) {
    validatedSignal *= 1.2;
  }
  const currentPrice = prices[prices.length - 1];
  const previousPrice = prices[prices.length - 2];
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = priceChange / previousPrice * 100;
  const finalSignal = validatedSignal;
  const signalText = finalSignal >= 0.5 ? "BUY" : finalSignal <= -0.5 ? "SELL" : finalSignal > 0.1 ? "BUY*" : finalSignal < -0.1 ? "SELL*" : "HOLD";
  const currentRSI = rsiValues[rsiValues.length - 1];
  const currentMACD = macdData.macd[macdData.macd.length - 1];
  const currentSignalLine = macdData.signal[macdData.signal.length - 1];
  const currentHistogram = macdData.histogram[macdData.histogram.length - 1];
  const currentRSISignal = rsiSignals[rsiSignals.length - 1] || 0;
  const currentMACDSignal = macdSignals[macdSignals.length - 1] || 0;
  let confidence = 50;
  if (Math.abs(finalSignal) > 0.1) {
    const latestStrategySignals = [];
    Object.values(allStrategies.trend).forEach((strategy) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === "number") latestStrategySignals.push(signal);
      }
    });
    Object.values(allStrategies.momentum).forEach((strategy) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === "number") latestStrategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volatility).forEach((strategy) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === "number") latestStrategySignals.push(signal);
      }
    });
    Object.values(allStrategies.volume).forEach((strategy) => {
      if (strategy && strategy.length > 0) {
        const signal = strategy[strategy.length - 1];
        if (typeof signal === "number") latestStrategySignals.push(signal);
      }
    });
    const strategyConsensus = latestStrategySignals.length > 0 ? latestStrategySignals.reduce((a, b2) => a + b2, 0) / latestStrategySignals.length : 0;
    const signalAlignment = Math.abs(currentRSISignal + currentMACDSignal);
    const strategyAgreement = Math.abs(strategyConsensus);
    const momentumStrength = Math.abs(currentMACD - currentSignalLine);
    const timeframeMultiplier = timeframe === "1m" ? 1.2 : timeframe === "5m" ? 1.1 : timeframe === "15m" ? 1 : 0.9;
    const comprehensiveAlignment = strategyAgreement * 0.6 + signalAlignment * 0.4;
    confidence = Math.min(95, 50 + comprehensiveAlignment * 15 * timeframeMultiplier + momentumStrength * 2);
    const signalStrength = Math.abs(finalSignal);
    const consensusStrength = latestStrategySignals.length > 0 ? Math.abs(latestStrategySignals.filter((s) => s === finalSignal).length / latestStrategySignals.length) : 0;
    if (signalStrength >= 0.8 && consensusStrength >= 0.65) {
      confidence = Math.min(95, confidence + 25);
    } else if (signalStrength >= 0.6 && consensusStrength >= 0.5) {
      confidence = Math.min(95, confidence + 15);
    } else if (signalStrength >= 0.4 && consensusStrength >= 0.4) {
      confidence = Math.min(95, confidence + 10);
    } else if (signalStrength >= 0.2 && consensusStrength >= 0.3) {
      confidence = Math.min(95, confidence + 5);
    } else {
      confidence = Math.max(35, confidence - 15);
    }
    if (marketCondition.condition === "trending") {
      confidence = Math.min(95, confidence * 1.1);
    } else if (marketCondition.condition === "ranging") {
      confidence = Math.max(30, confidence * 0.9);
    } else if (marketCondition.condition === "high_volatility") {
      confidence = Math.max(25, confidence * 0.8);
    }
    if (volumeConfirmation.confirmed) {
      confidence = Math.min(95, confidence + Math.min(15, volumeConfirmation.strength * 0.3));
    } else {
      confidence = Math.max(30, confidence - 10);
    }
    if (!alignment.aligned) {
      confidence = Math.max(25, confidence * 0.85);
    } else {
      confidence = Math.min(95, confidence * alignment.confidence);
    }
    if (clustering.isClustered) {
      confidence = Math.max(30, confidence * clustering.adjustment);
    }
    if (momentumAnalysis.momentumAligned) {
      const momentumBonus = Math.min(15, momentumAnalysis.momentumStrength * 0.15);
      confidence = Math.min(95, confidence + momentumBonus);
    } else {
      confidence = Math.max(25, confidence - 12);
    }
    if (trendConfirmation.trendConfirmed) {
      const trendBonus = Math.min(15, trendConfirmation.trendStrength * 0.12);
      confidence = Math.min(95, confidence + trendBonus);
    } else {
      confidence = Math.max(25, confidence - 15);
    }
    if (multiFrameValidation.multiFrameConfirmed) {
      const multiFrameBonus = Math.min(20, multiFrameValidation.validationStrength * 0.2);
      confidence = Math.min(95, confidence + multiFrameBonus);
      if (multiFrameValidation.confirmingTimeframes >= 3) {
        confidence = Math.min(95, confidence + 10);
      }
    } else {
      const penalty = 15 + multiFrameValidation.conflictingTimeframes * 5;
      confidence = Math.max(25, confidence - penalty);
    }
    const rsiThresholds = getTimeframeThresholds(timeframe);
    if (finalSignal > 0) {
      if (currentRSI <= rsiThresholds.oversold || currentMACD > currentSignalLine && currentHistogram > 0) {
        confidence = Math.min(95, confidence + 10);
      }
    } else if (finalSignal < 0) {
      if (currentRSI >= rsiThresholds.overbought || currentMACD < currentSignalLine && currentHistogram < 0) {
        confidence = Math.min(95, confidence + 10);
      }
    }
    if (Math.abs(momentumStrength) < 1e-3) {
      confidence = Math.max(35, confidence - 15);
    }
  }
  confidence = Math.max(25, Math.min(95, confidence));
  function getTimeframeThresholds(tf) {
    switch (tf) {
      case "1m":
        return { oversold: 25, overbought: 75 };
      case "5m":
        return { oversold: 28, overbought: 72 };
      case "15m":
        return { oversold: 30, overbought: 70 };
      case "30m":
        return { oversold: 30, overbought: 70 };
      case "1h":
        return { oversold: 32, overbought: 68 };
      case "4h":
        return { oversold: 35, overbought: 65 };
      case "1d":
        return { oversold: 35, overbought: 65 };
      case "3d":
        return { oversold: 37, overbought: 63 };
      case "1w":
        return { oversold: 40, overbought: 60 };
      default:
        return { oversold: 30, overbought: 70 };
    }
  }
  return {
    rsi: rsiValues,
    macd: macdData,
    rsiSignals,
    macdSignals,
    combinedSignals,
    currentSignal: {
      signal: finalSignal,
      signalText,
      confidence
    },
    currentPrice,
    priceChange,
    priceChangePercent
  };
}
function getSignalColor(signal) {
  if (signal === 1) return "text-green-400";
  if (signal === -1) return "text-red-400";
  return "text-yellow-400";
}
function getSignalText(signal) {
  if (signal >= 0.5) return "BUY";
  if (signal <= -0.5) return "SELL";
  if (signal > 0.1) return "BUY*";
  if (signal < -0.1) return "SELL*";
  return "HOLD";
}
function interpretRSI(rsi) {
  if (rsi <= 30) return { text: "Oversold (Potential Buy)", color: "text-green-400" };
  if (rsi >= 70) return { text: "Overbought (Potential Sell)", color: "text-red-400" };
  if (rsi >= 50) return { text: "Bullish Territory", color: "text-blue-400" };
  return { text: "Bearish Territory", color: "text-purple-400" };
}
function interpretMACD(macd, signal, histogram) {
  if (macd > signal && histogram > 0) {
    return { text: "Bullish (Potential Buy)", color: "text-green-400" };
  } else if (macd < signal && histogram < 0) {
    return { text: "Bearish (Potential Sell)", color: "text-red-400" };
  } else {
    return { text: "Neutral", color: "text-yellow-400" };
  }
}
function formatPrice(price, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: price < 1 ? 6 : 2,
    maximumFractionDigits: price < 1 ? 6 : 2
  }).format(price);
}
function formatPercent(percent) {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(percent / 100);
}
class PerformanceMonitor {
  static start(label) {
    performance.mark(`${label}-start`);
  }
  static end(label) {
    performance.mark(`${label}-end`);
    performance.measure(label, `${label}-start`, `${label}-end`);
    const measure = performance.getEntriesByName(label, "measure")[0];
    if (measure) {
      const duration = measure.duration;
      const measurements = this.measurements.get(label) || [];
      measurements.push(duration);
      this.measurements.set(label, measurements);
      if (measurements.length % 10 === 0) {
        const avg = measurements.reduce((a, b2) => a + b2) / measurements.length;
        console.log(`📊 Performance [${label}]: avg ${avg.toFixed(2)}ms over ${measurements.length} samples`);
      }
    }
  }
  static getStats(label) {
    const measurements = this.measurements.get(label);
    if (!measurements || measurements.length === 0) return null;
    const avg = measurements.reduce((a, b2) => a + b2) / measurements.length;
    const min = Math.min(...measurements);
    const max = Math.max(...measurements);
    return { avg, min, max, count: measurements.length };
  }
  static clear() {
    this.measurements.clear();
    performance.clearMarks();
    performance.clearMeasures();
  }
}
__publicField(PerformanceMonitor, "measurements", /* @__PURE__ */ new Map());
const KRAKEN_API_BASE = "https://api.kraken.com/0/public";
const SYMBOL_MAP = {
  "BTC/USDT": "XBTUSD",
  "ETH/USDT": "XETHUSD",
  "XRP/USDT": "XXRPZUSD",
  "ADA/USDT": "ADAUSD",
  "DOGE/USDT": "XDGUSD",
  "SOL/USDT": "SOLUSD",
  "TRX/USDT": "TRXUSD",
  "DOT/USDT": "DOTUSD",
  "AVAX/USDT": "AVAXUSD",
  "NEAR/USDT": "NEARUSD",
  "ATOM/USDT": "ATOMUSD",
  "FTM/USDT": "FTMUSD",
  "ALGO/USDT": "ALGOUSD",
  "ICP/USDT": "ICPUSD",
  "HBAR/USDT": "HBARUSD",
  "VET/USDT": "VETUSD",
  "KLAY/USDT": "KLAYUSD",
  "FLOW/USDT": "FLOWUSD",
  "UNI/USDT": "UNIUSD",
  "AAVE/USDT": "AAVEUSD",
  "COMP/USDT": "COMPUSD",
  "MKR/USDT": "MKRUSD",
  "CRV/USDT": "CRVUSD",
  "SUSHI/USDT": "SUSHIUSD",
  "1INCH/USDT": "1INCHUSD",
  "YFI/USDT": "YFIUSD",
  "SNX/USDT": "SNXUSD",
  "BAL/USDT": "BALUSD",
  "AXS/USDT": "AXSUSD",
  "SAND/USDT": "SANDUSD",
  "MANA/USDT": "MANAUSD",
  "GALA/USDT": "GALAUSD",
  "ENJ/USDT": "ENJUSD",
  "CHZ/USDT": "CHZUSD",
  "ALICE/USDT": "ALICEUSD",
  "OKB/USDT": "OKBUSD",
  "HT/USDT": "HTUSD",
  "KCS/USDT": "KCSUSD",
  "CRO/USDT": "CROUSD",
  "LEO/USDT": "LEOUSD",
  "XMR/USDT": "XMRUSD",
  "ZEC/USDT": "ZECUSD",
  "DASH/USDT": "DASHUSD",
  "QTUM/USDT": "QTUMUSD",
  "FET/USDT": "FETUSD",
  "AGIX/USDT": "AGIXUSD",
  "OCEAN/USDT": "OCEANUSD",
  "RENDER/USDT": "RENDERUSD",
  "FIL/USDT": "FILUSD",
  "AR/USDT": "ARUSD",
  "STORJ/USDT": "STORJUSD",
  "GRT/USDT": "GRTUSD",
  "APE/USDT": "APEUSD",
  "ENS/USDT": "ENSUSD",
  "LRC/USDT": "LRCUSD",
  "IMX/USDT": "IMXUSD",
  "USDC/USDT": "USDCUSD",
  "USDT/USDT": "USDUSD",
  "DAI/USDT": "DAIUSD",
  "APT/USDT": "APTUSD",
  "OP/USDT": "OPUSD",
  "ARB/USDT": "ARBUSD",
  "GMX/USDT": "GMXUSD",
  "LDO/USDT": "LDOUSD",
  "JTO/USDT": "JTOUSD",
  "WLD/USDT": "WLDUSD",
  "PEPE/USDT": "PEPEUSD",
  "SHIB/USDT": "SHIBUSD",
  "FLOKI/USDT": "FLOKIUSD"
};
const TIMEFRAME_MAP = {
  "1m": "1",
  "5m": "5",
  "15m": "15",
  "30m": "30",
  "1h": "60",
  "4h": "240",
  "1d": "1440",
  "3d": "4320",
  "1w": "10080"
};
async function fetchRealCryptoData(symbol, timeframe, limit = 200) {
  try {
    const krakenSymbol = SYMBOL_MAP[symbol];
    if (!krakenSymbol) {
      throw new Error(`Symbol ${symbol} not supported by Kraken API`);
    }
    const krakenInterval = TIMEFRAME_MAP[timeframe];
    if (!krakenInterval) {
      throw new Error(`Timeframe ${timeframe} not supported by Kraken API`);
    }
    const krakenUrl = `${KRAKEN_API_BASE}/OHLC?pair=${krakenSymbol}&interval=${krakenInterval}&count=${Math.min(limit, 720)}`;
    const corsProxies = [
      `https://api.allorigins.win/get?url=${encodeURIComponent(krakenUrl)}`,
      `https://corsproxy.io/?${encodeURIComponent(krakenUrl)}`,
      `https://cors-anywhere.herokuapp.com/${krakenUrl}`
    ];
    let proxyData;
    let data;
    let lastError;
    for (let i = 0; i < corsProxies.length; i++) {
      try {
        const url = corsProxies[i];
        console.log(`🌐 Attempting CORS proxy ${i + 1}/${corsProxies.length}: ${url}`);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1e4);
        const response = await fetch(url, {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (!response.ok) {
          throw new Error(`Proxy ${i + 1} error: ${response.status} ${response.statusText}`);
        }
        const rawData = await response.json();
        if (rawData.contents) {
          data = JSON.parse(rawData.contents);
        } else if (rawData.data) {
          data = rawData.data;
        } else {
          data = rawData;
        }
        console.log(`✅ Successfully fetched data via proxy ${i + 1}`);
        break;
      } catch (error) {
        lastError = error;
        console.log(`❌ Proxy ${i + 1} failed:`, error.message);
        if (i === corsProxies.length - 1) {
          throw new Error(`All CORS proxies failed. Last error: ${lastError.message}`);
        }
      }
    }
    if (data.error && data.error.length > 0) {
      throw new Error(`Kraken API error: ${data.error.join(", ")}`);
    }
    if (!data.result || Object.keys(data.result).length === 0) {
      throw new Error("No data received from Kraken API");
    }
    const ohlcData = Object.values(data.result)[0];
    if (!ohlcData || ohlcData.length === 0) {
      throw new Error("No OHLC data received from Kraken");
    }
    const timestamps = [];
    const openings = [];
    const highs = [];
    const lows = [];
    const closings = [];
    const volumes = [];
    for (const candle of ohlcData) {
      timestamps.push(new Date(candle[0] * 1e3));
      openings.push(parseFloat(candle[1]));
      highs.push(parseFloat(candle[2]));
      lows.push(parseFloat(candle[3]));
      closings.push(parseFloat(candle[4]));
      volumes.push(parseFloat(candle[6]));
    }
    console.log(`✅ Successfully fetched ${closings.length} real candles from Kraken for ${symbol}`);
    return {
      timestamps,
      openings,
      highs,
      lows,
      closings,
      volumes,
      symbol,
      timeframe
    };
  } catch (error) {
    console.error("❌ Error fetching Kraken data:", error);
    throw new Error(`Failed to fetch real market data from Kraken: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}
function calculateATR(highs, lows, closings, period = 14) {
  if (!highs || !lows || !closings || highs.length < 2 || lows.length < 2 || closings.length < 2) {
    console.warn("Insufficient data for ATR calculation, using fallback");
    return [0];
  }
  if (highs.length < period + 1 || lows.length < period + 1 || closings.length < period + 1) {
    console.warn(`Insufficient data for ATR calculation (need ${period + 1}, have ${Math.min(highs.length, lows.length, closings.length)}), using fallback`);
    const availablePeriod = Math.min(period, Math.max(1, Math.min(highs.length, lows.length, closings.length) - 1));
    if (availablePeriod < 1) {
      return [0];
    }
    const trueRanges2 = [];
    for (let i = 1; i < Math.min(highs.length, lows.length, closings.length); i++) {
      const high = highs[i];
      const low = lows[i];
      const prevClose = closings[i - 1];
      const tr1 = high - low;
      const tr2 = Math.abs(high - prevClose);
      const tr3 = Math.abs(low - prevClose);
      trueRanges2.push(Math.max(tr1, tr2, tr3));
    }
    if (trueRanges2.length === 0) {
      return [0];
    }
    if (trueRanges2.length === 0) {
      return [0];
    }
    const initialATR2 = trueRanges2.slice(0, Math.min(availablePeriod, trueRanges2.length)).reduce((a, b2) => a + b2) / trueRanges2.length;
    return [initialATR2];
  }
  const trueRanges = [];
  for (let i = 1; i < highs.length; i++) {
    const high = highs[i];
    const low = lows[i];
    const prevClose = closings[i - 1];
    const tr1 = high - low;
    const tr2 = Math.abs(high - prevClose);
    const tr3 = Math.abs(low - prevClose);
    trueRanges.push(Math.max(tr1, tr2, tr3));
  }
  const atrValues = [];
  const initialATR = trueRanges.slice(0, period).reduce((a, b2) => a + b2) / period;
  atrValues.push(initialATR);
  for (let i = period; i < trueRanges.length; i++) {
    const currentATR = (atrValues[atrValues.length - 1] * (period - 1) + trueRanges[i]) / period;
    atrValues.push(currentATR);
  }
  return atrValues;
}
function getTimeframeOptimizedParams(timeframe) {
  const timeframeParams = {
    "1m": {
      timeframe: "1m",
      baseTargetPercent: 0.35,
      // 0.2-0.5% range
      baseStopLossPercent: 0.2,
      // 0.1-0.3% range
      atrMultiplier: 1.2,
      // Tighter stops for scalping
      volatilityAdjustment: 0.8,
      // Reduce volatility impact
      realisticRange: {
        targetMin: 0.2,
        targetMax: 0.5,
        stopLossMin: 0.1,
        stopLossMax: 0.3
      }
    },
    "5m": {
      timeframe: "5m",
      baseTargetPercent: 0.55,
      // 0.3-0.8% range
      baseStopLossPercent: 0.35,
      // 0.2-0.5% range
      atrMultiplier: 1.3,
      volatilityAdjustment: 0.9,
      realisticRange: {
        targetMin: 0.3,
        targetMax: 0.8,
        stopLossMin: 0.2,
        stopLossMax: 0.5
      }
    },
    "15m": {
      timeframe: "15m",
      baseTargetPercent: 1.15,
      // 0.8-1.5% range
      baseStopLossPercent: 0.75,
      // 0.5-1.0% range
      atrMultiplier: 1.4,
      volatilityAdjustment: 1,
      realisticRange: {
        targetMin: 0.8,
        targetMax: 1.5,
        stopLossMin: 0.5,
        stopLossMax: 1
      }
    },
    "30m": {
      timeframe: "30m",
      baseTargetPercent: 1.5,
      // 1.0-2.0% range
      baseStopLossPercent: 1,
      // 0.7-1.3% range
      atrMultiplier: 1.5,
      volatilityAdjustment: 1.1,
      realisticRange: {
        targetMin: 1,
        targetMax: 2,
        stopLossMin: 0.7,
        stopLossMax: 1.3
      }
    },
    "1h": {
      timeframe: "1h",
      baseTargetPercent: 2.25,
      // 1.5-3.0% range
      baseStopLossPercent: 1.5,
      // 1.0-2.0% range
      atrMultiplier: 1.6,
      volatilityAdjustment: 1.2,
      realisticRange: {
        targetMin: 1.5,
        targetMax: 3,
        stopLossMin: 1,
        stopLossMax: 2
      }
    },
    "4h": {
      timeframe: "4h",
      baseTargetPercent: 4.5,
      // 3.0-6.0% range
      baseStopLossPercent: 3,
      // 2.0-4.0% range
      atrMultiplier: 1.8,
      volatilityAdjustment: 1.4,
      realisticRange: {
        targetMin: 3,
        targetMax: 6,
        stopLossMin: 2,
        stopLossMax: 4
      }
    },
    "1d": {
      timeframe: "1d",
      baseTargetPercent: 7.5,
      // 5.0-10.0% range
      baseStopLossPercent: 4.5,
      // 3.0-6.0% range
      atrMultiplier: 2,
      volatilityAdjustment: 1.6,
      realisticRange: {
        targetMin: 5,
        targetMax: 10,
        stopLossMin: 3,
        stopLossMax: 6
      }
    },
    "3d": {
      timeframe: "3d",
      baseTargetPercent: 12,
      // 8.0-16.0% range
      baseStopLossPercent: 7,
      // 5.0-9.0% range
      atrMultiplier: 2.2,
      volatilityAdjustment: 1.8,
      realisticRange: {
        targetMin: 8,
        targetMax: 16,
        stopLossMin: 5,
        stopLossMax: 9
      }
    },
    "1w": {
      timeframe: "1w",
      baseTargetPercent: 15,
      // 10.0-20.0% range
      baseStopLossPercent: 7.5,
      // 5.0-10.0% range
      atrMultiplier: 2.5,
      volatilityAdjustment: 2,
      realisticRange: {
        targetMin: 10,
        targetMax: 20,
        stopLossMin: 5,
        stopLossMax: 10
      }
    }
  };
  return timeframeParams[timeframe] || timeframeParams["1h"];
}
function calculateVolatilityAdjustedATR(currentPrice, highs, lows, closes, timeframe) {
  const atrValues = calculateATR(highs, lows, closes, 14);
  let currentATR = atrValues[atrValues.length - 1];
  if (!currentATR || currentATR <= 0 || currentATR < currentPrice * 1e-3) {
    console.warn("ATR too small or zero, using percentage-based fallback");
    const params = getTimeframeOptimizedParams(timeframe);
    currentATR = currentPrice * (params.baseStopLossPercent / 100) * 2;
  }
  return currentATR;
}
function calculateTimeframeOptimizedLevels(currentPrice, highs, lows, closes, timeframe, signal = 0, confidence = 75, targetRiskRewardRatio = 2) {
  if (!currentPrice || !highs.length || !lows.length || !closes.length) {
    console.warn("Invalid input for timeframe-optimized calculation, using defaults");
    return {
      entryPrice: currentPrice,
      target: currentPrice * 1.02,
      stopLoss: currentPrice * 0.98,
      riskRewardRatio: 2,
      atr: currentPrice * 0.02,
      targetPercent: 2,
      stopLossPercent: 2,
      timeframeRange: { targetMin: 1, targetMax: 3, stopLossMin: 0.5, stopLossMax: 2 }
    };
  }
  const params = getTimeframeOptimizedParams(timeframe);
  const atr = calculateVolatilityAdjustedATR(currentPrice, highs, lows, closes, timeframe);
  const confidenceAdjustment = (confidence - 50) / 100;
  const volatilityFactor = Math.max(0.5, Math.min(2, params.volatilityAdjustment + confidenceAdjustment));
  let targetPercent = params.baseTargetPercent * volatilityFactor;
  let stopLossPercent = params.baseStopLossPercent * volatilityFactor;
  targetPercent = Math.max(
    params.realisticRange.targetMin,
    Math.min(params.realisticRange.targetMax, targetPercent)
  );
  stopLossPercent = Math.max(
    params.realisticRange.stopLossMin,
    Math.min(params.realisticRange.stopLossMax, stopLossPercent)
  );
  const signalStrengthMultiplier = 0.8 + confidence / 100 * 0.4;
  const userSelectedRR = Math.max(1.5, Math.min(3, targetRiskRewardRatio));
  let target;
  let stopLoss;
  if (signal >= 0.5 || signal > 0 && signal < 0.5) {
    const adjustedStopLossPercent = signal < 0.5 ? stopLossPercent * 0.9 : stopLossPercent;
    const stopLossDistance = currentPrice * (adjustedStopLossPercent / 100) * signalStrengthMultiplier;
    const targetDistance = stopLossDistance * userSelectedRR;
    stopLoss = currentPrice - stopLossDistance;
    target = currentPrice + targetDistance;
    console.log(`🟢 BUY Signal Logic:`, {
      signal,
      entry: currentPrice,
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      targetAboveEntry: target > currentPrice,
      stopBelowEntry: stopLoss < currentPrice
    });
  } else if (signal <= -0.5 || signal < 0 && signal > -0.5) {
    const adjustedStopLossPercent = signal > -0.5 ? stopLossPercent * 0.9 : stopLossPercent;
    const stopLossDistance = currentPrice * (adjustedStopLossPercent / 100) * signalStrengthMultiplier;
    const targetDistance = stopLossDistance * userSelectedRR;
    stopLoss = currentPrice + stopLossDistance;
    target = currentPrice - targetDistance;
    console.log(`🔴 SELL Signal Logic:`, {
      signal,
      entry: currentPrice,
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      targetBelowEntry: target < currentPrice,
      stopAboveEntry: stopLoss > currentPrice
    });
  } else {
    const conservativeTargetPercent = targetPercent * 0.7;
    const conservativeStopLossPercent = stopLossPercent * 0.8;
    target = currentPrice * (1 + conservativeTargetPercent / 100);
    stopLoss = currentPrice * (1 - conservativeStopLossPercent / 100);
  }
  const actualRiskRewardRatio = (() => {
    const rewardDistance = Math.abs(target - currentPrice);
    const riskDistance = Math.abs(currentPrice - stopLoss);
    if (riskDistance === 0) return userSelectedRR;
    const calculatedRR = rewardDistance / riskDistance;
    console.log(`📊 R:R Calculation Debug:`, {
      userSelectedRR,
      entry: currentPrice,
      target: target.toFixed(2),
      stopLoss: stopLoss.toFixed(2),
      rewardDistance: rewardDistance.toFixed(2),
      riskDistance: riskDistance.toFixed(2),
      calculatedRR: calculatedRR.toFixed(2),
      signal
    });
    return calculatedRR;
  })();
  return {
    entryPrice: currentPrice,
    target,
    stopLoss,
    riskRewardRatio: actualRiskRewardRatio,
    // Use the actual calculated R:R
    atr,
    targetPercent: Math.abs((target - currentPrice) / currentPrice) * 100,
    stopLossPercent: Math.abs((currentPrice - stopLoss) / currentPrice) * 100,
    timeframeRange: params.realisticRange
  };
}
function calculateTradingLevels(currentPrice, high, low, closes, signal = 0, riskRewardRatio = 2, positionSize = "moderate", timeframe = "1h", confidence = 75) {
  const optimizedLevels = calculateTimeframeOptimizedLevels(
    currentPrice,
    [high],
    [low],
    closes,
    timeframe,
    signal,
    confidence,
    riskRewardRatio
  );
  return {
    entryPrice: optimizedLevels.entryPrice,
    stopLoss: optimizedLevels.stopLoss,
    target: optimizedLevels.target,
    riskRewardRatio: optimizedLevels.riskRewardRatio,
    // Use the R:R from optimized levels
    positionSize,
    atr: optimizedLevels.atr,
    riskAmount: Math.abs(currentPrice - optimizedLevels.stopLoss),
    rewardAmount: Math.abs(optimizedLevels.target - currentPrice)
  };
}
function getRiskRewardOptions() {
  return [
    { value: 2, label: "Conservative (1:2)", description: "Lower risk, moderate reward" },
    { value: 2.5, label: "Moderate (1:2.5)", description: "Balanced risk-reward" },
    { value: 3, label: "Aggressive (1:3)", description: "Higher risk, higher reward" }
  ];
}
function getPositionSizeOptions() {
  return [
    {
      value: "conservative",
      label: "Conservative",
      description: "Tighter stops (1.5x ATR)",
      atrMultiplier: 1.5
    },
    {
      value: "moderate",
      label: "Moderate",
      description: "Balanced stops (1.75x ATR)",
      atrMultiplier: 1.75
    },
    {
      value: "aggressive",
      label: "Aggressive",
      description: "Wider stops (2x ATR)",
      atrMultiplier: 2
    }
  ];
}
const SIGNAL_HISTORY_KEY = "cryptoTradingSignals_history";
function saveSignalToHistory(entry) {
  try {
    console.log("📊 [SAVING TO CHART HISTORY]", JSON.stringify({
      signalId: entry.id,
      symbol: entry.symbol,
      timeframe: entry.timeframe,
      signal: entry.signal,
      signalText: entry.signalText,
      entryPrice: entry.entryPrice,
      confidence: entry.confidence,
      storageKey: SIGNAL_HISTORY_KEY
    }, null, 2));
    const existingHistory = getSignalHistory();
    console.log("📊 [EXISTING HISTORY]", JSON.stringify({
      count: existingHistory.length,
      signals: existingHistory.map((s) => ({ id: s.id, symbol: s.symbol, timeframe: s.timeframe, signal: s.signal }))
    }, null, 2));
    const updatedHistory = [entry, ...existingHistory].slice(0, 100);
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
    console.log("✅ [SIGNAL SAVED TO CHART HISTORY]", JSON.stringify({
      updatedCount: updatedHistory.length,
      latestSignal: updatedHistory[0] ? {
        id: updatedHistory[0].id,
        symbol: updatedHistory[0].symbol,
        timeframe: updatedHistory[0].timeframe,
        signal: updatedHistory[0].signal
      } : null
    }, null, 2));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("signalAdded", { detail: entry }));
      console.log("📡 [CUSTOM EVENT DISPATCHED]", JSON.stringify({ eventType: "signalAdded", signalId: entry.id }, null, 2));
    } else {
      console.warn("⚠️ [WINDOW UNDEFINED] Cannot dispatch custom event");
    }
  } catch (error) {
    console.error("❌ [FAILED TO SAVE SIGNAL]", error);
  }
}
function getSignalHistory() {
  try {
    const history = localStorage.getItem(SIGNAL_HISTORY_KEY);
    const parsedHistory = history ? JSON.parse(history) : [];
    console.log("📖 [LOADING FROM CHART HISTORY]", JSON.stringify({
      storageKey: SIGNAL_HISTORY_KEY,
      rawData: history ? "DATA_EXISTS" : "NO_DATA",
      parsedCount: parsedHistory.length,
      signals: parsedHistory.map((s) => ({
        id: s.id,
        symbol: s.symbol,
        timeframe: s.timeframe,
        signal: s.signal,
        signalText: s.signalText,
        entryPrice: s.entryPrice
      }))
    }, null, 2));
    return parsedHistory;
  } catch (error) {
    console.error("❌ [FAILED TO LOAD SIGNAL HISTORY]", error);
    return [];
  }
}
function updateSignalAction(signalId, action) {
  try {
    const history = getSignalHistory();
    const updatedHistory = history.map(
      (entry) => entry.id === signalId ? { ...entry, action } : entry
    );
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("signalUpdated", { detail: { signalId, action } }));
    }
  } catch (error) {
    console.warn("Failed to update signal action:", error);
  }
}
function updateSignalOutcome(signalId, outcome, profitLoss) {
  try {
    const history = getSignalHistory();
    const updatedHistory = history.map(
      (entry) => entry.id === signalId ? { ...entry, outcome, profitLoss } : entry
    );
    localStorage.setItem(SIGNAL_HISTORY_KEY, JSON.stringify(updatedHistory));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("signalUpdated", { detail: { signalId, outcome, profitLoss } }));
    }
  } catch (error) {
    console.warn("Failed to update signal outcome:", error);
  }
}
let monitoringInterval = null;
const currentPrices = {};
function startSignalMonitoring() {
  if (monitoringInterval) {
    clearInterval(monitoringInterval);
  }
  monitoringInterval = setInterval(async () => {
    await checkAllSignalOutcomes();
  }, 5e3);
}
function stopSignalMonitoring() {
  if (monitoringInterval) {
    clearInterval(monitoringInterval);
    monitoringInterval = null;
  }
}
function updateCurrentPrice(symbol, timeframe, price) {
  if (!currentPrices[symbol]) {
    currentPrices[symbol] = {};
  }
  currentPrices[symbol][timeframe] = price;
}
async function checkAllSignalOutcomes() {
  try {
    const history = getSignalHistory();
    const takenSignals = history.filter(
      (entry) => entry.action === "taken" && entry.outcome === "pending"
    );
    for (const signal of takenSignals) {
      const currentPrice = currentPrices[signal.symbol]?.[signal.timeframe];
      if (!currentPrice) {
        console.log(`No current price for ${signal.symbol} ${signal.timeframe}, skipping monitoring`);
        continue;
      }
      const outcome = determineSignalOutcome(signal, currentPrice);
      if (outcome) {
        console.log(`Auto-closing signal ${signal.id}: ${outcome.outcome} at price ${currentPrice}`);
        updateSignalOutcome(signal.id, outcome.outcome, outcome.profitLoss);
        const message = outcome.outcome === "won" ? `✅ SIGNAL HIT TARGET! +$${outcome.profitLoss.toFixed(2)} profit` : `❌ SIGNAL HIT STOP-LOSS! -$${Math.abs(outcome.profitLoss).toFixed(2)} loss`;
        if (typeof window !== "undefined" && window.showBrowserNotification) {
          window.showBrowserNotification(
            `${signal.signalText} Signal ${outcome.outcome.toUpperCase()}`,
            message
          );
        }
      }
    }
  } catch (error) {
    console.warn("Error checking signal outcomes:", error);
  }
}
function determineSignalOutcome(signal, currentPrice) {
  if (signal.signal === 1) {
    if (currentPrice <= signal.stopLoss) {
      return {
        outcome: "lost",
        profitLoss: signal.stopLoss - signal.entryPrice
        // Negative
      };
    }
    if (currentPrice >= signal.target) {
      return {
        outcome: "won",
        profitLoss: signal.target - signal.entryPrice
        // Positive
      };
    }
  } else if (signal.signal === -1) {
    if (currentPrice >= signal.stopLoss) {
      return {
        outcome: "lost",
        profitLoss: signal.stopLoss - signal.entryPrice
        // Positive (since stop > entry for SELL)
      };
    }
    if (currentPrice <= signal.target) {
      return {
        outcome: "won",
        profitLoss: signal.entryPrice - signal.target
        // Positive (since entry > target for SELL)
      };
    }
  }
  return null;
}
function calculatePerformanceStats(history, symbol, timeframe) {
  let filteredHistory = history;
  if (symbol) {
    filteredHistory = filteredHistory.filter((entry) => entry.symbol === symbol);
  }
  if (timeframe) {
    filteredHistory = filteredHistory.filter((entry) => entry.timeframe === timeframe);
  }
  const takenSignals = filteredHistory.filter((entry) => entry.action === "taken");
  const completedSignals = takenSignals.filter((entry) => entry.outcome !== "pending");
  const wonSignals = completedSignals.filter((entry) => entry.outcome === "won");
  const lostSignals = completedSignals.filter((entry) => entry.outcome === "lost");
  const totalProfit = completedSignals.filter((entry) => entry.profitLoss !== void 0).reduce((sum, entry) => sum + (entry.profitLoss || 0), 0);
  const profitValues = completedSignals.filter((entry) => entry.profitLoss !== void 0).map((entry) => entry.profitLoss || 0);
  return {
    totalSignals: filteredHistory.length,
    takenSignals: takenSignals.length,
    completedSignals: completedSignals.length,
    wonSignals: wonSignals.length,
    lostSignals: lostSignals.length,
    winRate: completedSignals.length > 0 ? wonSignals.length / completedSignals.length * 100 : 0,
    averageProfit: completedSignals.length > 0 ? totalProfit / completedSignals.length : 0,
    totalProfit,
    bestTrade: profitValues.length > 0 ? Math.max(...profitValues) : 0,
    worstTrade: profitValues.length > 0 ? Math.min(...profitValues) : 0
  };
}
function generateSignalId() {
  return `signal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
const DEFAULT_NOTIFICATION_SETTINGS = {
  enabled: true,
  soundEnabled: true,
  browserNotifications: true,
  confidenceThreshold: 60,
  alertFilter: "medium+"
};
function getNotificationSettings() {
  try {
    const settings = localStorage.getItem("cryptoTradingSignals_notifications");
    return settings ? { ...DEFAULT_NOTIFICATION_SETTINGS, ...JSON.parse(settings) } : DEFAULT_NOTIFICATION_SETTINGS;
  } catch (error) {
    console.warn("Failed to load notification settings:", error);
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
}
function saveNotificationSettings(settings) {
  try {
    localStorage.setItem("cryptoTradingSignals_notifications", JSON.stringify(settings));
  } catch (error) {
    console.warn("Failed to save notification settings:", error);
  }
}
function shouldShowNotification(signal, settings) {
  if (!settings.enabled || !settings.browserNotifications) return false;
  if (signal.confidence < settings.confidenceThreshold) return false;
  if (settings.alertFilter === "high" && signal.confidence < 75) return false;
  if (settings.alertFilter === "medium+" && signal.confidence < 60) return false;
  return signal.signal !== 0;
}
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      ...rest
    }, ref) => {
      return reactExports.createElement(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: ["lucide", `lucide-${toKebabCase(iconName)}`, className].join(" "),
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );
  Component.displayName = `${iconName}`;
  return Component;
};
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const BarChart3 = createLucideIcon("BarChart3", [
  ["path", { d: "M3 3v18h18", key: "1s2lah" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bell = createLucideIcon("Bell", [
  ["path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", key: "1qo2s2" }],
  ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Calculator = createLucideIcon("Calculator", [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CircleCheckBig = createLucideIcon("CircleCheckBig", [
  ["path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14", key: "g774vq" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CircleX = createLucideIcon("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Clock = createLucideIcon("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Minus = createLucideIcon("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pause = createLucideIcon("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RefreshCw = createLucideIcon("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Search = createLucideIcon("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Settings = createLucideIcon("Settings", [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Shield = createLucideIcon("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Target = createLucideIcon("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TestTube = createLucideIcon("TestTube", [
  ["path", { d: "M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2", key: "187lwq" }],
  ["path", { d: "M8.5 2h7", key: "csnxdl" }],
  ["path", { d: "M14.5 16h-5", key: "1ox875" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TrendingDown = createLucideIcon("TrendingDown", [
  ["polyline", { points: "22 17 13.5 8.5 8.5 13.5 2 7", key: "1r2t7k" }],
  ["polyline", { points: "16 17 22 17 22 11", key: "11uiuu" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TrendingUp = createLucideIcon("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.364.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Volume2 = createLucideIcon("Volume2", [
  ["polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5", key: "16drj5" }],
  ["path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07", key: "ltjumu" }],
  ["path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14", key: "1kegas" }]
]);
class RealTimePriceFeed {
  constructor(symbol) {
    __publicField(this, "websocket", null);
    __publicField(this, "subscriptions", /* @__PURE__ */ new Map());
    __publicField(this, "reconnectAttempts", 0);
    __publicField(this, "maxReconnectAttempts", 5);
    __publicField(this, "reconnectInterval", 1e3);
    this.symbol = symbol;
  }
  async connect() {
    try {
      const symbolMap = {
        "BTC/USDT": "BTC/USD",
        "ETH/USDT": "ETH/USD",
        "ADA/USDT": "ADA/USD",
        "SOL/USDT": "SOL/USD",
        "DOT/USDT": "DOT/USD"
      };
      const krakenSymbol = symbolMap[this.symbol];
      if (!krakenSymbol) {
        throw new Error(`Symbol ${this.symbol} not supported by Kraken WebSocket`);
      }
      const wsUrl = "wss://ws.kraken.com";
      console.log(`🔌 Connecting to Kraken WebSocket for ${this.symbol} (${krakenSymbol})`);
      this.websocket = new WebSocket(wsUrl);
      this.websocket.onopen = () => {
        console.log(`✅ Connected to Kraken WebSocket for ${this.symbol}`);
        this.reconnectAttempts = 0;
        const subscribeMessage = {
          event: "subscribe",
          pair: [krakenSymbol],
          subscription: {
            name: "ticker"
          }
        };
        this.websocket.send(JSON.stringify(subscribeMessage));
      };
      this.websocket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (Array.isArray(data) && data.length >= 4 && data[2] === "ticker") {
          const tickerData = data[1];
          if (tickerData.c && tickerData.c[0]) {
            const price = parseFloat(tickerData.c[0]);
            const timestamp = Date.now();
            this.subscriptions.forEach((callback2) => {
              callback2(price, timestamp);
            });
          }
        }
      };
      this.websocket.onerror = (error) => {
        console.error(`❌ WebSocket error for ${this.symbol}:`, error);
        this.handleReconnect();
      };
      this.websocket.onclose = () => {
        console.log(`🔌 WebSocket disconnected for ${this.symbol}`);
        this.handleReconnect();
      };
    } catch (error) {
      console.error(`❌ Failed to connect WebSocket for ${this.symbol}:`, error);
      console.log(`📝 WebSocket connection failed - real-time monitoring unavailable`);
      console.log(`💡 Check if Kraken WebSocket is accessible`);
      this.handleReconnect();
    }
  }
  handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`🔄 Reconnecting WebSocket (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval * this.reconnectAttempts);
    }
  }
  subscribe(callback2) {
    const id = Math.random().toString(36);
    this.subscriptions.set(id, callback2);
    return () => {
      this.subscriptions.delete(id);
    };
  }
  disconnect() {
    if (this.websocket) {
      this.websocket.close();
      this.websocket = null;
    }
    this.subscriptions.clear();
  }
}
class ProfessionalSignalManager {
  // 2% price reversal triggers exit
  constructor() {
    __publicField(this, "signals", /* @__PURE__ */ new Map());
    __publicField(this, "priceFeeds", /* @__PURE__ */ new Map());
    __publicField(this, "monitoringInterval", null);
    __publicField(this, "creationLock", /* @__PURE__ */ new Set());
    // Set-based signal creation lock with unique hashes
    // Multi-layer monitoring thresholds (based on professional research)
    __publicField(this, "MONITORING_INTERVAL", 1e3);
    // 1 second for real-time monitoring
    __publicField(this, "TIME_BASED_EXIT_HOURS", 24);
    // Exit after 24 hours if no resolution
    __publicField(this, "TREND_REVERSAL_THRESHOLD", 0.02);
    this.loadSignalsFromHistory();
    this.startProfessionalMonitoring();
  }
  // Add signal with professional validation (private method with Set-based lock)
  addSignalInternal(signalData) {
    const signalHash = `${signalData.symbol}-${signalData.timeframe}-${signalData.signal}-${Math.round(signalData.entryPrice || 0)}`;
    if (this.creationLock.has(signalHash)) {
      console.log("⚠️ Duplicate signal creation prevented:", signalHash);
      return "";
    }
    this.creationLock.add(signalHash);
    try {
      const id = this.generateSignalId();
      const professionalSignal = {
        id,
        timestamp: Date.now(),
        symbol: signalData.symbol || "BTC/USDT",
        timeframe: signalData.timeframe || "1h",
        signal: signalData.signal || 0,
        signalText: signalData.signalText || "HOLD",
        confidence: signalData.confidence || 0,
        entryPrice: signalData.entryPrice || 0,
        target: signalData.target || 0,
        stopLoss: signalData.stopLoss || 0,
        riskRewardRatio: signalData.riskRewardRatio || 2,
        strategy: signalData.strategy || "Combined",
        status: "active",
        outcome: "pending",
        monitoringConditions: {
          targetHit: false,
          stopHit: false,
          trendReversal: false,
          timeBasedExit: false,
          manualExit: false
        },
        // Initialize tracking
        currentPrice: signalData.entryPrice,
        highestPrice: signalData.entryPrice,
        lowestPrice: signalData.entryPrice,
        peakGain: 0,
        maxLoss: 0,
        // Entry validation
        entryValid: false,
        entryTime: Date.now()
      };
      this.signals.set(id, professionalSignal);
      this.startSymbolMonitoring(professionalSignal.symbol);
      return id;
    } finally {
      this.creationLock.delete(signalHash);
    }
  }
  // Public method for signal creation with duplicate prevention
  addSignal(signalData) {
    return this.addSignalInternal(signalData);
  }
  // Public method to check if a specific signal is being created
  isSignalBeingCreated(signalData) {
    const signalHash = `${signalData.symbol}-${signalData.timeframe}-${signalData.signal}-${Math.round(signalData.entryPrice || 0)}`;
    return this.creationLock.has(signalHash);
  }
  // Public method to check if any signal creation is in progress
  isSignalCreationInProgress() {
    return this.creationLock.size > 0;
  }
  startSymbolMonitoring(symbol) {
    if (!this.priceFeeds.has(symbol)) {
      const feed = new RealTimePriceFeed(symbol);
      feed.subscribe((price, timestamp) => {
        this.handleRealTimePriceUpdate(symbol, price, timestamp);
      });
      feed.connect();
      this.priceFeeds.set(symbol, feed);
    }
  }
  handleRealTimePriceUpdate(symbol, price, timestamp) {
    this.signals.forEach((signal, signalId) => {
      if (signal.symbol === symbol && signal.status === "active") {
        const wasPriceChanged = signal.currentPrice !== price;
        this.updateSignalRealtimeData(signal, price, timestamp);
        this.checkProfessionalExitConditions(signal);
        if (wasPriceChanged) {
          console.log(`📈 Signal ${signalId}: ${signal.symbol} @ ${price} (${signal.signalText}, Status: ${signal.status})`);
        }
      }
    });
  }
  updateSignalRealtimeData(signal, price, timestamp) {
    const previousPrice = signal.currentPrice;
    signal.currentPrice = price;
    signal.highestPrice = Math.max(signal.highestPrice || 0, price);
    signal.lowestPrice = Math.min(signal.lowestPrice || 0, price);
    if (signal.signal === 1) {
      signal.peakGain = Math.max(signal.peakGain || 0, price - signal.entryPrice);
      signal.maxLoss = Math.min(signal.maxLoss || 0, price - signal.entryPrice);
      signal.profitLoss = price - signal.entryPrice;
    } else if (signal.signal === -1) {
      signal.peakGain = Math.max(signal.peakGain || 0, signal.entryPrice - price);
      signal.maxLoss = Math.min(signal.maxLoss || 0, signal.entryPrice - price);
      signal.profitLoss = signal.entryPrice - price;
    }
    if (price !== previousPrice && price > 0) {
      const expectedPL = signal.signal === 1 ? price - signal.entryPrice : signal.entryPrice - price;
      console.log(`💰 P&L Validation for ${signal.symbol}:`, {
        signal: signal.signalText,
        entry: signal.entryPrice.toFixed(2),
        current: price.toFixed(2),
        expectedPL: expectedPL.toFixed(2),
        calculatedPL: signal.profitLoss?.toFixed(2),
        direction: signal.signal === 1 ? "BUY" : "SELL",
        target: signal.target.toFixed(2),
        stop: signal.stopLoss.toFixed(2)
      });
    }
    this.validateEntryConditions(signal, timestamp);
  }
  validateEntryConditions(signal, timestamp) {
    const timeSinceEntry = timestamp - (signal.entryTime || timestamp);
    const entryValidPeriod = 6e4;
    if (timeSinceEntry >= entryValidPeriod) {
      signal.entryValid = true;
      signal.entryConfirmation = true;
    }
  }
  checkProfessionalExitConditions(signal) {
    if (!signal.currentPrice || !signal.entryValid) return;
    const currentPrice = signal.currentPrice;
    if (signal.signal === 1) {
      if (currentPrice >= signal.target) {
        signal.monitoringConditions.targetHit = true;
        this.closeSignal(signal, "won", "Target Hit");
      } else if (currentPrice <= signal.stopLoss) {
        signal.monitoringConditions.stopHit = true;
        this.closeSignal(signal, "lost", "Stop Loss Hit");
      }
    } else if (signal.signal === -1) {
      if (currentPrice <= signal.target) {
        signal.monitoringConditions.targetHit = true;
        this.closeSignal(signal, "won", "Target Hit");
      } else if (currentPrice >= signal.stopLoss) {
        signal.monitoringConditions.stopHit = true;
        this.closeSignal(signal, "lost", "Stop Loss Hit");
      }
    }
    this.checkTrendReversal(signal);
    this.checkTimeBasedExit(signal);
  }
  checkTrendReversal(signal) {
    if (!signal.currentPrice || !signal.highestPrice || !signal.lowestPrice) return;
    const currentPrice = signal.currentPrice;
    const reversalThreshold = signal.entryPrice * this.TREND_REVERSAL_THRESHOLD;
    if (signal.signal === 1) {
      if (signal.highestPrice && currentPrice <= signal.highestPrice - reversalThreshold) {
        signal.monitoringConditions.trendReversal = true;
        this.closeSignal(signal, "lost", "Trend Reversal");
      }
    } else if (signal.signal === -1) {
      if (signal.lowestPrice && currentPrice >= signal.lowestPrice + reversalThreshold) {
        signal.monitoringConditions.trendReversal = true;
        this.closeSignal(signal, "lost", "Trend Reversal");
      }
    }
  }
  checkTimeBasedExit(signal) {
    const timeSinceEntry = Date.now() - (signal.entryTime || Date.now());
    const timeBasedExitMs = this.TIME_BASED_EXIT_HOURS * 60 * 60 * 1e3;
    if (timeSinceEntry >= timeBasedExitMs) {
      signal.monitoringConditions.timeBasedExit = true;
      this.closeSignal(signal, "lost", "Time-Based Exit");
    }
  }
  closeSignal(signal, outcome, reason) {
    if (signal.status !== "active") return;
    signal.status = "completed";
    signal.outcome = outcome;
    if (signal.currentPrice) {
      if (signal.signal === 1) {
        signal.profitLoss = outcome === "won" ? signal.target - signal.entryPrice : signal.stopLoss - signal.entryPrice;
      } else if (signal.signal === -1) {
        signal.profitLoss = outcome === "won" ? signal.entryPrice - signal.target : signal.entryPrice - signal.stopLoss;
      }
    }
    console.log(`🎯 Signal ${signal.id} ${outcome.toUpperCase()} (${reason}): ${signal.profitLoss?.toFixed(2)}`);
    this.showProfessionalNotification(signal, outcome, reason);
    this.saveSignalToHistory(signal);
  }
  showProfessionalNotification(signal, outcome, reason) {
    const message = outcome === "won" ? `🎯 TARGET HIT! +$${signal.profitLoss?.toFixed(2)} profit (${reason})` : `🛑 STOP HIT! -$${Math.abs(signal.profitLoss || 0).toFixed(2)} loss (${reason})`;
    if (typeof window !== "undefined" && window.showBrowserNotification) {
      window.showBrowserNotification(
        `${signal.signalText} Signal ${outcome.toUpperCase()}`,
        message
      );
    }
  }
  startProfessionalMonitoring() {
    this.monitoringInterval = setInterval(() => {
      this.performProfessionalHealthCheck();
    }, this.MONITORING_INTERVAL);
  }
  performProfessionalHealthCheck() {
    this.signals.forEach((signal) => {
      if (signal.status === "active") {
        this.checkForStuckSignals(signal);
        if (Math.random() < 0.01) {
          console.log(`📊 Signal ${signal.id}: ${signal.signalText} @ ${signal.currentPrice?.toFixed(2)} (Peak: ${signal.peakGain?.toFixed(2)}, Loss: ${signal.maxLoss?.toFixed(2)})`);
        }
      }
    });
    this.validateSignalCalculations();
  }
  checkForStuckSignals(signal) {
    const timeSinceEntry = Date.now() - (signal.entryTime || Date.now());
    const maxActiveTime = 48 * 60 * 60 * 1e3;
    if (timeSinceEntry > maxActiveTime) {
      console.warn(`⚠️ Signal ${signal.id} has been active for ${Math.round(timeSinceEntry / (60 * 60 * 1e3))} hours. Consider manual review.`);
    }
    if (!signal.entryValid) {
      const validationTime = Date.now() - (signal.entryTime || Date.now());
      if (validationTime > 5 * 60 * 1e3) {
        console.warn(`⚠️ Signal ${signal.id} entry validation stuck. Forcing validation.`);
        signal.entryValid = true;
        signal.entryConfirmation = true;
      }
    }
  }
  // Professional statistics calculation
  getProfessionalStats() {
    const activeSignals = Array.from(this.signals.values());
    const completedSignals = activeSignals.filter((s) => s.status === "completed");
    return {
      totalSignals: activeSignals.length,
      activeSignals: activeSignals.filter((s) => s.status === "active").length,
      completedSignals: completedSignals.length,
      wonSignals: completedSignals.filter((s) => s.outcome === "won").length,
      lostSignals: completedSignals.filter((s) => s.outcome === "lost").length,
      winRate: completedSignals.length > 0 ? completedSignals.filter((s) => s.outcome === "won").length / completedSignals.length * 100 : 0,
      totalProfit: completedSignals.reduce((sum, s) => sum + (s.profitLoss || 0), 0),
      averageProfit: completedSignals.length > 0 ? completedSignals.reduce((sum, s) => sum + (s.profitLoss || 0), 0) / completedSignals.length : 0,
      bestTrade: completedSignals.length > 0 ? Math.max(...completedSignals.map((s) => s.profitLoss || 0)) : 0,
      worstTrade: completedSignals.length > 0 ? Math.min(...completedSignals.map((s) => s.profitLoss || 0)) : 0
    };
  }
  // Load signals from localStorage history
  loadSignalsFromHistory() {
    try {
      const professionalSignals = localStorage.getItem("professional_signal_history");
      if (professionalSignals) {
        const signalHistory = JSON.parse(professionalSignals);
        console.log(`📖 Loading ${signalHistory.length} professional signals from localStorage...`);
        signalHistory.forEach((signal) => {
          this.signals.set(signal.id, signal);
        });
      }
      const chartSignals = localStorage.getItem("cryptoTradingSignals_history");
      if (chartSignals) {
        try {
          const chartHistory = JSON.parse(chartSignals);
          console.log(`📊 Found ${chartHistory.length} signals in Chart History system`);
          chartHistory.forEach((chartSignal) => {
            if (!this.signals.has(chartSignal.id)) {
              console.log(`🔄 Converting chart signal ${chartSignal.id} to professional format`);
              const professionalSignal = {
                id: chartSignal.id,
                timestamp: chartSignal.timestamp,
                symbol: chartSignal.symbol,
                timeframe: chartSignal.timeframe,
                signal: chartSignal.signal,
                signalText: chartSignal.signalText || "HOLD",
                confidence: chartSignal.confidence || 0,
                entryPrice: chartSignal.entryPrice,
                target: chartSignal.target,
                stopLoss: chartSignal.stopLoss,
                riskRewardRatio: chartSignal.riskRewardRatio || 2,
                strategy: chartSignal.strategy || "Combined",
                status: "active",
                // Default to active if not specified
                outcome: "pending",
                monitoringConditions: {
                  targetHit: false,
                  stopHit: false,
                  trendReversal: false,
                  timeBasedExit: false,
                  manualExit: false
                },
                // Initialize tracking
                currentPrice: chartSignal.entryPrice,
                highestPrice: chartSignal.entryPrice,
                lowestPrice: chartSignal.entryPrice,
                peakGain: 0,
                maxLoss: 0,
                // Entry validation
                entryValid: true,
                // Chart signals are considered valid
                entryTime: chartSignal.timestamp,
                entryConfirmation: true
              };
              this.signals.set(professionalSignal.id, professionalSignal);
              console.log(`✅ Converted and added chart signal: ${professionalSignal.symbol} ${professionalSignal.timeframe}`);
            }
          });
        } catch (chartError) {
          console.warn("❌ Failed to parse Chart History signals:", chartError);
        }
      }
      console.log(`✅ Successfully loaded ${this.signals.size} total signals into memory`);
      this.validateLoadedSignals();
    } catch (error) {
      console.warn("❌ Failed to load signals from history:", error);
    }
  }
  // Validate loaded signals data
  validateLoadedSignals() {
    const allSignals = Array.from(this.signals.values());
    console.log(`🔍 Validating ${allSignals.length} loaded signals...`);
    allSignals.forEach((signal) => {
      if (!signal.id || !signal.symbol || !signal.entryPrice) {
        console.warn(`⚠️ Invalid signal data for ${signal.id}:`, signal);
        return;
      }
      if (!["active", "completed", "cancelled"].includes(signal.status)) {
        signal.status = "active";
      }
      if (signal.status === "completed" && !["won", "lost", "pending"].includes(signal.outcome || "")) {
        signal.outcome = "pending";
      }
    });
  }
  // Get all signals (for UI display)
  getAllSignals() {
    return Array.from(this.signals.values());
  }
  // Import signal from external system (like Chart History)
  importSignal(signalData) {
    try {
      console.log(`🔄 Importing signal ${signalData.id} from external system...`);
      const professionalSignal = {
        id: signalData.id,
        timestamp: signalData.timestamp,
        symbol: signalData.symbol,
        timeframe: signalData.timeframe,
        signal: signalData.signal,
        signalText: signalData.signalText || "HOLD",
        confidence: signalData.confidence || 0,
        entryPrice: signalData.entryPrice,
        target: signalData.target,
        stopLoss: signalData.stopLoss,
        riskRewardRatio: signalData.riskRewardRatio || 2,
        strategy: signalData.strategy || "Combined",
        status: "active",
        // Default to active if not specified
        outcome: "pending",
        monitoringConditions: {
          targetHit: false,
          stopHit: false,
          trendReversal: false,
          timeBasedExit: false,
          manualExit: false
        },
        // Initialize tracking
        currentPrice: signalData.entryPrice,
        highestPrice: signalData.entryPrice,
        lowestPrice: signalData.entryPrice,
        peakGain: 0,
        maxLoss: 0,
        // Entry validation
        entryValid: true,
        // Imported signals are considered valid
        entryTime: signalData.timestamp,
        entryConfirmation: true
      };
      this.signals.set(professionalSignal.id, professionalSignal);
      console.log(`✅ Imported signal: ${professionalSignal.symbol} ${professionalSignal.timeframe} ${professionalSignal.signalText}`);
      return professionalSignal.id;
    } catch (error) {
      console.error("❌ Failed to import signal:", error);
      throw error;
    }
  }
  // Manual signal management
  closeSignalManually(signalId, outcome, reason = "Manual Exit") {
    const signal = this.signals.get(signalId);
    if (signal && signal.status === "active") {
      signal.monitoringConditions.manualExit = true;
      this.closeSignal(signal, outcome, reason);
    }
  }
  // Update signal levels (for fixing incorrect target/stop placements)
  updateSignalLevels(signalId, target, stopLoss) {
    const signal = this.signals.get(signalId);
    if (signal) {
      signal.target = target;
      signal.stopLoss = stopLoss;
      this.updateSignalInHistory(signalId, { target, stopLoss });
      console.log(`🔧 Updated signal ${signalId} levels: Target ${target}, Stop ${stopLoss}`);
    }
  }
  // Update signal in localStorage history
  updateSignalInHistory(signalId, updates) {
    try {
      const existingHistory = JSON.parse(localStorage.getItem("professional_signal_history") || "[]");
      const updatedHistory = existingHistory.map(
        (signal) => signal.id === signalId ? { ...signal, ...updates } : signal
      );
      localStorage.setItem("professional_signal_history", JSON.stringify(updatedHistory));
    } catch (error) {
      console.warn("Failed to update signal in history:", error);
    }
  }
  // Clear all signals
  clearAllSignals() {
    this.signals.clear();
    try {
      localStorage.removeItem("professional_signal_history");
      localStorage.removeItem("cryptoTradingSignals_history");
      console.log("🧹 All signals cleared successfully from both localStorage keys");
    } catch (error) {
      console.warn("Failed to clear signal history:", error);
    }
  }
  saveSignalToHistory(signal) {
    try {
      const existingHistory = JSON.parse(localStorage.getItem("professional_signal_history") || "[]");
      const updatedHistory = [signal, ...existingHistory].slice(0, 5e3);
      localStorage.setItem("professional_signal_history", JSON.stringify(updatedHistory));
      console.log(`💾 Signal saved to history (Total: ${updatedHistory.length} signals)`);
    } catch (error) {
      console.warn("Failed to save signal to history:", error);
    }
  }
  generateSignalId() {
    return `sig_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  // Validate signal calculations
  validateSignalCalculations() {
    const allSignals = Array.from(this.signals.values());
    allSignals.forEach((signal) => {
      const rewardDistance = Math.abs(signal.target - signal.entryPrice);
      const riskDistance = Math.abs(signal.entryPrice - signal.stopLoss);
      const calculatedRR = riskDistance > 0 ? rewardDistance / riskDistance : 0;
      const displayRR = signal.riskRewardRatio;
      if (Math.abs(calculatedRR - displayRR) > 0.01) {
        console.warn(`🔍 R:R Mismatch for ${signal.symbol}:`, {
          displayRR: displayRR.toFixed(2),
          calculatedRR: calculatedRR.toFixed(2),
          entry: signal.entryPrice,
          target: signal.target,
          stop: signal.stopLoss
        });
      }
      if (signal.signal === 1) {
        if (signal.target <= signal.entryPrice || signal.stopLoss >= signal.entryPrice) {
          console.error(`❌ Invalid BUY signal levels for ${signal.symbol}:`, {
            entry: signal.entryPrice,
            target: signal.target,
            stop: signal.stopLoss
          });
        }
      } else if (signal.signal === -1) {
        if (signal.target >= signal.entryPrice || signal.stopLoss <= signal.entryPrice) {
          console.error(`❌ Invalid SELL signal levels for ${signal.symbol}:`, {
            entry: signal.entryPrice,
            target: signal.target,
            stop: signal.stopLoss
          });
        }
      }
    });
  }
  // Cleanup
  destroy() {
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
    }
    this.priceFeeds.forEach((feed) => feed.disconnect());
    this.priceFeeds.clear();
    this.signals.clear();
  }
}
const professionalSignalManager = new ProfessionalSignalManager();
const ProfessionalSignalDashboard = ({
  onSignalUpdate
}) => {
  const [signals, setSignals] = reactExports.useState([]);
  const [stats, setStats] = reactExports.useState(null);
  const [selectedFilter, setSelectedFilter] = reactExports.useState("all");
  const [currentPage, setCurrentPage] = reactExports.useState(1);
  const [signalsPerPage, setSignalsPerPage] = reactExports.useState(20);
  const [showClearConfirm, setShowClearConfirm] = reactExports.useState(false);
  reactExports.useEffect(() => {
    updateSignals();
    updateStats();
    validateAndFixSavedSignals();
    const interval = setInterval(() => {
      updateSignals();
      updateStats();
    }, 2e3);
    return () => clearInterval(interval);
  }, []);
  const validateAndFixSavedSignals = () => {
    console.log("✅ Signal validation handled in core calculation system");
  };
  const updateSignals = () => {
    const allSignals = professionalSignalManager.getAllSignals();
    let filteredSignals = allSignals;
    if (selectedFilter === "active") {
      filteredSignals = allSignals.filter((s) => s.status === "active");
    } else if (selectedFilter === "completed") {
      filteredSignals = allSignals.filter((s) => s.status === "completed");
    }
    filteredSignals = filteredSignals.sort((a, b2) => b2.timestamp - a.timestamp);
    setSignals(filteredSignals);
    setCurrentPage(1);
  };
  const paginatedSignals = signals.slice((currentPage - 1) * signalsPerPage, currentPage * signalsPerPage);
  const totalPages = Math.ceil(signals.length / signalsPerPage);
  const clearAllSignals = () => {
    professionalSignalManager.clearAllSignals();
    updateSignals();
    updateStats();
    setShowClearConfirm(false);
    onSignalUpdate?.();
  };
  const exportSignals = () => {
    const exportData = {
      signals: professionalSignalManager.getAllSignals(),
      exportDate: (/* @__PURE__ */ new Date()).toISOString(),
      version: "2.0"
    };
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `signals-export-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`;
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };
  const updateStats = () => {
    setStats(professionalSignalManager.getProfessionalStats());
  };
  reactExports.useEffect(() => {
    updateSignals();
  }, [selectedFilter]);
  reactExports.useEffect(() => {
    updateSignals();
  }, [currentPage, signalsPerPage]);
  const getOutcomeIcon = (outcome) => {
    switch (outcome) {
      case "won":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-green-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:118:15", "data-matrix-name": "CheckCircle", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "118", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "CheckCircle", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-green-400%22%7D" });
      case "lost":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 text-red-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:120:15", "data-matrix-name": "XCircle", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "120", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "XCircle", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-red-400%22%7D" });
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-yellow-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:122:15", "data-matrix-name": "Clock", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "122", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "Clock", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-yellow-400%22%7D" });
    }
  };
  const formatPrice2 = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };
  const formatPercent2 = (value) => {
    return `${value.toFixed(1)}%`;
  };
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };
  const getMonitoringConditionStatus = (conditions) => {
    const activeConditions = Object.entries(conditions).filter(([key, value]) => value === true).map(([key]) => key);
    return activeConditions;
  };
  const createDemoSignal = () => {
    console.log("🚀 [DEMO SIGNAL] Starting signal creation");
    const symbols = ["BTC/USDT", "ETH/USDT", "BNB/USDT", "ADA/USDT", "DOT/USDT", "SOL/USDT", "AVAX/USDT", "MATIC/USDT"];
    const timeframes = ["1m", "5m", "15m", "1h", "4h", "1d"];
    const signalTypes = [1, -1];
    const strategies = ["Professional Multi-Layer", "Advanced Trend Following", "Smart Momentum Detection", "Multi-Timeframe Analysis", "AI-Enhanced Signal", "Precision Entry System", "Dynamic Risk Management", "Institutional Grade"];
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const timeframe = timeframes[Math.floor(Math.random() * timeframes.length)];
    const signal = signalTypes[Math.floor(Math.random() * signalTypes.length)];
    const strategy = strategies[Math.floor(Math.random() * strategies.length)];
    const basePrice = 5e4 + Math.random() * 8e4;
    console.log("🎯 [DEMO SIGNAL] Generated parameters:", {
      symbol,
      timeframe,
      signal: signal === 1 ? "BUY" : "SELL",
      strategy,
      basePrice: basePrice.toFixed(2)
    });
    const baseConfidence = 65 + Math.random() * 25;
    const signalStrengthBonus = Math.random() * 10;
    const confidence = Math.min(95, baseConfidence + signalStrengthBonus);
    const volatility = basePrice * (0.01 + Math.random() * 0.03);
    const highs = [basePrice + volatility];
    const lows = [basePrice - volatility];
    const closes = [basePrice];
    console.log("📊 [DEMO SIGNAL] Market data:", {
      basePrice: basePrice.toFixed(2),
      volatility: volatility.toFixed(2),
      confidence: confidence.toFixed(1)
    });
    const optimizedLevels = calculateTimeframeOptimizedLevels(
      basePrice,
      highs,
      lows,
      closes,
      timeframe,
      signal,
      confidence,
      2.5
      // Default R:R ratio for demo signals
    );
    console.log("💰 [DEMO SIGNAL] Calculated levels:", {
      entry: optimizedLevels.entryPrice.toFixed(2),
      target: optimizedLevels.target.toFixed(2),
      stopLoss: optimizedLevels.stopLoss.toFixed(2),
      riskRewardRatio: optimizedLevels.riskRewardRatio.toFixed(2)
    });
    const signalCheckData = {
      symbol,
      timeframe,
      signal,
      entryPrice: optimizedLevels.entryPrice
    };
    if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
      return;
    }
    const signalId = professionalSignalManager.addSignal({
      symbol,
      timeframe,
      signal,
      signalText: signal === 1 ? "BUY" : "SELL",
      confidence,
      entryPrice: optimizedLevels.entryPrice,
      target: optimizedLevels.target,
      stopLoss: optimizedLevels.stopLoss,
      riskRewardRatio: optimizedLevels.riskRewardRatio,
      strategy
    });
    try {
      const signalHistoryEntry = {
        id: signalId,
        timestamp: Date.now(),
        symbol,
        timeframe,
        signal,
        signalText: signal === 1 ? "BUY" : "SELL",
        confidence,
        entryPrice: optimizedLevels.entryPrice,
        target: optimizedLevels.target,
        stopLoss: optimizedLevels.stopLoss,
        riskRewardRatio: optimizedLevels.riskRewardRatio,
        strategy: "Combined"
      };
      saveSignalToHistory(signalHistoryEntry);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("signalAdded", {
          detail: signalHistoryEntry
        }));
      }
      console.log(`📊 [DEMO SIGNAL] ✅ Signal saved to Chart History: ${symbol} ${timeframe} ${signal === 1 ? "BUY" : "SELL"} @ ${formatPrice2(optimizedLevels.entryPrice)}`);
    } catch (error) {
      console.error("❌ [DEMO SIGNAL] Failed to save signal to Chart History:", error);
    }
    console.log("🔄 [DEMO SIGNAL] Updating dashboard...");
    updateSignals();
    updateStats();
    onSignalUpdate?.();
    const newSignal = professionalSignalManager.getAllSignals().find((s) => s.id === signalId);
    if (newSignal) {
      console.log(`✅ New ${newSignal.signalText} signal created: ${newSignal.symbol} @ ${formatPrice2(newSignal.entryPrice)}`);
    }
  };
  const createMultipleDemoSignals = (count = 5) => {
    for (let i = 0; i < count; i++) {
      setTimeout(() => createDemoSignal(), i * 100);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 rounded-lg border border-gray-700 overflow-hidden", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:304:4", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "304", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-900%20rounded-lg%20border%20border-gray-700%20overflow-hidden%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 bg-gray-800 border-b border-gray-700", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:305:6", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "305", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20py-4%20bg-gray-800%20border-b%20border-gray-700%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-3", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:306:8", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "306", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-3%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white flex items-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:307:10", "data-matrix-name": "h3", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "307", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-4 h-4 mr-2 text-blue-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:308:12", "data-matrix-name": "Target", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "308", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "Target", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20mr-2%20text-blue-400%22%7D" }),
        "Professional Signal Monitor",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-xs bg-green-600 text-white px-2 py-0.5 rounded-full", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:310:12", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "310", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22ml-2%20text-xs%20bg-green-600%20text-white%20px-2%20py-0.5%20rounded-full%22%7D", children: "Real-Time" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:317:8", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "317", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:319:10", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "319", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:320:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "320", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:321:14", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "321", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Filter:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: selectedFilter, onChange: (e2) => setSelectedFilter(e2.target.value), className: "bg-gray-600 border border-gray-500 text-white px-3 py-1.5 rounded text-sm", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:322:14", "data-matrix-name": "select", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "322", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-gray-600%20border%20border-gray-500%20text-white%20px-3%20py-1.5%20rounded%20text-sm%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:327:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "327", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22all%22%7D", children: "All Signals" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:328:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "328", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22active%22%7D", children: "Active" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "completed", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:329:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "329", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22completed%22%7D", children: "Completed" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3 text-xs", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:334:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "334", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%20text-xs%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:335:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "335", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 bg-green-400 rounded-full", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:336:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "336", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-1.5%20h-1.5%20bg-green-400%20rounded-full%22%7D" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:337:16", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "337", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-500%22%7D", children: "Buy" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:339:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "339", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 bg-red-400 rounded-full", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:340:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "340", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-1.5%20h-1.5%20bg-red-400%20rounded-full%22%7D" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:341:16", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "341", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-500%22%7D", children: "Sell" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:343:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "343", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-2.5 h-2.5 text-green-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:344:16", "data-matrix-name": "CheckCircle", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "344", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "CheckCircle", "data-component-content": "%7B%22className%22%3A%22w-2.5%20h-2.5%20text-green-400%22%7D" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:345:16", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "345", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-500%22%7D", children: "Target" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:347:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "347", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-2.5 h-2.5 text-red-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:348:16", "data-matrix-name": "XCircle", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "348", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "XCircle", "data-component-content": "%7B%22className%22%3A%22w-2.5%20h-2.5%20text-red-400%22%7D" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:349:16", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "349", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-500%22%7D", children: "Stop" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:355:10", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "355", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-px bg-gray-600 mr-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:357:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "357", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-6%20w-px%20bg-gray-600%20mr-2%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => createMultipleDemoSignals(1), className: "text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded transition-colors", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:359:12", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "359", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-sm%20bg-blue-600%20hover%3Abg-blue-700%20text-white%20px-3%20py-1.5%20rounded%20transition-colors%22%7D", children: "Demo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => createMultipleDemoSignals(5), className: "text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded transition-colors", title: "Create 5 demo signals", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:365:12", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "365", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-sm%20bg-blue-500%20hover%3Abg-blue-600%20text-white%20px-3%20py-1.5%20rounded%20transition-colors%22%2C%22title%22%3A%22Create%205%20demo%20signals%22%7D", children: "+5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: exportSignals, className: "text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded transition-colors", title: "Export signals to JSON", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:372:12", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "372", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22text-sm%20bg-green-600%20hover%3Abg-green-700%20text-white%20px-3%20py-1.5%20rounded%20transition-colors%22%2C%22title%22%3A%22Export%20signals%20to%20JSON%22%7D", children: "Export" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowClearConfirm(true), className: "text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded transition-colors", title: "Clear all signals", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:379:12", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "379", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-sm%20bg-red-600%20hover%3Abg-red-700%20text-white%20px-3%20py-1.5%20rounded%20transition-colors%22%2C%22title%22%3A%22Clear%20all%20signals%22%7D", children: "Clear" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:390:6", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "390", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-6%22%7D", children: [
      stats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 bg-gray-800 rounded-lg p-3 shadow-sm", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:393:10", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "393", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mb-4%20bg-gray-800%20rounded-lg%20p-3%20shadow-sm%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:394:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "394", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-white flex items-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:395:14", "data-matrix-name": "h4", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "395", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%20flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 mr-2 text-green-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:396:16", "data-matrix-name": "Shield", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "396", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "Shield", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20mr-2%20text-green-400%22%7D" }),
            "Performance Metrics"
          ] }),
          stats.completedSignals > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4 text-xs", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:400:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "400", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%20text-xs%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:401:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "401", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:402:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "402", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%22%7D", children: "Won" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-green-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:403:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "403", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-bold%20text-green-400%22%7D", children: stats.wonSignals })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:405:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "405", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:406:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "406", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%22%7D", children: "Lost" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-red-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:407:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "407", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-bold%20text-red-400%22%7D", children: stats.lostSignals })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-4 text-xs", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:413:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "413", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-4%20gap-4%20text-xs%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:414:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "414", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:415:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "415", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold text-white", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:416:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "416", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-bold%20text-white%22%7D", children: stats.totalSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:418:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "418", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:419:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "419", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Active" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold text-blue-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:420:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "420", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-bold%20text-blue-400%22%7D", children: stats.activeSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:422:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "422", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:423:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "423", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Win Rate" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `text-xl font-bold ${stats.winRate >= 60 ? "text-green-400" : stats.winRate >= 40 ? "text-yellow-400" : "text-red-400"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:424:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "424", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
              stats.winRate.toFixed(0),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:431:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "431", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:432:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "432", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Total P&L" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-xl font-bold ${stats.totalProfit >= 0 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:433:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "433", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: formatPrice2(stats.totalProfit) })
          ] })
        ] }),
        stats.completedSignals > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:442:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "442", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-2%20text-center%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:443:16", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "443", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%22%7D", children: [
          "Best Trade: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 font-mono", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:444:30", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "444", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-green-400%20font-mono%22%7D", children: formatPrice2(stats.bestTrade) })
        ] }) })
      ] }),
      signals.length > signalsPerPage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4 p-3 bg-gray-800 rounded-lg", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:453:10", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "453", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-4%20p-3%20bg-gray-800%20rounded-lg%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:454:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "454", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:455:14", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "455", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
            "Showing ",
            (currentPage - 1) * signalsPerPage + 1,
            "-",
            Math.min(currentPage * signalsPerPage, signals.length),
            " of ",
            signals.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: signalsPerPage, onChange: (e2) => setSignalsPerPage(Number(e2.target.value)), className: "bg-gray-600 border border-gray-500 text-white px-2 py-1 rounded text-sm", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:458:14", "data-matrix-name": "select", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "458", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-gray-600%20border%20border-gray-500%20text-white%20px-2%20py-1%20rounded%20text-sm%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 10, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:463:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "463", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A10%7D", children: "10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 20, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:464:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "464", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A20%7D", children: "20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 50, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:465:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "465", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A50%7D", children: "50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 100, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:466:16", "data-matrix-name": "option", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "466", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A100%7D", children: "100" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:469:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "469", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCurrentPage(Math.max(1, currentPage - 1)), disabled: currentPage === 1, className: "px-3 py-1 text-sm bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded transition-colors", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:470:14", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "470", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22disabled%22%3A%22%5BBinaryExpression%5D%22%2C%22className%22%3A%22px-3%20py-1%20text-sm%20bg-gray-600%20hover%3Abg-gray-500%20disabled%3Abg-gray-700%20disabled%3Atext-gray-500%20text-white%20rounded%20transition-colors%22%7D", children: "Prev" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-400 px-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:477:14", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "477", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%20px-2%22%7D", children: [
            currentPage,
            "/",
            totalPages
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCurrentPage(Math.min(totalPages, currentPage + 1)), disabled: currentPage === totalPages, className: "px-3 py-1 text-sm bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded transition-colors", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:480:14", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "480", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22disabled%22%3A%22%5BBinaryExpression%5D%22%2C%22className%22%3A%22px-3%20py-1%20text-sm%20bg-gray-600%20hover%3Abg-gray-500%20disabled%3Abg-gray-700%20disabled%3Atext-gray-500%20text-white%20rounded%20transition-colors%22%7D", children: "Next" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 max-h-96 overflow-y-auto", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:492:8", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "492", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%20max-h-96%20overflow-y-auto%22%7D", children: signals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-gray-400 py-8", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:494:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "494", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%20text-gray-400%20py-8%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-12 h-12 mx-auto mb-3 opacity-50", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:495:14", "data-matrix-name": "Target", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "495", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "Target", "data-component-content": "%7B%22className%22%3A%22w-12%20h-12%20mx-auto%20mb-3%20opacity-50%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:496:14", "data-matrix-name": "p", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "496", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%22%7D", children: "No professional signals yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:497:14", "data-matrix-name": "p", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "497", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-xs%22%7D", children: 'Click "Demo" to test the system' })
      ] }) : paginatedSignals.map((signal) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border-l-4 rounded-lg p-4 transition-all duration-200 hover:bg-gray-800/50 ${signal.signal === 1 ? "border-green-400 bg-green-400/5" : "border-red-400 bg-red-400/5"} ${signal.status === "active" ? "border-l-blue-400 bg-blue-400/5" : "border-l-gray-400 bg-gray-400/5"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:501:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "501", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:508:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "508", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:509:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "509", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-2 h-2 rounded-full ${signal.signal === 1 ? "bg-green-400" : "bg-red-400"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:511:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "511", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:516:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "516", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold text-sm ${signal.signal === 1 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:517:22", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "517", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: signal.signalText }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:522:22", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "522", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "•" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-white", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:523:22", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "523", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-mono%20text-sm%20text-white%22%7D", children: signal.symbol })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:527:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "527", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%22%7D", children: [
              signal.timeframe.toUpperCase(),
              " • ",
              signal.strategy
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:533:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "533", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:534:20", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "534", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%22%7D", children: formatTime(signal.timestamp) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs px-2 py-1 rounded-full ${signal.status === "active" ? "bg-blue-900 text-blue-300" : "bg-gray-700 text-gray-300"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:537:20", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "537", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: signal.status.toUpperCase() }),
            getOutcomeIcon(signal.outcome)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-5 gap-3 mb-3", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:547:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "547", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-5%20gap-3%20mb-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded-lg p-2 text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:548:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "548", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded-lg%20p-2%20text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:549:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "549", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "Entry" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold font-mono text-sm text-white", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:550:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "550", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-bold%20font-mono%20text-sm%20text-white%22%7D", children: formatPrice2(signal.entryPrice) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-green-900/30 border border-green-400/50 rounded-lg p-2 text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:552:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "552", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-green-900%2F30%20border%20border-green-400%2F50%20rounded-lg%20p-2%20text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-400 mb-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:553:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "553", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-green-400%20mb-1%22%7D", children: "Target" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold font-mono text-sm text-green-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:554:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "554", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-bold%20font-mono%20text-sm%20text-green-400%22%7D", children: formatPrice2(signal.target) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-red-900/30 border border-red-400/50 rounded-lg p-2 text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:556:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "556", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-red-900%2F30%20border%20border-red-400%2F50%20rounded-lg%20p-2%20text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-400 mb-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:557:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "557", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-red-400%20mb-1%22%7D", children: "Stop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold font-mono text-sm text-red-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:558:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "558", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-bold%20font-mono%20text-sm%20text-red-400%22%7D", children: formatPrice2(signal.stopLoss) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded-lg p-2 text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:560:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "560", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded-lg%20p-2%20text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:561:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "561", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "Current" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold font-mono text-sm text-white", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:562:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "562", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-bold%20font-mono%20text-sm%20text-white%22%7D", children: signal.currentPrice ? formatPrice2(signal.currentPrice) : "--" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded-lg p-2 text-center", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:566:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "566", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded-lg%20p-2%20text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:567:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "567", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "P&L" }),
            (() => {
              let currentPL;
              if (signal.status === "active" && signal.currentPrice) {
                if (signal.signal === 1) {
                  currentPL = signal.currentPrice - signal.entryPrice;
                } else {
                  currentPL = signal.entryPrice - signal.currentPrice;
                }
              } else if (signal.profitLoss !== void 0) {
                currentPL = signal.profitLoss;
              } else {
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-500", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:584:31", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "584", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-500%22%7D", children: "--" });
              }
              console.log(`💰 P&L Display Check for ${signal.symbol}:`, {
                signal: signal.signalText,
                status: signal.status,
                entry: signal.entryPrice.toFixed(2),
                current: signal.currentPrice?.toFixed(2),
                calculatedPL: currentPL.toFixed(2),
                signalDirection: signal.signal === 1 ? "BUY" : "SELL",
                shouldBeProfit: currentPL > 0,
                isProfit: currentPL > 0
              });
              return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `font-bold font-mono text-sm ${currentPL >= 0 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:600:24", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "600", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: formatPrice2(currentPL) });
            })()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:611:16", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "611", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4 text-xs", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:613:18", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "613", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%20text-xs%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:614:20", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "614", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: [
              "Confidence: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:615:34", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "615", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: formatPercent2(signal.confidence) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-400", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:617:20", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "617", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: [
              "R:R: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:618:27", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "618", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: signal.riskRewardRatio.toFixed(1) })
            ] })
          ] }),
          signal.status === "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:624:20", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "624", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:626:22", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "626", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20space-x-1%22%7D", children: getMonitoringConditionStatus(signal.monitoringConditions).slice(0, 1).map((condition) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:628:26", "data-matrix-name": "span", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "628", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20bg-red-600%2F20%20text-red-400%20px-2%20py-1%20rounded%22%7D", children: condition.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()) }, condition)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex space-x-1", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:635:22", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "635", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20space-x-1%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                professionalSignalManager.closeSignalManually(signal.id, "won", "Manual Win");
                updateSignals();
                updateStats();
                onSignalUpdate?.();
              }, className: "text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:636:24", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "636", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-xs%20bg-green-600%20hover%3Abg-green-700%20text-white%20px-2%20py-1%20rounded%22%7D", children: "Won" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                professionalSignalManager.closeSignalManually(signal.id, "lost", "Manual Loss");
                updateSignals();
                updateStats();
                onSignalUpdate?.();
              }, className: "text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:647:24", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "647", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-xs%20bg-red-600%20hover%3Abg-red-700%20text-white%20px-2%20py-1%20rounded%22%7D", children: "Lost" })
            ] })
          ] })
        ] })
      ] }, signal.id)) }),
      showClearConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:669:10", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "669", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22fixed%20inset-0%20bg-black%20bg-opacity-50%20flex%20items-center%20justify-center%20z-50%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:670:12", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "670", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-6%20max-w-md%20w-full%20mx-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-white mb-4", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:671:14", "data-matrix-name": "h3", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "671", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-4%22%7D", children: "Clear All Signals" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 mb-6", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:672:14", "data-matrix-name": "p", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "672", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20mb-6%22%7D", children: "This will permanently delete all signals and their performance data. This action cannot be undone." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end space-x-3", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:675:14", "data-matrix-name": "div", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "675", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-end%20space-x-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowClearConfirm(false), className: "px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded transition-colors", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:676:16", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "676", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22px-4%20py-2%20bg-gray-600%20hover%3Abg-gray-500%20text-white%20rounded%20transition-colors%22%7D", children: "Cancel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clearAllSignals, className: "px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors", "data-matrix-id": "src/components/ProfessionalSignalDashboard.tsx:682:16", "data-matrix-name": "button", "data-component-path": "src/components/ProfessionalSignalDashboard.tsx", "data-component-line": "682", "data-component-file": "ProfessionalSignalDashboard.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22px-4%20py-2%20bg-red-600%20hover%3Abg-red-700%20text-white%20rounded%20transition-colors%22%7D", children: "Clear All Signals" })
        ] })
      ] }) })
    ] })
  ] });
};
async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    console.warn("This browser does not support notifications");
    return "denied";
  }
  if (Notification.permission === "granted") {
    return "granted";
  }
  if (Notification.permission === "denied") {
    return "denied";
  }
  const permission = await Notification.requestPermission();
  return permission;
}
function showBrowserNotification(title, message, icon) {
  if (!("Notification" in window)) {
    console.warn("Browser notifications not supported");
    return;
  }
  if (Notification.permission === "denied") {
    console.warn("Browser notifications denied by user");
    return;
  }
  if (Notification.permission === "default") {
    console.warn("Browser notifications not requested yet");
    return;
  }
  try {
    console.log("🔔 Showing browser notification:", { title, message });
    const notification = new Notification(title, {
      body: message,
      icon: icon || "/favicon.ico",
      badge: "/favicon.ico",
      tag: "crypto-trading-signal",
      requireInteraction: true,
      silent: true
      // We'll handle audio separately
    });
    setTimeout(() => {
      notification.close();
    }, 1e4);
    notification.onclick = () => {
      window.focus();
      notification.close();
    };
    console.log("✅ Browser notification displayed successfully");
  } catch (error) {
    console.warn("Failed to show browser notification:", error);
  }
}
class AudioAlertSystem {
  constructor() {
    __publicField(this, "audioContext", null);
    __publicField(this, "isInitialized", false);
    this.initializeAudioContext();
  }
  async initializeAudioContext() {
    try {
      console.log("🔊 Initializing AudioContext for signal alerts...");
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.isInitialized = true;
      if (this.audioContext.state === "suspended") {
        console.log("🔄 Resuming suspended AudioContext...");
        await this.audioContext.resume();
      }
      console.log("✅ AudioContext initialized and ready for alerts", {
        state: this.audioContext.state,
        sampleRate: this.audioContext.sampleRate
      });
    } catch (error) {
      console.warn("❌ Failed to initialize AudioContext:", error);
      this.audioContext = null;
    }
  }
  async playBuyAlert() {
    await this.playTone(800, 0.3, 0.3);
  }
  async playSellAlert() {
    await this.playTone(400, 0.3, 0.3);
  }
  async playHoldAlert() {
    await this.playTone(600, 0.2, 0.2);
  }
  async playTone(frequency, duration, volume) {
    if (!this.audioContext || !this.isInitialized) {
      return;
    }
    try {
      if (this.audioContext.state === "suspended") {
        await this.audioContext.resume();
      }
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(1e-3, this.audioContext.currentTime + duration);
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.warn("Failed to play audio alert:", error);
    }
  }
  // Test function to verify audio is working
  async testAudio() {
    console.log("Testing audio alert system...");
    await this.playBuyAlert();
    setTimeout(() => this.playSellAlert(), 500);
    setTimeout(() => this.playHoldAlert(), 1e3);
  }
  // Public method to initialize audio context
  async initializeAudioForSignals() {
    if (!this.isInitialized) {
      await this.initializeAudioContext();
    }
  }
}
const audioAlertSystem = new AudioAlertSystem();
async function playSignalAlert(signal, soundEnabled = true) {
  if (!soundEnabled) return;
  try {
    if (!audioAlertSystem["isInitialized"]) {
      console.log("🔊 Initializing audio context for signal alert...");
      await audioAlertSystem.initializeAudioForSignals();
    }
    switch (signal) {
      case "buy":
        await audioAlertSystem.playBuyAlert();
        break;
      case "sell":
        await audioAlertSystem.playSellAlert();
        break;
      case "hold":
        await audioAlertSystem.playHoldAlert();
        break;
    }
    console.log(`🔊 Audio alert played: ${signal.toUpperCase()}`);
  } catch (error) {
    console.warn("Failed to play signal alert:", error);
  }
}
async function testAudioAlerts() {
  await audioAlertSystem.testAudio();
}
class NotificationQueue {
  constructor() {
    __publicField(this, "queue", []);
    __publicField(this, "lastAlertTime", 0);
    __publicField(this, "cooldownPeriod", 3e4);
  }
  // 30 seconds between alerts
  addToQueue(title, message, signalType) {
    const now = Date.now();
    if (now - this.lastAlertTime < this.cooldownPeriod) {
      console.log("Notification queued due to cooldown");
      this.queue.push({ title, message, timestamp: now, signalType });
      return;
    }
    this.processAlert(title, message, signalType);
    this.lastAlertTime = now;
  }
  processAlert(title, message, signalType) {
    showBrowserNotification(title, message);
    playSignalAlert(signalType, true);
  }
  // Process queued notifications when cooldown expires
  processQueue() {
    const now = Date.now();
    while (this.queue.length > 0 && now - this.lastAlertTime >= this.cooldownPeriod) {
      const alert = this.queue.shift();
      this.processAlert(alert.title, alert.message, alert.signalType);
      this.lastAlertTime = Date.now();
    }
  }
}
const notificationQueue = new NotificationQueue();
setInterval(() => {
  notificationQueue.processQueue();
}, 5e3);
function testNotificationSystem() {
  console.log("🧪 Testing notification system...");
  const testSignal = {
    title: "🧪 TEST Signal - BTC/USDT",
    message: "This is a test notification to verify the system is working",
    signalType: "buy"
  };
  showBrowserNotification(testSignal.title, testSignal.message);
  playSignalAlert(testSignal.signalType, true);
  console.log("✅ Test notification and audio alert triggered");
}
function formatSignalNotification(symbol, signal, confidence, price) {
  const signalEmoji = signal === "BUY" ? "🟢" : signal === "SELL" ? "🔴" : "🟡";
  return {
    title: `${signalEmoji} ${signal} Signal - ${symbol}`,
    message: `${signal} signal detected with ${confidence.toFixed(1)}% confidence. Price: $${price.toFixed(2)}`
  };
}
class HotkeyManager {
  constructor() {
    __publicField(this, "keyHandlers", /* @__PURE__ */ new Map());
    document.addEventListener("keydown", this.handleKeyPress.bind(this));
  }
  registerHotkey(key, handler) {
    this.keyHandlers.set(key.toLowerCase(), handler);
  }
  handleKeyPress(event) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return;
    }
    const key = event.key.toLowerCase();
    const handler = this.keyHandlers.get(key);
    if (handler) {
      event.preventDefault();
      handler();
    }
  }
  cleanup() {
    document.removeEventListener("keydown", this.handleKeyPress.bind(this));
  }
}
const hotkeyManager = new HotkeyManager();
const notificationSystem = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  HotkeyManager,
  formatSignalNotification,
  hotkeyManager,
  notificationQueue,
  playSignalAlert,
  requestNotificationPermission,
  showBrowserNotification,
  testAudioAlerts,
  testNotificationSystem
}, Symbol.toStringTag, { value: "Module" }));
var hammer = { exports: {} };
/*! Hammer.JS - v2.0.7 - 2016-04-22
 * http://hammerjs.github.io/
 *
 * Copyright (c) 2016 Jorik Tangelder;
 * Licensed under the MIT license */
var hasRequiredHammer;
function requireHammer() {
  if (hasRequiredHammer) return hammer.exports;
  hasRequiredHammer = 1;
  (function(module) {
    (function(window2, document2, exportName, undefined$1) {
      var VENDOR_PREFIXES = ["", "webkit", "Moz", "MS", "ms", "o"];
      var TEST_ELEMENT = document2.createElement("div");
      var TYPE_FUNCTION = "function";
      var round = Math.round;
      var abs = Math.abs;
      var now = Date.now;
      function setTimeoutContext(fn, timeout, context) {
        return setTimeout(bindFn(fn, context), timeout);
      }
      function invokeArrayArg(arg, fn, context) {
        if (Array.isArray(arg)) {
          each2(arg, context[fn], context);
          return true;
        }
        return false;
      }
      function each2(obj, iterator, context) {
        var i;
        if (!obj) {
          return;
        }
        if (obj.forEach) {
          obj.forEach(iterator, context);
        } else if (obj.length !== undefined$1) {
          i = 0;
          while (i < obj.length) {
            iterator.call(context, obj[i], i, obj);
            i++;
          }
        } else {
          for (i in obj) {
            obj.hasOwnProperty(i) && iterator.call(context, obj[i], i, obj);
          }
        }
      }
      function deprecate(method, name, message) {
        var deprecationMessage = "DEPRECATED METHOD: " + name + "\n" + message + " AT \n";
        return function() {
          var e2 = new Error("get-stack-trace");
          var stack = e2 && e2.stack ? e2.stack.replace(/^[^\(]+?[\n$]/gm, "").replace(/^\s+at\s+/gm, "").replace(/^Object.<anonymous>\s*\(/gm, "{anonymous}()@") : "Unknown Stack Trace";
          var log = window2.console && (window2.console.warn || window2.console.log);
          if (log) {
            log.call(window2.console, deprecationMessage, stack);
          }
          return method.apply(this, arguments);
        };
      }
      var assign;
      if (typeof Object.assign !== "function") {
        assign = function assign2(target) {
          if (target === undefined$1 || target === null) {
            throw new TypeError("Cannot convert undefined or null to object");
          }
          var output = Object(target);
          for (var index = 1; index < arguments.length; index++) {
            var source = arguments[index];
            if (source !== undefined$1 && source !== null) {
              for (var nextKey in source) {
                if (source.hasOwnProperty(nextKey)) {
                  output[nextKey] = source[nextKey];
                }
              }
            }
          }
          return output;
        };
      } else {
        assign = Object.assign;
      }
      var extend = deprecate(function extend2(dest, src, merge2) {
        var keys = Object.keys(src);
        var i = 0;
        while (i < keys.length) {
          if (!merge2 || merge2 && dest[keys[i]] === undefined$1) {
            dest[keys[i]] = src[keys[i]];
          }
          i++;
        }
        return dest;
      }, "extend", "Use `assign`.");
      var merge = deprecate(function merge2(dest, src) {
        return extend(dest, src, true);
      }, "merge", "Use `assign`.");
      function inherit(child, base, properties) {
        var baseP = base.prototype, childP;
        childP = child.prototype = Object.create(baseP);
        childP.constructor = child;
        childP._super = baseP;
        if (properties) {
          assign(childP, properties);
        }
      }
      function bindFn(fn, context) {
        return function boundFn() {
          return fn.apply(context, arguments);
        };
      }
      function boolOrFn(val, args) {
        if (typeof val == TYPE_FUNCTION) {
          return val.apply(args ? args[0] || undefined$1 : undefined$1, args);
        }
        return val;
      }
      function ifUndefined(val1, val2) {
        return val1 === undefined$1 ? val2 : val1;
      }
      function addEventListeners(target, types, handler) {
        each2(splitStr(types), function(type) {
          target.addEventListener(type, handler, false);
        });
      }
      function removeEventListeners(target, types, handler) {
        each2(splitStr(types), function(type) {
          target.removeEventListener(type, handler, false);
        });
      }
      function hasParent(node, parent) {
        while (node) {
          if (node == parent) {
            return true;
          }
          node = node.parentNode;
        }
        return false;
      }
      function inStr(str, find) {
        return str.indexOf(find) > -1;
      }
      function splitStr(str) {
        return str.trim().split(/\s+/g);
      }
      function inArray(src, find, findByKey) {
        if (src.indexOf && !findByKey) {
          return src.indexOf(find);
        } else {
          var i = 0;
          while (i < src.length) {
            if (findByKey && src[i][findByKey] == find || !findByKey && src[i] === find) {
              return i;
            }
            i++;
          }
          return -1;
        }
      }
      function toArray(obj) {
        return Array.prototype.slice.call(obj, 0);
      }
      function uniqueArray(src, key, sort) {
        var results = [];
        var values = [];
        var i = 0;
        while (i < src.length) {
          var val = src[i][key];
          if (inArray(values, val) < 0) {
            results.push(src[i]);
          }
          values[i] = val;
          i++;
        }
        {
          {
            results = results.sort(function sortUniqueArray(a, b2) {
              return a[key] > b2[key];
            });
          }
        }
        return results;
      }
      function prefixed(obj, property) {
        var prefix, prop;
        var camelProp = property[0].toUpperCase() + property.slice(1);
        var i = 0;
        while (i < VENDOR_PREFIXES.length) {
          prefix = VENDOR_PREFIXES[i];
          prop = prefix ? prefix + camelProp : property;
          if (prop in obj) {
            return prop;
          }
          i++;
        }
        return undefined$1;
      }
      var _uniqueId = 1;
      function uniqueId() {
        return _uniqueId++;
      }
      function getWindowForElement(element) {
        var doc = element.ownerDocument || element;
        return doc.defaultView || doc.parentWindow || window2;
      }
      var MOBILE_REGEX = /mobile|tablet|ip(ad|hone|od)|android/i;
      var SUPPORT_TOUCH = "ontouchstart" in window2;
      var SUPPORT_POINTER_EVENTS = prefixed(window2, "PointerEvent") !== undefined$1;
      var SUPPORT_ONLY_TOUCH = SUPPORT_TOUCH && MOBILE_REGEX.test(navigator.userAgent);
      var INPUT_TYPE_TOUCH = "touch";
      var INPUT_TYPE_PEN = "pen";
      var INPUT_TYPE_MOUSE = "mouse";
      var INPUT_TYPE_KINECT = "kinect";
      var COMPUTE_INTERVAL = 25;
      var INPUT_START = 1;
      var INPUT_MOVE = 2;
      var INPUT_END = 4;
      var INPUT_CANCEL = 8;
      var DIRECTION_NONE = 1;
      var DIRECTION_LEFT = 2;
      var DIRECTION_RIGHT = 4;
      var DIRECTION_UP = 8;
      var DIRECTION_DOWN = 16;
      var DIRECTION_HORIZONTAL = DIRECTION_LEFT | DIRECTION_RIGHT;
      var DIRECTION_VERTICAL = DIRECTION_UP | DIRECTION_DOWN;
      var DIRECTION_ALL = DIRECTION_HORIZONTAL | DIRECTION_VERTICAL;
      var PROPS_XY = ["x", "y"];
      var PROPS_CLIENT_XY = ["clientX", "clientY"];
      function Input(manager, callback2) {
        var self2 = this;
        this.manager = manager;
        this.callback = callback2;
        this.element = manager.element;
        this.target = manager.options.inputTarget;
        this.domHandler = function(ev) {
          if (boolOrFn(manager.options.enable, [manager])) {
            self2.handler(ev);
          }
        };
        this.init();
      }
      Input.prototype = {
        /**
         * should handle the inputEvent data and trigger the callback
         * @virtual
         */
        handler: function() {
        },
        /**
         * bind the events
         */
        init: function() {
          this.evEl && addEventListeners(this.element, this.evEl, this.domHandler);
          this.evTarget && addEventListeners(this.target, this.evTarget, this.domHandler);
          this.evWin && addEventListeners(getWindowForElement(this.element), this.evWin, this.domHandler);
        },
        /**
         * unbind the events
         */
        destroy: function() {
          this.evEl && removeEventListeners(this.element, this.evEl, this.domHandler);
          this.evTarget && removeEventListeners(this.target, this.evTarget, this.domHandler);
          this.evWin && removeEventListeners(getWindowForElement(this.element), this.evWin, this.domHandler);
        }
      };
      function createInputInstance(manager) {
        var Type;
        var inputClass = manager.options.inputClass;
        if (inputClass) {
          Type = inputClass;
        } else if (SUPPORT_POINTER_EVENTS) {
          Type = PointerEventInput;
        } else if (SUPPORT_ONLY_TOUCH) {
          Type = TouchInput;
        } else if (!SUPPORT_TOUCH) {
          Type = MouseInput;
        } else {
          Type = TouchMouseInput;
        }
        return new Type(manager, inputHandler);
      }
      function inputHandler(manager, eventType, input) {
        var pointersLen = input.pointers.length;
        var changedPointersLen = input.changedPointers.length;
        var isFirst = eventType & INPUT_START && pointersLen - changedPointersLen === 0;
        var isFinal = eventType & (INPUT_END | INPUT_CANCEL) && pointersLen - changedPointersLen === 0;
        input.isFirst = !!isFirst;
        input.isFinal = !!isFinal;
        if (isFirst) {
          manager.session = {};
        }
        input.eventType = eventType;
        computeInputData(manager, input);
        manager.emit("hammer.input", input);
        manager.recognize(input);
        manager.session.prevInput = input;
      }
      function computeInputData(manager, input) {
        var session = manager.session;
        var pointers = input.pointers;
        var pointersLength = pointers.length;
        if (!session.firstInput) {
          session.firstInput = simpleCloneInputData(input);
        }
        if (pointersLength > 1 && !session.firstMultiple) {
          session.firstMultiple = simpleCloneInputData(input);
        } else if (pointersLength === 1) {
          session.firstMultiple = false;
        }
        var firstInput = session.firstInput;
        var firstMultiple = session.firstMultiple;
        var offsetCenter = firstMultiple ? firstMultiple.center : firstInput.center;
        var center = input.center = getCenter2(pointers);
        input.timeStamp = now();
        input.deltaTime = input.timeStamp - firstInput.timeStamp;
        input.angle = getAngle(offsetCenter, center);
        input.distance = getDistance(offsetCenter, center);
        computeDeltaXY(session, input);
        input.offsetDirection = getDirection(input.deltaX, input.deltaY);
        var overallVelocity = getVelocity(input.deltaTime, input.deltaX, input.deltaY);
        input.overallVelocityX = overallVelocity.x;
        input.overallVelocityY = overallVelocity.y;
        input.overallVelocity = abs(overallVelocity.x) > abs(overallVelocity.y) ? overallVelocity.x : overallVelocity.y;
        input.scale = firstMultiple ? getScale(firstMultiple.pointers, pointers) : 1;
        input.rotation = firstMultiple ? getRotation(firstMultiple.pointers, pointers) : 0;
        input.maxPointers = !session.prevInput ? input.pointers.length : input.pointers.length > session.prevInput.maxPointers ? input.pointers.length : session.prevInput.maxPointers;
        computeIntervalInputData(session, input);
        var target = manager.element;
        if (hasParent(input.srcEvent.target, target)) {
          target = input.srcEvent.target;
        }
        input.target = target;
      }
      function computeDeltaXY(session, input) {
        var center = input.center;
        var offset = session.offsetDelta || {};
        var prevDelta = session.prevDelta || {};
        var prevInput = session.prevInput || {};
        if (input.eventType === INPUT_START || prevInput.eventType === INPUT_END) {
          prevDelta = session.prevDelta = {
            x: prevInput.deltaX || 0,
            y: prevInput.deltaY || 0
          };
          offset = session.offsetDelta = {
            x: center.x,
            y: center.y
          };
        }
        input.deltaX = prevDelta.x + (center.x - offset.x);
        input.deltaY = prevDelta.y + (center.y - offset.y);
      }
      function computeIntervalInputData(session, input) {
        var last = session.lastInterval || input, deltaTime = input.timeStamp - last.timeStamp, velocity, velocityX, velocityY, direction;
        if (input.eventType != INPUT_CANCEL && (deltaTime > COMPUTE_INTERVAL || last.velocity === undefined$1)) {
          var deltaX = input.deltaX - last.deltaX;
          var deltaY = input.deltaY - last.deltaY;
          var v = getVelocity(deltaTime, deltaX, deltaY);
          velocityX = v.x;
          velocityY = v.y;
          velocity = abs(v.x) > abs(v.y) ? v.x : v.y;
          direction = getDirection(deltaX, deltaY);
          session.lastInterval = input;
        } else {
          velocity = last.velocity;
          velocityX = last.velocityX;
          velocityY = last.velocityY;
          direction = last.direction;
        }
        input.velocity = velocity;
        input.velocityX = velocityX;
        input.velocityY = velocityY;
        input.direction = direction;
      }
      function simpleCloneInputData(input) {
        var pointers = [];
        var i = 0;
        while (i < input.pointers.length) {
          pointers[i] = {
            clientX: round(input.pointers[i].clientX),
            clientY: round(input.pointers[i].clientY)
          };
          i++;
        }
        return {
          timeStamp: now(),
          pointers,
          center: getCenter2(pointers),
          deltaX: input.deltaX,
          deltaY: input.deltaY
        };
      }
      function getCenter2(pointers) {
        var pointersLength = pointers.length;
        if (pointersLength === 1) {
          return {
            x: round(pointers[0].clientX),
            y: round(pointers[0].clientY)
          };
        }
        var x2 = 0, y2 = 0, i = 0;
        while (i < pointersLength) {
          x2 += pointers[i].clientX;
          y2 += pointers[i].clientY;
          i++;
        }
        return {
          x: round(x2 / pointersLength),
          y: round(y2 / pointersLength)
        };
      }
      function getVelocity(deltaTime, x2, y2) {
        return {
          x: x2 / deltaTime || 0,
          y: y2 / deltaTime || 0
        };
      }
      function getDirection(x2, y2) {
        if (x2 === y2) {
          return DIRECTION_NONE;
        }
        if (abs(x2) >= abs(y2)) {
          return x2 < 0 ? DIRECTION_LEFT : DIRECTION_RIGHT;
        }
        return y2 < 0 ? DIRECTION_UP : DIRECTION_DOWN;
      }
      function getDistance(p1, p2, props) {
        if (!props) {
          props = PROPS_XY;
        }
        var x2 = p2[props[0]] - p1[props[0]], y2 = p2[props[1]] - p1[props[1]];
        return Math.sqrt(x2 * x2 + y2 * y2);
      }
      function getAngle(p1, p2, props) {
        if (!props) {
          props = PROPS_XY;
        }
        var x2 = p2[props[0]] - p1[props[0]], y2 = p2[props[1]] - p1[props[1]];
        return Math.atan2(y2, x2) * 180 / Math.PI;
      }
      function getRotation(start, end) {
        return getAngle(end[1], end[0], PROPS_CLIENT_XY) + getAngle(start[1], start[0], PROPS_CLIENT_XY);
      }
      function getScale(start, end) {
        return getDistance(end[0], end[1], PROPS_CLIENT_XY) / getDistance(start[0], start[1], PROPS_CLIENT_XY);
      }
      var MOUSE_INPUT_MAP = {
        mousedown: INPUT_START,
        mousemove: INPUT_MOVE,
        mouseup: INPUT_END
      };
      var MOUSE_ELEMENT_EVENTS = "mousedown";
      var MOUSE_WINDOW_EVENTS = "mousemove mouseup";
      function MouseInput() {
        this.evEl = MOUSE_ELEMENT_EVENTS;
        this.evWin = MOUSE_WINDOW_EVENTS;
        this.pressed = false;
        Input.apply(this, arguments);
      }
      inherit(MouseInput, Input, {
        /**
         * handle mouse events
         * @param {Object} ev
         */
        handler: function MEhandler(ev) {
          var eventType = MOUSE_INPUT_MAP[ev.type];
          if (eventType & INPUT_START && ev.button === 0) {
            this.pressed = true;
          }
          if (eventType & INPUT_MOVE && ev.which !== 1) {
            eventType = INPUT_END;
          }
          if (!this.pressed) {
            return;
          }
          if (eventType & INPUT_END) {
            this.pressed = false;
          }
          this.callback(this.manager, eventType, {
            pointers: [ev],
            changedPointers: [ev],
            pointerType: INPUT_TYPE_MOUSE,
            srcEvent: ev
          });
        }
      });
      var POINTER_INPUT_MAP = {
        pointerdown: INPUT_START,
        pointermove: INPUT_MOVE,
        pointerup: INPUT_END,
        pointercancel: INPUT_CANCEL,
        pointerout: INPUT_CANCEL
      };
      var IE10_POINTER_TYPE_ENUM = {
        2: INPUT_TYPE_TOUCH,
        3: INPUT_TYPE_PEN,
        4: INPUT_TYPE_MOUSE,
        5: INPUT_TYPE_KINECT
        // see https://twitter.com/jacobrossi/status/480596438489890816
      };
      var POINTER_ELEMENT_EVENTS = "pointerdown";
      var POINTER_WINDOW_EVENTS = "pointermove pointerup pointercancel";
      if (window2.MSPointerEvent && !window2.PointerEvent) {
        POINTER_ELEMENT_EVENTS = "MSPointerDown";
        POINTER_WINDOW_EVENTS = "MSPointerMove MSPointerUp MSPointerCancel";
      }
      function PointerEventInput() {
        this.evEl = POINTER_ELEMENT_EVENTS;
        this.evWin = POINTER_WINDOW_EVENTS;
        Input.apply(this, arguments);
        this.store = this.manager.session.pointerEvents = [];
      }
      inherit(PointerEventInput, Input, {
        /**
         * handle mouse events
         * @param {Object} ev
         */
        handler: function PEhandler(ev) {
          var store = this.store;
          var removePointer = false;
          var eventTypeNormalized = ev.type.toLowerCase().replace("ms", "");
          var eventType = POINTER_INPUT_MAP[eventTypeNormalized];
          var pointerType = IE10_POINTER_TYPE_ENUM[ev.pointerType] || ev.pointerType;
          var isTouch = pointerType == INPUT_TYPE_TOUCH;
          var storeIndex = inArray(store, ev.pointerId, "pointerId");
          if (eventType & INPUT_START && (ev.button === 0 || isTouch)) {
            if (storeIndex < 0) {
              store.push(ev);
              storeIndex = store.length - 1;
            }
          } else if (eventType & (INPUT_END | INPUT_CANCEL)) {
            removePointer = true;
          }
          if (storeIndex < 0) {
            return;
          }
          store[storeIndex] = ev;
          this.callback(this.manager, eventType, {
            pointers: store,
            changedPointers: [ev],
            pointerType,
            srcEvent: ev
          });
          if (removePointer) {
            store.splice(storeIndex, 1);
          }
        }
      });
      var SINGLE_TOUCH_INPUT_MAP = {
        touchstart: INPUT_START,
        touchmove: INPUT_MOVE,
        touchend: INPUT_END,
        touchcancel: INPUT_CANCEL
      };
      var SINGLE_TOUCH_TARGET_EVENTS = "touchstart";
      var SINGLE_TOUCH_WINDOW_EVENTS = "touchstart touchmove touchend touchcancel";
      function SingleTouchInput() {
        this.evTarget = SINGLE_TOUCH_TARGET_EVENTS;
        this.evWin = SINGLE_TOUCH_WINDOW_EVENTS;
        this.started = false;
        Input.apply(this, arguments);
      }
      inherit(SingleTouchInput, Input, {
        handler: function TEhandler(ev) {
          var type = SINGLE_TOUCH_INPUT_MAP[ev.type];
          if (type === INPUT_START) {
            this.started = true;
          }
          if (!this.started) {
            return;
          }
          var touches = normalizeSingleTouches.call(this, ev, type);
          if (type & (INPUT_END | INPUT_CANCEL) && touches[0].length - touches[1].length === 0) {
            this.started = false;
          }
          this.callback(this.manager, type, {
            pointers: touches[0],
            changedPointers: touches[1],
            pointerType: INPUT_TYPE_TOUCH,
            srcEvent: ev
          });
        }
      });
      function normalizeSingleTouches(ev, type) {
        var all = toArray(ev.touches);
        var changed = toArray(ev.changedTouches);
        if (type & (INPUT_END | INPUT_CANCEL)) {
          all = uniqueArray(all.concat(changed), "identifier");
        }
        return [all, changed];
      }
      var TOUCH_INPUT_MAP = {
        touchstart: INPUT_START,
        touchmove: INPUT_MOVE,
        touchend: INPUT_END,
        touchcancel: INPUT_CANCEL
      };
      var TOUCH_TARGET_EVENTS = "touchstart touchmove touchend touchcancel";
      function TouchInput() {
        this.evTarget = TOUCH_TARGET_EVENTS;
        this.targetIds = {};
        Input.apply(this, arguments);
      }
      inherit(TouchInput, Input, {
        handler: function MTEhandler(ev) {
          var type = TOUCH_INPUT_MAP[ev.type];
          var touches = getTouches.call(this, ev, type);
          if (!touches) {
            return;
          }
          this.callback(this.manager, type, {
            pointers: touches[0],
            changedPointers: touches[1],
            pointerType: INPUT_TYPE_TOUCH,
            srcEvent: ev
          });
        }
      });
      function getTouches(ev, type) {
        var allTouches = toArray(ev.touches);
        var targetIds = this.targetIds;
        if (type & (INPUT_START | INPUT_MOVE) && allTouches.length === 1) {
          targetIds[allTouches[0].identifier] = true;
          return [allTouches, allTouches];
        }
        var i, targetTouches, changedTouches = toArray(ev.changedTouches), changedTargetTouches = [], target = this.target;
        targetTouches = allTouches.filter(function(touch) {
          return hasParent(touch.target, target);
        });
        if (type === INPUT_START) {
          i = 0;
          while (i < targetTouches.length) {
            targetIds[targetTouches[i].identifier] = true;
            i++;
          }
        }
        i = 0;
        while (i < changedTouches.length) {
          if (targetIds[changedTouches[i].identifier]) {
            changedTargetTouches.push(changedTouches[i]);
          }
          if (type & (INPUT_END | INPUT_CANCEL)) {
            delete targetIds[changedTouches[i].identifier];
          }
          i++;
        }
        if (!changedTargetTouches.length) {
          return;
        }
        return [
          // merge targetTouches with changedTargetTouches so it contains ALL touches, including 'end' and 'cancel'
          uniqueArray(targetTouches.concat(changedTargetTouches), "identifier"),
          changedTargetTouches
        ];
      }
      var DEDUP_TIMEOUT = 2500;
      var DEDUP_DISTANCE = 25;
      function TouchMouseInput() {
        Input.apply(this, arguments);
        var handler = bindFn(this.handler, this);
        this.touch = new TouchInput(this.manager, handler);
        this.mouse = new MouseInput(this.manager, handler);
        this.primaryTouch = null;
        this.lastTouches = [];
      }
      inherit(TouchMouseInput, Input, {
        /**
         * handle mouse and touch events
         * @param {Hammer} manager
         * @param {String} inputEvent
         * @param {Object} inputData
         */
        handler: function TMEhandler(manager, inputEvent, inputData) {
          var isTouch = inputData.pointerType == INPUT_TYPE_TOUCH, isMouse = inputData.pointerType == INPUT_TYPE_MOUSE;
          if (isMouse && inputData.sourceCapabilities && inputData.sourceCapabilities.firesTouchEvents) {
            return;
          }
          if (isTouch) {
            recordTouches.call(this, inputEvent, inputData);
          } else if (isMouse && isSyntheticEvent.call(this, inputData)) {
            return;
          }
          this.callback(manager, inputEvent, inputData);
        },
        /**
         * remove the event listeners
         */
        destroy: function destroy() {
          this.touch.destroy();
          this.mouse.destroy();
        }
      });
      function recordTouches(eventType, eventData) {
        if (eventType & INPUT_START) {
          this.primaryTouch = eventData.changedPointers[0].identifier;
          setLastTouch.call(this, eventData);
        } else if (eventType & (INPUT_END | INPUT_CANCEL)) {
          setLastTouch.call(this, eventData);
        }
      }
      function setLastTouch(eventData) {
        var touch = eventData.changedPointers[0];
        if (touch.identifier === this.primaryTouch) {
          var lastTouch = { x: touch.clientX, y: touch.clientY };
          this.lastTouches.push(lastTouch);
          var lts = this.lastTouches;
          var removeLastTouch = function() {
            var i = lts.indexOf(lastTouch);
            if (i > -1) {
              lts.splice(i, 1);
            }
          };
          setTimeout(removeLastTouch, DEDUP_TIMEOUT);
        }
      }
      function isSyntheticEvent(eventData) {
        var x2 = eventData.srcEvent.clientX, y2 = eventData.srcEvent.clientY;
        for (var i = 0; i < this.lastTouches.length; i++) {
          var t = this.lastTouches[i];
          var dx = Math.abs(x2 - t.x), dy = Math.abs(y2 - t.y);
          if (dx <= DEDUP_DISTANCE && dy <= DEDUP_DISTANCE) {
            return true;
          }
        }
        return false;
      }
      var PREFIXED_TOUCH_ACTION = prefixed(TEST_ELEMENT.style, "touchAction");
      var NATIVE_TOUCH_ACTION = PREFIXED_TOUCH_ACTION !== undefined$1;
      var TOUCH_ACTION_COMPUTE = "compute";
      var TOUCH_ACTION_AUTO = "auto";
      var TOUCH_ACTION_MANIPULATION = "manipulation";
      var TOUCH_ACTION_NONE = "none";
      var TOUCH_ACTION_PAN_X = "pan-x";
      var TOUCH_ACTION_PAN_Y = "pan-y";
      var TOUCH_ACTION_MAP = getTouchActionProps();
      function TouchAction(manager, value) {
        this.manager = manager;
        this.set(value);
      }
      TouchAction.prototype = {
        /**
         * set the touchAction value on the element or enable the polyfill
         * @param {String} value
         */
        set: function(value) {
          if (value == TOUCH_ACTION_COMPUTE) {
            value = this.compute();
          }
          if (NATIVE_TOUCH_ACTION && this.manager.element.style && TOUCH_ACTION_MAP[value]) {
            this.manager.element.style[PREFIXED_TOUCH_ACTION] = value;
          }
          this.actions = value.toLowerCase().trim();
        },
        /**
         * just re-set the touchAction value
         */
        update: function() {
          this.set(this.manager.options.touchAction);
        },
        /**
         * compute the value for the touchAction property based on the recognizer's settings
         * @returns {String} value
         */
        compute: function() {
          var actions = [];
          each2(this.manager.recognizers, function(recognizer) {
            if (boolOrFn(recognizer.options.enable, [recognizer])) {
              actions = actions.concat(recognizer.getTouchAction());
            }
          });
          return cleanTouchActions(actions.join(" "));
        },
        /**
         * this method is called on each input cycle and provides the preventing of the browser behavior
         * @param {Object} input
         */
        preventDefaults: function(input) {
          var srcEvent = input.srcEvent;
          var direction = input.offsetDirection;
          if (this.manager.session.prevented) {
            srcEvent.preventDefault();
            return;
          }
          var actions = this.actions;
          var hasNone = inStr(actions, TOUCH_ACTION_NONE) && !TOUCH_ACTION_MAP[TOUCH_ACTION_NONE];
          var hasPanY = inStr(actions, TOUCH_ACTION_PAN_Y) && !TOUCH_ACTION_MAP[TOUCH_ACTION_PAN_Y];
          var hasPanX = inStr(actions, TOUCH_ACTION_PAN_X) && !TOUCH_ACTION_MAP[TOUCH_ACTION_PAN_X];
          if (hasNone) {
            var isTapPointer = input.pointers.length === 1;
            var isTapMovement = input.distance < 2;
            var isTapTouchTime = input.deltaTime < 250;
            if (isTapPointer && isTapMovement && isTapTouchTime) {
              return;
            }
          }
          if (hasPanX && hasPanY) {
            return;
          }
          if (hasNone || hasPanY && direction & DIRECTION_HORIZONTAL || hasPanX && direction & DIRECTION_VERTICAL) {
            return this.preventSrc(srcEvent);
          }
        },
        /**
         * call preventDefault to prevent the browser's default behavior (scrolling in most cases)
         * @param {Object} srcEvent
         */
        preventSrc: function(srcEvent) {
          this.manager.session.prevented = true;
          srcEvent.preventDefault();
        }
      };
      function cleanTouchActions(actions) {
        if (inStr(actions, TOUCH_ACTION_NONE)) {
          return TOUCH_ACTION_NONE;
        }
        var hasPanX = inStr(actions, TOUCH_ACTION_PAN_X);
        var hasPanY = inStr(actions, TOUCH_ACTION_PAN_Y);
        if (hasPanX && hasPanY) {
          return TOUCH_ACTION_NONE;
        }
        if (hasPanX || hasPanY) {
          return hasPanX ? TOUCH_ACTION_PAN_X : TOUCH_ACTION_PAN_Y;
        }
        if (inStr(actions, TOUCH_ACTION_MANIPULATION)) {
          return TOUCH_ACTION_MANIPULATION;
        }
        return TOUCH_ACTION_AUTO;
      }
      function getTouchActionProps() {
        if (!NATIVE_TOUCH_ACTION) {
          return false;
        }
        var touchMap = {};
        var cssSupports = window2.CSS && window2.CSS.supports;
        ["auto", "manipulation", "pan-y", "pan-x", "pan-x pan-y", "none"].forEach(function(val) {
          touchMap[val] = cssSupports ? window2.CSS.supports("touch-action", val) : true;
        });
        return touchMap;
      }
      var STATE_POSSIBLE = 1;
      var STATE_BEGAN = 2;
      var STATE_CHANGED = 4;
      var STATE_ENDED = 8;
      var STATE_RECOGNIZED = STATE_ENDED;
      var STATE_CANCELLED = 16;
      var STATE_FAILED = 32;
      function Recognizer(options) {
        this.options = assign({}, this.defaults, options || {});
        this.id = uniqueId();
        this.manager = null;
        this.options.enable = ifUndefined(this.options.enable, true);
        this.state = STATE_POSSIBLE;
        this.simultaneous = {};
        this.requireFail = [];
      }
      Recognizer.prototype = {
        /**
         * @virtual
         * @type {Object}
         */
        defaults: {},
        /**
         * set options
         * @param {Object} options
         * @return {Recognizer}
         */
        set: function(options) {
          assign(this.options, options);
          this.manager && this.manager.touchAction.update();
          return this;
        },
        /**
         * recognize simultaneous with an other recognizer.
         * @param {Recognizer} otherRecognizer
         * @returns {Recognizer} this
         */
        recognizeWith: function(otherRecognizer) {
          if (invokeArrayArg(otherRecognizer, "recognizeWith", this)) {
            return this;
          }
          var simultaneous = this.simultaneous;
          otherRecognizer = getRecognizerByNameIfManager(otherRecognizer, this);
          if (!simultaneous[otherRecognizer.id]) {
            simultaneous[otherRecognizer.id] = otherRecognizer;
            otherRecognizer.recognizeWith(this);
          }
          return this;
        },
        /**
         * drop the simultaneous link. it doesnt remove the link on the other recognizer.
         * @param {Recognizer} otherRecognizer
         * @returns {Recognizer} this
         */
        dropRecognizeWith: function(otherRecognizer) {
          if (invokeArrayArg(otherRecognizer, "dropRecognizeWith", this)) {
            return this;
          }
          otherRecognizer = getRecognizerByNameIfManager(otherRecognizer, this);
          delete this.simultaneous[otherRecognizer.id];
          return this;
        },
        /**
         * recognizer can only run when an other is failing
         * @param {Recognizer} otherRecognizer
         * @returns {Recognizer} this
         */
        requireFailure: function(otherRecognizer) {
          if (invokeArrayArg(otherRecognizer, "requireFailure", this)) {
            return this;
          }
          var requireFail = this.requireFail;
          otherRecognizer = getRecognizerByNameIfManager(otherRecognizer, this);
          if (inArray(requireFail, otherRecognizer) === -1) {
            requireFail.push(otherRecognizer);
            otherRecognizer.requireFailure(this);
          }
          return this;
        },
        /**
         * drop the requireFailure link. it does not remove the link on the other recognizer.
         * @param {Recognizer} otherRecognizer
         * @returns {Recognizer} this
         */
        dropRequireFailure: function(otherRecognizer) {
          if (invokeArrayArg(otherRecognizer, "dropRequireFailure", this)) {
            return this;
          }
          otherRecognizer = getRecognizerByNameIfManager(otherRecognizer, this);
          var index = inArray(this.requireFail, otherRecognizer);
          if (index > -1) {
            this.requireFail.splice(index, 1);
          }
          return this;
        },
        /**
         * has require failures boolean
         * @returns {boolean}
         */
        hasRequireFailures: function() {
          return this.requireFail.length > 0;
        },
        /**
         * if the recognizer can recognize simultaneous with an other recognizer
         * @param {Recognizer} otherRecognizer
         * @returns {Boolean}
         */
        canRecognizeWith: function(otherRecognizer) {
          return !!this.simultaneous[otherRecognizer.id];
        },
        /**
         * You should use `tryEmit` instead of `emit` directly to check
         * that all the needed recognizers has failed before emitting.
         * @param {Object} input
         */
        emit: function(input) {
          var self2 = this;
          var state = this.state;
          function emit(event) {
            self2.manager.emit(event, input);
          }
          if (state < STATE_ENDED) {
            emit(self2.options.event + stateStr(state));
          }
          emit(self2.options.event);
          if (input.additionalEvent) {
            emit(input.additionalEvent);
          }
          if (state >= STATE_ENDED) {
            emit(self2.options.event + stateStr(state));
          }
        },
        /**
         * Check that all the require failure recognizers has failed,
         * if true, it emits a gesture event,
         * otherwise, setup the state to FAILED.
         * @param {Object} input
         */
        tryEmit: function(input) {
          if (this.canEmit()) {
            return this.emit(input);
          }
          this.state = STATE_FAILED;
        },
        /**
         * can we emit?
         * @returns {boolean}
         */
        canEmit: function() {
          var i = 0;
          while (i < this.requireFail.length) {
            if (!(this.requireFail[i].state & (STATE_FAILED | STATE_POSSIBLE))) {
              return false;
            }
            i++;
          }
          return true;
        },
        /**
         * update the recognizer
         * @param {Object} inputData
         */
        recognize: function(inputData) {
          var inputDataClone = assign({}, inputData);
          if (!boolOrFn(this.options.enable, [this, inputDataClone])) {
            this.reset();
            this.state = STATE_FAILED;
            return;
          }
          if (this.state & (STATE_RECOGNIZED | STATE_CANCELLED | STATE_FAILED)) {
            this.state = STATE_POSSIBLE;
          }
          this.state = this.process(inputDataClone);
          if (this.state & (STATE_BEGAN | STATE_CHANGED | STATE_ENDED | STATE_CANCELLED)) {
            this.tryEmit(inputDataClone);
          }
        },
        /**
         * return the state of the recognizer
         * the actual recognizing happens in this method
         * @virtual
         * @param {Object} inputData
         * @returns {Const} STATE
         */
        process: function(inputData) {
        },
        // jshint ignore:line
        /**
         * return the preferred touch-action
         * @virtual
         * @returns {Array}
         */
        getTouchAction: function() {
        },
        /**
         * called when the gesture isn't allowed to recognize
         * like when another is being recognized or it is disabled
         * @virtual
         */
        reset: function() {
        }
      };
      function stateStr(state) {
        if (state & STATE_CANCELLED) {
          return "cancel";
        } else if (state & STATE_ENDED) {
          return "end";
        } else if (state & STATE_CHANGED) {
          return "move";
        } else if (state & STATE_BEGAN) {
          return "start";
        }
        return "";
      }
      function directionStr(direction) {
        if (direction == DIRECTION_DOWN) {
          return "down";
        } else if (direction == DIRECTION_UP) {
          return "up";
        } else if (direction == DIRECTION_LEFT) {
          return "left";
        } else if (direction == DIRECTION_RIGHT) {
          return "right";
        }
        return "";
      }
      function getRecognizerByNameIfManager(otherRecognizer, recognizer) {
        var manager = recognizer.manager;
        if (manager) {
          return manager.get(otherRecognizer);
        }
        return otherRecognizer;
      }
      function AttrRecognizer() {
        Recognizer.apply(this, arguments);
      }
      inherit(AttrRecognizer, Recognizer, {
        /**
         * @namespace
         * @memberof AttrRecognizer
         */
        defaults: {
          /**
           * @type {Number}
           * @default 1
           */
          pointers: 1
        },
        /**
         * Used to check if it the recognizer receives valid input, like input.distance > 10.
         * @memberof AttrRecognizer
         * @param {Object} input
         * @returns {Boolean} recognized
         */
        attrTest: function(input) {
          var optionPointers = this.options.pointers;
          return optionPointers === 0 || input.pointers.length === optionPointers;
        },
        /**
         * Process the input and return the state for the recognizer
         * @memberof AttrRecognizer
         * @param {Object} input
         * @returns {*} State
         */
        process: function(input) {
          var state = this.state;
          var eventType = input.eventType;
          var isRecognized = state & (STATE_BEGAN | STATE_CHANGED);
          var isValid = this.attrTest(input);
          if (isRecognized && (eventType & INPUT_CANCEL || !isValid)) {
            return state | STATE_CANCELLED;
          } else if (isRecognized || isValid) {
            if (eventType & INPUT_END) {
              return state | STATE_ENDED;
            } else if (!(state & STATE_BEGAN)) {
              return STATE_BEGAN;
            }
            return state | STATE_CHANGED;
          }
          return STATE_FAILED;
        }
      });
      function PanRecognizer() {
        AttrRecognizer.apply(this, arguments);
        this.pX = null;
        this.pY = null;
      }
      inherit(PanRecognizer, AttrRecognizer, {
        /**
         * @namespace
         * @memberof PanRecognizer
         */
        defaults: {
          event: "pan",
          threshold: 10,
          pointers: 1,
          direction: DIRECTION_ALL
        },
        getTouchAction: function() {
          var direction = this.options.direction;
          var actions = [];
          if (direction & DIRECTION_HORIZONTAL) {
            actions.push(TOUCH_ACTION_PAN_Y);
          }
          if (direction & DIRECTION_VERTICAL) {
            actions.push(TOUCH_ACTION_PAN_X);
          }
          return actions;
        },
        directionTest: function(input) {
          var options = this.options;
          var hasMoved = true;
          var distance = input.distance;
          var direction = input.direction;
          var x2 = input.deltaX;
          var y2 = input.deltaY;
          if (!(direction & options.direction)) {
            if (options.direction & DIRECTION_HORIZONTAL) {
              direction = x2 === 0 ? DIRECTION_NONE : x2 < 0 ? DIRECTION_LEFT : DIRECTION_RIGHT;
              hasMoved = x2 != this.pX;
              distance = Math.abs(input.deltaX);
            } else {
              direction = y2 === 0 ? DIRECTION_NONE : y2 < 0 ? DIRECTION_UP : DIRECTION_DOWN;
              hasMoved = y2 != this.pY;
              distance = Math.abs(input.deltaY);
            }
          }
          input.direction = direction;
          return hasMoved && distance > options.threshold && direction & options.direction;
        },
        attrTest: function(input) {
          return AttrRecognizer.prototype.attrTest.call(this, input) && (this.state & STATE_BEGAN || !(this.state & STATE_BEGAN) && this.directionTest(input));
        },
        emit: function(input) {
          this.pX = input.deltaX;
          this.pY = input.deltaY;
          var direction = directionStr(input.direction);
          if (direction) {
            input.additionalEvent = this.options.event + direction;
          }
          this._super.emit.call(this, input);
        }
      });
      function PinchRecognizer() {
        AttrRecognizer.apply(this, arguments);
      }
      inherit(PinchRecognizer, AttrRecognizer, {
        /**
         * @namespace
         * @memberof PinchRecognizer
         */
        defaults: {
          event: "pinch",
          threshold: 0,
          pointers: 2
        },
        getTouchAction: function() {
          return [TOUCH_ACTION_NONE];
        },
        attrTest: function(input) {
          return this._super.attrTest.call(this, input) && (Math.abs(input.scale - 1) > this.options.threshold || this.state & STATE_BEGAN);
        },
        emit: function(input) {
          if (input.scale !== 1) {
            var inOut = input.scale < 1 ? "in" : "out";
            input.additionalEvent = this.options.event + inOut;
          }
          this._super.emit.call(this, input);
        }
      });
      function PressRecognizer() {
        Recognizer.apply(this, arguments);
        this._timer = null;
        this._input = null;
      }
      inherit(PressRecognizer, Recognizer, {
        /**
         * @namespace
         * @memberof PressRecognizer
         */
        defaults: {
          event: "press",
          pointers: 1,
          time: 251,
          // minimal time of the pointer to be pressed
          threshold: 9
          // a minimal movement is ok, but keep it low
        },
        getTouchAction: function() {
          return [TOUCH_ACTION_AUTO];
        },
        process: function(input) {
          var options = this.options;
          var validPointers = input.pointers.length === options.pointers;
          var validMovement = input.distance < options.threshold;
          var validTime = input.deltaTime > options.time;
          this._input = input;
          if (!validMovement || !validPointers || input.eventType & (INPUT_END | INPUT_CANCEL) && !validTime) {
            this.reset();
          } else if (input.eventType & INPUT_START) {
            this.reset();
            this._timer = setTimeoutContext(function() {
              this.state = STATE_RECOGNIZED;
              this.tryEmit();
            }, options.time, this);
          } else if (input.eventType & INPUT_END) {
            return STATE_RECOGNIZED;
          }
          return STATE_FAILED;
        },
        reset: function() {
          clearTimeout(this._timer);
        },
        emit: function(input) {
          if (this.state !== STATE_RECOGNIZED) {
            return;
          }
          if (input && input.eventType & INPUT_END) {
            this.manager.emit(this.options.event + "up", input);
          } else {
            this._input.timeStamp = now();
            this.manager.emit(this.options.event, this._input);
          }
        }
      });
      function RotateRecognizer() {
        AttrRecognizer.apply(this, arguments);
      }
      inherit(RotateRecognizer, AttrRecognizer, {
        /**
         * @namespace
         * @memberof RotateRecognizer
         */
        defaults: {
          event: "rotate",
          threshold: 0,
          pointers: 2
        },
        getTouchAction: function() {
          return [TOUCH_ACTION_NONE];
        },
        attrTest: function(input) {
          return this._super.attrTest.call(this, input) && (Math.abs(input.rotation) > this.options.threshold || this.state & STATE_BEGAN);
        }
      });
      function SwipeRecognizer() {
        AttrRecognizer.apply(this, arguments);
      }
      inherit(SwipeRecognizer, AttrRecognizer, {
        /**
         * @namespace
         * @memberof SwipeRecognizer
         */
        defaults: {
          event: "swipe",
          threshold: 10,
          velocity: 0.3,
          direction: DIRECTION_HORIZONTAL | DIRECTION_VERTICAL,
          pointers: 1
        },
        getTouchAction: function() {
          return PanRecognizer.prototype.getTouchAction.call(this);
        },
        attrTest: function(input) {
          var direction = this.options.direction;
          var velocity;
          if (direction & (DIRECTION_HORIZONTAL | DIRECTION_VERTICAL)) {
            velocity = input.overallVelocity;
          } else if (direction & DIRECTION_HORIZONTAL) {
            velocity = input.overallVelocityX;
          } else if (direction & DIRECTION_VERTICAL) {
            velocity = input.overallVelocityY;
          }
          return this._super.attrTest.call(this, input) && direction & input.offsetDirection && input.distance > this.options.threshold && input.maxPointers == this.options.pointers && abs(velocity) > this.options.velocity && input.eventType & INPUT_END;
        },
        emit: function(input) {
          var direction = directionStr(input.offsetDirection);
          if (direction) {
            this.manager.emit(this.options.event + direction, input);
          }
          this.manager.emit(this.options.event, input);
        }
      });
      function TapRecognizer() {
        Recognizer.apply(this, arguments);
        this.pTime = false;
        this.pCenter = false;
        this._timer = null;
        this._input = null;
        this.count = 0;
      }
      inherit(TapRecognizer, Recognizer, {
        /**
         * @namespace
         * @memberof PinchRecognizer
         */
        defaults: {
          event: "tap",
          pointers: 1,
          taps: 1,
          interval: 300,
          // max time between the multi-tap taps
          time: 250,
          // max time of the pointer to be down (like finger on the screen)
          threshold: 9,
          // a minimal movement is ok, but keep it low
          posThreshold: 10
          // a multi-tap can be a bit off the initial position
        },
        getTouchAction: function() {
          return [TOUCH_ACTION_MANIPULATION];
        },
        process: function(input) {
          var options = this.options;
          var validPointers = input.pointers.length === options.pointers;
          var validMovement = input.distance < options.threshold;
          var validTouchTime = input.deltaTime < options.time;
          this.reset();
          if (input.eventType & INPUT_START && this.count === 0) {
            return this.failTimeout();
          }
          if (validMovement && validTouchTime && validPointers) {
            if (input.eventType != INPUT_END) {
              return this.failTimeout();
            }
            var validInterval = this.pTime ? input.timeStamp - this.pTime < options.interval : true;
            var validMultiTap = !this.pCenter || getDistance(this.pCenter, input.center) < options.posThreshold;
            this.pTime = input.timeStamp;
            this.pCenter = input.center;
            if (!validMultiTap || !validInterval) {
              this.count = 1;
            } else {
              this.count += 1;
            }
            this._input = input;
            var tapCount = this.count % options.taps;
            if (tapCount === 0) {
              if (!this.hasRequireFailures()) {
                return STATE_RECOGNIZED;
              } else {
                this._timer = setTimeoutContext(function() {
                  this.state = STATE_RECOGNIZED;
                  this.tryEmit();
                }, options.interval, this);
                return STATE_BEGAN;
              }
            }
          }
          return STATE_FAILED;
        },
        failTimeout: function() {
          this._timer = setTimeoutContext(function() {
            this.state = STATE_FAILED;
          }, this.options.interval, this);
          return STATE_FAILED;
        },
        reset: function() {
          clearTimeout(this._timer);
        },
        emit: function() {
          if (this.state == STATE_RECOGNIZED) {
            this._input.tapCount = this.count;
            this.manager.emit(this.options.event, this._input);
          }
        }
      });
      function Hammer2(element, options) {
        options = options || {};
        options.recognizers = ifUndefined(options.recognizers, Hammer2.defaults.preset);
        return new Manager(element, options);
      }
      Hammer2.VERSION = "2.0.7";
      Hammer2.defaults = {
        /**
         * set if DOM events are being triggered.
         * But this is slower and unused by simple implementations, so disabled by default.
         * @type {Boolean}
         * @default false
         */
        domEvents: false,
        /**
         * The value for the touchAction property/fallback.
         * When set to `compute` it will magically set the correct value based on the added recognizers.
         * @type {String}
         * @default compute
         */
        touchAction: TOUCH_ACTION_COMPUTE,
        /**
         * @type {Boolean}
         * @default true
         */
        enable: true,
        /**
         * EXPERIMENTAL FEATURE -- can be removed/changed
         * Change the parent input target element.
         * If Null, then it is being set the to main element.
         * @type {Null|EventTarget}
         * @default null
         */
        inputTarget: null,
        /**
         * force an input class
         * @type {Null|Function}
         * @default null
         */
        inputClass: null,
        /**
         * Default recognizer setup when calling `Hammer()`
         * When creating a new Manager these will be skipped.
         * @type {Array}
         */
        preset: [
          // RecognizerClass, options, [recognizeWith, ...], [requireFailure, ...]
          [RotateRecognizer, { enable: false }],
          [PinchRecognizer, { enable: false }, ["rotate"]],
          [SwipeRecognizer, { direction: DIRECTION_HORIZONTAL }],
          [PanRecognizer, { direction: DIRECTION_HORIZONTAL }, ["swipe"]],
          [TapRecognizer],
          [TapRecognizer, { event: "doubletap", taps: 2 }, ["tap"]],
          [PressRecognizer]
        ],
        /**
         * Some CSS properties can be used to improve the working of Hammer.
         * Add them to this method and they will be set when creating a new Manager.
         * @namespace
         */
        cssProps: {
          /**
           * Disables text selection to improve the dragging gesture. Mainly for desktop browsers.
           * @type {String}
           * @default 'none'
           */
          userSelect: "none",
          /**
           * Disable the Windows Phone grippers when pressing an element.
           * @type {String}
           * @default 'none'
           */
          touchSelect: "none",
          /**
           * Disables the default callout shown when you touch and hold a touch target.
           * On iOS, when you touch and hold a touch target such as a link, Safari displays
           * a callout containing information about the link. This property allows you to disable that callout.
           * @type {String}
           * @default 'none'
           */
          touchCallout: "none",
          /**
           * Specifies whether zooming is enabled. Used by IE10>
           * @type {String}
           * @default 'none'
           */
          contentZooming: "none",
          /**
           * Specifies that an entire element should be draggable instead of its contents. Mainly for desktop browsers.
           * @type {String}
           * @default 'none'
           */
          userDrag: "none",
          /**
           * Overrides the highlight color shown when the user taps a link or a JavaScript
           * clickable element in iOS. This property obeys the alpha value, if specified.
           * @type {String}
           * @default 'rgba(0,0,0,0)'
           */
          tapHighlightColor: "rgba(0,0,0,0)"
        }
      };
      var STOP = 1;
      var FORCED_STOP = 2;
      function Manager(element, options) {
        this.options = assign({}, Hammer2.defaults, options || {});
        this.options.inputTarget = this.options.inputTarget || element;
        this.handlers = {};
        this.session = {};
        this.recognizers = [];
        this.oldCssProps = {};
        this.element = element;
        this.input = createInputInstance(this);
        this.touchAction = new TouchAction(this, this.options.touchAction);
        toggleCssProps(this, true);
        each2(this.options.recognizers, function(item) {
          var recognizer = this.add(new item[0](item[1]));
          item[2] && recognizer.recognizeWith(item[2]);
          item[3] && recognizer.requireFailure(item[3]);
        }, this);
      }
      Manager.prototype = {
        /**
         * set options
         * @param {Object} options
         * @returns {Manager}
         */
        set: function(options) {
          assign(this.options, options);
          if (options.touchAction) {
            this.touchAction.update();
          }
          if (options.inputTarget) {
            this.input.destroy();
            this.input.target = options.inputTarget;
            this.input.init();
          }
          return this;
        },
        /**
         * stop recognizing for this session.
         * This session will be discarded, when a new [input]start event is fired.
         * When forced, the recognizer cycle is stopped immediately.
         * @param {Boolean} [force]
         */
        stop: function(force) {
          this.session.stopped = force ? FORCED_STOP : STOP;
        },
        /**
         * run the recognizers!
         * called by the inputHandler function on every movement of the pointers (touches)
         * it walks through all the recognizers and tries to detect the gesture that is being made
         * @param {Object} inputData
         */
        recognize: function(inputData) {
          var session = this.session;
          if (session.stopped) {
            return;
          }
          this.touchAction.preventDefaults(inputData);
          var recognizer;
          var recognizers = this.recognizers;
          var curRecognizer = session.curRecognizer;
          if (!curRecognizer || curRecognizer && curRecognizer.state & STATE_RECOGNIZED) {
            curRecognizer = session.curRecognizer = null;
          }
          var i = 0;
          while (i < recognizers.length) {
            recognizer = recognizers[i];
            if (session.stopped !== FORCED_STOP && // 1
            (!curRecognizer || recognizer == curRecognizer || // 2
            recognizer.canRecognizeWith(curRecognizer))) {
              recognizer.recognize(inputData);
            } else {
              recognizer.reset();
            }
            if (!curRecognizer && recognizer.state & (STATE_BEGAN | STATE_CHANGED | STATE_ENDED)) {
              curRecognizer = session.curRecognizer = recognizer;
            }
            i++;
          }
        },
        /**
         * get a recognizer by its event name.
         * @param {Recognizer|String} recognizer
         * @returns {Recognizer|Null}
         */
        get: function(recognizer) {
          if (recognizer instanceof Recognizer) {
            return recognizer;
          }
          var recognizers = this.recognizers;
          for (var i = 0; i < recognizers.length; i++) {
            if (recognizers[i].options.event == recognizer) {
              return recognizers[i];
            }
          }
          return null;
        },
        /**
         * add a recognizer to the manager
         * existing recognizers with the same event name will be removed
         * @param {Recognizer} recognizer
         * @returns {Recognizer|Manager}
         */
        add: function(recognizer) {
          if (invokeArrayArg(recognizer, "add", this)) {
            return this;
          }
          var existing = this.get(recognizer.options.event);
          if (existing) {
            this.remove(existing);
          }
          this.recognizers.push(recognizer);
          recognizer.manager = this;
          this.touchAction.update();
          return recognizer;
        },
        /**
         * remove a recognizer by name or instance
         * @param {Recognizer|String} recognizer
         * @returns {Manager}
         */
        remove: function(recognizer) {
          if (invokeArrayArg(recognizer, "remove", this)) {
            return this;
          }
          recognizer = this.get(recognizer);
          if (recognizer) {
            var recognizers = this.recognizers;
            var index = inArray(recognizers, recognizer);
            if (index !== -1) {
              recognizers.splice(index, 1);
              this.touchAction.update();
            }
          }
          return this;
        },
        /**
         * bind event
         * @param {String} events
         * @param {Function} handler
         * @returns {EventEmitter} this
         */
        on: function(events, handler) {
          if (events === undefined$1) {
            return;
          }
          if (handler === undefined$1) {
            return;
          }
          var handlers = this.handlers;
          each2(splitStr(events), function(event) {
            handlers[event] = handlers[event] || [];
            handlers[event].push(handler);
          });
          return this;
        },
        /**
         * unbind event, leave emit blank to remove all handlers
         * @param {String} events
         * @param {Function} [handler]
         * @returns {EventEmitter} this
         */
        off: function(events, handler) {
          if (events === undefined$1) {
            return;
          }
          var handlers = this.handlers;
          each2(splitStr(events), function(event) {
            if (!handler) {
              delete handlers[event];
            } else {
              handlers[event] && handlers[event].splice(inArray(handlers[event], handler), 1);
            }
          });
          return this;
        },
        /**
         * emit event to the listeners
         * @param {String} event
         * @param {Object} data
         */
        emit: function(event, data) {
          if (this.options.domEvents) {
            triggerDomEvent(event, data);
          }
          var handlers = this.handlers[event] && this.handlers[event].slice();
          if (!handlers || !handlers.length) {
            return;
          }
          data.type = event;
          data.preventDefault = function() {
            data.srcEvent.preventDefault();
          };
          var i = 0;
          while (i < handlers.length) {
            handlers[i](data);
            i++;
          }
        },
        /**
         * destroy the manager and unbinds all events
         * it doesn't unbind dom events, that is the user own responsibility
         */
        destroy: function() {
          this.element && toggleCssProps(this, false);
          this.handlers = {};
          this.session = {};
          this.input.destroy();
          this.element = null;
        }
      };
      function toggleCssProps(manager, add) {
        var element = manager.element;
        if (!element.style) {
          return;
        }
        var prop;
        each2(manager.options.cssProps, function(value, name) {
          prop = prefixed(element.style, name);
          if (add) {
            manager.oldCssProps[prop] = element.style[prop];
            element.style[prop] = value;
          } else {
            element.style[prop] = manager.oldCssProps[prop] || "";
          }
        });
        if (!add) {
          manager.oldCssProps = {};
        }
      }
      function triggerDomEvent(event, data) {
        var gestureEvent = document2.createEvent("Event");
        gestureEvent.initEvent(event, true, true);
        gestureEvent.gesture = data;
        data.target.dispatchEvent(gestureEvent);
      }
      assign(Hammer2, {
        INPUT_START,
        INPUT_MOVE,
        INPUT_END,
        INPUT_CANCEL,
        STATE_POSSIBLE,
        STATE_BEGAN,
        STATE_CHANGED,
        STATE_ENDED,
        STATE_RECOGNIZED,
        STATE_CANCELLED,
        STATE_FAILED,
        DIRECTION_NONE,
        DIRECTION_LEFT,
        DIRECTION_RIGHT,
        DIRECTION_UP,
        DIRECTION_DOWN,
        DIRECTION_HORIZONTAL,
        DIRECTION_VERTICAL,
        DIRECTION_ALL,
        Manager,
        Input,
        TouchAction,
        TouchInput,
        MouseInput,
        PointerEventInput,
        TouchMouseInput,
        SingleTouchInput,
        Recognizer,
        AttrRecognizer,
        Tap: TapRecognizer,
        Pan: PanRecognizer,
        Swipe: SwipeRecognizer,
        Pinch: PinchRecognizer,
        Rotate: RotateRecognizer,
        Press: PressRecognizer,
        on: addEventListeners,
        off: removeEventListeners,
        each: each2,
        merge,
        extend,
        assign,
        inherit,
        bindFn,
        prefixed
      });
      var freeGlobal = typeof window2 !== "undefined" ? window2 : typeof self !== "undefined" ? self : {};
      freeGlobal.Hammer = Hammer2;
      if (module.exports) {
        module.exports = Hammer2;
      } else {
        window2[exportName] = Hammer2;
      }
    })(window, document, "Hammer");
  })(hammer);
  return hammer.exports;
}
var hammerExports = requireHammer();
const Hammer = /* @__PURE__ */ getDefaultExportFromCjs(hammerExports);
/*!
* chartjs-plugin-zoom v2.2.0
* https://www.chartjs.org/chartjs-plugin-zoom/2.2.0/
 * (c) 2016-2024 chartjs-plugin-zoom Contributors
 * Released under the MIT License
 */
const getModifierKey = (opts) => opts && opts.enabled && opts.modifierKey;
const keyPressed = (key, event) => key && event[key + "Key"];
const keyNotPressed = (key, event) => key && !event[key + "Key"];
function directionEnabled(mode, dir, chart) {
  if (mode === void 0) {
    return true;
  } else if (typeof mode === "string") {
    return mode.indexOf(dir) !== -1;
  } else if (typeof mode === "function") {
    return mode({ chart }).indexOf(dir) !== -1;
  }
  return false;
}
function directionsEnabled(mode, chart) {
  if (typeof mode === "function") {
    mode = mode({ chart });
  }
  if (typeof mode === "string") {
    return { x: mode.indexOf("x") !== -1, y: mode.indexOf("y") !== -1 };
  }
  return { x: false, y: false };
}
function debounce(fn, delay) {
  let timeout;
  return function() {
    clearTimeout(timeout);
    timeout = setTimeout(fn, delay);
    return delay;
  };
}
function getScaleUnderPoint({ x: x2, y: y2 }, chart) {
  const scales = chart.scales;
  const scaleIds = Object.keys(scales);
  for (let i = 0; i < scaleIds.length; i++) {
    const scale = scales[scaleIds[i]];
    if (y2 >= scale.top && y2 <= scale.bottom && x2 >= scale.left && x2 <= scale.right) {
      return scale;
    }
  }
  return null;
}
function getEnabledScalesByPoint(options, point, chart) {
  const { mode = "xy", scaleMode, overScaleMode } = options || {};
  const scale = getScaleUnderPoint(point, chart);
  const enabled = directionsEnabled(mode, chart);
  const scaleEnabled = directionsEnabled(scaleMode, chart);
  if (overScaleMode) {
    const overScaleEnabled = directionsEnabled(overScaleMode, chart);
    for (const axis of ["x", "y"]) {
      if (overScaleEnabled[axis]) {
        scaleEnabled[axis] = enabled[axis];
        enabled[axis] = false;
      }
    }
  }
  if (scale && scaleEnabled[scale.axis]) {
    return [scale];
  }
  const enabledScales = [];
  each(chart.scales, function(scaleItem) {
    if (enabled[scaleItem.axis]) {
      enabledScales.push(scaleItem);
    }
  });
  return enabledScales;
}
const chartStates = /* @__PURE__ */ new WeakMap();
function getState(chart) {
  let state = chartStates.get(chart);
  if (!state) {
    state = {
      originalScaleLimits: {},
      updatedScaleLimits: {},
      handlers: {},
      panDelta: {},
      dragging: false,
      panning: false
    };
    chartStates.set(chart, state);
  }
  return state;
}
function removeState(chart) {
  chartStates.delete(chart);
}
function zoomDelta(val, min, range, newRange) {
  const minPercent = Math.max(0, Math.min(1, (val - min) / range || 0));
  const maxPercent = 1 - minPercent;
  return {
    min: newRange * minPercent,
    max: newRange * maxPercent
  };
}
function getValueAtPoint(scale, point) {
  const pixel = scale.isHorizontal() ? point.x : point.y;
  return scale.getValueForPixel(pixel);
}
function linearZoomDelta(scale, zoom2, center) {
  const range = scale.max - scale.min;
  const newRange = range * (zoom2 - 1);
  const centerValue = getValueAtPoint(scale, center);
  return zoomDelta(centerValue, scale.min, range, newRange);
}
function logarithmicZoomRange(scale, zoom2, center) {
  const centerValue = getValueAtPoint(scale, center);
  if (centerValue === void 0) {
    return { min: scale.min, max: scale.max };
  }
  const logMin = Math.log10(scale.min);
  const logMax = Math.log10(scale.max);
  const logCenter = Math.log10(centerValue);
  const logRange = logMax - logMin;
  const newLogRange = logRange * (zoom2 - 1);
  const delta = zoomDelta(logCenter, logMin, logRange, newLogRange);
  return {
    min: Math.pow(10, logMin + delta.min),
    max: Math.pow(10, logMax - delta.max)
  };
}
function getScaleLimits(scale, limits) {
  return limits && (limits[scale.id] || limits[scale.axis]) || {};
}
function getLimit(state, scale, scaleLimits, prop, fallback) {
  let limit = scaleLimits[prop];
  if (limit === "original") {
    const original = state.originalScaleLimits[scale.id][prop];
    limit = valueOrDefault(original.options, original.scale);
  }
  return valueOrDefault(limit, fallback);
}
function linearRange(scale, pixel0, pixel1) {
  const v0 = scale.getValueForPixel(pixel0);
  const v1 = scale.getValueForPixel(pixel1);
  return {
    min: Math.min(v0, v1),
    max: Math.max(v0, v1)
  };
}
function fixRange(range, { min, max, minLimit, maxLimit }, originalLimits) {
  const offset = (range - max + min) / 2;
  min -= offset;
  max += offset;
  const origMin = originalLimits.min.options ?? originalLimits.min.scale;
  const origMax = originalLimits.max.options ?? originalLimits.max.scale;
  const epsilon = range / 1e6;
  if (almostEquals(min, origMin, epsilon)) {
    min = origMin;
  }
  if (almostEquals(max, origMax, epsilon)) {
    max = origMax;
  }
  if (min < minLimit) {
    min = minLimit;
    max = Math.min(minLimit + range, maxLimit);
  } else if (max > maxLimit) {
    max = maxLimit;
    min = Math.max(maxLimit - range, minLimit);
  }
  return { min, max };
}
function updateRange(scale, { min, max }, limits, zoom2 = false) {
  const state = getState(scale.chart);
  const { options: scaleOpts } = scale;
  const scaleLimits = getScaleLimits(scale, limits);
  const { minRange = 0 } = scaleLimits;
  const minLimit = getLimit(state, scale, scaleLimits, "min", -Infinity);
  const maxLimit = getLimit(state, scale, scaleLimits, "max", Infinity);
  if (zoom2 === "pan" && (min < minLimit || max > maxLimit)) {
    return true;
  }
  const scaleRange = scale.max - scale.min;
  const range = zoom2 ? Math.max(max - min, minRange) : scaleRange;
  if (zoom2 && range === minRange && scaleRange <= minRange) {
    return true;
  }
  const newRange = fixRange(range, { min, max, minLimit, maxLimit }, state.originalScaleLimits[scale.id]);
  scaleOpts.min = newRange.min;
  scaleOpts.max = newRange.max;
  state.updatedScaleLimits[scale.id] = newRange;
  return scale.parse(newRange.min) !== scale.min || scale.parse(newRange.max) !== scale.max;
}
function zoomNumericalScale(scale, zoom2, center, limits) {
  const delta = linearZoomDelta(scale, zoom2, center);
  const newRange = { min: scale.min + delta.min, max: scale.max - delta.max };
  return updateRange(scale, newRange, limits, true);
}
function zoomLogarithmicScale(scale, zoom2, center, limits) {
  const newRange = logarithmicZoomRange(scale, zoom2, center);
  return updateRange(scale, newRange, limits, true);
}
function zoomRectNumericalScale(scale, from, to, limits) {
  updateRange(scale, linearRange(scale, from, to), limits, true);
}
const integerChange = (v) => v === 0 || isNaN(v) ? 0 : v < 0 ? Math.min(Math.round(v), -1) : Math.max(Math.round(v), 1);
function existCategoryFromMaxZoom(scale) {
  const labels = scale.getLabels();
  const maxIndex = labels.length - 1;
  if (scale.min > 0) {
    scale.min -= 1;
  }
  if (scale.max < maxIndex) {
    scale.max += 1;
  }
}
function zoomCategoryScale(scale, zoom2, center, limits) {
  const delta = linearZoomDelta(scale, zoom2, center);
  if (scale.min === scale.max && zoom2 < 1) {
    existCategoryFromMaxZoom(scale);
  }
  const newRange = { min: scale.min + integerChange(delta.min), max: scale.max - integerChange(delta.max) };
  return updateRange(scale, newRange, limits, true);
}
function scaleLength(scale) {
  return scale.isHorizontal() ? scale.width : scale.height;
}
function panCategoryScale(scale, delta, limits) {
  const labels = scale.getLabels();
  const lastLabelIndex = labels.length - 1;
  let { min, max } = scale;
  const range = Math.max(max - min, 1);
  const stepDelta = Math.round(scaleLength(scale) / Math.max(range, 10));
  const stepSize = Math.round(Math.abs(delta / stepDelta));
  let applied;
  if (delta < -stepDelta) {
    max = Math.min(max + stepSize, lastLabelIndex);
    min = range === 1 ? max : max - range;
    applied = max === lastLabelIndex;
  } else if (delta > stepDelta) {
    min = Math.max(0, min - stepSize);
    max = range === 1 ? min : min + range;
    applied = min === 0;
  }
  return updateRange(scale, { min, max }, limits) || applied;
}
const OFFSETS = {
  second: 500,
  minute: 30 * 1e3,
  hour: 30 * 60 * 1e3,
  day: 12 * 60 * 60 * 1e3,
  week: 3.5 * 24 * 60 * 60 * 1e3,
  month: 15 * 24 * 60 * 60 * 1e3,
  quarter: 60 * 24 * 60 * 60 * 1e3,
  year: 182 * 24 * 60 * 60 * 1e3
};
function panNumericalScale(scale, delta, limits, pan2 = false) {
  const { min: prevStart, max: prevEnd, options } = scale;
  const round = options.time && options.time.round;
  const offset = OFFSETS[round] || 0;
  const newMin = scale.getValueForPixel(scale.getPixelForValue(prevStart + offset) - delta);
  const newMax = scale.getValueForPixel(scale.getPixelForValue(prevEnd + offset) - delta);
  if (isNaN(newMin) || isNaN(newMax)) {
    return true;
  }
  return updateRange(scale, { min: newMin, max: newMax }, limits, pan2 ? "pan" : false);
}
function panNonLinearScale(scale, delta, limits) {
  return panNumericalScale(scale, delta, limits, true);
}
const zoomFunctions = {
  category: zoomCategoryScale,
  default: zoomNumericalScale,
  logarithmic: zoomLogarithmicScale
};
const zoomRectFunctions = {
  default: zoomRectNumericalScale
};
const panFunctions = {
  category: panCategoryScale,
  default: panNumericalScale,
  logarithmic: panNonLinearScale,
  timeseries: panNonLinearScale
};
function shouldUpdateScaleLimits(scale, originalScaleLimits, updatedScaleLimits) {
  const { id, options: { min, max } } = scale;
  if (!originalScaleLimits[id] || !updatedScaleLimits[id]) {
    return true;
  }
  const previous = updatedScaleLimits[id];
  return previous.min !== min || previous.max !== max;
}
function removeMissingScales(limits, scales) {
  each(limits, (opt, key) => {
    if (!scales[key]) {
      delete limits[key];
    }
  });
}
function storeOriginalScaleLimits(chart, state) {
  const { scales } = chart;
  const { originalScaleLimits, updatedScaleLimits } = state;
  each(scales, function(scale) {
    if (shouldUpdateScaleLimits(scale, originalScaleLimits, updatedScaleLimits)) {
      originalScaleLimits[scale.id] = {
        min: { scale: scale.min, options: scale.options.min },
        max: { scale: scale.max, options: scale.options.max }
      };
    }
  });
  removeMissingScales(originalScaleLimits, scales);
  removeMissingScales(updatedScaleLimits, scales);
  return originalScaleLimits;
}
function doZoom(scale, amount, center, limits) {
  const fn = zoomFunctions[scale.type] || zoomFunctions.default;
  callback(fn, [scale, amount, center, limits]);
}
function doZoomRect(scale, from, to, limits) {
  const fn = zoomRectFunctions[scale.type] || zoomRectFunctions.default;
  callback(fn, [scale, from, to, limits]);
}
function getCenter(chart) {
  const ca = chart.chartArea;
  return {
    x: (ca.left + ca.right) / 2,
    y: (ca.top + ca.bottom) / 2
  };
}
function zoom(chart, amount, transition = "none", trigger = "api") {
  const { x: x2 = 1, y: y2 = 1, focalPoint = getCenter(chart) } = typeof amount === "number" ? { x: amount, y: amount } : amount;
  const state = getState(chart);
  const { options: { limits, zoom: zoomOptions } } = state;
  storeOriginalScaleLimits(chart, state);
  const xEnabled = x2 !== 1;
  const yEnabled = y2 !== 1;
  const enabledScales = getEnabledScalesByPoint(zoomOptions, focalPoint, chart);
  each(enabledScales || chart.scales, function(scale) {
    if (scale.isHorizontal() && xEnabled) {
      doZoom(scale, x2, focalPoint, limits);
    } else if (!scale.isHorizontal() && yEnabled) {
      doZoom(scale, y2, focalPoint, limits);
    }
  });
  chart.update(transition);
  callback(zoomOptions.onZoom, [{ chart, trigger }]);
}
function zoomRect(chart, p0, p1, transition = "none", trigger = "api") {
  const state = getState(chart);
  const { options: { limits, zoom: zoomOptions } } = state;
  const { mode = "xy" } = zoomOptions;
  storeOriginalScaleLimits(chart, state);
  const xEnabled = directionEnabled(mode, "x", chart);
  const yEnabled = directionEnabled(mode, "y", chart);
  each(chart.scales, function(scale) {
    if (scale.isHorizontal() && xEnabled) {
      doZoomRect(scale, p0.x, p1.x, limits);
    } else if (!scale.isHorizontal() && yEnabled) {
      doZoomRect(scale, p0.y, p1.y, limits);
    }
  });
  chart.update(transition);
  callback(zoomOptions.onZoom, [{ chart, trigger }]);
}
function zoomScale(chart, scaleId, range, transition = "none", trigger = "api") {
  const state = getState(chart);
  storeOriginalScaleLimits(chart, state);
  const scale = chart.scales[scaleId];
  updateRange(scale, range, void 0, true);
  chart.update(transition);
  callback(state.options.zoom?.onZoom, [{ chart, trigger }]);
}
function resetZoom(chart, transition = "default") {
  const state = getState(chart);
  const originalScaleLimits = storeOriginalScaleLimits(chart, state);
  each(chart.scales, function(scale) {
    const scaleOptions = scale.options;
    if (originalScaleLimits[scale.id]) {
      scaleOptions.min = originalScaleLimits[scale.id].min.options;
      scaleOptions.max = originalScaleLimits[scale.id].max.options;
    } else {
      delete scaleOptions.min;
      delete scaleOptions.max;
    }
    delete state.updatedScaleLimits[scale.id];
  });
  chart.update(transition);
  callback(state.options.zoom.onZoomComplete, [{ chart }]);
}
function getOriginalRange(state, scaleId) {
  const original = state.originalScaleLimits[scaleId];
  if (!original) {
    return;
  }
  const { min, max } = original;
  return valueOrDefault(max.options, max.scale) - valueOrDefault(min.options, min.scale);
}
function getZoomLevel(chart) {
  const state = getState(chart);
  let min = 1;
  let max = 1;
  each(chart.scales, function(scale) {
    const origRange = getOriginalRange(state, scale.id);
    if (origRange) {
      const level = Math.round(origRange / (scale.max - scale.min) * 100) / 100;
      min = Math.min(min, level);
      max = Math.max(max, level);
    }
  });
  return min < 1 ? min : max;
}
function panScale(scale, delta, limits, state) {
  const { panDelta } = state;
  const storedDelta = panDelta[scale.id] || 0;
  if (sign(storedDelta) === sign(delta)) {
    delta += storedDelta;
  }
  const fn = panFunctions[scale.type] || panFunctions.default;
  if (callback(fn, [scale, delta, limits])) {
    panDelta[scale.id] = 0;
  } else {
    panDelta[scale.id] = delta;
  }
}
function pan(chart, delta, enabledScales, transition = "none") {
  const { x: x2 = 0, y: y2 = 0 } = typeof delta === "number" ? { x: delta, y: delta } : delta;
  const state = getState(chart);
  const { options: { pan: panOptions, limits } } = state;
  const { onPan } = panOptions || {};
  storeOriginalScaleLimits(chart, state);
  const xEnabled = x2 !== 0;
  const yEnabled = y2 !== 0;
  each(enabledScales || chart.scales, function(scale) {
    if (scale.isHorizontal() && xEnabled) {
      panScale(scale, x2, limits, state);
    } else if (!scale.isHorizontal() && yEnabled) {
      panScale(scale, y2, limits, state);
    }
  });
  chart.update(transition);
  callback(onPan, [{ chart }]);
}
function getInitialScaleBounds(chart) {
  const state = getState(chart);
  storeOriginalScaleLimits(chart, state);
  const scaleBounds = {};
  for (const scaleId of Object.keys(chart.scales)) {
    const { min, max } = state.originalScaleLimits[scaleId] || { min: {}, max: {} };
    scaleBounds[scaleId] = { min: min.scale, max: max.scale };
  }
  return scaleBounds;
}
function getZoomedScaleBounds(chart) {
  const state = getState(chart);
  const scaleBounds = {};
  for (const scaleId of Object.keys(chart.scales)) {
    scaleBounds[scaleId] = state.updatedScaleLimits[scaleId];
  }
  return scaleBounds;
}
function isZoomedOrPanned(chart) {
  const scaleBounds = getInitialScaleBounds(chart);
  for (const scaleId of Object.keys(chart.scales)) {
    const { min: originalMin, max: originalMax } = scaleBounds[scaleId];
    if (originalMin !== void 0 && chart.scales[scaleId].min !== originalMin) {
      return true;
    }
    if (originalMax !== void 0 && chart.scales[scaleId].max !== originalMax) {
      return true;
    }
  }
  return false;
}
function isZoomingOrPanning(chart) {
  const state = getState(chart);
  return state.panning || state.dragging;
}
const clamp = (x2, from, to) => Math.min(to, Math.max(from, x2));
function removeHandler(chart, type) {
  const { handlers } = getState(chart);
  const handler = handlers[type];
  if (handler && handler.target) {
    handler.target.removeEventListener(type, handler);
    delete handlers[type];
  }
}
function addHandler(chart, target, type, handler) {
  const { handlers, options } = getState(chart);
  const oldHandler = handlers[type];
  if (oldHandler && oldHandler.target === target) {
    return;
  }
  removeHandler(chart, type);
  handlers[type] = (event) => handler(chart, event, options);
  handlers[type].target = target;
  const passive = type === "wheel" ? false : void 0;
  target.addEventListener(type, handlers[type], { passive });
}
function mouseMove(chart, event) {
  const state = getState(chart);
  if (state.dragStart) {
    state.dragging = true;
    state.dragEnd = event;
    chart.update("none");
  }
}
function keyDown(chart, event) {
  const state = getState(chart);
  if (!state.dragStart || event.key !== "Escape") {
    return;
  }
  removeHandler(chart, "keydown");
  state.dragging = false;
  state.dragStart = state.dragEnd = null;
  chart.update("none");
}
function getPointPosition(event, chart) {
  if (event.target !== chart.canvas) {
    const canvasArea = chart.canvas.getBoundingClientRect();
    return {
      x: event.clientX - canvasArea.left,
      y: event.clientY - canvasArea.top
    };
  }
  return getRelativePosition(event, chart);
}
function zoomStart(chart, event, zoomOptions) {
  const { onZoomStart, onZoomRejected } = zoomOptions;
  if (onZoomStart) {
    const point = getPointPosition(event, chart);
    if (callback(onZoomStart, [{ chart, event, point }]) === false) {
      callback(onZoomRejected, [{ chart, event }]);
      return false;
    }
  }
}
function mouseDown(chart, event) {
  if (chart.legend) {
    const point = getRelativePosition(event, chart);
    if (_isPointInArea(point, chart.legend)) {
      return;
    }
  }
  const state = getState(chart);
  const { pan: panOptions, zoom: zoomOptions = {} } = state.options;
  if (event.button !== 0 || keyPressed(getModifierKey(panOptions), event) || keyNotPressed(getModifierKey(zoomOptions.drag), event)) {
    return callback(zoomOptions.onZoomRejected, [{ chart, event }]);
  }
  if (zoomStart(chart, event, zoomOptions) === false) {
    return;
  }
  state.dragStart = event;
  addHandler(chart, chart.canvas.ownerDocument, "mousemove", mouseMove);
  addHandler(chart, window.document, "keydown", keyDown);
}
function applyAspectRatio({ begin, end }, aspectRatio) {
  let width = end.x - begin.x;
  let height = end.y - begin.y;
  const ratio = Math.abs(width / height);
  if (ratio > aspectRatio) {
    width = Math.sign(width) * Math.abs(height * aspectRatio);
  } else if (ratio < aspectRatio) {
    height = Math.sign(height) * Math.abs(width / aspectRatio);
  }
  end.x = begin.x + width;
  end.y = begin.y + height;
}
function applyMinMaxProps(rect, chartArea, points, { min, max, prop }) {
  rect[min] = clamp(Math.min(points.begin[prop], points.end[prop]), chartArea[min], chartArea[max]);
  rect[max] = clamp(Math.max(points.begin[prop], points.end[prop]), chartArea[min], chartArea[max]);
}
function getRelativePoints(chart, pointEvents, maintainAspectRatio) {
  const points = {
    begin: getPointPosition(pointEvents.dragStart, chart),
    end: getPointPosition(pointEvents.dragEnd, chart)
  };
  if (maintainAspectRatio) {
    const aspectRatio = chart.chartArea.width / chart.chartArea.height;
    applyAspectRatio(points, aspectRatio);
  }
  return points;
}
function computeDragRect(chart, mode, pointEvents, maintainAspectRatio) {
  const xEnabled = directionEnabled(mode, "x", chart);
  const yEnabled = directionEnabled(mode, "y", chart);
  const { top, left, right, bottom, width: chartWidth, height: chartHeight } = chart.chartArea;
  const rect = { top, left, right, bottom };
  const points = getRelativePoints(chart, pointEvents, maintainAspectRatio && xEnabled && yEnabled);
  if (xEnabled) {
    applyMinMaxProps(rect, chart.chartArea, points, { min: "left", max: "right", prop: "x" });
  }
  if (yEnabled) {
    applyMinMaxProps(rect, chart.chartArea, points, { min: "top", max: "bottom", prop: "y" });
  }
  const width = rect.right - rect.left;
  const height = rect.bottom - rect.top;
  return {
    ...rect,
    width,
    height,
    zoomX: xEnabled && width ? 1 + (chartWidth - width) / chartWidth : 1,
    zoomY: yEnabled && height ? 1 + (chartHeight - height) / chartHeight : 1
  };
}
function mouseUp(chart, event) {
  const state = getState(chart);
  if (!state.dragStart) {
    return;
  }
  removeHandler(chart, "mousemove");
  const { mode, onZoomComplete, drag: { threshold = 0, maintainAspectRatio } } = state.options.zoom;
  const rect = computeDragRect(chart, mode, { dragStart: state.dragStart, dragEnd: event }, maintainAspectRatio);
  const distanceX = directionEnabled(mode, "x", chart) ? rect.width : 0;
  const distanceY = directionEnabled(mode, "y", chart) ? rect.height : 0;
  const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
  state.dragStart = state.dragEnd = null;
  if (distance <= threshold) {
    state.dragging = false;
    chart.update("none");
    return;
  }
  zoomRect(chart, { x: rect.left, y: rect.top }, { x: rect.right, y: rect.bottom }, "zoom", "drag");
  state.dragging = false;
  state.filterNextClick = true;
  callback(onZoomComplete, [{ chart }]);
}
function wheelPreconditions(chart, event, zoomOptions) {
  if (keyNotPressed(getModifierKey(zoomOptions.wheel), event)) {
    callback(zoomOptions.onZoomRejected, [{ chart, event }]);
    return;
  }
  if (zoomStart(chart, event, zoomOptions) === false) {
    return;
  }
  if (event.cancelable) {
    event.preventDefault();
  }
  if (event.deltaY === void 0) {
    return;
  }
  return true;
}
function wheel(chart, event) {
  const { handlers: { onZoomComplete }, options: { zoom: zoomOptions } } = getState(chart);
  if (!wheelPreconditions(chart, event, zoomOptions)) {
    return;
  }
  const rect = event.target.getBoundingClientRect();
  const speed = zoomOptions.wheel.speed;
  const percentage = event.deltaY >= 0 ? 2 - 1 / (1 - speed) : 1 + speed;
  const amount = {
    x: percentage,
    y: percentage,
    focalPoint: {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    }
  };
  zoom(chart, amount, "zoom", "wheel");
  callback(onZoomComplete, [{ chart }]);
}
function addDebouncedHandler(chart, name, handler, delay) {
  if (handler) {
    getState(chart).handlers[name] = debounce(() => callback(handler, [{ chart }]), delay);
  }
}
function addListeners(chart, options) {
  const canvas = chart.canvas;
  const { wheel: wheelOptions, drag: dragOptions, onZoomComplete } = options.zoom;
  if (wheelOptions.enabled) {
    addHandler(chart, canvas, "wheel", wheel);
    addDebouncedHandler(chart, "onZoomComplete", onZoomComplete, 250);
  } else {
    removeHandler(chart, "wheel");
  }
  if (dragOptions.enabled) {
    addHandler(chart, canvas, "mousedown", mouseDown);
    addHandler(chart, canvas.ownerDocument, "mouseup", mouseUp);
  } else {
    removeHandler(chart, "mousedown");
    removeHandler(chart, "mousemove");
    removeHandler(chart, "mouseup");
    removeHandler(chart, "keydown");
  }
}
function removeListeners(chart) {
  removeHandler(chart, "mousedown");
  removeHandler(chart, "mousemove");
  removeHandler(chart, "mouseup");
  removeHandler(chart, "wheel");
  removeHandler(chart, "click");
  removeHandler(chart, "keydown");
}
function createEnabler(chart, state) {
  return function(recognizer, event) {
    const { pan: panOptions, zoom: zoomOptions = {} } = state.options;
    if (!panOptions || !panOptions.enabled) {
      return false;
    }
    const srcEvent = event && event.srcEvent;
    if (!srcEvent) {
      return true;
    }
    if (!state.panning && event.pointerType === "mouse" && (keyNotPressed(getModifierKey(panOptions), srcEvent) || keyPressed(getModifierKey(zoomOptions.drag), srcEvent))) {
      callback(panOptions.onPanRejected, [{ chart, event }]);
      return false;
    }
    return true;
  };
}
function pinchAxes(p0, p1) {
  const pinchX = Math.abs(p0.clientX - p1.clientX);
  const pinchY = Math.abs(p0.clientY - p1.clientY);
  const p2 = pinchX / pinchY;
  let x2, y2;
  if (p2 > 0.3 && p2 < 1.7) {
    x2 = y2 = true;
  } else if (pinchX > pinchY) {
    x2 = true;
  } else {
    y2 = true;
  }
  return { x: x2, y: y2 };
}
function handlePinch(chart, state, e2) {
  if (state.scale) {
    const { center, pointers } = e2;
    const zoomPercent = 1 / state.scale * e2.scale;
    const rect = e2.target.getBoundingClientRect();
    const pinch = pinchAxes(pointers[0], pointers[1]);
    const mode = state.options.zoom.mode;
    const amount = {
      x: pinch.x && directionEnabled(mode, "x", chart) ? zoomPercent : 1,
      y: pinch.y && directionEnabled(mode, "y", chart) ? zoomPercent : 1,
      focalPoint: {
        x: center.x - rect.left,
        y: center.y - rect.top
      }
    };
    zoom(chart, amount, "zoom", "pinch");
    state.scale = e2.scale;
  }
}
function startPinch(chart, state, event) {
  if (state.options.zoom.pinch.enabled) {
    const point = getRelativePosition(event, chart);
    if (callback(state.options.zoom.onZoomStart, [{ chart, event, point }]) === false) {
      state.scale = null;
      callback(state.options.zoom.onZoomRejected, [{ chart, event }]);
    } else {
      state.scale = 1;
    }
  }
}
function endPinch(chart, state, e2) {
  if (state.scale) {
    handlePinch(chart, state, e2);
    state.scale = null;
    callback(state.options.zoom.onZoomComplete, [{ chart }]);
  }
}
function handlePan(chart, state, e2) {
  const delta = state.delta;
  if (delta) {
    state.panning = true;
    pan(chart, { x: e2.deltaX - delta.x, y: e2.deltaY - delta.y }, state.panScales);
    state.delta = { x: e2.deltaX, y: e2.deltaY };
  }
}
function startPan(chart, state, event) {
  const { enabled, onPanStart, onPanRejected } = state.options.pan;
  if (!enabled) {
    return;
  }
  const rect = event.target.getBoundingClientRect();
  const point = {
    x: event.center.x - rect.left,
    y: event.center.y - rect.top
  };
  if (callback(onPanStart, [{ chart, event, point }]) === false) {
    return callback(onPanRejected, [{ chart, event }]);
  }
  state.panScales = getEnabledScalesByPoint(state.options.pan, point, chart);
  state.delta = { x: 0, y: 0 };
  handlePan(chart, state, event);
}
function endPan(chart, state) {
  state.delta = null;
  if (state.panning) {
    state.panning = false;
    state.filterNextClick = true;
    callback(state.options.pan.onPanComplete, [{ chart }]);
  }
}
const hammers = /* @__PURE__ */ new WeakMap();
function startHammer(chart, options) {
  const state = getState(chart);
  const canvas = chart.canvas;
  const { pan: panOptions, zoom: zoomOptions } = options;
  const mc = new Hammer.Manager(canvas);
  if (zoomOptions && zoomOptions.pinch.enabled) {
    mc.add(new Hammer.Pinch());
    mc.on("pinchstart", (e2) => startPinch(chart, state, e2));
    mc.on("pinch", (e2) => handlePinch(chart, state, e2));
    mc.on("pinchend", (e2) => endPinch(chart, state, e2));
  }
  if (panOptions && panOptions.enabled) {
    mc.add(new Hammer.Pan({
      threshold: panOptions.threshold,
      enable: createEnabler(chart, state)
    }));
    mc.on("panstart", (e2) => startPan(chart, state, e2));
    mc.on("panmove", (e2) => handlePan(chart, state, e2));
    mc.on("panend", () => endPan(chart, state));
  }
  hammers.set(chart, mc);
}
function stopHammer(chart) {
  const mc = hammers.get(chart);
  if (mc) {
    mc.remove("pinchstart");
    mc.remove("pinch");
    mc.remove("pinchend");
    mc.remove("panstart");
    mc.remove("pan");
    mc.remove("panend");
    mc.destroy();
    hammers.delete(chart);
  }
}
function hammerOptionsChanged(oldOptions, newOptions) {
  const { pan: oldPan, zoom: oldZoom } = oldOptions;
  const { pan: newPan, zoom: newZoom } = newOptions;
  if (oldZoom?.zoom?.pinch?.enabled !== newZoom?.zoom?.pinch?.enabled) {
    return true;
  }
  if (oldPan?.enabled !== newPan?.enabled) {
    return true;
  }
  if (oldPan?.threshold !== newPan?.threshold) {
    return true;
  }
  return false;
}
var version = "2.2.0";
function draw(chart, caller, options) {
  const dragOptions = options.zoom.drag;
  const { dragStart, dragEnd } = getState(chart);
  if (dragOptions.drawTime !== caller || !dragEnd) {
    return;
  }
  const { left, top, width, height } = computeDragRect(chart, options.zoom.mode, { dragStart, dragEnd }, dragOptions.maintainAspectRatio);
  const ctx = chart.ctx;
  ctx.save();
  ctx.beginPath();
  ctx.fillStyle = dragOptions.backgroundColor || "rgba(225,225,225,0.3)";
  ctx.fillRect(left, top, width, height);
  if (dragOptions.borderWidth > 0) {
    ctx.lineWidth = dragOptions.borderWidth;
    ctx.strokeStyle = dragOptions.borderColor || "rgba(225,225,225)";
    ctx.strokeRect(left, top, width, height);
  }
  ctx.restore();
}
var plugin = {
  id: "zoom",
  version,
  defaults: {
    pan: {
      enabled: false,
      mode: "xy",
      threshold: 10,
      modifierKey: null
    },
    zoom: {
      wheel: {
        enabled: false,
        speed: 0.1,
        modifierKey: null
      },
      drag: {
        enabled: false,
        drawTime: "beforeDatasetsDraw",
        modifierKey: null
      },
      pinch: {
        enabled: false
      },
      mode: "xy"
    }
  },
  start: function(chart, _args, options) {
    const state = getState(chart);
    state.options = options;
    if (Object.prototype.hasOwnProperty.call(options.zoom, "enabled")) {
      console.warn("The option `zoom.enabled` is no longer supported. Please use `zoom.wheel.enabled`, `zoom.drag.enabled`, or `zoom.pinch.enabled`.");
    }
    if (Object.prototype.hasOwnProperty.call(options.zoom, "overScaleMode") || Object.prototype.hasOwnProperty.call(options.pan, "overScaleMode")) {
      console.warn("The option `overScaleMode` is deprecated. Please use `scaleMode` instead (and update `mode` as desired).");
    }
    if (Hammer) {
      startHammer(chart, options);
    }
    chart.pan = (delta, panScales, transition) => pan(chart, delta, panScales, transition);
    chart.zoom = (args, transition) => zoom(chart, args, transition);
    chart.zoomRect = (p0, p1, transition) => zoomRect(chart, p0, p1, transition);
    chart.zoomScale = (id, range, transition) => zoomScale(chart, id, range, transition);
    chart.resetZoom = (transition) => resetZoom(chart, transition);
    chart.getZoomLevel = () => getZoomLevel(chart);
    chart.getInitialScaleBounds = () => getInitialScaleBounds(chart);
    chart.getZoomedScaleBounds = () => getZoomedScaleBounds(chart);
    chart.isZoomedOrPanned = () => isZoomedOrPanned(chart);
    chart.isZoomingOrPanning = () => isZoomingOrPanning(chart);
  },
  beforeEvent(chart, { event }) {
    if (isZoomingOrPanning(chart)) {
      return false;
    }
    if (event.type === "click" || event.type === "mouseup") {
      const state = getState(chart);
      if (state.filterNextClick) {
        state.filterNextClick = false;
        return false;
      }
    }
  },
  beforeUpdate: function(chart, args, options) {
    const state = getState(chart);
    const previousOptions = state.options;
    state.options = options;
    if (hammerOptionsChanged(previousOptions, options)) {
      stopHammer(chart);
      startHammer(chart, options);
    }
    addListeners(chart, options);
  },
  beforeDatasetsDraw(chart, _args, options) {
    draw(chart, "beforeDatasetsDraw", options);
  },
  afterDatasetsDraw(chart, _args, options) {
    draw(chart, "afterDatasetsDraw", options);
  },
  beforeDraw(chart, _args, options) {
    draw(chart, "beforeDraw", options);
  },
  afterDraw(chart, _args, options) {
    draw(chart, "afterDraw", options);
  },
  stop: function(chart) {
    removeListeners(chart);
    if (Hammer) {
      stopHammer(chart);
    }
    removeState(chart);
  },
  panFunctions,
  zoomFunctions,
  zoomRectFunctions
};
Chart.register(CategoryScale, LinearScale, PointElement, LineElement, LineController, plugin_title, plugin_tooltip, plugin_legend, TimeScale, ScatterController, plugin);
const TradingChart = ({
  data,
  results,
  isLoading,
  symbol,
  timeframe
}) => {
  const chartRef = reactExports.useRef(null);
  const resetZoom2 = () => {
    if (chartRef.current) {
      chartRef.current.resetZoom();
    }
  };
  const [signalVersion, setSignalVersion] = React.useState(0);
  React.useEffect(() => {
    console.log("🎯 [CHART SIGNAL LISTENER] Setting up signal change listeners");
    const updateSignalVersion = () => {
      console.log("🔄 [CHART SIGNAL LISTENER] Signal version updated, incrementing...");
      setSignalVersion((prev) => {
        const newVersion = prev + 1;
        console.log("🔢 [CHART SIGNAL LISTENER] Version changed:", JSON.stringify({
          oldVersion: prev,
          newVersion
        }, null, 2));
        return newVersion;
      });
    };
    const handleStorageChange = (e2) => {
      if (e2.key === "cryptoTradingSignals_history") {
        console.log("💾 [CHART STORAGE LISTENER] Storage change detected:", JSON.stringify({
          key: e2.key,
          newValue: e2.newValue ? "DATA_EXISTS" : "NO_DATA"
        }, null, 2));
        updateSignalVersion();
      }
    };
    const handleSignalAdded = (event) => {
      console.log("📡 [CHART CUSTOM LISTENER] signalAdded received:", JSON.stringify({
        signalId: event.detail?.id,
        symbol: event.detail?.symbol,
        timeframe: event.detail?.timeframe
      }, null, 2));
      updateSignalVersion();
    };
    const handleSignalUpdated = (event) => {
      console.log("📡 [CHART CUSTOM LISTENER] signalUpdated received:", JSON.stringify({
        signalId: event.detail?.signalId,
        action: event.detail?.action
      }, null, 2));
      updateSignalVersion();
    };
    const handleSignalRemoved = (event) => {
      console.log("📡 [CHART CUSTOM LISTENER] signalRemoved received:", JSON.stringify({
        signalId: event.detail?.signalId
      }, null, 2));
      updateSignalVersion();
    };
    window.addEventListener("signalUpdated", handleSignalUpdated);
    window.addEventListener("signalAdded", handleSignalAdded);
    window.addEventListener("signalRemoved", handleSignalRemoved);
    window.addEventListener("storage", handleStorageChange);
    console.log("✅ [CHART SIGNAL LISTENER] All listeners set up");
    const pollInterval = setInterval(() => {
      console.log("⏰ [CHART POLLING] Poll update triggered");
      updateSignalVersion();
    }, 2e3);
    return () => {
      console.log("🧹 [CHART SIGNAL LISTENER] Cleaning up listeners");
      window.removeEventListener("signalUpdated", handleSignalUpdated);
      window.removeEventListener("signalAdded", handleSignalAdded);
      window.removeEventListener("signalRemoved", handleSignalRemoved);
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(pollInterval);
    };
  }, []);
  const chartData = reactExports.useMemo(() => {
    console.log("📊 [CHART DATA CALCULATION] Recalculating for:", JSON.stringify({
      symbol,
      timeframe,
      signalVersion,
      dataCount: data?.closings?.length || 0
    }, null, 2));
    const signalHistory = getSignalHistory();
    console.log("📊 [CHART DATA] Total signals in history:", JSON.stringify({
      totalCount: signalHistory.length
    }, null, 2));
    const symbolSignals = signalHistory.filter((signal) => signal.symbol === symbol);
    const filteredSignals = symbolSignals.length > 0 ? symbolSignals : signalHistory.slice(-5);
    const showFallbackMessage2 = symbolSignals.length === 0;
    console.log("📊 [CHART FILTER]", JSON.stringify({
      totalSignals: signalHistory.length,
      currentSymbolSignals: symbolSignals.length,
      usingFallback: showFallbackMessage2,
      reason: symbolSignals.length > 0 ? "Same symbol" : "No signals for current symbol - showing recent signals"
    }, null, 2));
    console.log("📊 [CHART DATA] Filtered signals for", JSON.stringify({
      symbol,
      timeframe,
      count: filteredSignals.length
    }, null, 2));
    const signalPoints = filteredSignals.map((signal) => ({
      x: signal.timestamp,
      y: signal.entryPrice,
      signal
    }));
    const buySignals = signalPoints.filter((point) => point.signal.signal > 0);
    const sellSignals = signalPoints.filter((point) => point.signal.signal < 0);
    console.log("📊 [CHART DATA] Signal breakdown:", JSON.stringify({
      totalPoints: signalPoints.length,
      buySignals: buySignals.length,
      sellSignals: sellSignals.length,
      buyData: buySignals.map((s) => ({
        x: s.x,
        y: s.y,
        signalText: s.signal.signalText
      })),
      sellData: sellSignals.map((s) => ({
        x: s.x,
        y: s.y,
        signalText: s.signal.signalText
      }))
    }, null, 2));
    const priceData = data && data.closings && data.timestamps && data.closings.length > 0 ? data.closings.map((price, index) => ({
      x: data.timestamps[index],
      y: price
    })) : [];
    return {
      datasets: [
        // Clean price line only
        {
          label: "Price",
          data: priceData,
          borderColor: "#3B82F6",
          backgroundColor: "rgba(59, 130, 246, 0.1)",
          borderWidth: 2,
          yAxisID: "y",
          tension: 0.1
        },
        // Buy signals
        {
          label: "Buy Signal",
          data: buySignals,
          type: "scatter",
          backgroundColor: "#10B981",
          borderColor: "#10B981",
          borderWidth: 2,
          pointRadius: 10,
          pointHoverRadius: 12,
          pointStyle: "circle",
          yAxisID: "y",
          showLine: false
        },
        // Sell signals
        {
          label: "Sell Signal",
          data: sellSignals,
          type: "scatter",
          backgroundColor: "#EF4444",
          borderColor: "#EF4444",
          borderWidth: 2,
          pointRadius: 10,
          pointHoverRadius: 12,
          pointStyle: "circle",
          yAxisID: "y",
          showLine: false
        }
      ]
    };
  }, [symbol, timeframe, signalVersion, data.closings?.length, data.timestamps?.length]);
  reactExports.useEffect(() => {
    const updateChart = () => {
      if (chartRef.current && chartData) {
        chartRef.current.update("none");
      }
    };
    const timer = setTimeout(updateChart, 50);
    return () => clearTimeout(timer);
  }, [chartData]);
  const options = reactExports.useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false
    },
    animation: {
      duration: 0
      // Disable animation to prevent chart reset
    },
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#D1D5DB",
          font: {
            size: 14
          },
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: "rgba(31, 41, 55, 0.95)",
        titleColor: "#F9FAFB",
        bodyColor: "#D1D5DB",
        borderColor: "#374151",
        borderWidth: 1,
        callbacks: {
          title: function(context) {
            return new Date(context[0].parsed.x).toLocaleString();
          },
          label: function(context) {
            const label = context.dataset.label || "";
            const value = context.parsed.y;
            if ((label === "Buy Signal" || label === "Sell Signal") && context.raw?.signal) {
              const signal = context.raw.signal;
              return [`${signal.signalText} Signal`, `Price: $${value.toFixed(2)}`, `Confidence: ${signal.confidence.toFixed(1)}%`, `Target: $${signal.target.toFixed(2)}`, `Stop Loss: $${signal.stopLoss.toFixed(2)}`, `Risk:Reward 1:${signal.riskRewardRatio}`, `Time: ${new Date(signal.timestamp).toLocaleString()}`];
            }
            if (label === "Price") {
              return `Price: $${value.toFixed(2)}`;
            }
            return `${label}: ${value.toFixed(2)}`;
          }
        }
      },
      zoom: {
        zoom: {
          wheel: {
            enabled: true
          },
          pinch: {
            enabled: true
          },
          mode: "xy"
        },
        pan: {
          enabled: true,
          mode: "xy"
        },
        limits: {
          zoom: {
            min: 0.1,
            max: 10
          }
        }
      }
    },
    scales: {
      x: {
        type: "time",
        time: {
          displayFormats: {
            minute: "MMM dd HH:mm",
            hour: "MMM dd HH:mm",
            day: "MMM dd",
            week: "MMM dd",
            month: "MMM yyyy"
          }
        },
        ticks: {
          color: "#9CA3AF",
          maxRotation: 0
        },
        grid: {
          color: "rgba(75, 85, 99, 0.3)"
        }
      },
      y: {
        type: "linear",
        display: true,
        position: "left",
        title: {
          display: true,
          text: "Price (USD)",
          color: "#3B82F6",
          font: {
            size: 14,
            weight: "bold"
          }
        },
        ticks: {
          color: "#3B82F6",
          callback: function(value) {
            return "$" + value.toFixed(2);
          }
        },
        grid: {
          color: "rgba(59, 130, 246, 0.2)"
        }
      }
    }
  }), []);
  const hasData = data && data.closings && data.timestamps && data.closings.length > 0;
  const hasSignals = getSignalHistory().filter((signal) => signal.symbol === symbol && signal.timeframe === timeframe).length > 0;
  const showFallbackMessage = getSignalHistory().filter((signal) => signal.symbol === symbol).length === 0;
  if (isLoading && !hasSignals) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-6", "data-matrix-id": "src/components/TradingChart.tsx:367:6", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "367", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-6%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center h-96", "data-matrix-id": "src/components/TradingChart.tsx:368:8", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "368", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-center%20h-96%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400", "data-matrix-id": "src/components/TradingChart.tsx:369:10", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "369", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22animate-spin%20rounded-full%20h-12%20w-12%20border-b-2%20border-blue-400%22%7D" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-3 text-gray-400", "data-matrix-id": "src/components/TradingChart.tsx:370:10", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "370", "data-component-file": "TradingChart.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22ml-3%20text-gray-400%22%7D", children: "Loading chart data..." })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 overflow-hidden", "data-matrix-id": "src/components/TradingChart.tsx:377:4", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "377", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20overflow-hidden%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-gray-750 border-b border-gray-700", "data-matrix-id": "src/components/TradingChart.tsx:378:6", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "378", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20py-4%20bg-gray-750%20border-b%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/TradingChart.tsx:379:8", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "379", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-white", "data-matrix-id": "src/components/TradingChart.tsx:380:10", "data-matrix-name": "h3", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "380", "data-component-file": "TradingChart.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%22%7D", children: "Zoomable Price Chart with Signal History" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4", "data-matrix-id": "src/components/TradingChart.tsx:381:10", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "381", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: resetZoom2, className: "bg-gray-600 hover:bg-gray-500 text-white px-3 py-1 rounded text-sm transition-colors", title: "Reset Zoom", "data-matrix-id": "src/components/TradingChart.tsx:382:12", "data-matrix-name": "button", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "382", "data-component-file": "TradingChart.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22bg-gray-600%20hover%3Abg-gray-500%20text-white%20px-3%20py-1%20rounded%20text-sm%20transition-colors%22%2C%22title%22%3A%22Reset%20Zoom%22%7D", children: "Reset Zoom" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-6 text-sm text-gray-400", "data-matrix-id": "src/components/TradingChart.tsx:389:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "389", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-6%20text-sm%20text-gray-400%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/TradingChart.tsx:390:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "390", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 bg-blue-500 rounded mr-2", "data-matrix-id": "src/components/TradingChart.tsx:391:16", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "391", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-blue-500%20rounded%20mr-2%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/TradingChart.tsx:392:16", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "392", "data-component-file": "TradingChart.tsx", "data-component-name": "span", children: "Price Line" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/TradingChart.tsx:394:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "394", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 bg-green-500 rounded-full mr-2", "data-matrix-id": "src/components/TradingChart.tsx:395:16", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "395", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-green-500%20rounded-full%20mr-2%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/TradingChart.tsx:396:16", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "396", "data-component-file": "TradingChart.tsx", "data-component-name": "span", children: "Buy Signals" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/TradingChart.tsx:398:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "398", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 bg-red-500 rounded-full mr-2", "data-matrix-id": "src/components/TradingChart.tsx:399:16", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "399", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-red-500%20rounded-full%20mr-2%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/TradingChart.tsx:400:16", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "400", "data-component-file": "TradingChart.tsx", "data-component-name": "span", children: "Sell Signals" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500", "data-matrix-id": "src/components/TradingChart.tsx:402:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "402", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%22%7D", children: "Scroll to zoom • Drag to pan • Click markers for details" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", "data-matrix-id": "src/components/TradingChart.tsx:410:6", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "410", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-6%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-[500px] relative", "data-matrix-id": "src/components/TradingChart.tsx:411:8", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "411", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-%5B500px%5D%20relative%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chart$1, { ref: chartRef, type: "line", data: chartData, options, "data-matrix-id": "src/components/TradingChart.tsx:412:10", "data-matrix-name": "Chart", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "412", "data-component-file": "TradingChart.tsx", "data-component-name": "Chart", "data-component-content": "%7B%22type%22%3A%22line%22%2C%22data%22%3A%22%5BTSAsExpression%5D%22%2C%22options%22%3A%22%5BIdentifier%5D%22%7D" }, `trading-chart-${symbol}-${timeframe}`),
      !hasData && hasSignals && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 rounded", "data-matrix-id": "src/components/TradingChart.tsx:422:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "422", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22absolute%20inset-0%20flex%20items-center%20justify-center%20bg-gray-800%20bg-opacity-50%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/TradingChart.tsx:423:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "423", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2", "data-matrix-id": "src/components/TradingChart.tsx:424:16", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "424", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22animate-spin%20rounded-full%20h-8%20w-8%20border-b-2%20border-blue-400%20mx-auto%20mb-2%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/TradingChart.tsx:425:16", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "425", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
          "Loading price data...",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", { "data-matrix-id": "src/components/TradingChart.tsx:427:18", "data-matrix-name": "br", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "427", "data-component-file": "TradingChart.tsx", "data-component-name": "br" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", "data-matrix-id": "src/components/TradingChart.tsx:428:18", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "428", "data-component-file": "TradingChart.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%22%7D", children: "Signals are available and will display once data loads" })
        ] })
      ] }) }),
      showFallbackMessage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-2 bg-blue-900 bg-opacity-75 rounded p-2 text-xs text-blue-200 max-w-xs", "data-matrix-id": "src/components/TradingChart.tsx:436:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "436", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22absolute%20top-2%20left-2%20bg-blue-900%20bg-opacity-75%20rounded%20p-2%20text-xs%20text-blue-200%20max-w-xs%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", "data-matrix-id": "src/components/TradingChart.tsx:437:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "437", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-medium%22%7D", children: "📊 Signal Notice" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:438:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "438", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "No signals for ",
          symbol,
          " yet."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-matrix-id": "src/components/TradingChart.tsx:439:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "439", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: "Showing recent signals from other symbols." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", "data-matrix-id": "src/components/TradingChart.tsx:440:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "440", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-1%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          console.log("🔄 [GENERATE SIGNALS] Triggering signal generation for current symbol");
          window.dispatchEvent(new CustomEvent("generateSignalsForSymbol", {
            detail: {
              symbol,
              timeframe
            }
          }));
        }, className: "bg-blue-600 text-white px-2 py-1 rounded text-xs mt-1", "data-matrix-id": "src/components/TradingChart.tsx:441:16", "data-matrix-name": "button", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "441", "data-component-file": "TradingChart.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-blue-600%20text-white%20px-2%20py-1%20rounded%20text-xs%20mt-1%22%7D", children: "Generate Signals" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-2 bg-gray-900 bg-opacity-75 rounded p-2 text-xs text-gray-400 max-w-xs", "data-matrix-id": "src/components/TradingChart.tsx:455:10", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "455", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22absolute%20top-2%20right-2%20bg-gray-900%20bg-opacity-75%20rounded%20p-2%20text-xs%20text-gray-400%20max-w-xs%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:456:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "456", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "Data: ",
          hasData ? "✅" : "❌",
          " (",
          data?.closings?.length || 0,
          " points)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:457:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "457", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "Signals: ",
          hasSignals ? "✅" : "❌",
          " (",
          getSignalHistory().length,
          " total)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:458:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "458", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "Filtered: ",
          getSignalHistory().filter((s) => s.symbol === symbol && s.timeframe === timeframe).length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:459:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "459", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "Version: ",
          signalVersion
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:460:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "460", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "Symbol: ",
          symbol
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/TradingChart.tsx:461:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "461", "data-component-file": "TradingChart.tsx", "data-component-name": "div", children: [
          "Timeframe: ",
          timeframe
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-yellow-400", "data-matrix-id": "src/components/TradingChart.tsx:462:12", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "462", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-1%20text-yellow-400%22%7D", children: "Quick Signal Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          console.log("🔧 [QUICK SIGNAL] Adding signal for current chart symbol/timeframe");
          const testSignal = {
            id: "quick_" + Date.now(),
            timestamp: Date.now() - 3e4,
            // 30 seconds ago
            symbol,
            timeframe,
            signal: 1,
            signalText: "BUY",
            confidence: 78,
            entryPrice: data?.closings?.[data.closings.length - 1] || 5e4,
            target: (data?.closings?.[data.closings.length - 1] || 5e4) * 1.02,
            stopLoss: (data?.closings?.[data.closings.length - 1] || 5e4) * 0.98,
            riskRewardRatio: 2.5,
            strategy: "Combined"
          };
          saveSignalToHistory(testSignal);
          window.dispatchEvent(new CustomEvent("signalAdded", {
            detail: testSignal
          }));
        }, className: "bg-green-600 text-white px-1 py-0.5 rounded text-xs mt-1 mr-1", "data-matrix-id": "src/components/TradingChart.tsx:463:12", "data-matrix-name": "button", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "463", "data-component-file": "TradingChart.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-green-600%20text-white%20px-1%20py-0.5%20rounded%20text-xs%20mt-1%20mr-1%22%7D", children: "Quick Signal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          console.log("🔧 [FORCE SIGNAL TEST] Adding test signal for current chart symbol/timeframe");
          const testSignal = {
            id: "test_" + Date.now(),
            timestamp: Date.now() - 6e4,
            // 1 minute ago
            symbol,
            timeframe,
            signal: 1,
            signalText: "BUY",
            confidence: 85,
            entryPrice: data?.closings?.[data.closings.length - 1] || 5e4,
            target: (data?.closings?.[data.closings.length - 1] || 5e4) * 1.02,
            stopLoss: (data?.closings?.[data.closings.length - 1] || 5e4) * 0.98,
            riskRewardRatio: 2.5,
            strategy: "Combined"
          };
          saveSignalToHistory(testSignal);
          window.dispatchEvent(new CustomEvent("signalAdded", {
            detail: testSignal
          }));
        }, className: "bg-blue-600 text-white px-1 py-0.5 rounded text-xs mt-1", "data-matrix-id": "src/components/TradingChart.tsx:487:12", "data-matrix-name": "button", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "487", "data-component-file": "TradingChart.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-blue-600%20text-white%20px-1%20py-0.5%20rounded%20text-xs%20mt-1%22%7D", children: "Add Test Signal" }),
        signalVersion === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-yellow-400", "data-matrix-id": "src/components/TradingChart.tsx:512:14", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "512", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-yellow-400%22%7D", children: "⚠️ No signal changes detected" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-4", "data-matrix-id": "src/components/TradingChart.tsx:519:6", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "519", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20pb-4%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-500", "data-matrix-id": "src/components/TradingChart.tsx:520:8", "data-matrix-name": "div", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "520", "data-component-file": "TradingChart.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-4", "data-matrix-id": "src/components/TradingChart.tsx:521:10", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "521", "data-component-file": "TradingChart.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22mr-4%22%7D", children: "Green markers = Buy signals" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-4", "data-matrix-id": "src/components/TradingChart.tsx:522:10", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "522", "data-component-file": "TradingChart.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22mr-4%22%7D", children: "Red markers = Sell signals" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-4", "data-matrix-id": "src/components/TradingChart.tsx:523:10", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "523", "data-component-file": "TradingChart.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22mr-4%22%7D", children: "Use mouse wheel or pinch to zoom" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/TradingChart.tsx:524:10", "data-matrix-name": "span", "data-component-path": "src/components/TradingChart.tsx", "data-component-line": "524", "data-component-file": "TradingChart.tsx", "data-component-name": "span", children: "Drag to pan around chart" })
    ] }) })
  ] });
};
const IndicatorValues = ({
  results
}) => {
  const currentRSI = results.rsi[results.rsi.length - 1];
  const currentMACD = results.macd.macd[results.macd.macd.length - 1];
  const currentSignal = results.macd.signal[results.macd.signal.length - 1];
  const currentHistogram = results.macd.histogram[results.macd.histogram.length - 1];
  const rsiInterpretation = interpretRSI(currentRSI);
  const macdInterpretation = interpretMACD(currentMACD, currentSignal, currentHistogram);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700", "data-matrix-id": "src/components/IndicatorValues.tsx:25:4", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "25", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 bg-gray-750 border-b border-gray-700", "data-matrix-id": "src/components/IndicatorValues.tsx:26:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "26", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-4%20py-3%20bg-gray-750%20border-b%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white flex items-center", "data-matrix-id": "src/components/IndicatorValues.tsx:27:8", "data-matrix-name": "h3", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "27", "data-component-file": "IndicatorValues.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20flex%20items-center%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BarChart3, { className: "w-5 h-5 mr-2", "data-matrix-id": "src/components/IndicatorValues.tsx:28:10", "data-matrix-name": "BarChart3", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "28", "data-component-file": "IndicatorValues.tsx", "data-component-name": "BarChart3", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20mr-2%22%7D" }),
      "Indicator Values"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-matrix-id": "src/components/IndicatorValues.tsx:33:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "33", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-4%20space-y-4%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/IndicatorValues.tsx:35:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "35", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", "data-matrix-id": "src/components/IndicatorValues.tsx:36:10", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "36", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-white", "data-matrix-id": "src/components/IndicatorValues.tsx:37:12", "data-matrix-name": "h4", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "37", "data-component-file": "IndicatorValues.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%22%7D", children: "RSI (14-period)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/IndicatorValues.tsx:38:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "38", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-blue-400", "data-matrix-id": "src/components/IndicatorValues.tsx:39:14", "data-matrix-name": "TrendingUp", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "39", "data-component-file": "IndicatorValues.tsx", "data-component-name": "TrendingUp", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-blue-400%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-blue-400", "data-matrix-id": "src/components/IndicatorValues.tsx:40:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "40", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-blue-400%22%7D", children: "Momentum" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-matrix-id": "src/components/IndicatorValues.tsx:44:10", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "44", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:45:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "45", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1", "data-matrix-id": "src/components/IndicatorValues.tsx:46:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "46", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%20mb-1%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:47:16", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "47", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Current Value" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold text-white", "data-matrix-id": "src/components/IndicatorValues.tsx:48:16", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "48", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-white%22%7D", children: currentRSI.toFixed(2) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-gray-600 rounded-full h-2", "data-matrix-id": "src/components/IndicatorValues.tsx:53:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "53", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-full%20bg-gray-600%20rounded-full%20h-2%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-2 rounded-full transition-all duration-500 ${currentRSI <= 30 ? "bg-green-400" : currentRSI >= 70 ? "bg-red-400" : "bg-blue-400"}`, style: {
              width: `${currentRSI}%`
            }, "data-matrix-id": "src/components/IndicatorValues.tsx:54:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "54", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%2C%22style%22%3A%7B%22width%22%3A%22%5BTemplateLiteral%5D%22%7D%7D" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:64:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "64", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400 mb-1", "data-matrix-id": "src/components/IndicatorValues.tsx:65:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "65", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%20mb-1%22%7D", children: "Signal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-medium ${rsiInterpretation.color}`, "data-matrix-id": "src/components/IndicatorValues.tsx:66:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "66", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: rsiInterpretation.text })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", "data-matrix-id": "src/components/IndicatorValues.tsx:71:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "71", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20gap-2%20text-xs%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-600 rounded p-2", "data-matrix-id": "src/components/IndicatorValues.tsx:72:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "72", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-600%20rounded%20p-2%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:73:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "73", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Oversold" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-green-400 font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:74:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "74", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-green-400%20font-mono%22%7D", children: "≤ 30" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-600 rounded p-2", "data-matrix-id": "src/components/IndicatorValues.tsx:76:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "76", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-600%20rounded%20p-2%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:77:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "77", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Overbought" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-400 font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:78:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "78", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-red-400%20font-mono%22%7D", children: "≥ 70" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/IndicatorValues.tsx:85:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "85", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", "data-matrix-id": "src/components/IndicatorValues.tsx:86:10", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "86", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-white", "data-matrix-id": "src/components/IndicatorValues.tsx:87:12", "data-matrix-name": "h4", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "87", "data-component-file": "IndicatorValues.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%22%7D", children: "MACD (12,26,9)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/IndicatorValues.tsx:88:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "88", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-4 h-4 text-purple-400", "data-matrix-id": "src/components/IndicatorValues.tsx:89:14", "data-matrix-name": "TrendingDown", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "89", "data-component-file": "IndicatorValues.tsx", "data-component-name": "TrendingDown", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-purple-400%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-purple-400", "data-matrix-id": "src/components/IndicatorValues.tsx:90:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "90", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-purple-400%22%7D", children: "Trend" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-matrix-id": "src/components/IndicatorValues.tsx:94:10", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "94", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", "data-matrix-id": "src/components/IndicatorValues.tsx:96:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "96", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:97:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "97", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "MACD Line" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-white", "data-matrix-id": "src/components/IndicatorValues.tsx:98:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "98", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-mono%20text-white%22%7D", children: currentMACD.toFixed(4) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", "data-matrix-id": "src/components/IndicatorValues.tsx:104:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "104", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:105:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "105", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Signal Line" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-white", "data-matrix-id": "src/components/IndicatorValues.tsx:106:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "106", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-mono%20text-white%22%7D", children: currentSignal.toFixed(4) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", "data-matrix-id": "src/components/IndicatorValues.tsx:112:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "112", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:113:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "113", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Histogram" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-mono ${currentHistogram >= 0 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/IndicatorValues.tsx:114:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "114", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: currentHistogram.toFixed(4) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:122:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "122", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400 mb-1", "data-matrix-id": "src/components/IndicatorValues.tsx:123:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "123", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%20mb-1%22%7D", children: "Signal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-medium ${macdInterpretation.color}`, "data-matrix-id": "src/components/IndicatorValues.tsx:124:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "124", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: macdInterpretation.text })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-2 text-xs", "data-matrix-id": "src/components/IndicatorValues.tsx:130:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "130", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-1%20gap-2%20text-xs%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-2 rounded ${currentMACD > currentSignal ? "bg-green-900/50 text-green-400" : "bg-red-900/50 text-red-400"}`, "data-matrix-id": "src/components/IndicatorValues.tsx:131:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "131", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/IndicatorValues.tsx:134:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "134", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/IndicatorValues.tsx:135:18", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "135", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", children: "MACD vs Signal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:136:18", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "136", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-mono%22%7D", children: currentMACD > currentSignal ? "Above" : "Below" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-2 rounded ${currentHistogram > 0 ? "bg-green-900/50 text-green-400" : "bg-red-900/50 text-red-400"}`, "data-matrix-id": "src/components/IndicatorValues.tsx:141:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "141", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/IndicatorValues.tsx:144:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "144", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/IndicatorValues.tsx:145:18", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "145", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", children: "Momentum" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:146:18", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "146", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-mono%22%7D", children: currentHistogram > 0 ? "Bullish" : "Bearish" })
            ] }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/IndicatorValues.tsx:156:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "156", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-white mb-3", "data-matrix-id": "src/components/IndicatorValues.tsx:157:10", "data-matrix-name": "h4", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "157", "data-component-file": "IndicatorValues.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%20mb-3%22%7D", children: "Strategy Comparison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-matrix-id": "src/components/IndicatorValues.tsx:159:10", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "159", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", "data-matrix-id": "src/components/IndicatorValues.tsx:161:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "161", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:162:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "162", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "RSI Strategy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-medium ${getSignalColor(results.rsiSignals[results.rsiSignals.length - 1])}`, "data-matrix-id": "src/components/IndicatorValues.tsx:163:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "163", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: getSignalText(results.rsiSignals[results.rsiSignals.length - 1]) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", "data-matrix-id": "src/components/IndicatorValues.tsx:169:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "169", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:170:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "170", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "MACD Strategy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-medium ${getSignalColor(results.macdSignals[results.macdSignals.length - 1])}`, "data-matrix-id": "src/components/IndicatorValues.tsx:171:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "171", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: getSignalText(results.macdSignals[results.macdSignals.length - 1]) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-2 border-t border-gray-600", "data-matrix-id": "src/components/IndicatorValues.tsx:177:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "177", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%20pt-2%20border-t%20border-gray-600%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-white", "data-matrix-id": "src/components/IndicatorValues.tsx:178:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "178", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%22%7D", children: "Combined Strategy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-bold ${getSignalColor(results.combinedSignals[results.combinedSignals.length - 1])}`, "data-matrix-id": "src/components/IndicatorValues.tsx:179:14", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "179", "data-component-file": "IndicatorValues.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: getSignalText(results.combinedSignals[results.combinedSignals.length - 1]) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/IndicatorValues.tsx:187:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "187", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-white mb-3", "data-matrix-id": "src/components/IndicatorValues.tsx:188:10", "data-matrix-name": "h4", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "188", "data-component-file": "IndicatorValues.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%20mb-3%22%7D", children: "Statistics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-xs", "data-matrix-id": "src/components/IndicatorValues.tsx:190:10", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "190", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20gap-3%20text-xs%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:191:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "191", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:192:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "192", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "RSI Range" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-white font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:193:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "193", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: [
              Math.min(...results.rsi).toFixed(1),
              " - ",
              Math.max(...results.rsi).toFixed(1)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:197:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "197", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:198:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "198", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "MACD Range" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-white font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:199:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "199", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: [
              Math.min(...results.macd.macd).toFixed(3),
              " - ",
              Math.max(...results.macd.macd).toFixed(3)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:203:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "203", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:204:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "204", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Data Points" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:205:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "205", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: results.rsi.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorValues.tsx:209:12", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "209", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/IndicatorValues.tsx:210:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "210", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Last Update" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-mono", "data-matrix-id": "src/components/IndicatorValues.tsx:211:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorValues.tsx", "data-component-line": "211", "data-component-file": "IndicatorValues.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: (/* @__PURE__ */ new Date()).toLocaleTimeString() })
          ] })
        ] })
      ] })
    ] })
  ] });
};
const EnhancedTradingControls = ({
  selectedSymbol,
  onSymbolChange,
  selectedTimeframe,
  onTimeframeChange,
  symbols,
  timeframes,
  onRefresh
}) => {
  const [searchTerm, setSearchTerm] = reactExports.useState("");
  const [showDropdown, setShowDropdown] = reactExports.useState(false);
  const filteredSymbols = reactExports.useMemo(() => {
    let filtered = symbols;
    if (searchTerm) {
      filtered = filtered.filter((symbol) => symbol.label.toLowerCase().includes(searchTerm.toLowerCase()) || symbol.value.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return filtered.sort((a, b2) => a.label.localeCompare(b2.label));
  }, [symbols, searchTerm]);
  const currentSymbol = symbols.find((s) => s.value === selectedSymbol);
  timeframes.find((t) => t.value === selectedTimeframe);
  const handleSymbolSelect = (symbol) => {
    onSymbolChange(symbol.value);
    setShowDropdown(false);
    setSearchTerm("");
  };
  const handleDropdownToggle = () => {
    setShowDropdown(!showDropdown);
    if (!showDropdown) {
      setSearchTerm("");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 border-b border-gray-700 px-6 py-4", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:68:4", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "68", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20border-b%20border-gray-700%20px-6%20py-4%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:69:6", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "69", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20flex-col%20sm%3Aflex-row%20sm%3Aitems-center%20sm%3Ajustify-between%20gap-4%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:70:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "70", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20flex-col%20sm%3Aflex-row%20gap-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:72:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "72", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22relative%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-300 whitespace-nowrap block mb-2", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:73:12", "data-matrix-name": "label", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "73", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-medium%20text-gray-300%20whitespace-nowrap%20block%20mb-2%22%7D", children: "Cryptocurrency:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:76:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "76", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22relative%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleDropdownToggle, className: "w-full bg-gray-700 border border-gray-600 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between hover:bg-gray-600 transition-colors", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:77:14", "data-matrix-name": "button", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "77", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22w-full%20bg-gray-700%20border%20border-gray-600%20text-white%20px-3%20py-2%20rounded-md%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%20focus%3Aborder-transparent%20text-left%20flex%20items-center%20justify-between%20hover%3Abg-gray-600%20transition-colors%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:81:16", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "81", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22truncate%22%7D", children: currentSymbol ? currentSymbol.label : "Select a coin..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: `w-4 h-4 transition-transform ${showDropdown ? "rotate-180" : ""}`, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:84:16", "data-matrix-name": "svg", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "84", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "svg", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%2C%22fill%22%3A%22none%22%2C%22stroke%22%3A%22currentColor%22%2C%22viewBox%22%3A%220%200%2024%2024%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) })
            ] }),
            showDropdown && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-full left-0 right-0 mt-1 bg-gray-700 border border-gray-600 rounded-md shadow-lg z-50 max-h-96 overflow-hidden", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:95:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "95", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22absolute%20top-full%20left-0%20right-0%20mt-1%20bg-gray-700%20border%20border-gray-600%20rounded-md%20shadow-lg%20z-50%20max-h-96%20overflow-hidden%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-b border-gray-600", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:97:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "97", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-3%20border-b%20border-gray-600%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:98:20", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "98", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22relative%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:99:22", "data-matrix-name": "Search", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "99", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "Search", "data-component-content": "%7B%22className%22%3A%22absolute%20left-3%20top-1%2F2%20transform%20-translate-y-1%2F2%20w-4%20h-4%20text-gray-400%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Search coins...", value: searchTerm, onChange: (e2) => setSearchTerm(e2.target.value), className: "w-full pl-10 pr-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent", autoFocus: true, "data-matrix-id": "src/components/EnhancedTradingControls.tsx:100:22", "data-matrix-name": "input", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "100", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "input", "data-component-content": "%7B%22type%22%3A%22text%22%2C%22placeholder%22%3A%22Search%20coins...%22%2C%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22w-full%20pl-10%20pr-3%20py-2%20bg-gray-600%20border%20border-gray-500%20rounded-md%20text-white%20placeholder-gray-400%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%20focus%3Aborder-transparent%22%2C%22autoFocus%22%3Atrue%7D" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-64 overflow-y-auto", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:114:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "114", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22max-h-64%20overflow-y-auto%22%7D", children: filteredSymbols.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 text-center text-gray-400 text-sm", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:116:22", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "116", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-4%20text-center%20text-gray-400%20text-sm%22%7D", children: "No coins found matching your search" }) : filteredSymbols.map((symbol) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleSymbolSelect(symbol), className: `w-full text-left px-4 py-3 hover:bg-gray-600 transition-colors border-b border-gray-600 last:border-b-0 ${selectedSymbol === symbol.value ? "bg-blue-600 text-white" : "text-gray-200"}`, "data-matrix-id": "src/components/EnhancedTradingControls.tsx:121:24", "data-matrix-name": "button", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "121", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between items-center", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:128:26", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "128", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/EnhancedTradingControls.tsx:129:28", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "129", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:130:30", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "130", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-medium%22%7D", children: symbol.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:131:30", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "131", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: symbol.value })
              ] }) }) }, symbol.value)) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:144:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "144", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-300 whitespace-nowrap", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:145:12", "data-matrix-name": "label", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "145", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-medium%20text-gray-300%20whitespace-nowrap%22%7D", children: "Timeframe:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: selectedTimeframe, onChange: (e2) => onTimeframeChange(e2.target.value), className: "bg-gray-700 border border-gray-600 text-white px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:148:12", "data-matrix-name": "select", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "148", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-gray-700%20border%20border-gray-600%20text-white%20px-3%20py-2%20rounded-md%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%20focus%3Aborder-transparent%22%7D", children: timeframes.map((timeframe) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: timeframe.value, "data-matrix-id": "src/components/EnhancedTradingControls.tsx:154:16", "data-matrix-name": "option", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "154", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22%5BMemberExpression%5D%22%7D", children: timeframe.label }, timeframe.value)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onRefresh, className: "flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:163:8", "data-matrix-name": "button", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "163", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22flex%20items-center%20space-x-2%20bg-blue-600%20hover%3Abg-blue-700%20text-white%20px-4%20py-2%20rounded-md%20transition-colors%20duration-200%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%20focus%3Aring-offset-2%20focus%3Aring-offset-gray-800%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:167:10", "data-matrix-name": "RefreshCw", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "167", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "RefreshCw", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/EnhancedTradingControls.tsx:168:10", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "168", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "span", children: "Refresh Data" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-4 text-sm text-gray-400", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:173:6", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "173", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-4%20flex%20flex-wrap%20gap-4%20text-sm%20text-gray-400%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:174:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "174", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full mr-2", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:175:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "175", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-2%20h-2%20bg-blue-400%20rounded-full%20mr-2%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-matrix-id": "src/components/EnhancedTradingControls.tsx:176:10", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "176", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "span", children: [
          "Real-time signals (",
          symbols.length,
          " coins)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:178:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "178", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-green-400 rounded-full mr-2", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:179:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "179", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-2%20h-2%20bg-green-400%20rounded-full%20mr-2%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/EnhancedTradingControls.tsx:180:10", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "180", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "span", children: "RSI + MACD strategies" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:182:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "182", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-purple-400 rounded-full mr-2", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:183:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "183", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-2%20h-2%20bg-purple-400%20rounded-full%20mr-2%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/EnhancedTradingControls.tsx:184:10", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "184", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "span", children: "Combined signals" })
      ] }),
      searchTerm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:187:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "187", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-yellow-400 rounded-full mr-2", "data-matrix-id": "src/components/EnhancedTradingControls.tsx:188:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "188", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-2%20h-2%20bg-yellow-400%20rounded-full%20mr-2%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-matrix-id": "src/components/EnhancedTradingControls.tsx:189:12", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "189", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "span", children: [
          "Filtered: ",
          filteredSymbols.length,
          " results"
        ] })
      ] })
    ] }),
    showDropdown && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-40", onClick: () => setShowDropdown(false), "data-matrix-id": "src/components/EnhancedTradingControls.tsx:196:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedTradingControls.tsx", "data-component-line": "196", "data-component-file": "EnhancedTradingControls.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22fixed%20inset-0%20z-40%22%2C%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%7D" })
  ] });
};
function IndicatorDashboard({
  data
}) {
  const indicators = reactExports.useMemo(() => {
    if (!data) return null;
    return calculateAllIndicators(data);
  }, [data]);
  if (!data || !indicators) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 rounded-lg p-6 border border-gray-700", "data-matrix-id": "src/components/IndicatorDashboard.tsx:27:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "27", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-6%20border%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 text-center", "data-matrix-id": "src/components/IndicatorDashboard.tsx:28:8", "data-matrix-name": "p", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "28", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-center%22%7D", children: "No data available" }) });
  }
  const totalCount = Object.keys(indicators.trend).length + Object.keys(indicators.momentum).length + Object.keys(indicators.volatility).length + Object.keys(indicators.volume).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg p-6 border border-gray-700 space-y-6", "data-matrix-id": "src/components/IndicatorDashboard.tsx:39:4", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "39", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-6%20border%20border-gray-700%20space-y-6%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", "data-matrix-id": "src/components/IndicatorDashboard.tsx:40:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "40", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-4%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-white", "data-matrix-id": "src/components/IndicatorDashboard.tsx:41:8", "data-matrix-name": "h2", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "41", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "h2", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-bold%20text-white%22%7D", children: "Comprehensive Indicator Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/IndicatorDashboard.tsx:42:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "42", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
        totalCount,
        " indicators calculated"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorDashboard.tsx:46:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "46", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-blue-400 mb-3 flex items-center", "data-matrix-id": "src/components/IndicatorDashboard.tsx:47:8", "data-matrix-name": "h3", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "47", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-blue-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-blue-400 rounded-full mr-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:48:10", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "48", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-blue-400%20rounded-full%20mr-2%22%7D" }),
        INDICATOR_CATEGORIES.trend.name,
        " (",
        Object.keys(indicators.trend).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", "data-matrix-id": "src/components/IndicatorDashboard.tsx:51:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "51", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-4%20gap-3%22%7D", children: Object.entries(INDICATOR_CATEGORIES.trend.indicators).map(([key, label]) => {
        const value = getLatestValue(indicators.trend[key]);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded p-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:55:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "55", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded%20p-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/IndicatorDashboard.tsx:56:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "56", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-mono text-white", "data-matrix-id": "src/components/IndicatorDashboard.tsx:57:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "57", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-mono%20text-white%22%7D", children: value })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorDashboard.tsx:65:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "65", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-purple-400 mb-3 flex items-center", "data-matrix-id": "src/components/IndicatorDashboard.tsx:66:8", "data-matrix-name": "h3", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "66", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-purple-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-purple-400 rounded-full mr-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:67:10", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "67", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-purple-400%20rounded-full%20mr-2%22%7D" }),
        INDICATOR_CATEGORIES.momentum.name,
        " (",
        Object.keys(indicators.momentum).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", "data-matrix-id": "src/components/IndicatorDashboard.tsx:70:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "70", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-4%20gap-3%22%7D", children: Object.entries(INDICATOR_CATEGORIES.momentum.indicators).map(([key, label]) => {
        const value = getLatestValue(indicators.momentum[key]);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded p-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:74:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "74", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded%20p-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/IndicatorDashboard.tsx:75:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "75", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-mono text-white", "data-matrix-id": "src/components/IndicatorDashboard.tsx:76:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "76", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-mono%20text-white%22%7D", children: value })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorDashboard.tsx:84:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "84", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-yellow-400 mb-3 flex items-center", "data-matrix-id": "src/components/IndicatorDashboard.tsx:85:8", "data-matrix-name": "h3", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "85", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-yellow-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-yellow-400 rounded-full mr-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:86:10", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "86", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-yellow-400%20rounded-full%20mr-2%22%7D" }),
        INDICATOR_CATEGORIES.volatility.name,
        " (",
        Object.keys(indicators.volatility).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", "data-matrix-id": "src/components/IndicatorDashboard.tsx:89:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "89", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-4%20gap-3%22%7D", children: Object.entries(INDICATOR_CATEGORIES.volatility.indicators).map(([key, label]) => {
        const value = getLatestValue(indicators.volatility[key]);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded p-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:93:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "93", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded%20p-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/IndicatorDashboard.tsx:94:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "94", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-mono text-white", "data-matrix-id": "src/components/IndicatorDashboard.tsx:95:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "95", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-mono%20text-white%22%7D", children: value })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/IndicatorDashboard.tsx:103:6", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "103", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-green-400 mb-3 flex items-center", "data-matrix-id": "src/components/IndicatorDashboard.tsx:104:8", "data-matrix-name": "h3", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "104", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-green-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-green-400 rounded-full mr-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:105:10", "data-matrix-name": "span", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "105", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-green-400%20rounded-full%20mr-2%22%7D" }),
        INDICATOR_CATEGORIES.volume.name,
        " (",
        Object.keys(indicators.volume).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", "data-matrix-id": "src/components/IndicatorDashboard.tsx:108:8", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "108", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-4%20gap-3%22%7D", children: Object.entries(INDICATOR_CATEGORIES.volume.indicators).map(([key, label]) => {
        const value = getLatestValue(indicators.volume[key]);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded p-2", "data-matrix-id": "src/components/IndicatorDashboard.tsx:112:14", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "112", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded%20p-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/IndicatorDashboard.tsx:113:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "113", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-mono text-white", "data-matrix-id": "src/components/IndicatorDashboard.tsx:114:16", "data-matrix-name": "div", "data-component-path": "src/components/IndicatorDashboard.tsx", "data-component-line": "114", "data-component-file": "IndicatorDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-mono%20text-white%22%7D", children: value })
        ] }, key);
      }) })
    ] })
  ] });
}
function StrategyDashboard({
  data
}) {
  const strategies = reactExports.useMemo(() => {
    if (!data) return null;
    return calculateAllStrategies(data);
  }, [data]);
  if (!data || !strategies) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 rounded-lg p-6 border border-gray-700", "data-matrix-id": "src/components/StrategyDashboard.tsx:29:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "29", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-6%20border%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 text-center", "data-matrix-id": "src/components/StrategyDashboard.tsx:30:8", "data-matrix-name": "p", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "30", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-center%22%7D", children: "No data available" }) });
  }
  const getSignalColor2 = (signal) => {
    if (signal === 1) return "text-green-400";
    if (signal === -1) return "text-red-400";
    return "text-yellow-400";
  };
  const getSignalBg = (signal) => {
    if (signal === 1) return "bg-green-400/20";
    if (signal === -1) return "bg-red-400/20";
    return "bg-yellow-400/20";
  };
  const calculateConsensus = () => {
    const allSignals = [];
    Object.values(strategies.trend).forEach((s) => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    Object.values(strategies.momentum).forEach((s) => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    Object.values(strategies.volatility).forEach((s) => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    Object.values(strategies.volume).forEach((s) => {
      const signal = getLatestSignal(s);
      if (signal !== null) allSignals.push(signal);
    });
    const buyCount = allSignals.filter((s) => s === 1).length;
    const sellCount = allSignals.filter((s) => s === -1).length;
    const holdCount = allSignals.filter((s) => s === 0).length;
    const total = allSignals.length;
    return {
      buyCount,
      sellCount,
      holdCount,
      total
    };
  };
  const consensus = calculateConsensus();
  const majoritySignal = consensus.buyCount > consensus.sellCount ? consensus.buyCount > consensus.total / 2 ? "STRONG BUY" : "BUY" : consensus.sellCount > consensus.total / 2 ? "STRONG SELL" : "NEUTRAL";
  const totalCount = Object.keys(strategies.trend).length + Object.keys(strategies.momentum).length + Object.keys(strategies.volatility).length + Object.keys(strategies.volume).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg p-6 border border-gray-700 space-y-6", "data-matrix-id": "src/components/StrategyDashboard.tsx:89:4", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "89", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-6%20border%20border-gray-700%20space-y-6%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", "data-matrix-id": "src/components/StrategyDashboard.tsx:91:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "91", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-4%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold text-white", "data-matrix-id": "src/components/StrategyDashboard.tsx:92:8", "data-matrix-name": "h2", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "92", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "h2", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-bold%20text-white%22%7D", children: [
        "Strategy Dashboard (",
        totalCount,
        " Strategies)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center space-x-4", "data-matrix-id": "src/components/StrategyDashboard.tsx:93:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "93", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:94:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "94", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
        "Consensus: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold ${majoritySignal.includes("BUY") ? "text-green-400" : majoritySignal.includes("SELL") ? "text-red-400" : "text-yellow-400"}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:95:23", "data-matrix-name": "span", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "95", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: majoritySignal })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-4 mb-6", "data-matrix-id": "src/components/StrategyDashboard.tsx:104:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "104", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-4%20gap-4%20mb-6%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700/50 rounded p-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:105:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "105", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%2F50%20rounded%20p-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:106:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "106", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "Total Strategies" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white", "data-matrix-id": "src/components/StrategyDashboard.tsx:107:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "107", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-white%22%7D", children: consensus.total })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-green-400/10 rounded p-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:109:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "109", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-green-400%2F10%20rounded%20p-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:110:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "110", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "Buy Signals" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-green-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:111:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "111", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-green-400%22%7D", children: consensus.buyCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:112:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "112", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: [
          (consensus.buyCount / consensus.total * 100).toFixed(1),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-red-400/10 rounded p-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:114:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "114", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-red-400%2F10%20rounded%20p-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:115:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "115", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "Sell Signals" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-red-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:116:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "116", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-red-400%22%7D", children: consensus.sellCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:117:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "117", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: [
          (consensus.sellCount / consensus.total * 100).toFixed(1),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-yellow-400/10 rounded p-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:119:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "119", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-yellow-400%2F10%20rounded%20p-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:120:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "120", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "Hold Signals" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-yellow-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:121:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "121", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-yellow-400%22%7D", children: consensus.holdCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/StrategyDashboard.tsx:122:10", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "122", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: [
          (consensus.holdCount / consensus.total * 100).toFixed(1),
          "%"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/StrategyDashboard.tsx:127:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "127", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-blue-400 mb-3 flex items-center", "data-matrix-id": "src/components/StrategyDashboard.tsx:128:8", "data-matrix-name": "h3", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "128", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-blue-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-blue-400 rounded-full mr-2", "data-matrix-id": "src/components/StrategyDashboard.tsx:129:10", "data-matrix-name": "span", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "129", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-blue-400%20rounded-full%20mr-2%22%7D" }),
        STRATEGY_CATEGORIES.trend.name,
        " (",
        Object.keys(strategies.trend).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:132:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "132", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-5%20gap-3%22%7D", children: Object.entries(STRATEGY_CATEGORIES.trend.strategies).map(([key, label]) => {
        const signals = strategies.trend[key];
        const signal = getLatestSignal(signals);
        const signalText = getSignalText$1(signal);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded p-3 ${getSignalBg(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:139:14", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "139", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:140:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "140", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-bold ${getSignalColor2(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:141:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "141", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: signalText })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/StrategyDashboard.tsx:149:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "149", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-purple-400 mb-3 flex items-center", "data-matrix-id": "src/components/StrategyDashboard.tsx:150:8", "data-matrix-name": "h3", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "150", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-purple-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-purple-400 rounded-full mr-2", "data-matrix-id": "src/components/StrategyDashboard.tsx:151:10", "data-matrix-name": "span", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "151", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-purple-400%20rounded-full%20mr-2%22%7D" }),
        STRATEGY_CATEGORIES.momentum.name,
        " (",
        Object.keys(strategies.momentum).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:154:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "154", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-5%20gap-3%22%7D", children: Object.entries(STRATEGY_CATEGORIES.momentum.strategies).map(([key, label]) => {
        const signals = strategies.momentum[key];
        const signal = getLatestSignal(signals);
        const signalText = getSignalText$1(signal);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded p-3 ${getSignalBg(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:161:14", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "161", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:162:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "162", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-bold ${getSignalColor2(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:163:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "163", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: signalText })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/StrategyDashboard.tsx:171:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "171", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-yellow-400 mb-3 flex items-center", "data-matrix-id": "src/components/StrategyDashboard.tsx:172:8", "data-matrix-name": "h3", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "172", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-yellow-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-yellow-400 rounded-full mr-2", "data-matrix-id": "src/components/StrategyDashboard.tsx:173:10", "data-matrix-name": "span", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "173", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-yellow-400%20rounded-full%20mr-2%22%7D" }),
        STRATEGY_CATEGORIES.volatility.name,
        " (",
        Object.keys(strategies.volatility).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:176:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "176", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-5%20gap-3%22%7D", children: Object.entries(STRATEGY_CATEGORIES.volatility.strategies).map(([key, label]) => {
        const signals = strategies.volatility[key];
        const signal = getLatestSignal(signals);
        const signalText = getSignalText$1(signal);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded p-3 ${getSignalBg(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:183:14", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "183", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:184:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "184", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-bold ${getSignalColor2(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:185:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "185", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: signalText })
        ] }, key);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/StrategyDashboard.tsx:193:6", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "193", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-green-400 mb-3 flex items-center", "data-matrix-id": "src/components/StrategyDashboard.tsx:194:8", "data-matrix-name": "h3", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "194", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-green-400%20mb-3%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 bg-green-400 rounded-full mr-2", "data-matrix-id": "src/components/StrategyDashboard.tsx:195:10", "data-matrix-name": "span", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "195", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20bg-green-400%20rounded-full%20mr-2%22%7D" }),
        STRATEGY_CATEGORIES.volume.name,
        " (",
        Object.keys(strategies.volume).length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3", "data-matrix-id": "src/components/StrategyDashboard.tsx:198:8", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "198", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20md%3Agrid-cols-3%20lg%3Agrid-cols-5%20gap-3%22%7D", children: Object.entries(STRATEGY_CATEGORIES.volume.strategies).map(([key, label]) => {
        const signals = strategies.volume[key];
        const signal = getLatestSignal(signals);
        const signalText = getSignalText$1(signal);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded p-3 ${getSignalBg(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:205:14", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "205", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/StrategyDashboard.tsx:206:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "206", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-sm font-bold ${getSignalColor2(signal)}`, "data-matrix-id": "src/components/StrategyDashboard.tsx:207:16", "data-matrix-name": "div", "data-component-path": "src/components/StrategyDashboard.tsx", "data-component-line": "207", "data-component-file": "StrategyDashboard.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: signalText })
        ] }, key);
      }) })
    ] })
  ] });
}
const EnhancedSignalDisplay = ({
  symbol,
  timeframe,
  results,
  tradingData
}) => {
  const [riskRewardRatio, setRiskRewardRatio] = reactExports.useState(2.5);
  const [positionSize, setPositionSize] = reactExports.useState("moderate");
  const [tradingLevels, setTradingLevels] = reactExports.useState(null);
  const [notificationSettings, setNotificationSettings] = reactExports.useState(getNotificationSettings());
  const [signalTaken, setSignalTaken] = reactExports.useState(false);
  const {
    currentSignal,
    currentPrice,
    priceChange,
    priceChangePercent,
    rsi,
    macd,
    rsiSignals,
    macdSignals
  } = results;
  reactExports.useEffect(() => {
    try {
      const confidence = results.currentSignal.confidence;
      let atrCalculationData = null;
      if (tradingData && tradingData.highs && tradingData.lows && tradingData.closings) {
        try {
          const highs = tradingData.highs.filter((h2) => typeof h2 === "number" && h2 > 0);
          const lows = tradingData.lows.filter((l2) => typeof l2 === "number" && l2 > 0);
          const closes = tradingData.closings.filter((c) => typeof c === "number" && c > 0);
          if (highs.length >= 2 && lows.length >= 2 && closes.length >= 2) {
            atrCalculationData = {
              high: highs[highs.length - 1],
              low: lows[lows.length - 1],
              closes
            };
          }
        } catch (error) {
          console.warn("Error processing trading data for ATR:", error);
        }
      }
      if (!atrCalculationData) {
        atrCalculationData = {
          high: currentPrice * 1.02,
          // 2% above current price
          low: currentPrice * 0.98,
          // 2% below current price
          closes: [currentPrice]
          // Single price point
        };
      }
      const levels = calculateTimeframeOptimizedLevels(
        currentPrice,
        atrCalculationData.high ? [atrCalculationData.high] : [currentPrice * 1.02],
        atrCalculationData.low ? [atrCalculationData.low] : [currentPrice * 0.98],
        atrCalculationData.closes,
        timeframe,
        // Pass the actual timeframe
        currentSignal.signal,
        // Pass signal direction: -1=SELL, 1=BUY, 0=HOLD
        confidence,
        // Pass the calculated confidence
        riskRewardRatio
        // Pass the user's selected R:R ratio
      );
      const actualRiskAmount = Math.abs(currentPrice - levels.stopLoss);
      const actualRewardAmount = Math.abs(levels.target - currentPrice);
      const actualRiskRewardRatio = actualRewardAmount / actualRiskAmount;
      const calculatedRR = Math.max(1.5, Math.min(3, actualRiskRewardRatio));
      setTradingLevels({
        entryPrice: currentPrice,
        stopLoss: levels.stopLoss,
        target: levels.target,
        riskRewardRatio,
        // Use user's selected R:R
        positionSize,
        atr: levels.atr,
        riskAmount: actualRiskAmount,
        rewardAmount: actualRewardAmount,
        confidence,
        id: generateSignalId(),
        // Add current P&L calculation for active signals
        currentPL: calculateCurrentProfitLoss(currentPrice, currentPrice, currentSignal.signal),
        actualRiskRewardRatio: calculatedRR
        // Store actual calculated R:R for display
      });
    } catch (error) {
      console.error("Error calculating trading levels:", error);
      setTradingLevels({
        entryPrice: currentPrice,
        stopLoss: currentPrice * 0.95,
        target: currentPrice * 1.05,
        riskRewardRatio: 1,
        positionSize: "moderate",
        atr: currentPrice * 0.02,
        riskAmount: currentPrice * 0.05,
        rewardAmount: currentPrice * 0.05,
        confidence: 50,
        id: generateSignalId(),
        currentPL: 0,
        actualRiskRewardRatio: 1
      });
    }
  }, [currentPrice, rsi, macd, rsiSignals, macdSignals, riskRewardRatio, positionSize, tradingData, timeframe]);
  const calculateCurrentProfitLoss = (entryPrice, currentPrice2, signal) => {
    if (signal === 1) {
      return currentPrice2 - entryPrice;
    } else if (signal === -1) {
      return entryPrice - currentPrice2;
    }
    return 0;
  };
  reactExports.useEffect(() => {
    const initNotifications = async () => {
      if (notificationSettings.browserNotifications) {
        await requestNotificationPermission();
      }
    };
    initNotifications();
  }, []);
  reactExports.useEffect(() => {
    setSignalTaken(false);
  }, [currentSignal.signal, symbol, timeframe]);
  reactExports.useEffect(() => {
    hotkeyManager.registerHotkey("t", () => {
      if (tradingLevels && currentSignal.signal !== 0 && !signalTaken) {
        handleSignalAction("taken");
      }
    });
    hotkeyManager.registerHotkey("i", () => {
      if (tradingLevels && currentSignal.signal !== 0 && !signalTaken) {
        handleSignalAction("ignored");
      }
    });
    return () => {
      hotkeyManager.cleanup();
    };
  }, [tradingLevels, currentSignal.signal, signalTaken]);
  const getSignalIcon = (signal) => {
    if (signal === 1) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-6 h-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:198:29", "data-matrix-name": "TrendingUp", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "198", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "TrendingUp", "data-component-content": "%7B%22className%22%3A%22w-6%20h-6%22%7D" });
    if (signal === -1) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-6 h-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:199:30", "data-matrix-name": "TrendingDown", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "199", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "TrendingDown", "data-component-content": "%7B%22className%22%3A%22w-6%20h-6%22%7D" });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-6 h-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:200:11", "data-matrix-name": "Minus", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "200", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "Minus", "data-component-content": "%7B%22className%22%3A%22w-6%20h-6%22%7D" });
  };
  const getSignalBorder = (signal) => {
    if (signal === 1) return "border-green-400";
    if (signal === -1) return "border-red-400";
    return "border-yellow-400";
  };
  const handleSignalAction = (action) => {
    if (!tradingLevels || currentSignal.signal === 0) return;
    if (action === "taken") {
      const signalCheckData = {
        symbol,
        timeframe,
        signal: currentSignal.signal,
        entryPrice: currentPrice
      };
      if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
        showBrowserNotification("Duplicate Prevention", "This signal is already being created, please wait");
        return;
      }
      const signalId = professionalSignalManager.addSignal({
        symbol,
        timeframe,
        signal: currentSignal.signal,
        signalText: currentSignal.signalText,
        confidence: tradingLevels.confidence,
        entryPrice: currentPrice,
        target: tradingLevels.target,
        stopLoss: tradingLevels.stopLoss,
        riskRewardRatio,
        strategy: "Combined Enhanced"
      });
      if (signalId) {
        setSignalTaken(true);
        showBrowserNotification("Signal Saved", `${currentSignal.signalText} signal saved to monitoring system`);
        playSignalAlert(currentSignal.signal === 1 ? "buy" : "sell", true);
      } else {
        showBrowserNotification("Error", "Failed to create signal. Please try again.");
      }
    } else {
      const message = "Signal marked as ignored";
      showBrowserNotification("Signal Action", message);
    }
  };
  const handleRefresh = () => {
    window.location.reload();
  };
  if (!tradingLevels) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:269:6", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "269", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-6%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center h-32", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:270:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "270", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-center%20h-32%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:271:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "271", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22animate-spin%20rounded-full%20h-8%20w-8%20border-b-2%20border-blue-400%22%7D" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-3 text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:272:10", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "272", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22ml-3%20text-gray-400%22%7D", children: "Calculating trading levels..." })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 overflow-hidden", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:279:4", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "279", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20overflow-hidden%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-gray-750 border-b border-gray-700", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:281:6", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "281", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20py-4%20bg-gray-750%20border-b%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:282:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "282", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-white", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:283:10", "data-matrix-name": "h2", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "283", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "h2", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-semibold%20text-white%22%7D", children: "Trading Signal & Levels" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:284:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "284", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:285:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "285", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
          symbol,
          " • ",
          timeframe.toUpperCase()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleRefresh, className: "text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:288:12", "data-matrix-name": "button", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "288", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22text-xs%20bg-blue-600%20hover%3Abg-blue-700%20text-white%20px-3%20py-1%20rounded%20transition-colors%22%7D", children: "Refresh" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:298:6", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "298", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-6%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:299:8", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "299", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-1%20lg%3Agrid-cols-4%20gap-6%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:301:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "301", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22lg%3Acol-span-2%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `bg-gray-700 rounded-lg border-2 ${getSignalBorder(currentSignal.signal)} p-6`, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:302:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "302", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:303:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "303", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-4%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:304:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "304", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: getSignalColor(currentSignal.signal), "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:305:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "305", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BCallExpression%5D%22%7D", children: getSignalIcon(currentSignal.signal) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:308:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "308", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-white", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:309:20", "data-matrix-name": "h3", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "309", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-white%22%7D", children: currentSignal.signalText }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:312:20", "data-matrix-name": "p", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "312", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Enhanced Confidence Signal" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:317:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "317", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-right%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:318:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "318", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Confidence" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-2xl font-bold text-white", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:319:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "319", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-white%22%7D", children: [
                tradingLevels.confidence.toFixed(1),
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-xs font-medium ${tradingLevels.confidence >= 75 ? "text-green-400" : tradingLevels.confidence >= 60 ? "text-yellow-400" : "text-red-400"}`, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:322:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "322", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: tradingLevels.confidence >= 75 ? "HIGH" : tradingLevels.confidence >= 60 ? "MEDIUM" : "LOW" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-gray-600 rounded-full h-3 mb-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:333:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "333", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-full%20bg-gray-600%20rounded-full%20h-3%20mb-4%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-3 rounded-full transition-all duration-500 ${currentSignal.signal === 1 ? "bg-green-400" : currentSignal.signal === -1 ? "bg-red-400" : "bg-yellow-400"}`, style: {
            width: `${tradingLevels.confidence}%`
          }, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:334:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "334", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%2C%22style%22%3A%7B%22width%22%3A%22%5BTemplateLiteral%5D%22%7D%7D" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4 mt-6", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:344:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "344", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-3%20gap-4%20mt-6%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-600 rounded p-3 text-center", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:345:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "345", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-600%20rounded%20p-3%20text-center%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:346:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "346", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mb-1%22%7D", children: "ENTRY" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-white", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:347:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "347", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-white%22%7D", children: formatPrice(currentPrice) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-green-900/50 rounded p-3 text-center border border-green-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:351:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "351", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-green-900%2F50%20rounded%20p-3%20text-center%20border%20border-green-400%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-400 mb-1", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:352:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "352", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-green-400%20mb-1%22%7D", children: "TARGET" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-green-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:353:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "353", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-green-400%22%7D", children: formatPrice(tradingLevels.target) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-red-900/50 rounded p-3 text-center border border-red-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:357:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "357", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-red-900%2F50%20rounded%20p-3%20text-center%20border%20border-red-400%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-400 mb-1", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:358:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "358", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-red-400%20mb-1%22%7D", children: "STOP LOSS" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-red-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:359:18", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "359", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-red-400%22%7D", children: formatPrice(tradingLevels.stopLoss) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 text-center", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:366:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "366", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-4%20text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400 mb-1", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:367:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "367", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%20mb-1%22%7D", children: "Risk-Reward Ratio" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xl font-bold text-blue-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:368:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "368", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-bold%20text-blue-400%22%7D", children: [
              "1:",
              (tradingLevels.actualRiskRewardRatio || tradingLevels.riskRewardRatio).toFixed(1)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-500 mt-1", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:371:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "371", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%20mt-1%22%7D", children: [
              "(Selected: 1:",
              riskRewardRatio,
              ")"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-2 gap-3", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:378:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "378", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-4%20grid%20grid-cols-2%20gap-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleSignalAction("taken"), disabled: currentSignal.signal === 0 || signalTaken, className: "flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg transition-colors", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:379:14", "data-matrix-name": "button", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "379", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22disabled%22%3A%22%5BLogicalExpression%5D%22%2C%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-green-600%20hover%3Abg-green-700%20disabled%3Abg-gray-600%20disabled%3Acursor-not-allowed%20text-white%20px-4%20py-3%20rounded-lg%20transition-colors%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-4 h-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:384:16", "data-matrix-name": "Target", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "384", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "Target", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:385:16", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "385", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-medium%22%7D", children: signalTaken ? "Trade Taken" : "Take Trade (T)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleSignalAction("ignored"), disabled: currentSignal.signal === 0 || signalTaken, className: "flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg transition-colors", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:387:14", "data-matrix-name": "button", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "387", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22disabled%22%3A%22%5BLogicalExpression%5D%22%2C%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-gray-600%20hover%3Abg-gray-700%20disabled%3Abg-gray-600%20disabled%3Acursor-not-allowed%20text-white%20px-4%20py-3%20rounded-lg%20transition-colors%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:392:16", "data-matrix-name": "Shield", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "392", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "Shield", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:393:16", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "393", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-medium%22%7D", children: "Ignore (I)" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:399:10", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "399", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22lg%3Acol-span-2%20space-y-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:401:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "401", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-lg font-semibold text-white mb-3 flex items-center", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:402:14", "data-matrix-name": "h4", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "402", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-3%20flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-5 h-5 mr-2", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:403:16", "data-matrix-name": "Calculator", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "403", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "Calculator", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20mr-2%22%7D" }),
            "Position Settings"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:407:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "407", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-4%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:409:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "409", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-300 mb-2", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:410:18", "data-matrix-name": "label", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "410", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22block%20text-sm%20font-medium%20text-gray-300%20mb-2%22%7D", children: "Risk-Reward Ratio" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: riskRewardRatio, onChange: (e2) => setRiskRewardRatio(Number(e2.target.value)), className: "w-full bg-gray-600 border border-gray-500 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:413:18", "data-matrix-name": "select", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "413", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22w-full%20bg-gray-600%20border%20border-gray-500%20text-white%20px-3%20py-2%20rounded%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%22%7D", children: getRiskRewardOptions().map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option.value, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:419:22", "data-matrix-name": "option", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "419", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22%5BMemberExpression%5D%22%7D", children: option.label }, option.value)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:427:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "427", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-300 mb-2", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:428:18", "data-matrix-name": "label", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "428", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22block%20text-sm%20font-medium%20text-gray-300%20mb-2%22%7D", children: "Position Size" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: positionSize, onChange: (e2) => setPositionSize(e2.target.value), className: "w-full bg-gray-600 border border-gray-500 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:431:18", "data-matrix-name": "select", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "431", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22w-full%20bg-gray-600%20border%20border-gray-500%20text-white%20px-3%20py-2%20rounded%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%22%7D", children: getPositionSizeOptions().map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: option.value, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:437:22", "data-matrix-name": "option", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "437", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22%5BMemberExpression%5D%22%7D", children: [
                option.label,
                " - ",
                option.description
              ] }, option.value)) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:447:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "447", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-white mb-3", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:448:14", "data-matrix-name": "h4", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "448", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-3%22%7D", children: "Trade Calculations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:450:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "450", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%20text-sm%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:451:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "451", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:452:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "452", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "ATR (14):" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:453:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "453", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: tradingLevels.atr.toFixed(4) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:457:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "457", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:458:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "458", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Risk Amount:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-400 font-mono", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:459:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "459", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-red-400%20font-mono%22%7D", children: formatPrice(tradingLevels.riskAmount) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:463:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "463", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:464:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "464", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Reward Amount:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 font-mono", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:465:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "465", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-green-400%20font-mono%22%7D", children: formatPrice(tradingLevels.rewardAmount) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:470:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "470", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:471:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "471", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Current P&L:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold ${(tradingLevels.currentPL || 0) >= 0 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:472:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "472", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: tradingLevels.currentPL !== void 0 ? `${tradingLevels.currentPL >= 0 ? "+" : ""}${formatPrice(tradingLevels.currentPL)}` : "--" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-2 border-t border-gray-600", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:481:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "481", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20pt-2%20border-t%20border-gray-600%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:482:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "482", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Potential Profit:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 font-bold", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:483:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "483", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-green-400%20font-bold%22%7D", children: formatPrice(tradingLevels.rewardAmount - tradingLevels.riskAmount) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:491:12", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "491", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-white mb-3", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:492:14", "data-matrix-name": "h4", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "492", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-3%22%7D", children: "Current Market" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:494:14", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "494", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:495:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "495", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:496:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "496", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Current Price:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono text-lg", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:497:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "497", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%20text-lg%22%7D", children: formatPrice(currentPrice) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:501:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "501", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:502:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "502", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "24h Change:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-mono ${priceChangePercent >= 0 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:503:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "503", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
                priceChangePercent >= 0 ? "+" : "",
                formatPrice(priceChange),
                "(",
                formatPercent(priceChangePercent),
                ")"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:510:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "510", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:511:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "511", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "To Target:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-mono ${currentSignal.signal === 1 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:512:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "512", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
                ((tradingLevels.target - currentPrice) / currentPrice * 100).toFixed(2),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:518:16", "data-matrix-name": "div", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "518", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:519:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "519", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "To Stop:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-red-400 font-mono", "data-matrix-id": "src/components/EnhancedSignalDisplay.tsx:520:18", "data-matrix-name": "span", "data-component-path": "src/components/EnhancedSignalDisplay.tsx", "data-component-line": "520", "data-component-file": "EnhancedSignalDisplay.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-red-400%20font-mono%22%7D", children: [
                ((currentPrice - tradingLevels.stopLoss) / currentPrice * 100).toFixed(2),
                "%"
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) })
  ] });
};
const SignalHistoryComponent = ({
  symbol,
  timeframe,
  onSignalUpdate
}) => {
  const [history, setHistory] = reactExports.useState([]);
  const [stats, setStats] = reactExports.useState(null);
  const [filter, setFilter] = reactExports.useState("all");
  const [showStats, setShowStats] = reactExports.useState(true);
  reactExports.useEffect(() => {
    loadHistory();
  }, [symbol, timeframe]);
  const loadHistory = () => {
    const signalHistory = getSignalHistory();
    let filteredHistory = signalHistory;
    if (symbol) {
      filteredHistory = filteredHistory.filter((entry) => entry.symbol === symbol);
    }
    if (timeframe) {
      filteredHistory = filteredHistory.filter((entry) => entry.timeframe === timeframe);
    }
    if (filter === "taken") {
      filteredHistory = filteredHistory.filter((entry) => entry.action === "taken");
    } else if (filter === "pending") {
      filteredHistory = filteredHistory.filter((entry) => !entry.action || entry.action === "ignored");
    } else if (filter === "completed") {
      filteredHistory = filteredHistory.filter((entry) => entry.outcome !== "pending");
    }
    setHistory(filteredHistory);
    setStats(calculatePerformanceStats(signalHistory, symbol, timeframe));
  };
  reactExports.useEffect(() => {
    loadHistory();
  }, [filter, symbol, timeframe]);
  const handleActionUpdate = (signalId, action) => {
    updateSignalAction(signalId, action);
    loadHistory();
    onSignalUpdate?.();
  };
  const handleOutcomeUpdate = (signalId, outcome) => {
    const signal = history.find((h2) => h2.id === signalId);
    if (!signal) return;
    let profitLoss = 0;
    if (signal.signal === 1) {
      if (outcome === "won") {
        profitLoss = signal.target - signal.entryPrice;
      } else {
        profitLoss = signal.entryPrice - signal.stopLoss;
      }
    } else if (signal.signal === -1) {
      if (outcome === "won") {
        profitLoss = signal.entryPrice - signal.target;
      } else {
        profitLoss = signal.stopLoss - signal.entryPrice;
      }
    }
    updateSignalOutcome(signalId, outcome, profitLoss);
    loadHistory();
    onSignalUpdate?.();
  };
  const getSignalIcon = (signal) => {
    if (signal === 1) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:97:29", "data-matrix-name": "TrendingUp", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "97", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "TrendingUp", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" });
    if (signal === -1) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-4 h-4", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:98:30", "data-matrix-name": "TrendingDown", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "98", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "TrendingDown", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:99:11", "data-matrix-name": "Minus", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "99", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "Minus", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" });
  };
  const getOutcomeIcon = (outcome) => {
    switch (outcome) {
      case "won":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-green-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:105:15", "data-matrix-name": "CheckCircle", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "105", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "CheckCircle", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-green-400%22%7D" });
      case "lost":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 text-red-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:107:15", "data-matrix-name": "XCircle", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "107", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "XCircle", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-red-400%22%7D" });
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-4 h-4 text-yellow-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:109:15", "data-matrix-name": "Pause", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "109", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "Pause", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20text-yellow-400%22%7D" });
    }
  };
  const getSignalColor2 = (signal) => {
    if (signal === 1) return "text-green-400";
    if (signal === -1) return "text-red-400";
    return "text-yellow-400";
  };
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };
  const getProfitLossColor = (profitLoss) => {
    if (profitLoss > 0) return "text-green-400";
    if (profitLoss < 0) return "text-red-400";
    return "text-gray-400";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 overflow-hidden", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:135:4", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "135", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20overflow-hidden%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-gray-750 border-b border-gray-700", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:136:6", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "136", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20py-4%20bg-gray-750%20border-b%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:137:8", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "137", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white flex items-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:138:10", "data-matrix-name": "h3", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "138", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 mr-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:139:12", "data-matrix-name": "Clock", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "139", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "Clock", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20mr-2%22%7D" }),
        "Signal History & Performance"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:142:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "142", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: filter, onChange: (e2) => setFilter(e2.target.value), className: "bg-gray-600 border border-gray-500 text-white px-3 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:143:12", "data-matrix-name": "select", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "143", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22bg-gray-600%20border%20border-gray-500%20text-white%20px-3%20py-1%20rounded%20text-sm%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:148:14", "data-matrix-name": "option", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "148", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22all%22%7D", children: "All Signals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "taken", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:149:14", "data-matrix-name": "option", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "149", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22taken%22%7D", children: "Taken" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "pending", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:150:14", "data-matrix-name": "option", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "150", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22pending%22%7D", children: "Pending" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "completed", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:151:14", "data-matrix-name": "option", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "151", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22completed%22%7D", children: "Completed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowStats(!showStats), className: `text-xs px-3 py-1 rounded transition-colors ${showStats ? "bg-blue-600 text-white" : "bg-gray-600 text-gray-300"}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:153:12", "data-matrix-name": "button", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "153", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: "Stats" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:165:6", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "165", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-6%22%7D", children: [
      showStats && stats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:168:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "168", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mb-6%20bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-lg font-semibold text-white mb-4 flex items-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:169:12", "data-matrix-name": "h4", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "169", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-4%20flex%20items-center%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BarChart3, { className: "w-5 h-5 mr-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:170:14", "data-matrix-name": "BarChart3", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "170", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "BarChart3", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20mr-2%22%7D" }),
          "Performance Statistics"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:174:12", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "174", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20lg%3Agrid-cols-4%20gap-4%20text-sm%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:175:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "175", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:176:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "176", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Total Signals" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:177:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "177", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-white%22%7D", children: stats.totalSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:179:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "179", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:180:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "180", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Taken" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-blue-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:181:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "181", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-blue-400%22%7D", children: stats.takenSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:183:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "183", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:184:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "184", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Completed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:185:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "185", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-white%22%7D", children: stats.completedSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:187:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "187", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:188:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "188", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Win Rate" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `text-2xl font-bold ${stats.winRate >= 60 ? "text-green-400" : stats.winRate >= 40 ? "text-yellow-400" : "text-red-400"}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:189:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "189", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
              stats.winRate.toFixed(1),
              "%"
            ] })
          ] })
        ] }),
        stats.completedSignals > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-5 gap-4 mt-4 text-xs", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:199:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "199", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20lg%3Agrid-cols-5%20gap-4%20mt-4%20text-xs%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:200:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "200", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:201:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "201", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Won" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-green-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:202:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "202", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-green-400%22%7D", children: stats.wonSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:204:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "204", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:205:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "205", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Lost" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-red-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:206:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "206", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-red-400%22%7D", children: stats.lostSignals })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:208:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "208", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:209:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "209", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Avg P&L" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-lg font-bold ${getProfitLossColor(stats.averageProfit)}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:210:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "210", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: formatPrice(stats.averageProfit) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:214:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "214", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:215:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "215", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Total P&L" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-lg font-bold ${getProfitLossColor(stats.totalProfit)}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:216:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "216", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: formatPrice(stats.totalProfit) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:220:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "220", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:221:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "221", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Best Trade" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-lg font-bold ${getProfitLossColor(stats.bestTrade)}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:222:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "222", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: formatPrice(stats.bestTrade) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center space-x-6 mb-6 text-xs", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:232:8", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "232", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-center%20space-x-6%20mb-6%20text-xs%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:233:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "233", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-green-400 rounded", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:234:12", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "234", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-2%20h-2%20bg-green-400%20rounded%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:235:12", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "235", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "BUY Signal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:237:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "237", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 bg-red-400 rounded", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:238:12", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "238", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-2%20h-2%20bg-red-400%20rounded%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:239:12", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "239", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "SELL Signal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:241:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "241", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 text-green-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:242:12", "data-matrix-name": "CheckCircle", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "242", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "CheckCircle", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20text-green-400%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:243:12", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "243", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Won Trade" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:245:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "245", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3 text-red-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:246:12", "data-matrix-name": "XCircle", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "246", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "XCircle", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20text-red-400%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:247:12", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "247", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Lost Trade" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-1", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:249:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "249", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-3 h-3 text-yellow-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:250:12", "data-matrix-name": "Pause", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "250", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "Pause", "data-component-content": "%7B%22className%22%3A%22w-3%20h-3%20text-yellow-400%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:251:12", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "251", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Pending" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:256:8", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "256", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-gray-400 py-8", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:258:12", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "258", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%20text-gray-400%20py-8%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-12 h-12 mx-auto mb-3 opacity-50", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:259:14", "data-matrix-name": "Clock", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "259", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "Clock", "data-component-content": "%7B%22className%22%3A%22w-12%20h-12%20mx-auto%20mb-3%20opacity-50%22%7D" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-matrix-id": "src/components/SignalHistoryComponent.tsx:260:14", "data-matrix-name": "p", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "260", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "p", children: "No signal history found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:261:14", "data-matrix-name": "p", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "261", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%22%7D", children: "Take or ignore some signals to see them here" })
      ] }) : history.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border rounded-lg p-4 transition-all duration-200 hover:bg-gray-750 ${entry.outcome === "won" ? "border-green-400/30 bg-green-400/5" : entry.outcome === "lost" ? "border-red-400/30 bg-red-400/5" : entry.action === "taken" ? "border-blue-400/30 bg-blue-400/5" : "border-gray-600 bg-gray-700/50"}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:265:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "265", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:274:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "274", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:275:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "275", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: getSignalColor2(entry.signal), "data-matrix-id": "src/components/SignalHistoryComponent.tsx:276:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "276", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BCallExpression%5D%22%7D", children: getSignalIcon(entry.signal) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/SignalHistoryComponent.tsx:279:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "279", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:280:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "280", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${getSignalColor2(entry.signal)}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:281:24", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "281", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: entry.signalText }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:284:24", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "284", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: formatTime(entry.timestamp) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-gray-500", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:287:24", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "287", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%22%7D", children: [
                  entry.symbol,
                  " • ",
                  entry.timeframe.toUpperCase()
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:291:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "291", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
                "Confidence: ",
                entry.confidence.toFixed(1),
                "% • ",
                entry.strategy
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:297:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "297", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
            getOutcomeIcon(entry.outcome),
            entry.action && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs px-2 py-1 rounded ${entry.action === "taken" ? "bg-blue-900 text-blue-400" : "bg-gray-600 text-gray-300"}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:300:22", "data-matrix-name": "span", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "300", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: entry.action.toUpperCase() })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-6 gap-3 text-xs", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:309:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "309", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20lg%3Agrid-cols-6%20gap-3%20text-xs%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded p-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:310:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "310", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded%20p-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:311:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "311", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Entry" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-mono", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:312:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "312", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: formatPrice(entry.entryPrice) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-green-900/50 border border-green-400 rounded p-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:314:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "314", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-green-900%2F50%20border%20border-green-400%20rounded%20p-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-green-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:315:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "315", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-green-400%22%7D", children: "Target" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-green-400 font-mono", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:316:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "316", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-green-400%20font-mono%22%7D", children: formatPrice(entry.target) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-red-900/50 border border-red-400 rounded p-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:318:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "318", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-red-900%2F50%20border%20border-red-400%20rounded%20p-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:319:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "319", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-red-400%22%7D", children: "Stop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-400 font-mono", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:320:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "320", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-red-400%20font-mono%22%7D", children: formatPrice(entry.stopLoss) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded p-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:322:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "322", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded%20p-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:323:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "323", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "R:R" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-white font-mono", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:324:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "324", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: [
              "1:",
              entry.riskRewardRatio
            ] })
          ] }),
          entry.profitLoss !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded p-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:327:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "327", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded%20p-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:328:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "328", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "P&L" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `font-mono ${getProfitLossColor(entry.profitLoss)}`, "data-matrix-id": "src/components/SignalHistoryComponent.tsx:329:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "329", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: formatPrice(entry.profitLoss) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded p-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:334:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "334", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded%20p-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:335:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "335", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-mono", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:336:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "336", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: new Date(entry.timestamp).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit"
            }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:346:16", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "346", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mt-3%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex space-x-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:347:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "347", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20space-x-2%22%7D", children: !entry.action && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleActionUpdate(entry.id, "taken"), className: "text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:350:24", "data-matrix-name": "button", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "350", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-xs%20bg-green-600%20hover%3Abg-green-700%20text-white%20px-3%20py-1%20rounded%20transition-colors%22%7D", children: "Take Signal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleActionUpdate(entry.id, "ignored"), className: "text-xs bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded transition-colors", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:356:24", "data-matrix-name": "button", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "356", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-xs%20bg-gray-600%20hover%3Abg-gray-700%20text-white%20px-3%20py-1%20rounded%20transition-colors%22%7D", children: "Ignore" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex space-x-2", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:366:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "366", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20space-x-2%22%7D", children: entry.action === "taken" && entry.outcome === "pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleOutcomeUpdate(entry.id, "won"), className: "text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:369:24", "data-matrix-name": "button", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "369", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-xs%20bg-green-600%20hover%3Abg-green-700%20text-white%20px-3%20py-1%20rounded%20transition-colors%22%7D", children: "Mark Won" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleOutcomeUpdate(entry.id, "lost"), className: "text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition-colors", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:375:24", "data-matrix-name": "button", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "375", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-xs%20bg-red-600%20hover%3Abg-red-700%20text-white%20px-3%20py-1%20rounded%20transition-colors%22%7D", children: "Mark Lost" })
          ] }) })
        ] })
      ] }, entry.id)) }),
      history.length >= 20 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-center", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:392:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "392", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-6%20text-center%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter("all"), className: "text-sm bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors", "data-matrix-id": "src/components/SignalHistoryComponent.tsx:393:12", "data-matrix-name": "button", "data-component-path": "src/components/SignalHistoryComponent.tsx", "data-component-line": "393", "data-component-file": "SignalHistoryComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-sm%20bg-gray-700%20hover%3Abg-gray-600%20text-white%20px-4%20py-2%20rounded%20transition-colors%22%7D", children: "Load More Signals" }) })
    ] })
  ] });
};
const NotificationSettingsComponent = ({
  onClose,
  onSettingsChange
}) => {
  const [settings, setSettings] = reactExports.useState(getNotificationSettings());
  const [notificationPermission, setNotificationPermission] = reactExports.useState("default");
  const [testing, setTesting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if ("Notification" in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);
  const handleSettingChange = (key, value) => {
    const newSettings = {
      ...settings,
      [key]: value
    };
    setSettings(newSettings);
    saveNotificationSettings(newSettings);
    onSettingsChange(newSettings);
  };
  const handleRequestPermission = async () => {
    const permission = await requestNotificationPermission();
    setNotificationPermission(permission);
  };
  const handleTestAudio = async () => {
    setTesting(true);
    try {
      await testAudioAlerts();
    } catch (error) {
      console.error("Audio test failed:", error);
    } finally {
      setTimeout(() => setTesting(false), 3e3);
    }
  };
  const handleTestBuySignal = async () => {
    setTesting(true);
    try {
      await playSignalAlert("buy", true);
    } catch (error) {
      console.error("Buy signal test failed:", error);
    } finally {
      setTimeout(() => setTesting(false), 1e3);
    }
  };
  const handleTestSellSignal = async () => {
    setTesting(true);
    try {
      await playSignalAlert("sell", true);
    } catch (error) {
      console.error("Sell signal test failed:", error);
    } finally {
      setTimeout(() => setTesting(false), 1e3);
    }
  };
  const handleTestFullNotification = async () => {
    setTesting(true);
    try {
      testNotificationSystem();
    } catch (error) {
      console.error("Full notification test failed:", error);
    } finally {
      setTimeout(() => setTesting(false), 2e3);
    }
  };
  const getPermissionStatus = () => {
    switch (notificationPermission) {
      case "granted":
        return {
          text: "Granted",
          color: "text-green-400"
        };
      case "denied":
        return {
          text: "Denied",
          color: "text-red-400"
        };
      default:
        return {
          text: "Not Requested",
          color: "text-yellow-400"
        };
    }
  };
  const permissionStatus = getPermissionStatus();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:105:4", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "105", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22fixed%20inset-0%20bg-black%20bg-opacity-50%20flex%20items-center%20justify-center%20z-50%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:106:6", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "106", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20w-full%20max-w-2xl%20mx-4%20max-h-%5B90vh%5D%20overflow-y-auto%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 bg-gray-750 border-b border-gray-700 flex items-center justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:108:8", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "108", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20py-4%20bg-gray-750%20border-b%20border-gray-700%20flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-semibold text-white flex items-center", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:109:10", "data-matrix-name": "h2", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "109", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "h2", "data-component-content": "%7B%22className%22%3A%22text-xl%20font-semibold%20text-white%20flex%20items-center%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-6 h-6 mr-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:110:12", "data-matrix-name": "Bell", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "110", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "Bell", "data-component-content": "%7B%22className%22%3A%22w-6%20h-6%20mr-2%22%7D" }),
        "Notification Settings"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "text-gray-400 hover:text-white transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:113:10", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "113", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22text-gray-400%20hover%3Atext-white%20transition-colors%22%7D", children: "✕" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:121:8", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "121", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-6%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:123:10", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "123", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-6%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:125:12", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "125", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-white mb-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:126:14", "data-matrix-name": "h3", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "126", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-4%22%7D", children: "General Settings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:128:14", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "128", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-4%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:129:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "129", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:130:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "130", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-medium", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:131:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "131", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-medium%22%7D", children: "Enable Notifications" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:132:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "132", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Master switch for all notifications" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative inline-flex items-center cursor-pointer", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:134:18", "data-matrix-name": "label", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "134", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22relative%20inline-flex%20items-center%20cursor-pointer%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: settings.enabled, onChange: (e2) => handleSettingChange("enabled", e2.target.checked), className: "sr-only peer", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:135:20", "data-matrix-name": "input", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "135", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "input", "data-component-content": "%7B%22type%22%3A%22checkbox%22%2C%22checked%22%3A%22%5BMemberExpression%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22sr-only%20peer%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:141:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "141", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-11%20h-6%20bg-gray-600%20peer-focus%3Aoutline-none%20peer-focus%3Aring-4%20peer-focus%3Aring-blue-800%20rounded-full%20peer%20peer-checked%3Aafter%3Atranslate-x-full%20peer-checked%3Aafter%3Aborder-white%20after%3Acontent-%5B''%5D%20after%3Aabsolute%20after%3Atop-%5B2px%5D%20after%3Aleft-%5B2px%5D%20after%3Abg-white%20after%3Arounded-full%20after%3Ah-5%20after%3Aw-5%20after%3Atransition-all%20peer-checked%3Abg-blue-600%22%7D" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:145:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "145", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:146:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "146", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-medium", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:147:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "147", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-medium%22%7D", children: "Audio Alerts" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:148:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "148", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Play sound for new signals" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative inline-flex items-center cursor-pointer", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:150:18", "data-matrix-name": "label", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "150", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22relative%20inline-flex%20items-center%20cursor-pointer%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: settings.soundEnabled, onChange: (e2) => handleSettingChange("soundEnabled", e2.target.checked), className: "sr-only peer", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:151:20", "data-matrix-name": "input", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "151", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "input", "data-component-content": "%7B%22type%22%3A%22checkbox%22%2C%22checked%22%3A%22%5BMemberExpression%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22sr-only%20peer%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:157:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "157", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-11%20h-6%20bg-gray-600%20peer-focus%3Aoutline-none%20peer-focus%3Aring-4%20peer-focus%3Aring-blue-800%20rounded-full%20peer%20peer-checked%3Aafter%3Atranslate-x-full%20peer-checked%3Aafter%3Aborder-white%20after%3Acontent-%5B''%5D%20after%3Aabsolute%20after%3Atop-%5B2px%5D%20after%3Aleft-%5B2px%5D%20after%3Abg-white%20after%3Arounded-full%20after%3Ah-5%20after%3Aw-5%20after%3Atransition-all%20peer-checked%3Abg-blue-600%22%7D" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:161:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "161", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:162:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "162", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-medium", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:163:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "163", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-medium%22%7D", children: "Browser Notifications" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:164:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "164", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Show desktop notifications" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-500 mt-1", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:165:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "165", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%20mt-1%22%7D", children: [
                  "Status: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: permissionStatus.color, "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:166:30", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "166", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BMemberExpression%5D%22%7D", children: permissionStatus.text })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:169:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "169", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
                notificationPermission === "default" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleRequestPermission, className: "text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:171:22", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "171", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22text-xs%20bg-blue-600%20hover%3Abg-blue-700%20text-white%20px-3%20py-1%20rounded%20transition-colors%22%7D", children: "Request Permission" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative inline-flex items-center cursor-pointer", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:178:20", "data-matrix-name": "label", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "178", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22relative%20inline-flex%20items-center%20cursor-pointer%22%7D", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: settings.browserNotifications && notificationPermission === "granted", onChange: (e2) => handleSettingChange("browserNotifications", e2.target.checked), disabled: notificationPermission !== "granted", className: "sr-only peer", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:179:22", "data-matrix-name": "input", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "179", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "input", "data-component-content": "%7B%22type%22%3A%22checkbox%22%2C%22checked%22%3A%22%5BLogicalExpression%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22disabled%22%3A%22%5BBinaryExpression%5D%22%2C%22className%22%3A%22sr-only%20peer%22%7D" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-11 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all ${notificationPermission === "granted" ? "bg-gray-600 peer-focus:ring-4 peer-focus:ring-blue-800 peer-checked:bg-blue-600" : "bg-gray-700 opacity-50"}`, "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:186:22", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "186", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D" })
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:198:12", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "198", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-white mb-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:199:14", "data-matrix-name": "h3", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "199", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-4%22%7D", children: "Alert Filtering" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:201:14", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "201", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-4%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:202:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "202", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-300 mb-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:203:18", "data-matrix-name": "label", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "203", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22block%20text-sm%20font-medium%20text-gray-300%20mb-2%22%7D", children: "Signal Confidence Threshold" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:206:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "206", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", min: "0", max: "100", step: "5", value: settings.confidenceThreshold, onChange: (e2) => handleSettingChange("confidenceThreshold", Number(e2.target.value)), className: "flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:207:20", "data-matrix-name": "input", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "207", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "input", "data-component-content": "%7B%22type%22%3A%22range%22%2C%22min%22%3A%220%22%2C%22max%22%3A%22100%22%2C%22step%22%3A%225%22%2C%22value%22%3A%22%5BMemberExpression%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22flex-1%20h-2%20bg-gray-600%20rounded-lg%20appearance-none%20cursor-pointer%20slider%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-mono text-sm min-w-[3rem]", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:216:20", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "216", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%20text-sm%20min-w-%5B3rem%5D%22%7D", children: [
                  settings.confidenceThreshold,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mt-1", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:220:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "220", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mt-1%22%7D", children: "Only show notifications for signals above this confidence level" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:225:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "225", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-300 mb-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:226:18", "data-matrix-name": "label", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "226", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22block%20text-sm%20font-medium%20text-gray-300%20mb-2%22%7D", children: "Alert Filter" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: settings.alertFilter, onChange: (e2) => handleSettingChange("alertFilter", e2.target.value), className: "w-full bg-gray-600 border border-gray-500 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:229:18", "data-matrix-name": "select", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "229", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BMemberExpression%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22w-full%20bg-gray-600%20border%20border-gray-500%20text-white%20px-3%20py-2%20rounded%20focus%3Aoutline-none%20focus%3Aring-2%20focus%3Aring-blue-500%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:234:20", "data-matrix-name": "option", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "234", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22all%22%7D", children: "All Signals" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "medium+", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:235:20", "data-matrix-name": "option", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "235", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22medium%2B%22%7D", children: "Medium Confidence+" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "high", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:236:20", "data-matrix-name": "option", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "236", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22high%22%7D", children: "High Confidence Only" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400 mt-1", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:238:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "238", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%20mt-1%22%7D", children: "Filter signals based on confidence level" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:246:12", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "246", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white mb-4 flex items-center", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:247:14", "data-matrix-name": "h3", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "247", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-4%20flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TestTube, { className: "w-5 h-5 mr-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:248:16", "data-matrix-name": "TestTube", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "248", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "TestTube", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20mr-2%22%7D" }),
            "Test Notifications"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:252:14", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "252", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400 mb-3", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:253:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "253", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%20mb-3%22%7D", children: "Test your notification settings before going live" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:257:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "257", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20lg%3Agrid-cols-4%20gap-3%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleTestAudio, disabled: testing, className: "flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:258:18", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "258", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22disabled%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-blue-600%20hover%3Abg-blue-700%20disabled%3Abg-gray-600%20text-white%20px-4%20py-2%20rounded%20transition-colors%22%7D", children: [
                testing ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:264:22", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "264", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%20border-2%20border-white%20border-t-transparent%20rounded-full%20animate-spin%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TestTube, { className: "w-4 h-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:266:22", "data-matrix-name": "TestTube", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "266", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "TestTube", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:268:20", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "268", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", children: "Test All" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleTestBuySignal, disabled: testing || !settings.soundEnabled, className: "flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:271:18", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "271", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22disabled%22%3A%22%5BLogicalExpression%5D%22%2C%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-green-600%20hover%3Abg-green-700%20disabled%3Abg-gray-600%20text-white%20px-4%20py-2%20rounded%20transition-colors%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-4 h-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:276:20", "data-matrix-name": "Volume2", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "276", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "Volume2", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:277:20", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "277", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", children: "Test BUY" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleTestSellSignal, disabled: testing || !settings.soundEnabled, className: "flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:280:18", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "280", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22disabled%22%3A%22%5BLogicalExpression%5D%22%2C%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-red-600%20hover%3Abg-red-700%20disabled%3Abg-gray-600%20text-white%20px-4%20py-2%20rounded%20transition-colors%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-4 h-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:285:20", "data-matrix-name": "Volume2", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "285", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "Volume2", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:286:20", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "286", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", children: "Test SELL" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleTestFullNotification, disabled: testing, className: "flex items-center justify-center space-x-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:289:18", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "289", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22disabled%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-purple-600%20hover%3Abg-purple-700%20disabled%3Abg-gray-600%20text-white%20px-4%20py-2%20rounded%20transition-colors%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:294:20", "data-matrix-name": "Bell", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "294", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "Bell", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:295:20", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "295", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", children: "Test Full" })
              ] })
            ] }),
            notificationPermission === "denied" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-red-900/50 border border-red-400 rounded p-3", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:300:18", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "300", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-red-900%2F50%20border%20border-red-400%20rounded%20p-3%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-red-400 text-sm", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:301:20", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "301", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-red-400%20text-sm%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:302:22", "data-matrix-name": "strong", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "302", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "strong", children: "Browser Notifications Blocked" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", { "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:302:68", "data-matrix-name": "br", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "302", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "br" }),
              "Please enable notifications in your browser settings to receive desktop alerts."
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded-lg p-4", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:311:12", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "311", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded-lg%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white mb-4 flex items-center", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:312:14", "data-matrix-name": "h3", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "312", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20mb-4%20flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-5 h-5 mr-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:313:16", "data-matrix-name": "Settings", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "313", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "Settings", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%20mr-2%22%7D" }),
            "Keyboard Shortcuts"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:317:14", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "317", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-2%20text-sm%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:318:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "318", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:319:18", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "319", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Refresh Data:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:320:18", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "320", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: "Spacebar" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:322:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "322", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:323:18", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "323", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Mark Signal Taken:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:324:18", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "324", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: "T" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:326:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "326", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:327:18", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "327", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Mark Signal Ignored:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:328:18", "data-matrix-name": "span", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "328", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: "I" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500 mt-2", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:330:16", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "330", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%20mt-2%22%7D", children: "Shortcuts work when not typing in input fields" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 pt-4 border-t border-gray-700 flex justify-end", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:338:10", "data-matrix-name": "div", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "338", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-8%20pt-4%20border-t%20border-gray-700%20flex%20justify-end%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition-colors", "data-matrix-id": "src/components/NotificationSettingsComponent.tsx:339:12", "data-matrix-name": "button", "data-component-path": "src/components/NotificationSettingsComponent.tsx", "data-component-line": "339", "data-component-file": "NotificationSettingsComponent.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22bg-blue-600%20hover%3Abg-blue-700%20text-white%20px-6%20py-2%20rounded%20transition-colors%22%7D", children: "Done" }) })
    ] })
  ] }) });
};
const QuickTradePanel = ({
  symbol,
  timeframe,
  results,
  tradingData,
  onNotificationSettingsOpen
}) => {
  const [riskRewardRatio, setRiskRewardRatio] = reactExports.useState(2.5);
  const [positionSize, setPositionSize] = reactExports.useState("moderate");
  const [tradingLevels, setTradingLevels] = reactExports.useState(null);
  const [expanded, setExpanded] = reactExports.useState(false);
  const {
    currentSignal,
    currentPrice,
    priceChange,
    priceChangePercent
  } = results;
  reactExports.useEffect(() => {
    let atrCalculationData = null;
    if (tradingData && tradingData.highs.length >= 15 && tradingData.lows.length >= 15) {
      const last15Highs = tradingData.highs.slice(-15);
      const last15Lows = tradingData.lows.slice(-15);
      const last15Closes = tradingData.closings.slice(-15);
      atrCalculationData = {
        high: last15Highs[last15Highs.length - 1],
        low: last15Lows[last15Lows.length - 1],
        closes: last15Closes
      };
    } else {
      atrCalculationData = {
        high: currentPrice * 1.02,
        // 2% above current price
        low: currentPrice * 0.98,
        // 2% below current price
        closes: [currentPrice]
        // Single price point
      };
    }
    const levels = calculateTradingLevels(
      currentPrice,
      atrCalculationData.high,
      atrCalculationData.low,
      atrCalculationData.closes,
      results.currentSignal.signal,
      // Pass signal direction: -1=SELL, 1=BUY, 0=HOLD
      riskRewardRatio,
      positionSize
    );
    setTradingLevels(levels);
  }, [currentPrice, results.rsi, riskRewardRatio, positionSize, tradingData]);
  const getSignalIcon = (signal) => {
    if (signal === 1) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5", "data-matrix-id": "src/components/QuickTradePanel.tsx:87:29", "data-matrix-name": "TrendingUp", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "87", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "TrendingUp", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%22%7D" });
    if (signal === -1) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-5 h-5", "data-matrix-id": "src/components/QuickTradePanel.tsx:88:30", "data-matrix-name": "TrendingDown", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "88", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "TrendingDown", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%22%7D" });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-5 h-5", "data-matrix-id": "src/components/QuickTradePanel.tsx:89:11", "data-matrix-name": "Target", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "89", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "Target", "data-component-content": "%7B%22className%22%3A%22w-5%20h-5%22%7D" });
  };
  const getSignalColor2 = (signal) => {
    if (signal === 1) return "text-green-400";
    if (signal === -1) return "text-red-400";
    return "text-yellow-400";
  };
  const getSignalBgColor = (signal) => {
    if (signal === 1) return "bg-green-900/50 border-green-400";
    if (signal === -1) return "bg-red-900/50 border-red-400";
    return "bg-yellow-900/50 border-yellow-400";
  };
  if (!tradingLevels) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/components/QuickTradePanel.tsx:106:6", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "106", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center h-16", "data-matrix-id": "src/components/QuickTradePanel.tsx:107:8", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "107", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-center%20h-16%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-6 w-6 border-b-2 border-blue-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:108:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "108", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22animate-spin%20rounded-full%20h-6%20w-6%20border-b-2%20border-blue-400%22%7D" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:109:10", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "109", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22ml-2%20text-gray-400%22%7D", children: "Calculating..." })
    ] }) });
  }
  const signalActive = currentSignal.signal !== 0;
  const handleSignalAction = (action) => {
    if (!tradingLevels || currentSignal.signal === 0) return;
    {
      const signalCheckData = {
        symbol,
        timeframe,
        signal: currentSignal.signal,
        entryPrice: currentPrice
      };
      if (professionalSignalManager.isSignalBeingCreated(signalCheckData)) {
        showBrowserNotification("Duplicate Prevention", "This signal is already being created, please wait");
        return;
      }
      const signalId = professionalSignalManager.addSignal({
        symbol,
        timeframe,
        signal: currentSignal.signal,
        signalText: currentSignal.signalText,
        confidence: tradingLevels.confidence || 50,
        entryPrice: currentPrice,
        target: tradingLevels.target,
        stopLoss: tradingLevels.stopLoss,
        riskRewardRatio,
        strategy: "Quick Trade Panel"
      });
      if (signalId) {
        showBrowserNotification("Signal Saved", `${currentSignal.signalText} signal saved to monitoring system`);
        playSignalAlert(currentSignal.signal === 1 ? "buy" : "sell", true);
      } else {
        showBrowserNotification("Error", "Failed to create signal. Please try again.");
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 overflow-hidden", "data-matrix-id": "src/components/QuickTradePanel.tsx:168:4", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "168", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20overflow-hidden%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 bg-gray-750 border-b border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors", onClick: () => setExpanded(!expanded), "data-matrix-id": "src/components/QuickTradePanel.tsx:170:6", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "170", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-4%20py-3%20bg-gray-750%20border-b%20border-gray-700%20cursor-pointer%20hover%3Abg-gray-700%20transition-colors%22%2C%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/components/QuickTradePanel.tsx:174:8", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "174", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/QuickTradePanel.tsx:175:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "175", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: getSignalColor2(currentSignal.signal), "data-matrix-id": "src/components/QuickTradePanel.tsx:176:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "176", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BCallExpression%5D%22%7D", children: getSignalIcon(currentSignal.signal) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:179:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "179", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold text-white", "data-matrix-id": "src/components/QuickTradePanel.tsx:180:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "180", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22font-semibold%20text-white%22%7D", children: [
            currentSignal.signalText,
            " Signal"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:183:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "183", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: [
            symbol,
            " • ",
            timeframe.toUpperCase(),
            " • ",
            formatPrice(currentPrice)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/components/QuickTradePanel.tsx:189:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "189", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
        signalActive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `px-2 py-1 rounded text-xs font-medium ${getSignalBgColor(currentSignal.signal)} border`, "data-matrix-id": "src/components/QuickTradePanel.tsx:191:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "191", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: "Ready to Trade" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-gray-400 hover:text-white", "data-matrix-id": "src/components/QuickTradePanel.tsx:195:12", "data-matrix-name": "button", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "195", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "button", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20hover%3Atext-white%22%7D", children: expanded ? "−" : "+" })
      ] })
    ] }) }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 bg-gray-750", "data-matrix-id": "src/components/QuickTradePanel.tsx:204:8", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "204", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-4%20bg-gray-750%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4 text-center", "data-matrix-id": "src/components/QuickTradePanel.tsx:205:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "205", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-3%20gap-4%20text-center%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:206:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "206", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:207:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "207", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: "Entry" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-white", "data-matrix-id": "src/components/QuickTradePanel.tsx:208:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "208", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-white%22%7D", children: formatPrice(currentPrice) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:210:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "210", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:211:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "211", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: "Target" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-green-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:212:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "212", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-green-400%22%7D", children: formatPrice(tradingLevels.target) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:216:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "216", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:217:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "217", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: "Stop" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold text-red-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:218:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "218", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-bold%20text-red-400%22%7D", children: formatPrice(tradingLevels.stopLoss) })
      ] })
    ] }) }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", "data-matrix-id": "src/components/QuickTradePanel.tsx:228:8", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "228", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-4%20space-y-4%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:230:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "230", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-2", "data-matrix-id": "src/components/QuickTradePanel.tsx:231:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "231", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%20mb-2%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:232:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "232", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Signal Strength" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-white font-medium", "data-matrix-id": "src/components/QuickTradePanel.tsx:233:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "233", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-white%20font-medium%22%7D", children: [
            tradingLevels.confidence?.toFixed(1) || "N/A",
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-gray-600 rounded-full h-2", "data-matrix-id": "src/components/QuickTradePanel.tsx:237:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "237", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22w-full%20bg-gray-600%20rounded-full%20h-2%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-2 rounded-full transition-all duration-500 ${currentSignal.signal === 1 ? "bg-green-400" : currentSignal.signal === -1 ? "bg-red-400" : "bg-yellow-400"}`, style: {
          width: `${tradingLevels.confidence || 0}%`
        }, "data-matrix-id": "src/components/QuickTradePanel.tsx:238:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "238", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%2C%22style%22%3A%7B%22width%22%3A%22%5BTemplateLiteral%5D%22%7D%7D" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", "data-matrix-id": "src/components/QuickTradePanel.tsx:249:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "249", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20gap-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:250:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "250", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/QuickTradePanel.tsx:251:14", "data-matrix-name": "label", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "251", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22block%20text-xs%20text-gray-400%20mb-1%22%7D", children: "Risk:Reward" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: riskRewardRatio, onChange: (e2) => setRiskRewardRatio(Number(e2.target.value)), className: "w-full bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500", "data-matrix-id": "src/components/QuickTradePanel.tsx:252:14", "data-matrix-name": "select", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "252", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22w-full%20bg-gray-700%20border%20border-gray-600%20text-white%20px-2%20py-1%20rounded%20text-sm%20focus%3Aoutline-none%20focus%3Aring-1%20focus%3Aring-blue-500%22%7D", children: getRiskRewardOptions().map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: option.value, "data-matrix-id": "src/components/QuickTradePanel.tsx:258:18", "data-matrix-name": "option", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "258", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22%5BMemberExpression%5D%22%7D", children: [
            "1:",
            option.value
          ] }, option.value)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/QuickTradePanel.tsx:265:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "265", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs text-gray-400 mb-1", "data-matrix-id": "src/components/QuickTradePanel.tsx:266:14", "data-matrix-name": "label", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "266", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "label", "data-component-content": "%7B%22className%22%3A%22block%20text-xs%20text-gray-400%20mb-1%22%7D", children: "Position" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: positionSize, onChange: (e2) => setPositionSize(e2.target.value), className: "w-full bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500", "data-matrix-id": "src/components/QuickTradePanel.tsx:267:14", "data-matrix-name": "select", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "267", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "select", "data-component-content": "%7B%22value%22%3A%22%5BIdentifier%5D%22%2C%22onChange%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22w-full%20bg-gray-700%20border%20border-gray-600%20text-white%20px-2%20py-1%20rounded%20text-sm%20focus%3Aoutline-none%20focus%3Aring-1%20focus%3Aring-blue-500%22%7D", children: getPositionSizeOptions().map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option.value, "data-matrix-id": "src/components/QuickTradePanel.tsx:273:18", "data-matrix-name": "option", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "273", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "option", "data-component-content": "%7B%22value%22%3A%22%5BMemberExpression%5D%22%7D", children: option.label }, option.value)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-700 rounded p-3", "data-matrix-id": "src/components/QuickTradePanel.tsx:282:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "282", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded%20p-3%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-xs", "data-matrix-id": "src/components/QuickTradePanel.tsx:283:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "283", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20gap-3%20text-xs%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/QuickTradePanel.tsx:284:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "284", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:285:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "285", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Risk:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-400 font-mono", "data-matrix-id": "src/components/QuickTradePanel.tsx:286:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "286", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-red-400%20font-mono%22%7D", children: formatPrice(tradingLevels.riskAmount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/QuickTradePanel.tsx:290:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "290", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:291:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "291", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Reward:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 font-mono", "data-matrix-id": "src/components/QuickTradePanel.tsx:292:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "292", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-green-400%20font-mono%22%7D", children: formatPrice(tradingLevels.rewardAmount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/QuickTradePanel.tsx:296:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "296", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:297:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "297", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "ATR:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/components/QuickTradePanel.tsx:298:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "298", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: tradingLevels.atr.toFixed(4) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/components/QuickTradePanel.tsx:302:14", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "302", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:303:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "303", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "R:R:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-blue-400 font-mono", "data-matrix-id": "src/components/QuickTradePanel.tsx:304:16", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "304", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-blue-400%20font-mono%22%7D", children: [
            "1:",
            riskRewardRatio
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", "data-matrix-id": "src/components/QuickTradePanel.tsx:312:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "312", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20gap-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded transition-colors text-sm", disabled: !signalActive, onClick: () => handleSignalAction(), "data-matrix-id": "src/components/QuickTradePanel.tsx:313:12", "data-matrix-name": "button", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "313", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "button", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-green-600%20hover%3Abg-green-700%20text-white%20px-3%20py-2%20rounded%20transition-colors%20text-sm%22%2C%22disabled%22%3A%22%5BUnaryExpression%5D%22%2C%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-4 h-4", "data-matrix-id": "src/components/QuickTradePanel.tsx:318:14", "data-matrix-name": "Target", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "318", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "Target", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/QuickTradePanel.tsx:319:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "319", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", children: "Take Trade" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded transition-colors text-sm", onClick: onNotificationSettingsOpen, "data-matrix-id": "src/components/QuickTradePanel.tsx:321:12", "data-matrix-name": "button", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "321", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "button", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-center%20space-x-2%20bg-gray-600%20hover%3Abg-gray-700%20text-white%20px-3%20py-2%20rounded%20transition-colors%20text-sm%22%2C%22onClick%22%3A%22%5BIdentifier%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-4 h-4", "data-matrix-id": "src/components/QuickTradePanel.tsx:325:14", "data-matrix-name": "Settings", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "325", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "Settings", "data-component-content": "%7B%22className%22%3A%22w-4%20h-4%22%7D" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/components/QuickTradePanel.tsx:326:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "326", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", children: "Settings" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-700 rounded p-3", "data-matrix-id": "src/components/QuickTradePanel.tsx:331:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "331", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-700%20rounded%20p-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-xs", "data-matrix-id": "src/components/QuickTradePanel.tsx:332:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "332", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%20text-xs%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:333:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "333", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "24h Change:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-mono ${priceChangePercent >= 0 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/QuickTradePanel.tsx:334:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "334", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
            priceChangePercent >= 0 ? "+" : "",
            formatPercent(priceChangePercent)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-xs mt-1", "data-matrix-id": "src/components/QuickTradePanel.tsx:338:12", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "338", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%20items-center%20text-xs%20mt-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/components/QuickTradePanel.tsx:339:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "339", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "To Target:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-mono ${currentSignal.signal === 1 ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/components/QuickTradePanel.tsx:340:14", "data-matrix-name": "span", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "340", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
            ((tradingLevels.target - currentPrice) / currentPrice * 100).toFixed(2),
            "%"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-500 text-center pt-2 border-t border-gray-600", "data-matrix-id": "src/components/QuickTradePanel.tsx:349:10", "data-matrix-name": "div", "data-component-path": "src/components/QuickTradePanel.tsx", "data-component-line": "349", "data-component-file": "QuickTradePanel.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-500%20text-center%20pt-2%20border-t%20border-gray-600%22%7D", children: "Press T to take trade • Press I to ignore" })
    ] })
  ] });
};
const SignalFrequencyMonitor = ({
  selectedSymbol,
  selectedTimeframe
}) => {
  const [frequencyData, setFrequencyData] = reactExports.useState([]);
  const [isVisible, setIsVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const calculateFrequencies = () => {
      const history = getSignalHistory();
      const symbolHistory = history.filter((entry) => entry.symbol === selectedSymbol);
      const timeframeData = {};
      symbolHistory.forEach((entry) => {
        if (!timeframeData[entry.timeframe]) {
          timeframeData[entry.timeframe] = [];
        }
        timeframeData[entry.timeframe].push(entry);
      });
      const frequencies = Object.entries(timeframeData).map(([timeframe, signals]) => {
        const sortedSignals = signals.sort((a, b2) => a.timestamp - b2.timestamp);
        const buySignals = signals.filter((s) => s.signal > 0).length;
        const sellSignals = signals.filter((s) => s.signal < 0).length;
        const holdSignals = signals.filter((s) => s.signal === 0).length;
        let averageInterval = 0;
        if (sortedSignals.length > 1) {
          const intervals = [];
          for (let i = 1; i < sortedSignals.length; i++) {
            intervals.push(sortedSignals[i].timestamp - sortedSignals[i - 1].timestamp);
          }
          averageInterval = intervals.reduce((a, b2) => a + b2, 0) / intervals.length;
        }
        return {
          timeframe,
          signalCount: signals.length,
          lastSignal: sortedSignals.length > 0 ? sortedSignals[sortedSignals.length - 1].timestamp : 0,
          averageInterval,
          buySignals,
          sellSignals,
          holdSignals
        };
      });
      const timeframeOrder = ["1m", "5m", "15m", "30m", "1h", "4h", "1d", "3d", "1w"];
      frequencies.sort((a, b2) => timeframeOrder.indexOf(a.timeframe) - timeframeOrder.indexOf(b2.timeframe));
      setFrequencyData(frequencies);
    };
    calculateFrequencies();
    const interval = setInterval(calculateFrequencies, 5e3);
    return () => clearInterval(interval);
  }, [selectedSymbol]);
  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return "Never";
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 6e4);
    const seconds = Math.floor(diff % 6e4 / 1e3);
    if (minutes > 0) return `${minutes}m ${seconds}s ago`;
    return `${seconds}s ago`;
  };
  const formatAverageInterval = (interval) => {
    if (!interval) return "N/A";
    const minutes = Math.floor(interval / 6e4);
    const seconds = Math.floor(interval % 6e4 / 1e3);
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  };
  const getExpectedFrequency = (timeframe) => {
    switch (timeframe) {
      case "1m":
        return "20-50/day";
      case "5m":
        return "10-20/day";
      case "15m":
        return "5-10/day";
      case "30m":
        return "3-7/day";
      case "1h":
        return "2-5/day";
      case "4h":
        return "1-3/day";
      case "1d":
        return "1/2-3days";
      case "3d":
        return "1/week";
      case "1w":
        return "1/2weeks";
      default:
        return "Unknown";
    }
  };
  const getFrequencyStatus = (data) => {
    const timeframes = ["1m", "5m", "15m", "30m", "1h", "4h", "1d", "3d", "1w"];
    const expectedCounts = [35, 15, 7, 5, 3, 2, 1, 0.5, 0.25];
    const timeframeIndex = timeframes.indexOf(data.timeframe);
    const expectedCount = expectedCounts[timeframeIndex] || 1;
    const history = getSignalHistory();
    const symbolHistory = history.filter((entry) => entry.symbol === selectedSymbol && entry.timeframe === data.timeframe);
    if (symbolHistory.length === 0) {
      return {
        status: "No Signals",
        color: "text-gray-400"
      };
    }
    const firstSignal = Math.min(...symbolHistory.map((s) => s.timestamp));
    const daysSinceFirst = (Date.now() - firstSignal) / (1e3 * 60 * 60 * 24);
    const signalsPerDay = daysSinceFirst > 0 ? symbolHistory.length / daysSinceFirst : 0;
    if (signalsPerDay >= expectedCount * 0.8) {
      return {
        status: "Optimal",
        color: "text-green-400"
      };
    } else if (signalsPerDay >= expectedCount * 0.3) {
      return {
        status: "Low",
        color: "text-yellow-400"
      };
    } else {
      return {
        status: "Very Low",
        color: "text-red-400"
      };
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:148:4", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "148", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 bg-gray-700 border-b border-gray-600 flex items-center justify-between", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:149:6", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "149", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-4%20py-3%20bg-gray-700%20border-b%20border-gray-600%20flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold text-white flex items-center", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:150:8", "data-matrix-name": "h3", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "150", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%20flex%20items-center%22%7D", children: [
        "📊 Signal Frequency Monitor",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-sm text-gray-300", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:152:10", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "152", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22ml-2%20text-sm%20text-gray-300%22%7D", children: [
          "(",
          selectedSymbol,
          " • Real-time)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setIsVisible(!isVisible), className: "text-gray-400 hover:text-white text-sm", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:156:8", "data-matrix-name": "button", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "156", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22text-gray-400%20hover%3Atext-white%20text-sm%22%7D", children: [
        isVisible ? "Hide" : "Show",
        " Details"
      ] })
    ] }),
    isVisible && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:165:8", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "165", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-4%20space-y-3%22%7D", children: [
      frequencyData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-gray-400 py-8", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:167:12", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "167", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%20text-gray-400%20py-8%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:168:14", "data-matrix-name": "p", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "168", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "p", children: "No signal history available yet." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:169:14", "data-matrix-name": "p", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "169", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%20mt-1%22%7D", children: "Switch between timeframes to generate signals." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: frequencyData.map((data) => {
        const status = getFrequencyStatus(data);
        const isSelected = data.timeframe === selectedTimeframe;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `p-3 rounded border ${isSelected ? "border-blue-500 bg-blue-900/20" : "border-gray-600 bg-gray-700/50"}`, "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:178:18", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "178", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:184:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "184", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%20mb-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-3", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:185:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "185", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-3%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${isSelected ? "text-blue-400" : "text-white"}`, "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:186:24", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "186", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: data.timeframe }),
              isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-blue-600 text-white px-2 py-1 rounded", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:190:26", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "190", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-xs%20bg-blue-600%20text-white%20px-2%20py-1%20rounded%22%7D", children: "Active" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs font-medium ${status.color}`, "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:194:24", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "194", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: status.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:198:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "198", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-right%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-300", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:199:24", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "199", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-300%22%7D", children: [
                data.signalCount,
                " signals"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:202:24", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "202", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: [
                "Avg: ",
                formatAverageInterval(data.averageInterval)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 text-sm", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:208:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "208", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22grid%20grid-cols-2%20gap-4%20text-sm%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:209:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "209", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 mb-1", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:210:24", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "210", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20mb-1%22%7D", children: "Signal Breakdown" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex space-x-4", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:211:24", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "211", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20space-x-4%22%7D", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-400", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:212:26", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "212", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-green-400%22%7D", children: [
                  "↑ ",
                  data.buySignals
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-red-400", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:213:26", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "213", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-red-400%22%7D", children: [
                  "↓ ",
                  data.sellSignals
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-yellow-400", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:214:26", "data-matrix-name": "span", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "214", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-yellow-400%22%7D", children: [
                  "⏸ ",
                  data.holdSignals
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:217:22", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "217", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 mb-1", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:218:24", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "218", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20mb-1%22%7D", children: "Last Signal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:219:24", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "219", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%22%7D", children: formatTimeAgo(data.lastSignal) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-gray-400", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:225:20", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "225", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-2%20text-xs%20text-gray-400%22%7D", children: [
            "Expected: ",
            getExpectedFrequency(data.timeframe),
            " per day"
          ] })
        ] }, data.timeframe);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 p-3 bg-gray-700/50 rounded border border-gray-600", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:234:10", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "234", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-4%20p-3%20bg-gray-700%2F50%20rounded%20border%20border-gray-600%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-white mb-2", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:235:12", "data-matrix-name": "h4", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "235", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-semibold%20text-white%20mb-2%22%7D", children: "Signal Generation Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-300 space-y-1", "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:236:12", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "236", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-300%20space-y-1%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:237:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "237", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", children: "• 1M: Should generate signals every 2-5 minutes during active markets" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:238:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "238", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", children: "• 5M: Should generate 3-5 signals per hour" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:239:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "239", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", children: "• Signal frequency should scale properly with timeframe" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-matrix-id": "src/components/SignalFrequencyMonitor.tsx:240:14", "data-matrix-name": "div", "data-component-path": "src/components/SignalFrequencyMonitor.tsx", "data-component-line": "240", "data-component-file": "SignalFrequencyMonitor.tsx", "data-component-name": "div", children: "• Shorter timeframes have looser criteria for more opportunities" })
        ] })
      ] })
    ] })
  ] });
};
const SUPPORTED_SYMBOLS = [
  // Major Cryptocurrencies (Top 50 by Market Cap)
  {
    value: "BTC/USDT",
    label: "Bitcoin (BTC)",
    basePrice: 5e4,
    category: "Major"
  },
  {
    value: "ETH/USDT",
    label: "Ethereum (ETH)",
    basePrice: 3e3,
    category: "Major"
  },
  {
    value: "BNB/USDT",
    label: "Binance Coin (BNB)",
    basePrice: 300,
    category: "Major"
  },
  {
    value: "XRP/USDT",
    label: "Ripple (XRP)",
    basePrice: 0.6,
    category: "Major"
  },
  {
    value: "ADA/USDT",
    label: "Cardano (ADA)",
    basePrice: 0.5,
    category: "Major"
  },
  {
    value: "DOGE/USDT",
    label: "Dogecoin (DOGE)",
    basePrice: 0.08,
    category: "Major"
  },
  {
    value: "SOL/USDT",
    label: "Solana (SOL)",
    basePrice: 100,
    category: "Major"
  },
  {
    value: "TRX/USDT",
    label: "TRON (TRX)",
    basePrice: 0.1,
    category: "Major"
  },
  {
    value: "MATIC/USDT",
    label: "Polygon (MATIC)",
    basePrice: 0.8,
    category: "Major"
  },
  {
    value: "DOT/USDT",
    label: "Polkadot (DOT)",
    basePrice: 7,
    category: "Major"
  },
  // Layer 1 & 2 Solutions
  {
    value: "AVAX/USDT",
    label: "Avalanche (AVAX)",
    basePrice: 25,
    category: "Layer 1"
  },
  {
    value: "NEAR/USDT",
    label: "Near Protocol (NEAR)",
    basePrice: 4,
    category: "Layer 1"
  },
  {
    value: "ATOM/USDT",
    label: "Cosmos (ATOM)",
    basePrice: 12,
    category: "Layer 1"
  },
  {
    value: "FTM/USDT",
    label: "Fantom (FTM)",
    basePrice: 0.4,
    category: "Layer 1"
  },
  {
    value: "ALGO/USDT",
    label: "Algorand (ALGO)",
    basePrice: 0.2,
    category: "Layer 1"
  },
  {
    value: "ICP/USDT",
    label: "Internet Computer (ICP)",
    basePrice: 15,
    category: "Layer 1"
  },
  {
    value: "HBAR/USDT",
    label: "Hedera (HBAR)",
    basePrice: 0.1,
    category: "Layer 1"
  },
  {
    value: "VET/USDT",
    label: "VeChain (VET)",
    basePrice: 0.03,
    category: "Layer 1"
  },
  {
    value: "KLAY/USDT",
    label: "Klaytn (KLAY)",
    basePrice: 0.2,
    category: "Layer 1"
  },
  {
    value: "FLOW/USDT",
    label: "Flow (FLOW)",
    basePrice: 0.8,
    category: "Layer 1"
  },
  // DeFi Protocols
  {
    value: "UNI/USDT",
    label: "Uniswap (UNI)",
    basePrice: 8,
    category: "DeFi"
  },
  {
    value: "AAVE/USDT",
    label: "Aave (AAVE)",
    basePrice: 100,
    category: "DeFi"
  },
  {
    value: "COMP/USDT",
    label: "Compound (COMP)",
    basePrice: 50,
    category: "DeFi"
  },
  {
    value: "MKR/USDT",
    label: "Maker (MKR)",
    basePrice: 1500,
    category: "DeFi"
  },
  {
    value: "CRV/USDT",
    label: "Curve (CRV)",
    basePrice: 0.6,
    category: "DeFi"
  },
  {
    value: "SUSHI/USDT",
    label: "SushiSwap (SUSHI)",
    basePrice: 1.2,
    category: "DeFi"
  },
  {
    value: "1INCH/USDT",
    label: "1inch (1INCH)",
    basePrice: 0.4,
    category: "DeFi"
  },
  {
    value: "YFI/USDT",
    label: "yearn.finance (YFI)",
    basePrice: 8e3,
    category: "DeFi"
  },
  {
    value: "SNX/USDT",
    label: "Synthetix (SNX)",
    basePrice: 4,
    category: "DeFi"
  },
  {
    value: "BAL/USDT",
    label: "Balancer (BAL)",
    basePrice: 4,
    category: "DeFi"
  },
  // Gaming & Metaverse
  {
    value: "AXS/USDT",
    label: "Axie Infinity (AXS)",
    basePrice: 8,
    category: "Gaming"
  },
  {
    value: "SAND/USDT",
    label: "The Sandbox (SAND)",
    basePrice: 0.4,
    category: "Gaming"
  },
  {
    value: "MANA/USDT",
    label: "Decentraland (MANA)",
    basePrice: 0.4,
    category: "Gaming"
  },
  {
    value: "GALA/USDT",
    label: "Gala (GALA)",
    basePrice: 0.02,
    category: "Gaming"
  },
  {
    value: "ENJ/USDT",
    label: "Enjin Coin (ENJ)",
    basePrice: 0.3,
    category: "Gaming"
  },
  {
    value: "CHZ/USDT",
    label: "Chiliz (CHZ)",
    basePrice: 0.1,
    category: "Gaming"
  },
  {
    value: "ALICE/USDT",
    label: "My Neighbor Alice (ALICE)",
    basePrice: 2,
    category: "Gaming"
  },
  // Exchange & Infrastructure
  {
    value: "OKB/USDT",
    label: "OKB (OKB)",
    basePrice: 50,
    category: "Exchange"
  },
  {
    value: "HT/USDT",
    label: "Huobi Token (HT)",
    basePrice: 4,
    category: "Exchange"
  },
  {
    value: "KCS/USDT",
    label: "KuCoin Token (KCS)",
    basePrice: 8,
    category: "Exchange"
  },
  {
    value: "CRO/USDT",
    label: "Cronos (CRO)",
    basePrice: 0.1,
    category: "Exchange"
  },
  {
    value: "LEO/USDT",
    label: "UNUS SED LEO (LEO)",
    basePrice: 4,
    category: "Exchange"
  },
  // Privacy & Security
  {
    value: "XMR/USDT",
    label: "Monero (XMR)",
    basePrice: 150,
    category: "Privacy"
  },
  {
    value: "ZEC/USDT",
    label: "Zcash (ZEC)",
    basePrice: 30,
    category: "Privacy"
  },
  {
    value: "DASH/USDT",
    label: "Dash (DASH)",
    basePrice: 30,
    category: "Privacy"
  },
  {
    value: "QTUM/USDT",
    label: "Qtum (QTUM)",
    basePrice: 3,
    category: "Privacy"
  },
  // AI & Machine Learning
  {
    value: "FET/USDT",
    label: "Fetch.ai (FET)",
    basePrice: 0.8,
    category: "AI"
  },
  {
    value: "AGIX/USDT",
    label: "SingularityNET (AGIX)",
    basePrice: 0.3,
    category: "AI"
  },
  {
    value: "OCEAN/USDT",
    label: "Ocean Protocol (OCEAN)",
    basePrice: 0.4,
    category: "AI"
  },
  {
    value: "RENDER/USDT",
    label: "Render Token (RENDER)",
    basePrice: 4,
    category: "AI"
  },
  // Storage & Data
  {
    value: "FIL/USDT",
    label: "Filecoin (FIL)",
    basePrice: 5,
    category: "Storage"
  },
  {
    value: "AR/USDT",
    label: "Arweave (AR)",
    basePrice: 8,
    category: "Storage"
  },
  {
    value: "STORJ/USDT",
    label: "Storj (STORJ)",
    basePrice: 0.3,
    category: "Storage"
  },
  {
    value: "GRT/USDT",
    label: "The Graph (GRT)",
    basePrice: 0.1,
    category: "Storage"
  },
  // NFTs & Digital Assets
  {
    value: "APE/USDT",
    label: "ApeCoin (APE)",
    basePrice: 1.5,
    category: "NFT"
  },
  {
    value: "ENS/USDT",
    label: "Ethereum Name Service (ENS)",
    basePrice: 8,
    category: "NFT"
  },
  {
    value: "LRC/USDT",
    label: "Loopring (LRC)",
    basePrice: 0.3,
    category: "NFT"
  },
  {
    value: "IMX/USDT",
    label: "Immutable X (IMX)",
    basePrice: 0.8,
    category: "NFT"
  },
  // Traditional Finance Integration
  {
    value: "USDC/USDT",
    label: "USD Coin (USDC)",
    basePrice: 1,
    category: "Stable"
  },
  {
    value: "USDT/USDT",
    label: "Tether (USDT)",
    basePrice: 1,
    category: "Stable"
  },
  {
    value: "DAI/USDT",
    label: "Dai (DAI)",
    basePrice: 1,
    category: "Stable"
  },
  // Emerging Projects
  {
    value: "APT/USDT",
    label: "Aptos (APT)",
    basePrice: 8,
    category: "Emerging"
  },
  {
    value: "OP/USDT",
    label: "Optimism (OP)",
    basePrice: 2,
    category: "Emerging"
  },
  {
    value: "ARB/USDT",
    label: "Arbitrum (ARB)",
    basePrice: 1.2,
    category: "Emerging"
  },
  {
    value: "GMX/USDT",
    label: "GMX (GMX)",
    basePrice: 25,
    category: "Emerging"
  },
  {
    value: "LDO/USDT",
    label: "Lido DAO (LDO)",
    basePrice: 2,
    category: "Emerging"
  },
  {
    value: "JTO/USDT",
    label: "Jito (JTO)",
    basePrice: 3,
    category: "Emerging"
  },
  {
    value: "WLD/USDT",
    label: "Worldcoin (WLD)",
    basePrice: 2,
    category: "Emerging"
  },
  {
    value: "PEPE/USDT",
    label: "Pepe (PEPE)",
    basePrice: 1e-6,
    category: "Meme"
  },
  {
    value: "SHIB/USDT",
    label: "Shiba Inu (SHIB)",
    basePrice: 8e-6,
    category: "Meme"
  },
  {
    value: "FLOKI/USDT",
    label: "Floki (FLOKI)",
    basePrice: 1e-4,
    category: "Meme"
  }
];
const SUPPORTED_TIMEFRAMES = [{
  value: "1m",
  label: "1 Minute"
}, {
  value: "5m",
  label: "5 Minutes"
}, {
  value: "15m",
  label: "15 Minutes"
}, {
  value: "30m",
  label: "30 Minutes"
}, {
  value: "1h",
  label: "1 Hour"
}, {
  value: "4h",
  label: "4 Hours"
}, {
  value: "1d",
  label: "1 Day"
}, {
  value: "3d",
  label: "3 Days"
}, {
  value: "1w",
  label: "1 Week"
}];
function App() {
  const [selectedSymbol, setSelectedSymbol] = reactExports.useState("BTC/USDT");
  const [selectedTimeframe, setSelectedTimeframe] = reactExports.useState("1h");
  const [tradingData, setTradingData] = reactExports.useState(null);
  const [tradingResults, setTradingResults] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [useRealData, setUseRealData] = reactExports.useState(true);
  const [dataSource, setDataSource] = reactExports.useState("kraken");
  const [lastError, setLastError] = reactExports.useState(null);
  const [notificationSettings, setNotificationSettings] = reactExports.useState(getNotificationSettings());
  reactExports.useEffect(() => {
    const initializeNotifications = async () => {
      try {
        console.log("🔔 Initializing notification system...");
        const permission = await requestNotificationPermission();
        console.log("🔔 Browser notification permission result:", permission);
        if (permission === "granted") {
          console.log("✅ Browser notifications granted, enabling audio system...");
          await __vitePreload(async () => {
            const { testAudioAlerts: testAudioAlerts2 } = await Promise.resolve().then(() => notificationSystem);
            return { testAudioAlerts: testAudioAlerts2 };
          }, true ? void 0 : void 0).then(({
            testAudioAlerts: testAudioAlerts2
          }) => {
            console.log("🔊 Audio system ready for signals");
          });
        } else if (permission === "denied") {
          console.log("❌ Browser notifications denied by user");
        } else {
          console.log("⏳ Browser notifications not granted yet, user may need to allow manually");
        }
        console.log("📋 Current notification settings:", notificationSettings);
      } catch (error) {
        console.warn("❌ Failed to initialize notifications:", error);
      }
    };
    initializeNotifications();
  }, []);
  const handleUserInteraction = async () => {
    console.log("👆 User interaction detected, enabling audio...");
    try {
      const {
        playSignalAlert: playSignalAlert2,
        requestNotificationPermission: requestNotificationPermission2
      } = await __vitePreload(async () => {
        const {
          playSignalAlert: playSignalAlert22,
          requestNotificationPermission: requestNotificationPermission22
        } = await Promise.resolve().then(() => notificationSystem);
        return {
          playSignalAlert: playSignalAlert22,
          requestNotificationPermission: requestNotificationPermission22
        };
      }, true ? void 0 : void 0);
      const permission = await requestNotificationPermission2();
      console.log("🔔 Notification permission after user interaction:", permission);
      await playSignalAlert2("buy", false);
      console.log("✅ Audio system initialized after user interaction");
    } catch (error) {
      console.warn("❌ Failed to initialize audio after user interaction:", error);
    }
    document.removeEventListener("click", handleUserInteraction);
  };
  reactExports.useEffect(() => {
    document.addEventListener("click", handleUserInteraction);
    return () => {
      document.removeEventListener("click", handleUserInteraction);
    };
  }, []);
  const [showNotificationSettings, setShowNotificationSettings] = reactExports.useState(false);
  const [lastSignalId, setLastSignalId] = reactExports.useState(null);
  const generateTradingData = reactExports.useCallback(async () => {
    PerformanceMonitor.start("app-data-fetch");
    setIsLoading(true);
    setLastError(null);
    try {
      console.log(`🚀 OPTIMIZED: Fetching data for ${selectedSymbol} ${selectedTimeframe}`);
      const data = await fetchRealCryptoData(selectedSymbol, selectedTimeframe, 200);
      setDataSource("kraken");
      console.log(`✅ OPTIMIZED: ${data.closings.length} candles fetched`);
      setTradingData(data);
      let results;
      try {
        PerformanceMonitor.start("app-calculations");
        results = calculateCombinedStrategy(data.closings, selectedTimeframe);
        PerformanceMonitor.end("app-calculations");
      } catch (error) {
        console.error("❌ ERROR in calculations:", error);
        throw error;
      }
      console.log(`🎯 OPTIMIZED SIGNAL: ${results.currentSignal.signalText} (${results.currentSignal.confidence}%)`);
      setTradingResults(results);
      const currentPrice = data.closings[data.closings.length - 1];
      updateCurrentPrice(selectedSymbol, selectedTimeframe, currentPrice);
      handleSignalNotifications(results, data);
    } catch (error) {
      console.error("❌ OPTIMIZED: Error fetching data:", error);
      setDataSource("error");
      setLastError(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setIsLoading(false);
      PerformanceMonitor.end("app-data-fetch");
    }
  }, [selectedSymbol, selectedTimeframe]);
  reactExports.useEffect(() => {
    const loadData = async () => {
      PerformanceMonitor.start("app-initial-load");
      setIsLoading(true);
      setLastError(null);
      try {
        console.log(`🚀 OPTIMIZED: Initial load for ${selectedSymbol} ${selectedTimeframe}`);
        const data = await fetchRealCryptoData(selectedSymbol, selectedTimeframe, 200);
        setDataSource("kraken");
        console.log(`✅ OPTIMIZED: Initial load complete - ${data.closings.length} candles`);
        setTradingData(data);
        const results = calculateCombinedStrategy(data.closings, selectedTimeframe);
        console.log(`📊 OPTIMIZED: Initial signal ${results.currentSignal.signalText} (${results.currentSignal.confidence}%)`);
        setTradingResults(results);
        PerformanceMonitor.end("app-initial-load");
        const currentPrice = data.closings[data.closings.length - 1];
        updateCurrentPrice(selectedSymbol, selectedTimeframe, currentPrice);
        setIsLoading(false);
        handleSignalNotifications(results, data);
      } catch (error) {
        console.error("❌ Error:", error);
        setDataSource("error");
        setLastError(error instanceof Error ? error.message : "Unknown error");
        setIsLoading(false);
      }
    };
    loadData();
  }, [selectedSymbol, selectedTimeframe]);
  reactExports.useEffect(() => {
    console.log("🔄 === STATE CHANGE TRACKING ===");
    console.log("🔄 tradingData changed to:", tradingData);
    console.log("🔄 tradingResults changed to:", tradingResults);
    console.log("🔄 === END STATE CHANGE ===");
  }, [tradingData, tradingResults]);
  reactExports.useEffect(() => {
    window.showBrowserNotification = showBrowserNotification;
    startSignalMonitoring();
    return () => {
      stopSignalMonitoring();
      delete window.showBrowserNotification;
    };
  }, []);
  reactExports.useEffect(() => {
    const interval = setInterval(() => {
      generateTradingData();
    }, 3e4);
    return () => clearInterval(interval);
  }, [generateTradingData]);
  reactExports.useEffect(() => {
    const handleGenerateSignals = (event) => {
      const {
        symbol,
        timeframe
      } = event.detail;
      console.log("🔄 [CHART REQUEST] Generating signals for:", symbol, timeframe);
      setSelectedSymbol(symbol);
      setSelectedTimeframe(timeframe);
      setTimeout(() => {
        generateTradingData();
      }, 100);
    };
    window.addEventListener("generateSignalsForSymbol", handleGenerateSignals);
    return () => {
      window.removeEventListener("generateSignalsForSymbol", handleGenerateSignals);
    };
  }, [generateTradingData]);
  reactExports.useEffect(() => {
    hotkeyManager.registerHotkey(" ", () => {
      generateTradingData();
    });
    return () => {
      hotkeyManager.cleanup();
    };
  }, [generateTradingData]);
  const handleSignalNotifications = (results, data) => {
    const signalStrength = Math.abs(results.currentSignal.signal);
    const getThreshold = (tf) => {
      switch (tf) {
        case "1m":
          return 0.4;
        // Scalping - allows more signals for high frequency trading
        case "5m":
          return 0.5;
        // Short-term - balanced approach
        case "15m":
          return 0.5;
        // Good balance for day trading
        case "30m":
          return 0.6;
        // Moderate confidence requirement
        case "1h":
          return 0.6;
        // FIXED: Was 0.9, now 60% confidence (realistic)
        case "4h":
          return 0.7;
        // FIXED: Was 1.0, now 70% confidence
        case "1d":
          return 0.8;
        // FIXED: Was 1.1, now 80% confidence
        case "3d":
          return 0.8;
        // FIXED: Was 1.2, now realistic threshold
        case "1w":
          return 0.9;
        // FIXED: Was 1.4, now achievable threshold
        default:
          return 0.5;
      }
    };
    const threshold = getThreshold(data.timeframe);
    const shouldProcessSignal = signalStrength >= threshold;
    console.log(`📈 Signal Processing Check (CALIBRATED):`);
    console.log(`  Signal Strength: ${signalStrength} (threshold: ${threshold})`);
    console.log(`  Should Process: ${shouldProcessSignal}`);
    console.log(`  Timeframe: ${data.timeframe} (threshold fixed from 0.9 → ${threshold})`);
    if (!shouldProcessSignal) {
      console.log(`  ❌ Signal too weak for ${data.timeframe}, skipping...`);
      return;
    }
    console.log(`  ✅ Processing signal: ${results.currentSignal.signalText} (${signalStrength})`);
    const confidence = results.currentSignal.confidence;
    const signalContent = `${data.symbol}_${data.timeframe}_${results.currentSignal.signal}_${Math.round(confidence)}_${Math.round(results.currentPrice)}`;
    const signalId = btoa(signalContent).slice(0, 16);
    if (lastSignalId === signalId) {
      console.log(`  🔄 Same signal ID, skipping...`);
      return;
    }
    console.log(`  🆕 New signal detected! ID: ${signalId}`);
    setLastSignalId(signalId);
    console.log(`🎯 Signal Generation Debug:`, {
      rawSignal: results.currentSignal.signal,
      signalText: results.currentSignal.signalText,
      confidence,
      currentPrice: results.currentPrice,
      timeframe: data.timeframe
    });
    const optimizedLevels = calculateTimeframeOptimizedLevels(
      results.currentPrice,
      data.highs,
      data.lows,
      data.closings,
      data.timeframe,
      results.currentSignal.signal,
      confidence,
      2.5
      // Default R:R ratio
    );
    console.log(`📊 Calculated Levels:`, {
      entryPrice: optimizedLevels.entryPrice,
      target: optimizedLevels.target,
      stopLoss: optimizedLevels.stopLoss,
      riskRewardRatio: optimizedLevels.riskRewardRatio,
      targetPercent: optimizedLevels.targetPercent,
      stopLossPercent: optimizedLevels.stopLossPercent
    });
    const signalEntry = {
      id: signalId,
      timestamp: Date.now(),
      symbol: data.symbol,
      timeframe: data.timeframe,
      signal: results.currentSignal.signal >= 0.5 ? 1 : results.currentSignal.signal <= -0.5 ? -1 : results.currentSignal.signal > 0.1 ? 0.5 : results.currentSignal.signal < -0.1 ? -0.5 : 0,
      signalText: getSignalText(results.currentSignal.signal),
      confidence,
      entryPrice: optimizedLevels.entryPrice,
      target: optimizedLevels.target,
      stopLoss: optimizedLevels.stopLoss,
      riskRewardRatio: Math.min(3, Math.max(1.5, optimizedLevels.riskRewardRatio)),
      strategy: "Combined"
    };
    saveSignalToHistory(signalEntry);
    console.log(`  💾 Signal saved to history: ${signalEntry.signalText} at $${signalEntry.entryPrice}`);
    const adjustedSettings = {
      ...notificationSettings,
      confidenceThreshold: data.timeframe === "1m" ? Math.max(35, notificationSettings.confidenceThreshold - 10) : data.timeframe === "5m" ? Math.max(40, notificationSettings.confidenceThreshold - 5) : notificationSettings.confidenceThreshold
    };
    if (shouldShowNotification(signalEntry, adjustedSettings)) {
      console.log("🔔 SIGNAL NOTIFICATION TRIGGERED:", {
        signal: signalEntry.signalText,
        confidence,
        symbol: data.symbol,
        settings: notificationSettings
      });
      const notification = formatSignalNotification(data.symbol, signalEntry.signalText, confidence, results.currentPrice);
      if (notificationSettings.browserNotifications) {
        console.log("📱 Showing browser notification...");
        showBrowserNotification(notification.title, notification.message);
      } else {
        console.log("❌ Browser notifications disabled in settings");
      }
      if (notificationSettings.soundEnabled) {
        console.log("🔊 Playing audio alert...");
        playSignalAlert(
          signalEntry.signal === 1 ? "buy" : "sell",
          true
          // Always enable audio for signals
        );
      } else {
        console.log("❌ Audio alerts disabled in settings");
      }
    } else {
      console.log("❌ Signal notification not shown (confidence threshold or other filter)");
    }
  };
  const handleNotificationSettingsChange = (newSettings) => {
    setNotificationSettings(newSettings);
  };
  SUPPORTED_SYMBOLS.find((s) => s.value === selectedSymbol);
  const currentTimeframe = SUPPORTED_TIMEFRAMES.find((t) => t.value === selectedTimeframe);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-gray-900 text-white", "data-matrix-id": "src/App.tsx:551:4", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "551", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22min-h-screen%20bg-gray-900%20text-white%22%7D", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-gray-800 border-b border-gray-700 px-6 py-4", "data-matrix-id": "src/App.tsx:553:6", "data-matrix-name": "header", "data-component-path": "src/App.tsx", "data-component-line": "553", "data-component-file": "App.tsx", "data-component-name": "header", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20border-b%20border-gray-700%20px-6%20py-4%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/App.tsx:554:8", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "554", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/App.tsx:555:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "555", "data-component-file": "App.tsx", "data-component-name": "div", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white", "data-matrix-id": "src/App.tsx:556:12", "data-matrix-name": "h1", "data-component-path": "src/App.tsx", "data-component-line": "556", "data-component-file": "App.tsx", "data-component-name": "h1", "data-component-content": "%7B%22className%22%3A%22text-2xl%20font-bold%20text-white%22%7D", children: "Crypto Trading Platform - Live Kraken Data Only" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 text-sm", "data-matrix-id": "src/App.tsx:557:12", "data-matrix-name": "p", "data-component-path": "src/App.tsx", "data-component-line": "557", "data-component-file": "App.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-sm%22%7D", children: "53 Technical Indicators | 24 Trading Strategies | Real-Time Market Data (Kraken API)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-4", "data-matrix-id": "src/App.tsx:559:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "559", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-4%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", "data-matrix-id": "src/App.tsx:561:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "561", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-right%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400 mb-1", "data-matrix-id": "src/App.tsx:562:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "562", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%20mb-1%22%7D", children: "Data Source" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center space-x-2", "data-matrix-id": "src/App.tsx:563:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "563", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20space-x-2%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-2 h-2 rounded-full mr-2 ${dataSource === "kraken" ? "bg-green-400" : "bg-red-400"}`, "data-matrix-id": "src/App.tsx:564:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "564", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-medium text-xs ${dataSource === "kraken" ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/App.tsx:565:16", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "565", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: dataSource === "kraken" ? "Kraken Live" : "Error" })
          ] }),
          lastError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-400 mt-1", "data-matrix-id": "src/App.tsx:570:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "570", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-red-400%20mt-1%22%7D", children: lastError })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", "data-matrix-id": "src/App.tsx:577:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "577", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-right%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/App.tsx:578:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "578", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Real-Time Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", "data-matrix-id": "src/App.tsx:579:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "579", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-2 h-2 rounded-full mr-2 ${dataSource === "kraken" ? "bg-green-400 animate-pulse" : "bg-red-400"}`, "data-matrix-id": "src/App.tsx:580:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "580", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-medium ${dataSource === "kraken" ? "text-green-400" : "text-red-400"}`, "data-matrix-id": "src/App.tsx:581:16", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "581", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: dataSource === "kraken" ? "Live Data" : "Disconnected" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", "data-matrix-id": "src/App.tsx:587:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "587", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-right%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-400", "data-matrix-id": "src/App.tsx:588:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "588", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Last Update" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white font-mono text-sm", "data-matrix-id": "src/App.tsx:589:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "589", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%20text-sm%22%7D", children: (/* @__PURE__ */ new Date()).toLocaleTimeString() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowNotificationSettings(true), className: "flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition-colors", "data-matrix-id": "src/App.tsx:595:12", "data-matrix-name": "button", "data-component-path": "src/App.tsx", "data-component-line": "595", "data-component-file": "App.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22className%22%3A%22flex%20items-center%20space-x-2%20bg-blue-600%20hover%3Abg-blue-700%20text-white%20px-3%20py-2%20rounded%20transition-colors%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", "data-matrix-id": "src/App.tsx:599:14", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "599", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-sm%22%7D", children: "Settings" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EnhancedTradingControls, { selectedSymbol, onSymbolChange: setSelectedSymbol, selectedTimeframe, onTimeframeChange: setSelectedTimeframe, symbols: SUPPORTED_SYMBOLS, timeframes: SUPPORTED_TIMEFRAMES, onRefresh: generateTradingData, "data-matrix-id": "src/App.tsx:606:6", "data-matrix-name": "EnhancedTradingControls", "data-component-path": "src/App.tsx", "data-component-line": "606", "data-component-file": "App.tsx", "data-component-name": "EnhancedTradingControls", "data-component-content": "%7B%22selectedSymbol%22%3A%22%5BIdentifier%5D%22%2C%22onSymbolChange%22%3A%22%5BIdentifier%5D%22%2C%22selectedTimeframe%22%3A%22%5BIdentifier%5D%22%2C%22onTimeframeChange%22%3A%22%5BIdentifier%5D%22%2C%22symbols%22%3A%22%5BIdentifier%5D%22%2C%22timeframes%22%3A%22%5BIdentifier%5D%22%2C%22onRefresh%22%3A%22%5BIdentifier%5D%22%7D" }),
    dataSource !== "kraken" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-red-900 border-l-4 border-red-500 p-4 mx-6 mt-6 rounded", "data-matrix-id": "src/App.tsx:618:8", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "618", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-red-900%20border-l-4%20border-red-500%20p-4%20mx-6%20mt-6%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", "data-matrix-id": "src/App.tsx:619:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "619", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", "data-matrix-id": "src/App.tsx:620:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "620", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex-shrink-0%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-5 w-5 text-red-400", viewBox: "0 0 20 20", fill: "currentColor", "data-matrix-id": "src/App.tsx:621:14", "data-matrix-name": "svg", "data-component-path": "src/App.tsx", "data-component-line": "621", "data-component-file": "App.tsx", "data-component-name": "svg", "data-component-content": "%7B%22className%22%3A%22h-5%20w-5%20text-red-400%22%2C%22viewBox%22%3A%220%200%2020%2020%22%2C%22fill%22%3A%22currentColor%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z", clipRule: "evenodd" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-3", "data-matrix-id": "src/App.tsx:625:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "625", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22ml-3%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-red-800", "data-matrix-id": "src/App.tsx:626:14", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "626", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-sm%20font-medium%20text-red-800%22%7D", children: "Real-Time Data Connection Error" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm text-red-700", "data-matrix-id": "src/App.tsx:629:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "629", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-2%20text-sm%20text-red-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-matrix-id": "src/App.tsx:630:16", "data-matrix-name": "p", "data-component-path": "src/App.tsx", "data-component-line": "630", "data-component-file": "App.tsx", "data-component-name": "p", children: "Unable to connect to Kraken API. All trading signals are based on real market data only. Please check your internet connection and try refreshing the data." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", "data-matrix-id": "src/App.tsx:632:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "632", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22mt-4%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: generateTradingData, className: "bg-red-800 hover:bg-red-900 text-white text-xs font-medium py-1 px-2 rounded", "data-matrix-id": "src/App.tsx:633:16", "data-matrix-name": "button", "data-component-path": "src/App.tsx", "data-component-line": "633", "data-component-file": "App.tsx", "data-component-name": "button", "data-component-content": "%7B%22onClick%22%3A%22%5BIdentifier%5D%22%2C%22className%22%3A%22bg-red-800%20hover%3Abg-red-900%20text-white%20text-xs%20font-medium%20py-1%20px-2%20rounded%22%7D", children: "Retry Connection" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-6 p-6", "data-matrix-id": "src/App.tsx:645:6", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "645", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20flex-col%20lg%3Aflex-row%20gap-6%20p-6%22%7D", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-6", "data-matrix-id": "src/App.tsx:647:8", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "647", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex-1%20space-y-6%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:649:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "649", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:650:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "650", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "🎆 Current Trading Signal" }),
          tradingResults && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(EnhancedSignalDisplay, { symbol: selectedSymbol, timeframe: selectedTimeframe, results: tradingResults, tradingData, onNotificationSettingsChange: handleNotificationSettingsChange, "data-matrix-id": "src/App.tsx:654:14", "data-matrix-name": "EnhancedSignalDisplay", "data-component-path": "src/App.tsx", "data-component-line": "654", "data-component-file": "App.tsx", "data-component-name": "EnhancedSignalDisplay", "data-component-content": "%7B%22symbol%22%3A%22%5BIdentifier%5D%22%2C%22timeframe%22%3A%22%5BIdentifier%5D%22%2C%22results%22%3A%22%5BIdentifier%5D%22%2C%22tradingData%22%3A%22%5BIdentifier%5D%22%2C%22onNotificationSettingsChange%22%3A%22%5BIdentifier%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:662:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "662", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-48%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:663:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "663", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-lg mb-2", "data-matrix-id": "src/App.tsx:664:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "664", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-lg%20mb-2%22%7D", children: isLoading ? "⏳ Loading Signal Data..." : "🎆 Signal Analysis Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-sm", "data-matrix-id": "src/App.tsx:667:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "667", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-sm%22%7D", children: "Current trading signal will be displayed when data loads" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 rounded-lg border border-gray-700", "data-matrix-id": "src/App.tsx:676:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "676", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-900%20rounded-lg%20border%20border-gray-700%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-gray-800 border-b border-gray-700", "data-matrix-id": "src/App.tsx:677:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "677", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22px-6%20py-4%20bg-gray-800%20border-b%20border-gray-700%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", "data-matrix-id": "src/App.tsx:678:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "678", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20items-center%20justify-between%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-white", "data-matrix-id": "src/App.tsx:679:16", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "679", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20text-white%22%7D", children: "🚀 Professional Signal Monitoring System - Live Data" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-400", "data-matrix-id": "src/App.tsx:682:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "682", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-xs%20text-gray-400%22%7D", children: "Real-time WebSocket monitoring with Kraken live data" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", "data-matrix-id": "src/App.tsx:687:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "687", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22p-6%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfessionalSignalDashboard, { onSignalUpdate: () => {
          }, "data-matrix-id": "src/App.tsx:688:14", "data-matrix-name": "ProfessionalSignalDashboard", "data-component-path": "src/App.tsx", "data-component-line": "688", "data-component-file": "App.tsx", "data-component-name": "ProfessionalSignalDashboard", "data-component-content": "%7B%22onSignalUpdate%22%3A%22%5BArrowFunctionExpression%5D%22%7D" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:693:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "693", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:694:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "694", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: [
            "📈 Trading Chart (",
            selectedSymbol,
            " - ",
            currentTimeframe?.label,
            ")"
          ] }),
          tradingData && tradingResults && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TradingChart, { data: tradingData, results: tradingResults, isLoading, symbol: selectedSymbol, timeframe: selectedTimeframe, "data-matrix-id": "src/App.tsx:698:14", "data-matrix-name": "TradingChart", "data-component-path": "src/App.tsx", "data-component-line": "698", "data-component-file": "App.tsx", "data-component-name": "TradingChart", "data-component-content": "%7B%22data%22%3A%22%5BIdentifier%5D%22%2C%22results%22%3A%22%5BIdentifier%5D%22%2C%22isLoading%22%3A%22%5BIdentifier%5D%22%2C%22symbol%22%3A%22%5BIdentifier%5D%22%2C%22timeframe%22%3A%22%5BIdentifier%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-96 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:706:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "706", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-96%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:707:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "707", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-lg mb-2", "data-matrix-id": "src/App.tsx:708:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "708", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-lg%20mb-2%22%7D", children: isLoading ? "⏳ Loading Chart Data..." : "📊 Chart Data Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-sm", "data-matrix-id": "src/App.tsx:711:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "711", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-sm%22%7D", children: isLoading ? "Fetching real-time data from Kraken" : "Chart will display when data loads" }),
            lastError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-red-400 text-xs mt-2", "data-matrix-id": "src/App.tsx:715:20", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "715", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-red-400%20text-xs%20mt-2%22%7D", children: [
              "Error: ",
              lastError
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:725:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "725", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:726:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "726", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "📊 Comprehensive Indicator Dashboard (53 Indicators)" }),
          tradingData && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IndicatorDashboard, { data: tradingData, "data-matrix-id": "src/App.tsx:730:14", "data-matrix-name": "IndicatorDashboard", "data-component-path": "src/App.tsx", "data-component-line": "730", "data-component-file": "App.tsx", "data-component-name": "IndicatorDashboard", "data-component-content": "%7B%22data%22%3A%22%5BIdentifier%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:732:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "732", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-64%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:733:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "733", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-lg mb-2", "data-matrix-id": "src/App.tsx:734:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "734", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-lg%20mb-2%22%7D", children: isLoading ? "⏳ Loading Indicators..." : "📊 Indicators Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-sm", "data-matrix-id": "src/App.tsx:737:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "737", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-sm%22%7D", children: "53 Technical Indicators will be calculated from live data" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:746:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "746", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:747:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "747", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "📋 Signal History & Performance Analytics" }),
          tradingData && tradingResults && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(SignalHistoryComponent, { symbol: selectedSymbol, timeframe: selectedTimeframe, onSignalUpdate: () => {
          }, "data-matrix-id": "src/App.tsx:751:14", "data-matrix-name": "SignalHistoryComponent", "data-component-path": "src/App.tsx", "data-component-line": "751", "data-component-file": "App.tsx", "data-component-name": "SignalHistoryComponent", "data-component-content": "%7B%22symbol%22%3A%22%5BIdentifier%5D%22%2C%22timeframe%22%3A%22%5BIdentifier%5D%22%2C%22onSignalUpdate%22%3A%22%5BArrowFunctionExpression%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:757:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "757", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-48%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:758:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "758", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-lg mb-2", "data-matrix-id": "src/App.tsx:759:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "759", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-lg%20mb-2%22%7D", children: isLoading ? "⏳ Loading Signal History..." : "📋 Signal History Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-sm", "data-matrix-id": "src/App.tsx:762:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "762", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-sm%22%7D", children: "Historical signals and performance metrics will appear here" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:771:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "771", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:772:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "772", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "📈 Signal Frequency Monitor" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SignalFrequencyMonitor, { selectedSymbol, selectedTimeframe, "data-matrix-id": "src/App.tsx:775:12", "data-matrix-name": "SignalFrequencyMonitor", "data-component-path": "src/App.tsx", "data-component-line": "775", "data-component-file": "App.tsx", "data-component-name": "SignalFrequencyMonitor", "data-component-content": "%7B%22selectedSymbol%22%3A%22%5BIdentifier%5D%22%2C%22selectedTimeframe%22%3A%22%5BIdentifier%5D%22%7D" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:782:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "782", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:783:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "783", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "🎯 Comprehensive Strategy Dashboard (24 Strategies)" }),
          tradingData && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(StrategyDashboard, { data: tradingData, "data-matrix-id": "src/App.tsx:787:14", "data-matrix-name": "StrategyDashboard", "data-component-path": "src/App.tsx", "data-component-line": "787", "data-component-file": "App.tsx", "data-component-name": "StrategyDashboard", "data-component-content": "%7B%22data%22%3A%22%5BIdentifier%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:789:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "789", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-48%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:790:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "790", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-lg mb-2", "data-matrix-id": "src/App.tsx:791:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "791", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-lg%20mb-2%22%7D", children: isLoading ? "⏳ Loading Strategy Data..." : "🎯 Strategy Dashboard Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-sm", "data-matrix-id": "src/App.tsx:794:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "794", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-sm%22%7D", children: "24 Trading Strategies will be analyzed from live data" })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:w-80 space-y-6", "data-matrix-id": "src/App.tsx:804:8", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "804", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22lg%3Aw-80%20space-y-6%22%7D", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:806:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "806", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:807:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "807", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "⚡ Quick Trade Panel" }),
          tradingResults && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(QuickTradePanel, { symbol: selectedSymbol, timeframe: selectedTimeframe, results: tradingResults, tradingData, onNotificationSettingsOpen: () => setShowNotificationSettings(true), "data-matrix-id": "src/App.tsx:811:14", "data-matrix-name": "QuickTradePanel", "data-component-path": "src/App.tsx", "data-component-line": "811", "data-component-file": "App.tsx", "data-component-name": "QuickTradePanel", "data-component-content": "%7B%22symbol%22%3A%22%5BIdentifier%5D%22%2C%22timeframe%22%3A%22%5BIdentifier%5D%22%2C%22results%22%3A%22%5BIdentifier%5D%22%2C%22tradingData%22%3A%22%5BIdentifier%5D%22%2C%22onNotificationSettingsOpen%22%3A%22%5BArrowFunctionExpression%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:819:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "819", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-32%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:820:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "820", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-sm mb-2", "data-matrix-id": "src/App.tsx:821:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "821", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-sm%20mb-2%22%7D", children: isLoading ? "⏳ Loading Trade Panel..." : "⚡ Trade Panel Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-xs", "data-matrix-id": "src/App.tsx:824:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "824", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-xs%22%7D", children: "Quick trade controls will appear here" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg border border-gray-700 p-4", "data-matrix-id": "src/App.tsx:833:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "833", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20border%20border-gray-700%20p-4%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4 text-white", "data-matrix-id": "src/App.tsx:834:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "834", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%20text-white%22%7D", children: "📈 Live Indicator Values" }),
          tradingResults && dataSource === "kraken" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IndicatorValues, { results: tradingResults, "data-matrix-id": "src/App.tsx:838:14", "data-matrix-name": "IndicatorValues", "data-component-path": "src/App.tsx", "data-component-line": "838", "data-component-file": "App.tsx", "data-component-name": "IndicatorValues", "data-component-content": "%7B%22results%22%3A%22%5BIdentifier%5D%22%7D" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 flex items-center justify-center bg-gray-900 rounded", "data-matrix-id": "src/App.tsx:842:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "842", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22h-32%20flex%20items-center%20justify-center%20bg-gray-900%20rounded%22%7D", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-matrix-id": "src/App.tsx:843:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "843", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-center%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-400 text-sm mb-2", "data-matrix-id": "src/App.tsx:844:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "844", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-400%20text-sm%20mb-2%22%7D", children: isLoading ? "⏳ Loading Indicators..." : "📈 Live Values Loading..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-500 text-xs", "data-matrix-id": "src/App.tsx:847:18", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "847", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22text-gray-500%20text-xs%22%7D", children: "Real-time indicator values will be displayed" })
          ] }) })
        ] }),
        tradingData && dataSource === "kraken" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg p-4 border border-gray-700", "data-matrix-id": "src/App.tsx:857:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "857", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-4%20border%20border-gray-700%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4", "data-matrix-id": "src/App.tsx:858:14", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "858", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%22%7D", children: "Market Information (Live Data)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-matrix-id": "src/App.tsx:859:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "859", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:860:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "860", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:861:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "861", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Data Source:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-green-400", "data-matrix-id": "src/App.tsx:862:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "862", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-medium%20text-green-400%22%7D", children: "Kraken API (Live)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:866:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "866", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:867:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "867", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Symbol:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", "data-matrix-id": "src/App.tsx:868:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "868", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-mono%22%7D", children: selectedSymbol })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:870:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "870", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:871:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "871", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Timeframe:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/App.tsx:872:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "872", "data-component-file": "App.tsx", "data-component-name": "span", children: currentTimeframe?.label })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:874:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "874", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:875:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "875", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Data Points:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-matrix-id": "src/App.tsx:876:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "876", "data-component-file": "App.tsx", "data-component-name": "span", children: tradingData?.closings.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:878:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "878", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:879:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "879", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Current Price:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", "data-matrix-id": "src/App.tsx:880:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "880", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22font-mono%22%7D", children: tradingResults ? formatPrice(tradingResults.currentPrice) : "--" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:884:16", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "884", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:885:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "885", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "24h Change:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: tradingResults && tradingResults.priceChangePercent >= 0 ? "text-green-400" : "text-red-400", "data-matrix-id": "src/App.tsx:886:18", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "886", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BConditionalExpression%5D%22%7D", children: tradingResults ? formatPercent(tradingResults.priceChangePercent) : "--" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg p-4 border border-gray-700", "data-matrix-id": "src/App.tsx:899:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "899", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-4%20border%20border-gray-700%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4", "data-matrix-id": "src/App.tsx:900:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "900", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%22%7D", children: "Live Trading Features (Kraken Data)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-matrix-id": "src/App.tsx:901:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "901", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/App.tsx:902:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "902", "data-component-file": "App.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-medium text-green-400", "data-matrix-id": "src/App.tsx:903:16", "data-matrix-name": "h4", "data-component-path": "src/App.tsx", "data-component-line": "903", "data-component-file": "App.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22font-medium%20text-green-400%22%7D", children: "Real Market Data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-400", "data-matrix-id": "src/App.tsx:904:16", "data-matrix-name": "p", "data-component-path": "src/App.tsx", "data-component-line": "904", "data-component-file": "App.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "All trading signals are based on real-time data from Kraken exchange. NO simulation or mock data - only live market information." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/App.tsx:909:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "909", "data-component-file": "App.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-medium text-blue-400", "data-matrix-id": "src/App.tsx:910:16", "data-matrix-name": "h4", "data-component-path": "src/App.tsx", "data-component-line": "910", "data-component-file": "App.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22font-medium%20text-blue-400%22%7D", children: "Professional Signal Tracking" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-400", "data-matrix-id": "src/App.tsx:911:16", "data-matrix-name": "p", "data-component-path": "src/App.tsx", "data-component-line": "911", "data-component-file": "App.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Complete signal history with win rate calculation, performance analytics, and outcome tracking based on real market data." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/App.tsx:916:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "916", "data-component-file": "App.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-medium text-purple-400", "data-matrix-id": "src/App.tsx:917:16", "data-matrix-name": "h4", "data-component-path": "src/App.tsx", "data-component-line": "917", "data-component-file": "App.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22font-medium%20text-purple-400%22%7D", children: "Smart Notifications" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-400", "data-matrix-id": "src/App.tsx:918:16", "data-matrix-name": "p", "data-component-path": "src/App.tsx", "data-component-line": "918", "data-component-file": "App.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Audio alerts and browser notifications with confidence-based filtering and customizable alert settings for live trading signals." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-matrix-id": "src/App.tsx:923:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "923", "data-component-file": "App.tsx", "data-component-name": "div", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-medium text-yellow-400", "data-matrix-id": "src/App.tsx:924:16", "data-matrix-name": "h4", "data-component-path": "src/App.tsx", "data-component-line": "924", "data-component-file": "App.tsx", "data-component-name": "h4", "data-component-content": "%7B%22className%22%3A%22font-medium%20text-yellow-400%22%7D", children: "Hotkey Support" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-400", "data-matrix-id": "src/App.tsx:925:16", "data-matrix-name": "p", "data-component-path": "src/App.tsx", "data-component-line": "925", "data-component-file": "App.tsx", "data-component-name": "p", "data-component-content": "%7B%22className%22%3A%22text-sm%20text-gray-400%22%7D", children: "Quick trade actions with keyboard shortcuts: T (Take), I (Ignore), Spacebar (Refresh live data)." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-800 rounded-lg p-4 border border-gray-700", "data-matrix-id": "src/App.tsx:934:10", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "934", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22bg-gray-800%20rounded-lg%20p-4%20border%20border-gray-700%22%7D", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold mb-4", "data-matrix-id": "src/App.tsx:935:12", "data-matrix-name": "h3", "data-component-path": "src/App.tsx", "data-component-line": "935", "data-component-file": "App.tsx", "data-component-name": "h3", "data-component-content": "%7B%22className%22%3A%22text-lg%20font-semibold%20mb-4%22%7D", children: "Classic Signal Display" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-matrix-id": "src/App.tsx:936:12", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "936", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22space-y-3%22%7D", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:937:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "937", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:938:16", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "938", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Current Signal:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${tradingResults?.currentSignal?.signal === 1 ? "text-green-400" : tradingResults?.currentSignal?.signal === -1 ? "text-red-400" : "text-yellow-400"}`, "data-matrix-id": "src/App.tsx:939:16", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "939", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22%5BTemplateLiteral%5D%22%7D", children: tradingResults ? tradingResults.currentSignal.signalText : "Loading..." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", "data-matrix-id": "src/App.tsx:947:14", "data-matrix-name": "div", "data-component-path": "src/App.tsx", "data-component-line": "947", "data-component-file": "App.tsx", "data-component-name": "div", "data-component-content": "%7B%22className%22%3A%22flex%20justify-between%22%7D", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-400", "data-matrix-id": "src/App.tsx:948:16", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "948", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-gray-400%22%7D", children: "Confidence:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-mono", "data-matrix-id": "src/App.tsx:949:16", "data-matrix-name": "span", "data-component-path": "src/App.tsx", "data-component-line": "949", "data-component-file": "App.tsx", "data-component-name": "span", "data-component-content": "%7B%22className%22%3A%22text-white%20font-mono%22%7D", children: tradingResults ? `${tradingResults.currentSignal.confidence.toFixed(1)}%` : "Loading..." })
            ] })
          ] })
        ] })
      ] })
    ] }),
    showNotificationSettings && /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationSettingsComponent, { onClose: () => setShowNotificationSettings(false), onSettingsChange: handleNotificationSettingsChange, "data-matrix-id": "src/App.tsx:960:8", "data-matrix-name": "NotificationSettingsComponent", "data-component-path": "src/App.tsx", "data-component-line": "960", "data-component-file": "App.tsx", "data-component-name": "NotificationSettingsComponent", "data-component-content": "%7B%22onClose%22%3A%22%5BArrowFunctionExpression%5D%22%2C%22onSettingsChange%22%3A%22%5BIdentifier%5D%22%7D" })
  ] });
}
clientExports.createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.StrictMode, { "data-matrix-id": "src/main.tsx:8:2", "data-matrix-name": "StrictMode", "data-component-path": "src/main.tsx", "data-component-line": "8", "data-component-file": "main.tsx", "data-component-name": "StrictMode", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, { "data-matrix-id": "src/main.tsx:10:6", "data-matrix-name": "App", "data-component-path": "src/main.tsx", "data-component-line": "10", "data-component-file": "main.tsx", "data-component-name": "App" }) }) }));
//# sourceMappingURL=index-Kf0NJ8_q.js.map
