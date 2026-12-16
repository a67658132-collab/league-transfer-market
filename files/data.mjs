import { getStore } from "@netlify/blobs";
import { verifyToken } from "../lib/auth.mjs";
import { DEFAULT_DATA } from "../lib/default-data.mjs";

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" }
  });

function validate(d) {
  if (!d || typeof d !== "object") return "데이터 형식이 잘못되었습니다.";
  if (!Array.isArray(d.players) || !Array.isArray(d.teams) || !Array.isArray(d.news)) return "데이터 형식이 잘못되었습니다.";
  if (d.players.length > 500 || d.teams.length > 50 || d.news.length > 200) return "데이터가 너무 많습니다.";
  for (const p of d.players) {
    if (typeof p.name !== "string" || p.name.length === 0 || p.name.length > 50) return "선수 이름을 확인해 주세요.";
  }
  return null;
}

export default async req => {
  const store = getStore("league");

  if (req.method === "GET") {
    const data = await store.get("data", { type: "json" });
    return json(data || DEFAULT_DATA);
  }

  if (req.method === "PUT") {
    const token = (req.headers.get("authorization") || "").replace(/^Bearer /, "");
    if (!verifyToken(token)) return json({ error: "로그인이 필요합니다." }, 401);
    let body;
    try { body = await req.json(); } catch { return json({ error: "잘못된 요청입니다." }, 400); }
    const err = validate(body);
    if (err) return json({ error: err }, 400);
    await store.setJSON("data", body);
    return json({ ok: true });
  }

  return json({ error: "잘못된 요청입니다." }, 405);
};

export const config = { path: "/api/data" };
