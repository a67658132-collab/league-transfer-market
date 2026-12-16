import { createHmac, timingSafeEqual } from "node:crypto";

// 비밀번호와 서명 키는 코드에 넣지 않고 Netlify 환경변수에서 읽습니다.
// ADMIN_PASSWORD, SESSION_SECRET
const secret = () => process.env.SESSION_SECRET || "";
const sign = payload => createHmac("sha256", secret()).update(payload).digest("hex");

export function checkPassword(input) {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || typeof input !== "string") return false;
  const a = Buffer.from(input), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function makeToken() {
  const exp = String(Date.now() + 12 * 60 * 60 * 1000); // 12시간 유효
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token) {
  if (!secret() || typeof token !== "string") return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Date.now() > Number(exp)) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
