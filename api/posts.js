// The board: questions and comments posted to each figure's profile.
//   GET    /api/posts                      -> { posts: [...] }
//   POST   /api/posts  {figure, other?, parent?, kind, name, text, token}
//   DELETE /api/posts?id=…  with header x-token (the poster's) or x-admin-key (ADMIN_KEY env)
import { createHash, randomUUID } from "node:crypto";
import * as store from "./_store.js";

const ID = /^[a-z][a-z-]{1,24}$/;
const KINDS = new Set(["question", "comment", "reply"]);
const sha = (s) => createHash("sha256").update(String(s)).digest("hex");

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  let raw = "";
  for await (const chunk of req) { raw += chunk; if (raw.length > 20000) throw new Error("too large"); }
  return JSON.parse(raw || "{}");
}

const clean = (s, max) => String(s ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max);

export default async function handler(req, res) {
  try {
    if (process.env.VERCEL && !store.persistent) {
      return send(res, 503, { error: "The board's database isn't connected yet. Add Upstash Redis in the Vercel project's Storage tab." });
    }
    const url = new URL(req.url, "http://x");

    if (req.method === "GET") {
      const posts = (await store.all()).sort((a, b) => a.t - b.t);
      return send(res, 200, { posts });
    }

    const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "?").split(",")[0].trim();

    if (req.method === "POST") {
      if ((await store.hit(`wos:rl:m:${ip}`, 60)) > 6 || (await store.hit(`wos:rl:h:${ip}`, 3600)) > 60) {
        return send(res, 429, { error: "You're posting very fast. Wait a minute and try again." });
      }
      const b = await readBody(req);
      const kind = KINDS.has(b.kind) ? b.kind : null;
      const text = clean(b.text, 1200), name = clean(b.name, 40).replace(/\n/g, " ") || "Anonymous";
      const token = clean(b.token, 100);
      if (!kind || !text || token.length < 16) return send(res, 400, { error: "Write something first." });
      let figure = clean(b.figure, 30), other = b.other ? clean(b.other, 30) : null, parent = null;
      if (kind === "reply") {
        const p = await store.get(clean(b.parent, 40));
        if (!p || p.parent) return send(res, 400, { error: "That post is gone." });
        parent = p.id; figure = p.figure; other = null;
      }
      if (!ID.test(figure) || (other && (!ID.test(other) || other === figure))) return send(res, 400, { error: "Unknown figure." });
      const post = { id: randomUUID(), figure, other, parent, kind, name, text, t: Date.now(), owner: sha(token) };
      await store.put(post);
      return send(res, 201, { post });
    }

    if (req.method === "DELETE") {
      const id = url.searchParams.get("id") || "";
      const p = await store.get(id);
      if (!p) return send(res, 404, { error: "Already deleted." });
      const admin = process.env.ADMIN_KEY && req.headers["x-admin-key"] === process.env.ADMIN_KEY;
      if (!admin && p.owner !== sha(req.headers["x-token"] || "")) return send(res, 403, { error: "You can only delete your own posts." });
      const replies = p.parent ? [] : (await store.all()).filter((r) => r.parent === p.id).map((r) => r.id);
      await store.remove([p.id, ...replies]);
      return send(res, 200, { deleted: [p.id, ...replies] });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return send(res, 405, { error: "Method not allowed" });
  } catch (err) {
    return send(res, 500, { error: "Something went wrong on the server." });
  }
}
