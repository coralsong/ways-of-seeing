// Storage for the board. On Vercel, connect an Upstash Redis database (Vercel → Storage →
// Upstash for Redis); it injects KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_*).
// Without those, posts are kept in memory, which is only for local development.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "wos:posts";

export const persistent = !!(URL_ && TOKEN);
const mem = globalThis.__wosBoard || (globalThis.__wosBoard = { posts: new Map(), counters: new Map() });

async function redis(...cmd) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

export async function all() {
  if (!persistent) return [...mem.posts.values()];
  const flat = (await redis("HGETALL", KEY)) || [];
  const out = [];
  for (let i = 1; i < flat.length; i += 2) { try { out.push(JSON.parse(flat[i])); } catch {} }
  return out;
}

export async function get(id) {
  if (!persistent) return mem.posts.get(id) || null;
  const v = await redis("HGET", KEY, id);
  return v ? JSON.parse(v) : null;
}

export async function put(post) {
  if (!persistent) { mem.posts.set(post.id, post); return; }
  await redis("HSET", KEY, post.id, JSON.stringify(post));
}

export async function remove(ids) {
  if (!ids.length) return;
  if (!persistent) { ids.forEach((id) => mem.posts.delete(id)); return; }
  await redis("HDEL", KEY, ...ids);
}

// counts hits per key inside a window; returns the count so far
export async function hit(key, seconds) {
  if (!persistent) {
    const now = Date.now(), c = mem.counters.get(key);
    if (!c || c.until < now) { mem.counters.set(key, { n: 1, until: now + seconds * 1000 }); return 1; }
    return ++c.n;
  }
  const n = await redis("INCR", key);
  if (n === 1) await redis("EXPIRE", key, seconds);
  return n;
}
