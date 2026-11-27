import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "./session";

/** Admin login is configured with ADMIN_USERNAME / ADMIN_PASSWORD env vars. */
export const authConfigured = () =>
  !!process.env.ADMIN_USERNAME && !!process.env.ADMIN_PASSWORD && (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32;

const digest = (s: string) => createHash("sha256").update(s).digest();

export function checkCredentials(username: string, password: string) {
  if (!authConfigured()) return false;
  const userOk = timingSafeEqual(digest(username.trim().toLowerCase()), digest(process.env.ADMIN_USERNAME!.trim().toLowerCase()));
  const passOk = timingSafeEqual(digest(password), digest(process.env.ADMIN_PASSWORD!));
  return userOk && passOk;
}

/* Simple in-memory brute-force protection: 5 failed attempts per 15 minutes per IP. */
const g = globalThis as unknown as { __loginFails?: Map<string, { count: number; until: number }> };
const fails = (g.__loginFails ??= new Map());
const WINDOW = 15 * 60 * 1000;
const MAX = 5;

export function loginBlocked(ip: string) {
  const f = fails.get(ip);
  if (!f || f.until < Date.now()) return false;
  return f.count >= MAX;
}
export function recordFailure(ip: string) {
  const f = fails.get(ip);
  if (!f || f.until < Date.now()) fails.set(ip, { count: 1, until: Date.now() + WINDOW });
  else f.count++;
}
export const clearFailures = (ip: string) => fails.delete(ip);

export async function getAdmin() {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Use at the top of every admin page and action. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
