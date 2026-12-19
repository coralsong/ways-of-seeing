// The board: questions and comments everyone posts to a figure's profile.
// Talks to /api/posts (api/posts.js). Your browser gets a random key the first time,
// so you can delete what you posted from here; ?admin=<ADMIN_KEY> lets the owner delete anything.
window.Board = (() => {
  "use strict";
  const API = "api/posts";
  const listeners = new Set();
  let posts = [], online = null, me = null, loading = null;

  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
  };
  const randomKey = () => (crypto.randomUUID ? crypto.randomUUID() : Array.from({ length: 4 }, () => Math.random().toString(36).slice(2)).join(""));
  const token = store.get("wos.board.key") || (() => { const t = randomKey(); store.set("wos.board.key", t); return t; })();

  const qs = new URLSearchParams(location.search);
  if (qs.has("admin")) {
    store.set("wos.board.admin", qs.get("admin") || null);
    qs.delete("admin");
    history.replaceState(null, "", location.pathname + (qs.toString() ? "?" + qs : "") + location.hash);
  }
  const adminKey = store.get("wos.board.admin");

  (async () => {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
      me = [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join("");
      emit();
    } catch { /* not a secure context: you can still post, just not delete */ }
  })();

  function emit() { listeners.forEach((f) => { try { f(); } catch (e) { console.error(e); } }); }

  async function call(method, body, query = "") {
    const headers = { "Content-Type": "application/json", "x-token": token };
    if (adminKey) headers["x-admin-key"] = adminKey;
    const r = await fetch(API + query, { method, headers, body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
    let j = {};
    try { j = await r.json(); } catch {}
    if (!r.ok) throw new Error(j.error || `The board isn't reachable (${r.status}).`);
    return j;
  }

  function refresh() {
    if (loading) return loading;
    loading = call("GET")
      .then((j) => { posts = j.posts || []; online = true; })
      .catch(() => { online = false; })
      .finally(() => { loading = null; emit(); });
    return loading;
  }

  async function post(p) {
    const j = await call("POST", { ...p, token, name: p.name ?? name() });
    posts = posts.filter((x) => x.id !== j.post.id).concat(j.post);
    online = true;
    emit();
    return j.post;
  }

  async function remove(id) {
    const j = await call("DELETE", null, "?id=" + encodeURIComponent(id));
    const gone = new Set(j.deleted || [id]);
    posts = posts.filter((x) => !gone.has(x.id));
    emit();
  }

  function name(v) {
    if (v !== undefined) store.set("wos.board.name", v.trim() || null);
    return store.get("wos.board.name") || "";
  }

  // keep up with everyone else
  refresh();
  setInterval(() => { if (!document.hidden) refresh(); }, 20000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });

  return {
    all: () => posts,
    online: () => online,
    refresh, post, remove, name,
    canDelete: (p) => !!adminKey || (!!me && p.owner === me),
    onChange: (f) => listeners.add(f),
  };
})();
