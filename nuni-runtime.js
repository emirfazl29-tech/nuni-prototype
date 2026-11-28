/* NUNI prototype runtime — renders the Claude Design (.dc.html) screens: {{holes}}, sc-if, sc-for, events, state, refs. */
(function () {
  let scheduled = false, inst = null, TPL = null, HOST = null, mounted = false;
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p, cb) { const n = typeof p === 'function' ? p(this.state, this.props) : p; this.state = Object.assign({}, this.state, n || {}); schedule(); if (cb) setTimeout(cb, 0); }
    forceUpdate() { schedule(); }
  }
  window.DCLogic = DCLogic;
  function schedule() { if (scheduled || !mounted) return; scheduled = true; requestAnimationFrame(() => { scheduled = false; update(); }); }
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false; if (path === 'null') return null; if (path === 'undefined') return undefined;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    let v = scope; for (const p of path.split('.')) { if (v == null) return undefined; v = v[p]; } return v;
  }
  const holeOnly = (s) => { const m = s.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/); return m ? m[1] : null; };
  const fill = (s, scope) => s.replace(HOLE, (_, p) => { const v = lookup(p, scope); return v == null || typeof v === 'function' || v === false ? '' : String(v); });
  const EVT = { onclick: 'click', ondoubleclick: 'dblclick', onchange: 'change', oninput: 'input', onkeydown: 'keydown', onkeyup: 'keyup', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave', onpointerdown: 'pointerdown', onpointerup: 'pointerup', onpointermove: 'pointermove', onpointerleave: 'pointerleave', onfocus: 'focus', onblur: 'blur', onsubmit: 'submit', ontouchstart: 'touchstart', onmousedown: 'mousedown', onmouseup: 'mouseup', onscroll: 'scroll' };
  function proc(node, scope) {
    if (node.nodeType === 3) { if (node.nodeValue.includes('{{')) node.nodeValue = fill(node.nodeValue, scope); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-if') {
      const p = holeOnly(node.getAttribute('value') || ''); const v = p ? lookup(p, scope) : false; const parent = node.parentNode;
      if (v) { const kids = [...node.childNodes]; kids.forEach((k) => parent.insertBefore(k, node)); kids.forEach((k) => proc(k, scope)); }
      parent.removeChild(node); return;
    }
    if (tag === 'sc-for') {
      const p = holeOnly(node.getAttribute('list') || ''); const arr = (p ? lookup(p, scope) : []) || []; const as = node.getAttribute('as') || 'item'; const parent = node.parentNode;
      Array.from(arr).forEach((item, i) => { const sc = Object.assign(Object.create(scope), { [as]: item, index: i }); [...node.childNodes].forEach((k) => { const c = k.cloneNode(true); parent.insertBefore(c, node); proc(c, sc); }); });
      parent.removeChild(node); return;
    }
    for (const a of [...node.attributes]) {
      const lname = a.name.toLowerCase();
      if (!a.value.includes('{{')) { if (EVT[lname]) node.removeAttribute(a.name); continue; }
      const p = holeOnly(a.value);
      if (p !== null) {
        const v = lookup(p, scope);
        if (EVT[lname] || (lname.startsWith('on') && typeof v === 'function')) { node.removeAttribute(a.name); if (typeof v === 'function') { node.__ev = node.__ev || {}; node.__ev[EVT[lname] || lname.slice(2)] = v; } continue; }
        if (lname === 'ref') { node.removeAttribute(a.name); if (typeof v === 'function') node.__ref = v; continue; }
        if (lname === 'value' && (tag === 'input' || tag === 'textarea' || tag === 'select')) node.__value = v == null ? '' : String(v);
        if (lname === 'checked' || lname === 'disabled' || lname === 'selected') { if (v) node.setAttribute(a.name, ''); else node.removeAttribute(a.name); node['__' + lname] = !!v; continue; }
        if (v == null || v === false || typeof v === 'function') { if (/^aria-/.test(lname)) node.setAttribute(a.name, String(!!v)); else node.removeAttribute(a.name); }
        else node.setAttribute(a.name, String(v));
      } else node.setAttribute(a.name, fill(a.value, scope));
    }
    if (tag === 'svg') { node.querySelectorAll('*').forEach((el) => { for (const a of [...el.attributes]) if (a.value.includes('{{')) el.setAttribute(a.name, fill(a.value, scope)); }); return; }
    [...node.childNodes].forEach((k) => proc(k, scope));
  }
  // ---- DOM patching (keeps canvases & running animations alive) ----
  function bind(el) {
    if (!el.__ev) return;
    el.__h = el.__h || {}; el.__inst = el.__inst || {};
    for (const [evt, fn] of Object.entries(el.__ev)) { el.__h[evt] = fn; if (!el.__inst[evt]) { el.__inst[evt] = 1; el.addEventListener(evt, (e) => { const f = el.__h && el.__h[evt]; if (f) { if (evt === 'submit') e.preventDefault(); f(e); } }); } }
  }
  const refs = [];
  function fresh(el) { if (el.nodeType !== 1) return; bind(el); props(el, el); if (el.__ref) refs.push([el.__ref, el]); [...el.childNodes].forEach(fresh); }
  function props(dst, src) {
    if (src.__value != null && dst.value !== src.__value && document.activeElement !== dst) dst.value = src.__value;
    if (src.__checked != null) dst.checked = src.__checked;
  }
  function patch(oldEl, newEl) {
    // attributes
    for (const a of [...oldEl.attributes]) if (!newEl.hasAttribute(a.name)) oldEl.removeAttribute(a.name);
    for (const a of [...newEl.attributes]) if (oldEl.getAttribute(a.name) !== a.value) oldEl.setAttribute(a.name, a.value);
    oldEl.__h = oldEl.__h || {}; for (const k of Object.keys(oldEl.__h)) oldEl.__h[k] = null;
    if (newEl.__ev) { oldEl.__ev = newEl.__ev; bind(oldEl); }
    props(oldEl, newEl);
    if (oldEl.tagName === 'svg' || oldEl.tagName === 'SVG') { if (oldEl.innerHTML !== newEl.innerHTML) oldEl.innerHTML = newEl.innerHTML; return; }
    patchKids(oldEl, newEl);
  }
  function same(a, b) { return a.nodeType === b.nodeType && (a.nodeType !== 1 || (a.tagName === b.tagName && (a.getAttribute('key') || '') === (b.getAttribute('key') || ''))); }
  function patchKids(oldP, newP) {
    const o = [...oldP.childNodes], n = [...newP.childNodes];
    for (let i = 0; i < n.length; i++) {
      const nn = n[i], on = o[i];
      if (!on) { oldP.appendChild(document.adoptNode(nn)); fresh(nn); continue; }
      if (!same(on, nn)) { oldP.replaceChild(document.adoptNode(nn), on); fresh(nn); continue; }
      if (nn.nodeType === 3) { if (on.nodeValue !== nn.nodeValue) on.nodeValue = nn.nodeValue; continue; }
      if (nn.nodeType === 1) patch(on, nn);
    }
    for (let i = n.length; i < o.length; i++) oldP.removeChild(o[i]);
  }
  function build() {
    let vals = {};
    try { vals = inst.renderVals() || {}; } catch (e) { console.error('renderVals', e); }
    const frag = INERT.createElement('div'); frag.innerHTML = TPL; [...frag.childNodes].forEach((k) => proc(k, vals));
    return frag;
  }
  function update() { const frag = build(); refs.length = 0; patchKids(HOST, frag); refs.splice(0).forEach(([f, el]) => { try { f(el); } catch (e) { console.error(e); } }); }
  function fit() {
    const root = HOST.firstElementChild; if (!root) return;
    const w = root.offsetWidth, h = root.offsetHeight; const phone = w < 600;
    const vw = window.innerWidth, vh = window.innerHeight;
    let s = phone && vw < 560 ? vw / w : Math.min(1, (vw - 40) / w, (vh - 40) / h);
    STAGE.style.width = w * s + 'px'; STAGE.style.height = h * s + 'px';
    HOST.style.transform = 'scale(' + s + ')';
    document.body.classList.toggle('full', phone && vw < 560);
  }
  let STAGE; const INERT = document.implementation.createHTMLDocument('t');
  function mount() {
    const x = document.getElementById('nuni-dc') || document.querySelector('x-dc');
    const box = x.content ? x.content : x;
    const helm = box.querySelector('helmet');
    if (helm) { [...helm.children].forEach((c) => { const n = document.importNode(c, true); document.head.appendChild(n); }); helm.remove(); }
    const tmp = INERT.createElement('div'); [...box.childNodes].forEach((c) => tmp.appendChild(INERT.importNode(c, true)));
    TPL = tmp.innerHTML; x.remove();
    const sc = document.querySelector('script[type="text/x-dc"]');
    let props = {};
    try { const dp = JSON.parse(sc.getAttribute('data-props') || '{}'); for (const [k, v] of Object.entries(dp)) if (k[0] !== '$' && v && 'default' in v) props[k] = v.default; } catch (e) {}
    try { const C = new Function('DCLogic', sc.textContent + '\n;return Component;')(DCLogic); inst = new C(props); if (!inst.state) inst.state = {}; } catch (e) { console.error(e); inst = { renderVals: () => ({}), state: {} }; }
    STAGE = document.createElement('div'); STAGE.id = 'nuni-stage';
    HOST = document.createElement('div'); HOST.id = 'nuni-host';
    STAGE.appendChild(HOST); document.body.appendChild(STAGE);
    const frag = build(); [...frag.childNodes].forEach((k) => { HOST.appendChild(document.adoptNode(k)); fresh(k); });
    mounted = true;
    refs.splice(0).forEach(([f, el]) => { try { f(el); } catch (e) { console.error(e); } });
    try { inst.componentDidMount && inst.componentDidMount(); } catch (e) { console.error(e); }
    fit(); window.addEventListener('resize', fit);
    if (window.NUNI_AFTER) setTimeout(() => (location.href = window.NUNI_AFTER[0]), window.NUNI_AFTER[1]);
    window.addEventListener('pagehide', () => { try { inst.componentWillUnmount && inst.componentWillUnmount(); } catch (e) {} });
  }
  const css = document.createElement('style');
  css.textContent = 'html,body{margin:0;min-height:100%;background:#1E1747}body{display:flex;align-items:center;justify-content:center;min-height:100vh;overflow-x:hidden}#nuni-stage{position:relative;flex-shrink:0;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}#nuni-host{transform-origin:0 0;position:absolute;left:0;top:0}body.full{display:block;background:#fff}body.full #nuni-stage{border-radius:0;box-shadow:none}';
  document.head.appendChild(css);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
