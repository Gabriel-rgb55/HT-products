import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Tillfällig ägarinloggning: ett delat lösenord i miljövariabeln ADMIN_PASSWORD.
// Utan ADMIN_PASSWORD och ADMIN_SESSION_SECRET (minst 32 tecken) är admin helt avstängd.
// Byts ut mot riktig inloggning när det är beslutat; resten av koden anropar bara
// isAdminConfigured, checkPassword, createSession och isAdmin.
const COOKIE = "ht_admin";
const MAX_AGE_SECONDS = 60 * 60 * 8;

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD) && (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32;
}

const sha = (value: string) => createHash("sha256").update(value).digest();

export function checkPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!isAdminConfigured() || !expected) return false;
  return timingSafeEqual(sha(input), sha(expected));
}

function sign(payload: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET!).update(payload).digest("hex");
}

export async function createSession() {
  const expires = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = String(expires);
  const store = await cookies();

  store.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function destroySession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  if (!isAdminConfigured()) return false;

  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;

  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;

  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;

  return Number(payload) > Date.now();
}
