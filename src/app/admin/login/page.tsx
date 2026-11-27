import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { authConfigured, getAdmin } from "@/lib/auth";
import { site } from "@/data/site";
import LoginForm from "@/components/admin/LoginForm";
import CrestMark from "@/components/CrestMark";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await getAdmin()) redirect("/admin");
  const { next } = await searchParams;

  return (
    <div className="grid min-h-dvh place-items-center bg-navy px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <CrestMark onDark className="mx-auto size-16" />
          <h1 className="mt-4 font-display text-3xl font-bold text-white">{site.name} Admin</h1>
          <p className="mt-1 text-sm text-slate-300">Sign in to manage admission enquiries</p>
        </div>
        <div className="card p-6 sm:p-8">
          {authConfigured() ? (
            <LoginForm next={typeof next === "string" ? next : ""} />
          ) : (
            <p className="text-sm text-ink">
              Admin login is not configured yet. Set <code className="rounded bg-surface px-1">ADMIN_USERNAME</code>,{" "}
              <code className="rounded bg-surface px-1">ADMIN_PASSWORD</code> and{" "}
              <code className="rounded bg-surface px-1">ADMIN_SESSION_SECRET</code> (32+ characters) in your environment, then restart the server.
            </p>
          )}
        </div>
        <p className="mt-6 text-center text-sm">
          <a href="/" className="text-slate-300 hover:text-white">← Back to website</a>
        </p>
      </div>
    </div>
  );
}
