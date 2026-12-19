// Ways of Seeing: a map of thinkers in an open, endless field.
// People and concepts are laid out once (deterministically) and drawn on one canvas.
// Three kinds of line join them: personal connections between people, concepts
// shared between authors, and figures named in an author's text.
// Clicking a person opens the reader; clicking a line tells its story.
(() => {
  "use strict";

  const AUTHORS = window.AUTHORS, CONCEPTS = window.CONCEPTS, PEOPLE = window.PEOPLE;
  const TEXTS = window.TEXTS || {}, R = window.RESEARCH || { links: [], sources: [], authors: {} };

  const SERIF = '"Cormorant Garamond", "Iowan Old Style", Georgia, serif';
  const SANS = 'Inter, system-ui, -apple-system, sans-serif';
  const COL = { ink: "#ece6da", dim: "#a39d92", personal: "#e9b35a", concept: "#a9b8ff", appears: "#ece6da", board: "#78d3bd" };

  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d");
  let vw = 0, vh = 0, dpr = 1;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hash = (i, j, k) => { let h = (i * 374761393 + j * 668265263 + k * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const textToAuthor = (tid) => (tid.startsWith("adorno") ? "adorno" : tid);
  const sourceById = Object.fromEntries((R.sources || []).map((s) => [s.id, s]));

  // "1892–1940" | "b. 1941" | "c. 428–348 BCE" -> { born, died } (BCE as negative years, died null if living)
  function years(d) {
    const nums = (String(d).match(/\d+/g) || []).map(Number), bce = /BCE/.test(d) ? -1 : 1;
    return { born: nums[0] * bce, died: /^b\./.test(d) || nums[1] === undefined ? null : nums[1] * bce };
  }

  // ------------------------------------------------------------------ graph
  const nodes = [], byId = {};
  const authorIds = new Set(AUTHORS.map((a) => a.id));
  for (const p of PEOPLE) {
    const author = authorIds.has(p.id);
    const n = {
      type: "person", id: p.id, p, author: author ? AUTHORS.find((a) => a.id === p.id) : null,
      name: p.name, dates: p.dates,
      font: author ? 34 : 21, avatar: author ? 42 : 26, ...years(p.dates),
    };
    n.bw = author ? 460 : 320; n.bh = author ? 230 : 160; n.mass = author ? 3 : 1.4;
    nodes.push(n); byId["p:" + p.id] = n;
  }
  for (const c of CONCEPTS) {
    const n = { type: "concept", id: c.id, c, name: c.name, font: 24, bw: 360, bh: 110, mass: 1 };
    nodes.push(n); byId["c:" + c.id] = n;
  }
  const person = (id) => byId["p:" + id];
  const concept = (id) => byId["c:" + id];

  const edges = [];
  for (const c of CONCEPTS) for (const a of c.authors) edges.push({ kind: "concept", a: concept(c.id), b: person(a), concept: c });
  for (const p of PEOPLE) {
    if (!p.in) continue;
    const seen = new Set();
    for (const [tid, count] of Object.entries(p.in)) {
      const aid = textToAuthor(tid);
      if (seen.has(aid) || !person(aid)) continue;
      seen.add(aid);
      edges.push({ kind: "appears", a: person(p.id), b: person(aid), count, tid });
    }
  }
  for (const l of R.links || []) {
    if (!person(l.a) || !person(l.b)) continue;
    edges.push({ kind: "personal", a: person(l.a), b: person(l.b), link: l });
  }
  const edgesOf = (n) => edges.filter((e) => e.a === n || e.b === n);

  // ------------------------------------------------------------------ layout
  function layout() {
    // seed: authors on a wide ring, everyone else near the people they connect to
    AUTHORS.forEach((a, k) => {
      const n = person(a.id), t = (k / AUTHORS.length) * Math.PI * 2;
      n.x = Math.cos(t) * 1500; n.y = Math.sin(t) * 1100;
    });
    const placed = new Set(AUTHORS.map((a) => "p:" + a.id));
    nodes.forEach((n, k) => {
      if (placed.has((n.type === "person" ? "p:" : "c:") + n.id)) return;
      const nb = edgesOf(n).map((e) => (e.a === n ? e.b : e.a)).filter((m) => m.x !== undefined);
      const cx = nb.length ? nb.reduce((s, m) => s + m.x, 0) / nb.length : 0;
      const cy = nb.length ? nb.reduce((s, m) => s + m.y, 0) / nb.length : 0;
      n.x = cx * 1.15 + (hash(k, 1, 5) - 0.5) * 700;
      n.y = cy * 1.15 + (hash(k, 2, 5) - 0.5) * 700;
    });
    for (const n of nodes) { n.vx = 0; n.vy = 0; }
    const spring = { personal: [520, 0.03], concept: [640, 0.012], appears: [480, 0.02] };
    const STEPS = 1100;
    for (let step = 0; step < STEPS; step++) {
      const heat = 1 - step / STEPS;
      // long-range repulsion spreads everything out
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y; const d2 = dx * dx + dy * dy + 1, d = Math.sqrt(d2);
        const f = 60000 / d2 * Math.min(4, 1 + 600 / d);
        dx /= d; dy /= d;
        a.vx -= dx * f / a.mass; a.vy -= dy * f / a.mass; b.vx += dx * f / b.mass; b.vy += dy * f / b.mass;
      }
      for (const e of edges) {
        const [rest, k] = spring[e.kind];
        let dx = e.b.x - e.a.x, dy = e.b.y - e.a.y; const d = Math.hypot(dx, dy) || 1;
        const f = (d - rest) * k; dx /= d; dy /= d;
        e.a.vx += dx * f / e.a.mass; e.a.vy += dy * f / e.a.mass; e.b.vx -= dx * f / e.b.mass; e.b.vy -= dy * f / e.b.mass;
      }
      for (const n of nodes) {
        n.vx -= n.x * 0.0012; n.vy -= n.y * 0.0016;
        n.vx = clamp(n.vx * 0.85, -60, 60); n.vy = clamp(n.vy * 0.85, -60, 60);
        n.x += n.vx * (0.3 + heat); n.y += n.vy * (0.3 + heat);
      }
      // hard collisions between label boxes
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const ox = (a.bw + b.bw) / 2 - Math.abs(a.x - b.x), oy = (a.bh + b.bh) / 2 - Math.abs(a.y - b.y);
        if (ox <= 0 || oy <= 0) continue;
        const wa = b.mass / (a.mass + b.mass), wb = 1 - wa;
        if (ox / a.bw < oy / a.bh) { const s = a.x < b.x ? -1 : 1; a.x += s * ox * wa; b.x -= s * ox * wb; }
        else { const s = a.y < b.y ? -1 : 1; a.y += s * oy * wa; b.y -= s * oy * wb; }
      }
    }
    // curve each line a little, consistently
    edges.forEach((e, k) => {
      const len = Math.hypot(e.b.x - e.a.x, e.b.y - e.a.y) || 1;
      e.bend = (e.kind === "personal" ? 0.12 : 0.2) * (hash(k, 3, 3) - 0.5) * 2 * len;
    });
  }

  let bounds = { x0: 0, y0: 0, x1: 1, y1: 1 }, boundsM = bounds, boundsT = bounds;
  function measureBounds() {
    const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const n of nodes) {
      n.mx = n.x; n.my = n.y;
      b.x0 = Math.min(b.x0, n.x - n.bw / 2); b.x1 = Math.max(b.x1, n.x + n.bw / 2);
      b.y0 = Math.min(b.y0, n.y - n.bh / 2); b.y1 = Math.max(b.y1, n.y + n.bh / 2);
    }
    boundsM = bounds = b;
  }

  // ------------------------------------------------------------------ timeline
  // One axis, linear in years, with a single marked break between antiquity and 1740
  // (otherwise two thousand empty years would push Plato and Socrates out of sight).
  const TL = { px: 30, gap: 900, a0: -480, a1: -340, m0: 1740, m1: 2030, now: new Date().getFullYear() };
  const yearX = (y) => (y < 0 ? (y - TL.a1) * TL.px - TL.gap : (y - TL.m0) * TL.px);
  const people = () => nodes.filter((n) => n.type === "person");
  function timelineLayout() {
    const X0 = yearX(TL.a0), X1 = yearX(TL.m1), margin = 500;
    const sFit = (vw * 0.92) / (X1 - X0 + margin * 2);
    // pack names into lanes alternating above / below the axis, sized so the overview doesn't overlap
    const lanes = [], order = [...people()].sort((a, b) => a.born - b.born);
    for (const n of order) {
      const px = clamp(n.font * sFit, n.author ? 13 : 10.5, 200);
      font(n.author ? "500" : "400", px);
      const screenW = Math.max(ctx.measureText(n.name).width, 22) + 14;
      font(n.author ? "500" : "400", n.font);
      const w = Math.max(screenW / sFit, ctx.measureText(n.name).width + 60, n.avatar * 2.4);
      const x = yearX(n.born), left = x - w / 2;
      let lane = lanes.find((l) => l.right < left);
      if (!lane) { const k = lanes.length; lane = { k: (k >> 1) + 1, side: k % 2 ? 1 : -1, right: 0 }; lanes.push(lane); }
      lane.right = x + w / 2;
      n.tlane = lane;
      n.tx = x;
    }
    const laneH = Math.max(50 / sFit, 190);
    for (const n of order) n.ty = tyAt(n, sFit);
    for (const n of nodes) if (n.type === "concept") { n.tx = n.mx; n.ty = n.my; }
    const ys = order.map((n) => n.ty);
    boundsT = { x0: X0 - margin, x1: X1 + margin, y0: Math.min(...ys) - laneH * 0.8, y1: Math.max(...ys) + laneH * 0.8 };
    // personal arcs bow away from the axis
    for (const e of edges) {
      if (e.kind !== "personal") continue;
      const len = Math.abs(e.b.tx - e.a.tx) || 1, up = (e.a.ty + e.b.ty) / 2 < 0 ? -1 : 1;
      e.tbend = up * Math.sign(e.b.tx - e.a.tx || 1) * Math.min(len * 0.28, laneH * 3);
    }
  }

  // rows stay close to the line at every zoom: their spacing is set in screen pixels, not years
  function tyAt(n, s) {
    const L = Math.max(50 / s, 190), side = n.tlane.side;
    return side * (n.tlane.k * L - (side < 0 ? L * 0.25 : -L * 0.1));
  }
  function trackLanes() {
    for (const n of nodes) if (n.tlane) n.ty = tyAt(n, cam.s);
  }

  let mode = "map", mix = 0, morph = null;
  function setMode(m, { animate = true } = {}) {
    if (m === mode) return;
    mode = m;
    const tl = m === "timeline";
    bounds = tl ? boundsT : boundsM;
    sMin = fitScale() * 0.25; sMax = fitScale() * 40;
    morph = { t0: performance.now(), dur: animate ? 1200 : 0, from: nodes.map((n) => [n.x, n.y]), m0: mix, m1: tl ? 1 : 0 };
    document.body.classList.toggle("timeline", tl);
    document.querySelectorAll(".mode button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === m)));
    hover = null;
    const keep = selected && selected.type === "node" && selected.node.type === "person";
    if (selected && !keep && tl) select(null);
    if (keep) {
      const n = selected.node;
      const s2 = fitScale() * 2.2;
      flyTo(tl ? n.tx : n.mx, tl ? tyAt(n, s2) : n.my, s2, animate ? 1200 : 0);
    } else flyTo((bounds.x0 + bounds.x1) / 2, (bounds.y0 + bounds.y1) / 2, fitScale(), animate ? 1200 : 0);
    requestDraw();
  }
  function stepMorph(now) {
    if (!morph) return false;
    const t = morph.dur ? clamp((now - morph.t0) / morph.dur, 0, 1) : 1;
    const u = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const tl = mode === "timeline";
    nodes.forEach((n, i) => {
      const [x0, y0] = morph.from[i];
      n.x = x0 + ((tl ? n.tx : n.mx) - x0) * u; n.y = y0 + ((tl ? n.ty : n.my) - y0) * u;
    });
    mix = morph.m0 + (morph.m1 - morph.m0) * u;
    if (t >= 1) morph = null;
    return true;
  }

  // ------------------------------------------------------------------ camera
  const cam = { x: 0, y: 0, s: 0.5 };
  let sMin = 0.05, sMax = 4, fly = null, inertia = null;
  const sx = (x) => (x - cam.x) * cam.s + vw / 2;
  const sy = (y) => (y - cam.y) * cam.s + vh / 2;
  const toWorld = (px, py) => ({ x: cam.x + (px - vw / 2) / cam.s, y: cam.y + (py - vh / 2) / cam.s });
  const fitScale = () => Math.min((vw * 0.92) / (bounds.x1 - bounds.x0), (vh - 130) / (bounds.y1 - bounds.y0));
  const readerOpen = () => !reader.hidden && vw > 900;
  // the visible centre shifts left when the reader covers the right side
  const viewCenterX = () => (readerOpen() ? (vw - reader.offsetWidth - 16) / 2 : vw / 2);

  function zoomAt(px, py, f) {
    const p = toWorld(px, py);
    cam.s = clamp(cam.s * f, sMin, sMax);
    cam.x = p.x - (px - vw / 2) / cam.s; cam.y = p.y - (py - vh / 2) / cam.s;
    requestDraw();
  }
  function panBy(dx, dy) { cam.x -= dx / cam.s; cam.y -= dy / cam.s; requestDraw(); }
  function flyTo(x, y, s, ms) {
    inertia = null;
    s = clamp(s, sMin, sMax);
    // aim so the point lands in the visible centre (left of the reader, if open)
    x += (vw / 2 - viewCenterX()) / s;
    const dist = Math.hypot(x - cam.x, y - cam.y);
    const bump = Math.max(0, Math.log((dist * Math.min(cam.s, s)) / (Math.min(vw, vh) * 0.6)));
    fly = { x0: cam.x, y0: cam.y, l0: Math.log(cam.s), x1: x, y1: y, l1: Math.log(s), bump, t0: performance.now(), dur: ms ?? clamp(700 + bump * 300, 700, 1700) };
    requestDraw();
  }
  function stepFly(now) {
    if (!fly) return false;
    const t = clamp((now - fly.t0) / fly.dur, 0, 1);
    const u = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    cam.x = fly.x0 + (fly.x1 - fly.x0) * u; cam.y = fly.y0 + (fly.y1 - fly.y0) * u;
    cam.s = Math.exp(fly.l0 + (fly.l1 - fly.l0) * u - fly.bump * Math.sin(Math.PI * u));
    if (t >= 1) fly = null;
    return true;
  }
  function stepInertia(dt) {
    if (!inertia) return false;
    const k = Math.pow(0.92, dt / 16);
    inertia.vx *= k; inertia.vy *= k;
    panBy(inertia.vx * dt, inertia.vy * dt);
    if (Math.hypot(inertia.vx, inertia.vy) < 0.01) inertia = null;
    return !!inertia;
  }

  // ------------------------------------------------------------------ state
  let hover = null, selected = null; // {type:'node', node} | {type:'edge', edge}

  function focusSet() {
    const t = hover || selected;
    if (!t) return null;
    const ns = new Set(), es = new Set();
    if (t.type === "node") {
      ns.add(t.node);
      for (const e of edgesOf(t.node)) { es.add(e); ns.add(e.a); ns.add(e.b); }
    } else { es.add(t.edge); ns.add(t.edge.a); ns.add(t.edge.b); }
    return { ns, es };
  }

  // ------------------------------------------------------------------ drawing
  let queued = false, lastT = 0, lastCam = null;
  const starOff = [[0, 0], [0, 0], [0, 0]];
  function requestDraw() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  function frame(now) {
    queued = false;
    const dt = lastT ? Math.min(now - lastT, 50) : 16; lastT = now;
    const moving = stepFly(now) | stepInertia(dt);
    if (mode === "timeline") trackLanes();
    stepMorph(now);
    if (mode === "timeline" && !morph) for (const n of nodes) if (n.tlane) n.y = n.ty;
    draw();
    if (moving || fly || inertia || morph) requestDraw();
  }

  function drawStars() {
    if (lastCam) {
      const dx = (cam.x - lastCam.x) * cam.s, dy = (cam.y - lastCam.y) * cam.s;
      [0.08, 0.18, 0.32].forEach((f, i) => { starOff[i][0] += dx * f; starOff[i][1] += dy * f; });
    }
    lastCam = { x: cam.x, y: cam.y };
    const layers = [[0.1, 120, 0.35], [0.2, 190, 0.6], [0.3, 300, 0.9]];
    layers.forEach(([p, cell, bright], li) => {
      const sl = clamp(Math.pow(cam.s / 0.4, p), 0.4, 2.5), size = cell * sl;
      const [ox, oy] = starOff[li];
      const i0 = Math.floor((ox - vw / 2) / size), i1 = Math.floor((ox + vw / 2) / size);
      const j0 = Math.floor((oy - vh / 2) / size), j1 = Math.floor((oy + vh / 2) / size);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        const h = hash(i, j, li + 11);
        if (h > 0.5) continue;
        const x = (i + hash(i, j, li + 3)) * size - ox + vw / 2, y = (j + hash(i, j, li + 5)) * size - oy + vh / 2;
        const r = (0.5 + hash(i, j, li + 9) * 0.9) * Math.sqrt(sl) * (0.7 + li * 0.25);
        ctx.globalAlpha = bright * (0.2 + hash(i, j, li + 13) * 0.8);
        ctx.fillStyle = h < 0.03 ? "#f3d9a4" : "#dfe3ec";
        ctx.fillRect(x - r / 2, y - r / 2, r, r);
      }
    });
    ctx.globalAlpha = 1;
  }

  function curve(e) {
    const x1 = e.a.x, y1 = e.a.y, x2 = e.b.x, y2 = e.b.y, len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const bend = e.tbend === undefined ? e.bend : e.bend + (e.tbend - e.bend) * mix;
    return { x1, y1, x2, y2, mx: (x1 + x2) / 2 - (y2 - y1) / len * bend, my: (y1 + y2) / 2 + (x2 - x1) / len * bend };
  }
  const font = (style, px, fam = SERIF) => (ctx.font = `${style} ${px.toFixed(1)}px ${fam}`);

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#08080b"; ctx.fillRect(0, 0, vw, vh);
    const g = ctx.createRadialGradient(vw / 2, vh / 2, 0, vw / 2, vh / 2, Math.max(vw, vh) * 0.8);
    g.addColorStop(0, "rgba(40, 34, 54, 0.32)"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, vw, vh);
    drawStars();
    document.body.classList.toggle("deep", cam.s > fitScale() * 1.8);

    const F = focusSet();
    const s = cam.s;
    if (mix > 0) drawAxis(F, s);

    // lines: faint ones first, personal connections on top
    ctx.lineCap = "round";
    for (const kind of ["appears", "concept", "board", "personal"]) {
      for (const e of edges) {
        if (e.kind !== kind) continue;
        const on = F && F.es.has(e);
        const c = curve(e);
        const x1 = sx(c.x1), y1 = sy(c.y1), x2 = sx(c.x2), y2 = sy(c.y2);
        if (Math.max(x1, x2) < -200 || Math.min(x1, x2) > vw + 200 || Math.max(y1, y2) < -200 || Math.min(y1, y2) > vh + 200) continue;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(sx(c.mx), sy(c.my), x2, y2);
        ctx.setLineDash(kind === "appears" ? [2, 5] : kind === "board" ? [7, 5] : []);
        ctx.strokeStyle = COL[kind];
        const base = { personal: 0.55, concept: 0.13, appears: 0.22, board: 0.6 }[kind];
        const fade = kind === "personal" || kind === "board" ? 1 - mix * 0.6 : 1 - mix;
        if (fade <= 0.01) continue;
        ctx.globalAlpha = on ? 0.95 : (F ? base * 0.3 : base) * fade;
        ctx.lineWidth = kind === "personal" || kind === "board" ? (on ? 2.6 : 1.6) : on ? 1.6 : 1;
        ctx.stroke();
      }
    }
    ctx.setLineDash([]); ctx.globalAlpha = 1;

    // nodes
    for (const n of nodes) {
      const x = sx(n.x), y = sy(n.y);
      const m = 300 + n.font * s * 4;
      if (x < -m || x > vw + m || y < -m || y > vh + m) continue;
      const on = F && F.ns.has(n), dim = F && !on;
      const isSel = selected && selected.type === "node" && selected.node === n;
      ctx.globalAlpha = dim ? 0.28 : 1;
      if (n.type === "concept") {
        if (mix > 0.99) { n.hw = undefined; continue; }
        ctx.globalAlpha *= 1 - mix;
        const px = clamp(n.font * s, 12, 110);
        font("italic 500", px);
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = on ? COL.concept : "#cfc8bb";
        ctx.fillText(n.name, x, y);
        n.hw = ctx.measureText(n.name).width / 2 + 8; n.hh = px * 0.7;
      } else {
        const tlMin = mix > 0.5;
        const r = clamp(n.avatar * s, tlMin ? (n.author ? 11 : 8) : n.author ? 13 : 9, n.author ? 200 : 140);
        drawAvatar(n, x, y - r * 0.35, r, isSel || (hover && hover.node === n));
        const px = clamp(n.font * s, tlMin ? (n.author ? 13 : 10.5) : n.author ? 15 : 12, n.author ? 130 : 90);
        font(n.author ? "500" : "400", px);
        ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillStyle = on && n.author ? COL.personal : n.author ? COL.ink : "#c2bcb0";
        const ty = y + r * 0.65 + 5;
        ctx.fillText(n.name, x, ty);
        const w = ctx.measureText(n.name).width;
        if (px > (n.author ? 17 : 13) && (n.author || mix > 0.5)) {
          font("400", px * 0.42, SANS); ctx.fillStyle = "#8f897f";
          ctx.fillText(n.dates, x, ty + px * 1.05);
        }
        n.hw = Math.max(w / 2, r) + 6; n.hTop = y - r * 1.35 - 4; n.hBot = ty + px * (n.author ? 1.6 : 1.1);
      }
    }
    ctx.globalAlpha = 1;
  }

  const yearLabel = (y) => (y < 0 ? `${-y} BCE` : String(y));
  function drawAxis(F, s) {
    const y = sy(0), pxy = TL.px * s;
    ctx.save();
    ctx.globalAlpha = mix;
    // the two stretches of the line, and the break between them
    ctx.strokeStyle = "rgba(236,230,218,0.35)"; ctx.lineWidth = 1;
    for (const [a, b] of [[TL.a0, TL.a1], [TL.m0, TL.m1]]) { ctx.beginPath(); ctx.moveTo(sx(yearX(a)), y); ctx.lineTo(sx(yearX(b)), y); ctx.stroke(); }
    const g0 = sx(yearX(TL.a1)), g1 = sx(yearX(TL.m0));
    ctx.setLineDash([3, 6]); ctx.beginPath(); ctx.moveTo(g0, y); ctx.lineTo(g1, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    font("italic 400", clamp(15 * s / 0.1, 12, 22)); ctx.fillStyle = "#8f897f";
    ctx.fillText("≈ 2,000 years", (g0 + g1) / 2, y + 16);
    // year ticks, as fine as the zoom allows
    const step = [1, 5, 10, 25, 50, 100].find((k) => k * pxy >= 64) || 100;
    font("400", 11, SANS); ctx.textBaseline = "top";
    for (const [a, b] of [[TL.a0, TL.a1], [TL.m0, TL.m1]]) {
      for (let yr = Math.ceil(a / step) * step; yr <= b; yr += step) {
        const x = sx(yearX(yr));
        if (x < -40 || x > vw + 40) continue;
        const major = yr % (step * 2) === 0 || step >= 50;
        ctx.fillStyle = "rgba(236,230,218,0.35)"; ctx.fillRect(x - 0.5, y - (major ? 5 : 3), 1, major ? 10 : 6);
        if (major) { ctx.fillStyle = "#7d776d"; ctx.fillText(yearLabel(yr), x, y + 9); }
      }
    }
    // pins from each name to its birth year, and lifespans for whoever is in focus
    for (const n of people()) {
      const x = sx(yearX(n.born)), on = F && F.ns.has(n);
      if (x < -50 || x > vw + 50) continue;
      ctx.globalAlpha = mix * (on ? 0.6 : F ? 0.06 : 0.16);
      ctx.strokeStyle = on ? COL.personal : COL.ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, sy(n.y)); ctx.stroke();
      ctx.globalAlpha = mix * (on ? 1 : 0.5);
      ctx.fillStyle = on ? COL.personal : COL.ink;
      ctx.beginPath(); ctx.arc(x, y, on ? 3.5 : 2, 0, Math.PI * 2); ctx.fill();
    }
    if (F) for (const n of F.ns) {
      if (n.type !== "person") continue;
      const main = (hover && hover.node === n) || (selected && selected.node === n);
      const x0 = sx(yearX(n.born)), x1 = sx(yearX(n.died ?? TL.now));
      ctx.globalAlpha = mix * (main ? 0.9 : 0.45);
      const gr = ctx.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, COL.personal); gr.addColorStop(1, n.died == null ? "rgba(233,179,90,0.15)" : COL.personal);
      ctx.fillStyle = gr; ctx.fillRect(x0, y - (main ? 2.5 : 1.5), x1 - x0, main ? 5 : 3);
    }
    ctx.restore();
  }

  const imgReady = (img) => img && img.complete && img.naturalWidth > 0;
  function drawAvatar(n, x, y, r, ring) {
    const img = window.Portraits ? Portraits.image(n.id) : null;
    if (img && !img.complete && !img._hooked) { img._hooked = true; img.addEventListener("load", requestDraw); }
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.closePath();
    ctx.fillStyle = "#1a1920"; ctx.fill();
    if (imgReady(img)) {
      ctx.clip();
      const iw = img.naturalWidth, ih = img.naturalHeight, k = Math.max((2 * r) / iw, (2 * r) / ih);
      // portraits: favour the top of the frame, where the face usually is
      const dw = iw * k, dh = ih * k;
      ctx.filter = Portraits.get(n.id) ? "none" : "grayscale(0.35) contrast(1.05)";
      ctx.drawImage(img, x - dw / 2, y - r - Math.max(0, (dh - 2 * r) * 0.18), dw, dh);
      ctx.filter = "none";
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = ring ? COL.personal : n.author ? "rgba(236,230,218,0.55)" : "rgba(236,230,218,0.22)";
    ctx.lineWidth = ring ? 2 : n.author ? 1.4 : 1;
    ctx.stroke();
    const c = boardCount(n.id);
    if (c) {
      // how many posts the class has left on this profile
      const label = c > 99 ? "99+" : String(c), fs = clamp(r * 0.32, 9, 15);
      font("600", fs, SANS);
      const w = Math.max(fs * 1.5, ctx.measureText(label).width + fs * 0.8), h = fs * 1.45;
      const bx = x + r * 0.62, by = y - r * 0.78;
      ctx.beginPath(); ctx.roundRect(bx - w / 2 - 1.5, by - h / 2 - 1.5, w + 3, h + 3, (h + 3) / 2); ctx.fillStyle = "#08080b"; ctx.fill();
      ctx.beginPath(); ctx.roundRect(bx - w / 2, by - h / 2, w, h, h / 2); ctx.fillStyle = COL.board; ctx.fill();
      ctx.fillStyle = "#0b1a16"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label, bx, by + 0.5);
    }
  }

  // ------------------------------------------------------------------ hit testing
  function hitNode(px, py) {
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      if (n.hw === undefined) continue;
      const x = sx(n.x), y = sy(n.y);
      if (n.type === "concept") { if (Math.abs(px - x) <= n.hw && Math.abs(py - y) <= n.hh) return n; }
      else if (Math.abs(px - x) <= n.hw && py >= n.hTop && py <= n.hBot) return n;
    }
    return null;
  }
  function hitEdge(px, py) {
    let best = null, bd = 7;
    for (const e of edges) {
      if (e.kind === "concept") continue; // concept lines are reached through the concept itself
      if (mode === "timeline" && e.kind !== "personal" && e.kind !== "board") continue;
      const c = curve(e);
      for (let i = 0; i <= 28; i++) {
        const t = i / 28, u = 1 - t;
        const x = sx(u * u * c.x1 + 2 * u * t * c.mx + t * t * c.x2), y = sy(u * u * c.y1 + 2 * u * t * c.my + t * t * c.y2);
        const d = Math.hypot(px - x, py - y);
        if (d < bd || (d === bd && e.kind === "personal")) { bd = d; best = e; }
      }
    }
    return best;
  }
  function hit(px, py) {
    const n = hitNode(px, py);
    if (n) return { type: "node", node: n };
    const e = hitEdge(px, py);
    return e ? { type: "edge", edge: e } : null;
  }

  // ------------------------------------------------------------------ text helpers
  function cites(ids) {
    return (ids || []).filter((id) => sourceById[id]).map((id) => {
      const s = sourceById[id];
      return `<a class="cite" href="citations.html#${encodeURIComponent(id)}" target="_blank" rel="noopener" title="${esc((s.publisher ? s.publisher + ": " : "") + s.title)}">${(R.sources.indexOf(s) + 1)}</a>`;
    }).join("");
  }
  const KIND = {
    friends: "friends", teacher: "teacher and student", correspondence: "correspondence", collaborators: "collaborators",
    interview: "interview", debate: "public debate", publisher: "publication", doctor: "doctor and patient", protest: "protested together",
    seminar: "attended seminars", "wrote-about": "wrote about", met: "met", conversation: "in conversation",
  };
  const shortLink = (l) => (window.LINK_SHORT || {})[`${l.a}|${l.b}`] || (window.LINK_SHORT || {})[`${l.b}|${l.a}`] || l.text;
  const linkHeading = (l) => [KIND[l.kind] || l.kind, l.years].filter(Boolean).join(" · ");
  const other = (e, n) => (e.a === n ? e.b : e.a);

  // ------------------------------------------------------------------ reader
  const reader = document.getElementById("reader");
  const card = document.getElementById("card");

  // ------------------------------------------------------------------ the board
  const B = window.Board;
  const boardPosts = () => (B ? B.all() : []);
  const postsAbout = (id) => boardPosts().filter((q) => !q.parent && (q.figure === id || q.other === id));
  const repliesTo = (id) => boardPosts().filter((q) => q.parent === id).sort((a, b) => a.t - b.t);
  const boardCount = (id) => {
    const tops = postsAbout(id), ids = new Set(tops.map((q) => q.id));
    return tops.length + boardPosts().filter((q) => ids.has(q.parent)).length;
  };
  const ago = (t) => {
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return `${m} min ago`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h} h ago`;
    return new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: new Date(t).getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
  };
  const nameOf = (id) => (person(id) ? person(id).name : id);
  const KIND_LABEL = { question: "Question", comment: "Comment" };

  function postHTML(q, here) {
    const where = [];
    if (q.figure !== here) where.push(`on <button class="who" data-person="${esc(q.figure)}">${esc(nameOf(q.figure))}</button>`);
    if (q.other && q.other !== here) where.push(`connects to <button class="who" data-person="${esc(q.other)}">${esc(nameOf(q.other))}</button>`);
    if (q.other && q.other === here && q.figure !== here) where.length = 0, where.push(`connects <button class="who" data-person="${esc(q.figure)}">${esc(nameOf(q.figure))}</button> to here`);
    const reps = repliesTo(q.id);
    return `<article class="post ${q.kind}" data-id="${esc(q.id)}">
      <div class="meta"><span class="tag">${KIND_LABEL[q.kind] || "Post"}</span><b>${esc(q.name)}</b><span>${ago(q.t)}</span>${where.length ? `<span>${where.join(" · ")}</span>` : ""}</div>
      <p class="text">${esc(q.text)}</p>
      ${reps.length ? `<div class="replies">${reps.map((r) => `<div class="reply" data-id="${esc(r.id)}"><div class="meta"><b>${esc(r.name)}</b><span>${ago(r.t)}</span>${B.canDelete(r) ? `<button class="del" data-del="${esc(r.id)}">delete</button>` : ""}</div><p class="text">${esc(r.text)}</p></div>`).join("")}</div>` : ""}
      <div class="acts"><button class="reply-btn">Reply</button>${B.canDelete(q) ? `<button class="del" data-del="${esc(q.id)}">delete</button>` : ""}</div>
      <form class="reply-form" hidden><textarea maxlength="1200" rows="2" placeholder="Reply…"></textarea><button type="submit">Reply</button></form>
    </article>`;
  }

  function boardHTML(n) {
    const others = PEOPLE.filter((x) => x.id !== n.id).sort((a, b) => a.name.localeCompare(b.name));
    return `<section class="board" id="board">
      <h3 class="board-h">The board <small>questions &amp; comments from the class</small></h3>
      <form class="post-form">
        <div class="seg" role="group" aria-label="Kind of post">
          <button type="button" data-kind="question" aria-pressed="true">Question</button><button type="button" data-kind="comment" aria-pressed="false">Comment</button>
        </div>
        <textarea name="text" maxlength="1200" rows="3" placeholder="Ask something about ${esc(n.name)}'s way of seeing…"></textarea>
        <div class="row">
          <select name="other" aria-label="Connect to another figure"><option value="">Connect to another figure (optional)</option>${others.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select>
        </div>
        <div class="row">
          <input name="name" maxlength="40" placeholder="Your name (optional)" autocomplete="nickname">
          <button type="submit" class="post-btn">Post</button>
        </div>
        <p class="form-msg" aria-live="polite"></p>
      </form>
      <div class="posts"></div>
    </section>`;
  }

  function renderPosts(n) {
    const box = reader.querySelector(".board .posts");
    if (!box) return;
    // keep any reply someone is in the middle of writing
    const drafts = {};
    box.querySelectorAll(".reply-form:not([hidden])").forEach((f) => { drafts[f.closest(".post").dataset.id] = { text: f.querySelector("textarea").value, focus: document.activeElement === f.querySelector("textarea") }; });
    const tops = postsAbout(n.id).sort((a, b) => b.t - a.t);
    const st = B ? B.online() : false;
    box.innerHTML = tops.length
      ? tops.map((q) => postHTML(q, n.id)).join("")
      : `<p class="empty">${st === false ? "The board can't be reached right now. Posts will appear here when it's back." : st === null ? "Loading the board…" : `Nothing here yet. Ask the first question about ${esc(n.name)}.`}</p>`;
    for (const [id, d] of Object.entries(drafts)) {
      const f = box.querySelector(`.post[data-id="${CSS.escape(id)}"] .reply-form`);
      if (!f) continue;
      f.hidden = false; f.querySelector("textarea").value = d.text;
      if (d.focus) f.querySelector("textarea").focus();
    }
    wire(box);
    const cnt = reader.querySelector(".board-jump b");
    if (cnt) cnt.textContent = boardCount(n.id);
  }

  function wireBoard(n) {
    const form = reader.querySelector(".post-form");
    if (!form || !B) return;
    let kind = "question";
    const ta = form.querySelector("textarea"), msg = form.querySelector(".form-msg"), nameIn = form.querySelector("input[name=name]");
    nameIn.value = B.name();
    const place = { question: `Ask something about ${n.name}'s way of seeing…`, comment: `What connections do you see? Why does ${n.name}'s view matter?` };
    form.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
      kind = b.dataset.kind;
      form.querySelectorAll(".seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      ta.placeholder = place[kind];
    }));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = ta.value.trim();
      if (!text) { ta.focus(); return; }
      const btn = form.querySelector(".post-btn");
      btn.disabled = true; msg.textContent = "Posting…"; msg.className = "form-msg";
      try {
        B.name(nameIn.value);
        await B.post({ figure: n.id, other: form.other.value || null, kind, text, name: nameIn.value.trim() });
        ta.value = ""; form.other.value = ""; msg.textContent = "Posted.";
        setTimeout(() => { if (msg.textContent === "Posted.") msg.textContent = ""; }, 2500);
      } catch (err) { msg.textContent = err.message; msg.className = "form-msg err"; }
      btn.disabled = false;
    });
    const box = reader.querySelector(".board .posts");
    box.addEventListener("click", async (e) => {
      const post = e.target.closest(".post");
      if (e.target.closest(".reply-btn")) {
        const f = post.querySelector(".reply-form");
        f.hidden = !f.hidden;
        if (!f.hidden) f.querySelector("textarea").focus();
      } else if (e.target.dataset.del) {
        if (!confirm("Delete this post" + (e.target.closest(".reply") ? "" : " and its replies") + "?")) return;
        try { await B.remove(e.target.dataset.del); } catch (err) { alert(err.message); }
      }
    });
    box.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target, t = f.querySelector("textarea"), text = t.value.trim();
      if (!text) return;
      f.querySelector("button").disabled = true;
      try { t.value = ""; f.hidden = true; await B.post({ kind: "reply", parent: f.closest(".post").dataset.id, figure: n.id, text, name: nameIn.value.trim() || B.name() }); }
      catch (err) { f.hidden = false; t.value = text; alert(err.message); }
      f.querySelector("button").disabled = false;
    });
    reader.querySelector(".board-jump").addEventListener("click", () => reader.querySelector("#board").scrollIntoView({ behavior: "smooth", block: "start" }));
    renderPosts(n);
  }

  // lines drawn by the class: posts that connect two figures
  let laidOut = false;
  function rebuildBoardEdges() {
    if (!laidOut) return;
    for (let i = edges.length - 1; i >= 0; i--) if (edges[i].kind === "board") edges.splice(i, 1);
    const pairs = new Map();
    for (const q of boardPosts()) {
      if (q.parent || !q.other) continue;
      const a = person(q.figure), b = person(q.other);
      if (!a || !b) continue;
      const key = [a.id, b.id].sort().join("|");
      if (!pairs.has(key)) pairs.set(key, { kind: "board", a, b, posts: [] });
      pairs.get(key).posts.push(q);
    }
    for (const e of pairs.values()) {
      const len = Math.hypot(e.b.mx - e.a.mx, e.b.my - e.a.my) || 1;
      e.bend = -0.16 * len;
      const tl = Math.abs(e.b.tx - e.a.tx) || 1, up = (e.a.ty + e.b.ty) / 2 < 0 ? -1 : 1;
      e.tbend = up * Math.sign(e.b.tx - e.a.tx || 1) * Math.min(tl * 0.32, 700);
      edges.push(e);
    }
  }

  function fillBoardIndex() {
    const ul = document.getElementById("index-board");
    if (!ul) return;
    const recent = boardPosts().slice().sort((a, b) => b.t - a.t).slice(0, 6);
    ul.innerHTML = recent.length
      ? recent.map((q) => `<li><button data-board="${esc(q.figure)}"><span class="who">${esc(q.name)}</span> on ${esc(nameOf(q.figure))}<small>${esc(q.text.length > 70 ? q.text.slice(0, 68) + "…" : q.text)}</small></button></li>`).join("")
      : `<li class="empty">${B && B.online() === false ? "The board can't be reached." : "No posts yet. Open a figure to start."}</li>`;
    ul.querySelectorAll("button[data-board]").forEach((b) => b.addEventListener("click", () => {
      select({ type: "node", node: person(b.dataset.board) });
      setTimeout(() => { const el = reader.querySelector("#board"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 50);
    }));
  }

  if (B) B.onChange(() => {
    rebuildBoardEdges();
    fillBoardIndex();
    if (selected && selected.type === "node" && selected.node.type === "person" && !reader.hidden) renderPosts(selected.node);
    if (selected && selected.type === "edge" && selected.edge.kind === "board") {
      const fresh = edges.find((e) => e.kind === "board" && ((e.a === selected.edge.a && e.b === selected.edge.b) || (e.a === selected.edge.b && e.b === selected.edge.a)));
      if (fresh) { selected = { type: "edge", edge: fresh }; showEdgeCard(fresh); } else select(null);
    }
    requestDraw();
  });

  function openReader(n) {
    const p = n.p, html = [];
    html.push(`<button class="close" aria-label="Close">×</button>`);
    const portrait = window.Portraits ? (Portraits.get(n.id) || Portraits.photo(n.id)) : "";
    html.push(`<header><img class="portrait" src="${esc(portrait)}" alt=""><div><div class="kicker">${n.author ? "author" : "in the conversation"} · ${esc(p.dates)}</div><h2>${esc(p.name)}</h2>
      <button class="board-jump" title="Jump to the board">Board · <b>${boardCount(n.id)}</b></button></div></header>`);
    html.push(`<div class="kicker on-seeing">${n.author ? "on seeing" : "why they're here"}</div><p class="lede">${esc(n.author ? n.author.note : p.note)}</p>`);

    const T = TEXTS[n.id];
    if (T) {
      html.push(`<h3>Who</h3><ul class="facts">${T.who.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`);
      html.push(`<h3>The text</h3><p class="works"><i>${esc(T.work)}</i></p>${T.about ? `<p class="about">${esc(T.about)}</p>` : ""}<h3>Key points</h3><ul class="facts key">${T.key.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`);
    } else if ((window.FIGURES || {})[n.id]) {
      html.push(`<h3>About</h3><p class="about">${esc(window.FIGURES[n.id])}</p>`);
    }

    // up to three connections: people they knew first, then people named in (or naming) their text
    const mine = edgesOf(n);
    const top = (T && T.top) || [];
    const rank = (e) => { const i = top.indexOf(other(e, n).id); return i < 0 ? 99 : i; };
    const conns = [
      ...mine.filter((e) => e.kind === "personal").sort((x, y) => rank(x) - rank(y)),
      ...mine.filter((e) => e.kind === "appears").sort((x, y) => (y.count || 0) - (x.count || 0)),
    ].filter((e, i, all) => all.findIndex((f) => other(f, n) === other(e, n)) === i).slice(0, 3);
    if (conns.length) {
      html.push(`<h3>Connections</h3><ul class="links">${conns.map((e) => {
        const o = other(e, n);
        let kind, line;
        if (e.kind === "personal") { kind = linkHeading(e.link); line = shortLink(e.link); }
        else if (n.author) { kind = "named in their text"; line = `${o.p.note}`; }
        else { kind = "named in their text"; line = `Named${e.count ? ` ${e.count} time${e.count === 1 ? "" : "s"}` : ""} in ${o.name}'s ${o.id === "berger" ? "series" : "text"}.`; }
        return `<li><button class="who" data-person="${o.id}">${esc(o.name)}</button><span class="kind">${esc(kind)}</span><p>${esc(line)}</p></li>`;
      }).join("")}</ul>`);
    }
    const concepts = mine.filter((e) => e.kind === "concept").map((e) => e.concept);
    if (concepts.length) html.push(`<h3>Concepts</h3><div class="chips">${concepts.map((c) => `<button class="concept" data-concept="${c.id}">${esc(c.name)}</button>`).join("")}</div>`);

    html.push(boardHTML(n));
    html.push(`<p class="sources-link">Facts come from the lecture slides and the <a href="citations.html">sources listed here</a>.</p>`);
    reader.innerHTML = html.join("");
    reader.scrollTop = 0;
    reader.hidden = false;
    wire(reader);
    wireBoard(n);
    reader.querySelector(".close").addEventListener("click", () => select(null));
  }

  function showEdgeCard(e) {
    let body;
    if (e.kind === "personal") {
      const l = e.link;
      body = `<div class="kicker">${esc(linkHeading(l))}</div>
        <h2 class="pair"><button data-person="${e.a.id}">${esc(e.a.name)}</button> <span>&amp;</span> <button data-person="${e.b.id}">${esc(e.b.name)}</button></h2>
        <p>${esc(shortLink(l))}${cites(l.sources)}</p>`;
    } else if (e.kind === "board") {
      const ps = e.posts.slice().sort((x, y) => y.t - x.t);
      body = `<div class="kicker">connected on the board · ${ps.length} post${ps.length === 1 ? "" : "s"}</div>
        <h2 class="pair"><button data-person="${e.a.id}">${esc(e.a.name)}</button> <span>&amp;</span> <button data-person="${e.b.id}">${esc(e.b.name)}</button></h2>
        ${ps.map((q) => `<div class="card-post"><div class="meta"><span class="tag ${q.kind}">${KIND_LABEL[q.kind] || "Post"}</span><b>${esc(q.name)}</b> <span>${ago(q.t)}</span></div><p>${esc(q.text)}</p></div>`).join("")}`;
    } else {
      const fig = e.a, au = e.b;
      body = `<div class="kicker">named in the text</div>
        <h2 class="pair"><button data-person="${fig.id}">${esc(fig.name)}</button> <span>in</span> <button data-person="${au.id}">${esc(au.name)}</button></h2>
        <p>${esc(fig.p.note)}${e.count ? ` Named ${e.count} time${e.count === 1 ? "" : "s"} across the reading and slides.` : ""}</p>`;
    }
    card.innerHTML = `<button class="close" aria-label="Close">×</button>${body}`;
    card.hidden = false;
    wire(card);
    card.querySelector(".close").addEventListener("click", () => select(null));
  }

  function showConceptCard(n) {
    const c = n.c;
    card.innerHTML = `<button class="close" aria-label="Close">×</button>
      <div class="kicker">concept · ${c.authors.length} authors</div>
      <h2 class="concept">${esc(c.name)}</h2>
      <p>${esc(c.note)}</p>
      <div class="chips">${c.authors.map((id) => `<button data-person="${id}">${esc(person(id).name)}</button>`).join("")}</div>`;
    card.hidden = false;
    wire(card);
    card.querySelector(".close").addEventListener("click", () => select(null));
  }

  function wire(root) {
    root.querySelectorAll("[data-person]").forEach((b) => b.addEventListener("click", () => select({ type: "node", node: person(b.dataset.person) })));
    root.querySelectorAll("[data-concept]").forEach((b) => b.addEventListener("click", () => select({ type: "node", node: concept(b.dataset.concept) })));
  }

  function select(t, { fly: doFly = true, hash = true } = {}) {
    if (t && mode === "timeline" && ((t.type === "node" && t.node.type === "concept") || (t.type === "edge" && t.edge.kind !== "personal" && t.edge.kind !== "board"))) setMode("map");
    selected = t;
    card.hidden = true;
    if (!t) {
      reader.hidden = true;
      if (hash) history.replaceState(null, "", location.pathname + location.search);
    } else if (t.type === "node" && t.node.type === "person") {
      openReader(t.node);
      if (doFly) { const s2 = Math.max(cam.s, fitScale() * 2.2); flyTo(t.node.x, mode === "timeline" ? tyAt(t.node, s2) : t.node.y, s2); }
      if (hash) history.replaceState(null, "", "#" + t.node.id);
    } else if (t.type === "node") {
      reader.hidden = true;
      showConceptCard(t.node);
      if (doFly) {
        const ns = [t.node, ...edgesOf(t.node).map((e) => other(e, t.node))];
        fitNodes(ns);
      }
      if (hash) history.replaceState(null, "", "#concept/" + t.node.id);
    } else {
      reader.hidden = true;
      showEdgeCard(t.edge);
      if (doFly) fitNodes([t.edge.a, t.edge.b]);
    }
    document.body.classList.toggle("reading", !reader.hidden);
    markIndex();
    requestDraw();
  }
  function fitNodes(ns) {
    const x0 = Math.min(...ns.map((n) => n.x - n.bw / 2)), x1 = Math.max(...ns.map((n) => n.x + n.bw / 2));
    const y0 = Math.min(...ns.map((n) => n.y - n.bh / 2)), y1 = Math.max(...ns.map((n) => n.y + n.bh / 2));
    const availW = readerOpen() ? vw - reader.offsetWidth - 32 : vw;
    flyTo((x0 + x1) / 2, (y0 + y1) / 2, Math.min((availW * 0.85) / (x1 - x0), (vh * 0.75) / (y1 - y0)));
  }
  function overview() {
    select(null);
    flyTo((bounds.x0 + bounds.x1) / 2, (bounds.y0 + bounds.y1) / 2, fitScale());
  }

  // ------------------------------------------------------------------ index panel
  const idxToggle = document.getElementById("index-toggle"), idxBody = document.getElementById("index-body");
  idxToggle.addEventListener("click", () => { const open = idxBody.hidden; idxBody.hidden = !open; idxToggle.setAttribute("aria-expanded", String(open)); });
  function fillIndex() {
    const li = (attr, id, label, small, cls = "") => `<li><button class="${cls}" data-${attr}="${id}">${esc(label)}${small !== undefined ? ` <small>${small}</small>` : ""}</button></li>`;
    const personalCount = (id) => edges.filter((e) => e.kind === "personal" && (e.a.id === id || e.b.id === id)).length || undefined;
    document.getElementById("index-authors").innerHTML = AUTHORS.map((a) => li("person", a.id, a.name, personalCount(a.id))).join("");
    document.getElementById("index-figures").innerHTML = PEOPLE.filter((p) => !authorIds.has(p.id)).sort((a, b) => a.name.localeCompare(b.name)).map((p) => li("person", p.id, p.name, personalCount(p.id))).join("");
    document.getElementById("index-concepts").innerHTML = [...CONCEPTS].sort((a, b) => a.name.localeCompare(b.name)).map((c) => li("concept", c.id, c.name, c.authors.length, "concept")).join("");
    idxBody.querySelectorAll("button").forEach((b) => {
      const n = b.dataset.person ? person(b.dataset.person) : concept(b.dataset.concept);
      b.addEventListener("click", () => select({ type: "node", node: n }));
      b.addEventListener("mouseenter", () => { hover = { type: "node", node: n }; requestDraw(); });
      b.addEventListener("mouseleave", () => { hover = null; requestDraw(); });
    });
  }
  function markIndex() {
    idxBody.querySelectorAll("button[data-person], button[data-concept]").forEach((b) => {
      const id = b.dataset.person || b.dataset.concept;
      b.classList.toggle("on", !!selected && selected.type === "node" && selected.node.id === id);
    });
  }

  // ------------------------------------------------------------------ tooltip
  const tip = document.getElementById("tip");
  function showTip(h, px, py) {
    if (!h || h.type !== "edge") { tip.hidden = true; return; }
    const e = h.edge;
    tip.innerHTML = e.kind === "personal"
      ? `<b>${esc(e.a.name)} &amp; ${esc(e.b.name)}</b><span>${esc(linkHeading(e.link))}</span>`
      : e.kind === "board"
      ? `<b>${esc(e.a.name)} &amp; ${esc(e.b.name)}</b><span>connected on the board · ${e.posts.length} post${e.posts.length === 1 ? "" : "s"}</span>`
      : `<b>${esc(e.a.name)}</b><span>named in ${esc(e.b.name)}${e.count ? `, ${e.count}×` : ""}</span>`;
    tip.hidden = false;
    tip.style.left = Math.min(px + 14, vw - tip.offsetWidth - 8) + "px";
    tip.style.top = Math.min(py + 14, vh - tip.offsetHeight - 8) + "px";
  }

  // ------------------------------------------------------------------ input
  const pointers = new Map();
  let drag = null, pinch = null;
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    fly = null; inertia = null; tip.hidden = true;
    if (pointers.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0, vx: 0, vy: 0, lt: performance.now() };
    else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; drag = null;
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      panBy(mx - pinch.mx, my - pinch.my); zoomAt(mx, my, d / pinch.d);
      pinch = { d, mx, my }; return;
    }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now();
      drag.moved += Math.hypot(dx, dy);
      if (drag.moved > 4) { canvas.classList.add("dragging"); document.body.classList.add("moved"); }
      const dt = Math.max(1, now - drag.lt);
      drag.vx = drag.vx * 0.6 + (dx / dt) * 0.4; drag.vy = drag.vy * 0.6 + (dy / dt) * 0.4;
      drag.x = e.clientX; drag.y = e.clientY; drag.lt = now;
      panBy(dx, dy); return;
    }
    if (e.pointerType === "mouse") {
      const h = hit(e.clientX, e.clientY);
      const same = h && hover && h.type === hover.type && h.node === hover.node && h.edge === hover.edge;
      if (!same && (h || hover)) { hover = h; requestDraw(); }
      canvas.classList.toggle("pointing", !!h);
      showTip(h, e.clientX, e.clientY);
    }
  });
  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pinch && pointers.size < 2) { pinch = null; drag = null; return; }
    if (!drag) return;
    canvas.classList.remove("dragging");
    if (drag.moved < 5 && e.type === "pointerup") handleClick(e.clientX, e.clientY);
    else if (performance.now() - drag.lt < 60 && Math.hypot(drag.vx, drag.vy) > 0.15) { inertia = { vx: drag.vx, vy: drag.vy }; requestDraw(); }
    drag = null;
  }
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("pointerleave", () => { tip.hidden = true; if (hover) { hover = null; requestDraw(); } });

  let lastClick = 0;
  function handleClick(px, py) {
    const now = performance.now(), dbl = now - lastClick < 320; lastClick = now;
    const h = hit(px, py);
    if (dbl && !h) { const p = toWorld(px, py); flyTo(p.x - (vw / 2 - viewCenterX()) / (cam.s * 2.2), p.y, cam.s * 2.2, 450); return; }
    if (!h) { if (selected) select(null); return; }
    select(h);
  }

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    fly = null; inertia = null; tip.hidden = true;
    document.body.classList.add("moved");
    const mouseWheel = e.deltaMode !== 0 || (e.wheelDeltaY && e.wheelDeltaY % 120 === 0 && e.deltaX === 0);
    if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, Math.exp(clamp(-e.deltaY * 0.012, -0.4, 0.4)));
    else if (mouseWheel) zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * (e.deltaMode ? 0.06 : 0.0025)));
    else panBy(-e.deltaX, -e.deltaY);
  }, { passive: false });

  window.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea")) return;
    const P = 120;
    switch (e.key) {
      case "ArrowLeft": case "a": case "A": panBy(P, 0); break;
      case "ArrowRight": case "d": case "D": panBy(-P, 0); break;
      case "ArrowUp": case "w": case "W": panBy(0, P); break;
      case "ArrowDown": case "s": case "S": panBy(0, -P); break;
      case "+": case "=": zoomAt(vw / 2, vh / 2, 1.4); break;
      case "-": case "_": zoomAt(vw / 2, vh / 2, 1 / 1.4); break;
      case "0": overview(); break;
      case "t": case "T": setMode(mode === "map" ? "timeline" : "map"); break;
      case "Escape": selected ? select(null) : overview(); break;
      default: return;
    }
    document.body.classList.add("moved");
    e.preventDefault();
  });
  document.getElementById("zoom-in").addEventListener("click", () => flyTo(cam.x - (vw / 2 - viewCenterX()) / (cam.s * 1.8), cam.y, cam.s * 1.8, 350));
  document.getElementById("zoom-out").addEventListener("click", () => flyTo(cam.x - (vw / 2 - viewCenterX()) / (cam.s / 1.8), cam.y, cam.s / 1.8, 350));
  document.getElementById("zoom-home").addEventListener("click", overview);
  document.querySelectorAll(".mode button").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth; vh = window.innerHeight;
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    if (nodes[0].mx !== undefined) {
      timelineLayout();
      if (mode === "timeline") { bounds = boundsT; if (!morph) for (const n of nodes) { n.x = n.tx; n.y = n.ty; } }
    }
    sMin = fitScale() * 0.25; sMax = fitScale() * 40;
    requestDraw();
  }
  window.addEventListener("resize", resize);

  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return false;
    const [a, b] = h.split("/");
    const n = a === "concept" ? concept(b) : person(a);
    if (!n) return false;
    select({ type: "node", node: n }, { hash: false });
    return true;
  }
  window.addEventListener("hashchange", fromHash);
  if (window.Portraits) Portraits.onChange(requestDraw);

  // ------------------------------------------------------------------ start
  function start() {
    layout();
    measureBounds();
    fillIndex();
    resize();
    laidOut = true; rebuildBoardEdges(); fillBoardIndex();
    cam.x = (bounds.x0 + bounds.x1) / 2; cam.y = (bounds.y0 + bounds.y1) / 2; cam.s = fitScale() * 0.55;
    if (!fromHash()) flyTo(cam.x, cam.y, fitScale(), 1800);
    requestDraw();
  }
  const ready = document.fonts
    ? Promise.race([Promise.all([document.fonts.load(`500 40px "Cormorant Garamond"`), document.fonts.load(`italic 500 40px "Cormorant Garamond"`)]), new Promise((r) => setTimeout(r, 1500))])
    : Promise.resolve();
  ready.catch(() => {}).then(start);
})();
