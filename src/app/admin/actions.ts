"use server";

import { randomUUID } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { authConfigured, checkCredentials, clearFailures, loginBlocked, recordFailure, requireAdmin } from "@/lib/auth";
import { SESSION_COOKIE, SESSION_HOURS, signSession } from "@/lib/session";
import { getStore, STATUSES, type EnquiryStatus } from "@/lib/store";

export type LoginState = { error?: string; username?: string };

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  if (!authConfigured()) {
    return { error: "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SESSION_SECRET." };
  }
  const ip = await clientIp();
  if (loginBlocked(ip)) return { error: "Too many failed attempts. Please wait 15 minutes and try again.", username: String(form.get("username") ?? "") };

  const username = String(form.get("username") ?? "");
  const password = String(form.get("password") ?? "");
  if (!checkCredentials(username, password)) {
    recordFailure(ip);
    return { error: "Incorrect username or password.", username };
  }
  clearFailures(ip);

  (await cookies()).set(SESSION_COOKIE, await signSession(username.trim()), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });

  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

export async function setStatus(id: string, status: string) {
  await requireAdmin();
  if (!STATUSES.includes(status as EnquiryStatus)) throw new Error("Invalid status");
  await getStore().update(id, { status: status as EnquiryStatus });
  revalidatePath("/admin", "layout");
}

export async function addNote(id: string, form: FormData) {
  await requireAdmin();
  const text = String(form.get("note") ?? "").trim().slice(0, 2000);
  if (!text) return;
  await getStore().addNote(id, { id: randomUUID(), text, at: new Date().toISOString() });
  revalidatePath(`/admin/enquiries/${id}`);
}

export async function deleteEnquiry(id: string) {
  await requireAdmin();
  await getStore().remove(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/enquiries?deleted=1");
}
