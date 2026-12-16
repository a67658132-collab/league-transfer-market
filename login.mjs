import { checkPassword, makeToken } from "../lib/auth.mjs";

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" }
  });

export default async req => {
  if (req.method !== "POST") return json({ error: "잘못된 요청입니다." }, 405);
  let body = {};
  try { body = await req.json(); } catch {}
  await new Promise(r => setTimeout(r, 500)); // 연속 시도 속도 제한
  if (!checkPassword(body.password)) return json({ error: "비밀번호가 맞지 않습니다." }, 401);
  return json({ token: makeToken() });
};

export const config = { path: "/api/login" };
