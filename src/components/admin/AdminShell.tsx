"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ExternalLink, GraduationCap, Inbox, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { logout } from "@/app/admin/actions";

type Props = { children: React.ReactNode; username: string; newCount: number; siteName: string; storage: string };

export default function AdminShell({ children, username, newCount, siteName, storage }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const nav = [
    { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, active: pathname === "/admin" },
    { href: "/admin/enquiries", label: "Enquiries", Icon: Inbox, active: pathname.startsWith("/admin/enquiries"), badge: newCount },
  ];

  const sidebar = (
    <div className="flex h-full flex-col bg-navy text-slate-300">
      <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
        <span className="grid size-9 place-items-center rounded-lg bg-gold text-navy">
          <GraduationCap className="size-5" aria-hidden />
        </span>
        <div className="leading-tight">
          <p className="font-display text-lg font-bold text-white">{siteName}</p>
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Admin panel</p>
        </div>
      </div>
      <nav className="flex-1 p-3" aria-label="Admin">
        <ul className="grid gap-1">
          {nav.map(({ href, label, Icon, active, badge }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${active ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}`}
              >
                <Icon className="size-5" aria-hidden />
                <span className="flex-1">{label}</span>
                {badge ? (
                  <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy" aria-label={`${badge} new`}>
                    {badge}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
          <li>
            <a href="/" target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium hover:bg-white/5 hover:text-white">
              <ExternalLink className="size-5" aria-hidden /> View website
            </a>
          </li>
        </ul>
      </nav>
      <div className="border-t border-white/10 p-4">
        <p className="text-xs text-slate-400">Signed in as</p>
        <p className="truncate text-sm font-semibold text-white">{username}</p>
        <p className="mt-1 text-[11px] text-slate-500">Storage: {storage}</p>
        <form action={logout} className="mt-3">
          <button type="submit" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 text-sm font-medium hover:bg-white/5 hover:text-white">
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-dvh lg:block">{sidebar}</aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-navy px-4 lg:hidden">
        <span className="font-display text-lg font-bold text-white">{siteName} Admin</span>
        <button type="button" onClick={() => setOpen(true)} className="relative grid size-11 place-items-center text-white" aria-label="Open admin menu" aria-expanded={open}>
          <Menu className="size-6" aria-hidden />
          {newCount > 0 && <span className="absolute right-3 top-3 size-2.5 rounded-full bg-gold" aria-hidden />}
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="animate-rise absolute inset-y-0 left-0 w-72 max-w-[85vw]">
            {sidebar}
            <button type="button" onClick={() => setOpen(false)} className="absolute right-2 top-3 grid size-10 place-items-center text-white" aria-label="Close menu">
              <X className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}

      <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</main>
    </div>
  );
}
