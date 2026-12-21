"use client";
/* eslint-disable @next/next/no-img-element -- official university logos served as-is */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, GraduationCap, Headphones, Mail, MapPin, Menu, Phone, PhoneCall, X } from "lucide-react";
import Logo from "./Logo";
import RecognitionTicker from "./RecognitionTicker";
import { site } from "@/data/site";
import { socialLinks } from "./social";

export type NavUniversity = { href: string; name: string; shortName: string; city: string; logo?: string; logoTag?: string; programmes: number; fee?: string };
export type NavCourse = { href: string; short: string; name: string; level: "Undergraduate" | "Postgraduate" | "Diploma" };

type MenuId = "universities" | "courses";
const LEVELS = [
  { level: "Postgraduate", label: "Postgraduate" },
  { level: "Undergraduate", label: "Undergraduate" },
  { level: "Diploma", label: "Diploma" },
] as const;

/** Pages that render an enquiry form with id="enquiry". */
const hasForm = (p: string) => p === "/" || p === "/about" || p === "/contact" || p.startsWith("/universities");

function UniLogo({ u, className = "" }: { u: NavUniversity; className?: string }) {
  return (
    <span className={`flex items-center justify-center rounded-lg bg-white px-2 ring-1 ring-line ${className}`}>
      {u.logo ? <img src={u.logo} alt="" className={`h-[70%] w-auto min-w-0 object-contain ${u.logoTag ? "max-w-[calc(100%-3.2rem)]" : "max-w-full"}`} loading="lazy" decoding="async" /> : <GraduationCap className="size-6 text-royal" aria-hidden />}
      {u.logo && u.logoTag && <span className="ml-1.5 shrink-0 border-l border-line pl-1.5 text-xs font-bold text-navy">{u.logoTag}</span>}
    </span>
  );
}

export default function Navbar({ universities, courses }: { universities: NavUniversity[]; courses: NavCourse[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // phone and tablet menu
  const [menu, setMenu] = useState<MenuId | null>(null); // desktop mega menu
  const [section, setSection] = useState<MenuId | null>(null); // open group in the phone menu
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pointer = useRef("mouse");

  const applyHref = hasForm(pathname) ? "#enquiry" : "/contact#enquiry";
  const close = () => {
    setMenu(null);
    setOpen(false);
  };

  useEffect(close, [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Give focus back to the button when the open menu held it.
      const panel = document.activeElement?.closest("[data-mega]")?.id;
      if (panel) document.querySelector<HTMLElement>(`[aria-controls="${panel}"]`)?.focus();
      close();
    };
    const onDown = (e: MouseEvent) => {
      if (!bar.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  // Mouse: open on hover, with a short delay so a passing pointer does not flash the menus.
  const hover = (id: MenuId | null, wait: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMenu(id), wait);
  };
  const keep = (e: React.PointerEvent) => e.pointerType === "mouse" && clearTimeout(timer.current);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const onCourse = pathname.includes("/programmes/");
  const linkCls = (active: boolean) => `nav-link ${active ? "nav-link-active" : ""}`;

  const plain = (href: string, label: string) => (
    <li onPointerEnter={hover(null, 120)}>
      <Link href={href} className={linkCls(isActive(href))} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
    </li>
  );
  const trigger = (id: MenuId, label: string, active: boolean) => (
    <li onPointerEnter={hover(id, 90)}>
      <button
        type="button"
        className={`${linkCls(active)} ${menu === id ? "nav-link-open" : ""} inline-flex items-center gap-1`}
        aria-expanded={menu === id}
        aria-controls={`${id}-menu`}
        onPointerDown={(e) => { pointer.current = e.pointerType; }}
        onClick={(e) => {
          clearTimeout(timer.current);
          // Hover has already opened it for a mouse, so a click must not close it again.
          const mouse = e.detail > 0 && pointer.current === "mouse";
          setMenu((m) => (m === id && !mouse ? null : id));
          // Opened from the keyboard: go straight to the first link.
          if (e.detail === 0 && menu !== id) requestAnimationFrame(() => document.querySelector<HTMLElement>(`#${id}-menu a`)?.focus());
        }}
      >
        {label}
        <ChevronDown className={`size-4 transition-transform duration-200 ${menu === id ? "rotate-180 text-gold-600" : ""}`} aria-hidden />
      </button>
    </li>
  );
  const help = (
    <div className="flex items-center justify-between gap-4 bg-navy px-6 py-3.5 text-white">
      <p className="flex items-center gap-3 text-sm"><Headphones className="size-5 shrink-0 text-gold" aria-hidden /> Not sure what to choose? Our counsellors guide you for free.</p>
      <a href={applyHref} onClick={close} className="btn-gold min-h-10 shrink-0 py-2">Free Counselling <ArrowRight className="size-4" aria-hidden /></a>
    </div>
  );

  return (
    // The contact strip scrolls away (md:-top-9); the main bar stays.
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 md:-top-9 ${scrolled ? "shadow-[0_6px_24px_-8px_rgb(20_43_74/0.25)]" : ""}`}>
      {/* Contact strip */}
      <div className="hidden bg-linear-to-r from-navy-900 via-navy to-navy-700 text-xs text-slate-200 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-5">
          <p className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wide text-navy">
              <span className="size-1.5 animate-pulse rounded-full bg-navy" aria-hidden /> Admissions open
            </span>
            <span className="hidden xl:inline">Online UG &amp; PG degrees with weekend exams and 24×7 support</span>
          </p>
          <div className="flex items-center gap-5">
            <a href={site.contact.phoneHref} className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-gold xl:hidden">
              <Phone className="size-3.5 text-gold" aria-hidden /> {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-gold">
              <Mail className="size-3.5 text-gold" aria-hidden /> {site.contact.email}
            </a>
            <ul className="flex items-center gap-0.5 border-l border-white/15 pl-3" aria-label="Social media">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-9 place-items-center rounded-full text-slate-300 lg:size-7 transition-colors hover:bg-gold hover:text-navy">
                    <Icon className="size-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <nav
        ref={bar}
        className="container-x relative z-30 flex h-18 items-center justify-between gap-4"
        aria-label="Main"
        onPointerLeave={hover(null, 220)}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}
      >
        <Logo />

        <ul className="hidden h-full items-center lg:flex xl:gap-1">
          {plain("/", "Home")}
          {plain("/about", "About Us")}
          {trigger("universities", "Universities", isActive("/universities") && !onCourse)}
          {trigger("courses", "Courses", onCourse)}
          {plain("/contact", "Contact Us")}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          <a href={site.contact.phoneHref} className="group hidden items-center gap-2.5 xl:flex">
            <span className="grid size-10 place-items-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold/50 transition-colors group-hover:bg-gold group-hover:text-navy"><PhoneCall className="size-4.5" aria-hidden /></span>
            <span className="leading-tight">
              <span className="block text-xs font-medium text-muted">Talk to a counsellor</span>
              <span className="block whitespace-nowrap text-sm font-bold text-navy">{site.contact.phone}</span>
            </span>
          </a>
          <a href={applyHref} className="apply-btn group hidden sm:inline-flex">
            Apply Now
            <span className="grid size-7 place-items-center rounded-full bg-navy text-gold transition-transform group-hover:translate-x-0.5"><ArrowRight className="size-4" aria-hidden /></span>
          </a>
          <button
            type="button"
            className={`grid size-11 place-items-center rounded-xl transition-colors lg:hidden ${open ? "bg-navy text-gold" : "bg-gold-50 text-navy ring-1 ring-gold/50"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>

        {/* Mega menus */}
        {menu && (
          <div id={`${menu}-menu`} data-mega key={menu} onPointerEnter={keep} className="mega absolute inset-x-8 top-full hidden max-h-[calc(100dvh-7.5rem)] overflow-y-auto rounded-b-2xl border border-t-0 border-line bg-white shadow-[0_30px_60px_-20px_rgb(12_28_49/0.45)] lg:block">
            <div className="sticky top-0 z-10 h-1 bg-linear-to-r from-navy via-royal to-gold" aria-hidden />
            {menu === "universities" ? (
              <ul className="grid grid-cols-4 gap-3 p-5">
                {universities.map((u) => (
                  <li key={u.href}>
                    <Link href={u.href} onClick={close} aria-current={pathname === u.href ? "page" : undefined} className={`group flex h-full flex-col rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold-50/60 hover:shadow-md ${pathname === u.href ? "border-gold bg-gold-50" : "border-line"}`}>
                      <UniLogo u={u} className="h-14 w-full" />
                      <span className="mt-3 text-sm font-bold leading-snug text-navy">{u.name}</span>
                      <span className="mt-1 flex items-center gap-1 text-xs text-muted"><MapPin className="size-3.5 shrink-0 text-gold-600" aria-hidden /> {u.city}</span>
                      <span className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs">
                        <span className="rounded-full bg-royal-50 px-2 py-0.5 font-semibold text-royal-700">{u.programmes} programmes</span>
                        {u.fee && <span className="text-muted">from <b className="text-navy">{u.fee}</b></span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] divide-x divide-line p-5">
                {LEVELS.map(({ level, label }) => (
                  <div key={level} className="px-4 first:pl-0 last:pr-0">
                    <p className="flex items-center gap-2 px-2 text-xs font-bold uppercase tracking-wider text-royal"><GraduationCap className="size-4 text-gold-600" aria-hidden /> {label}</p>
                    <ul className={`mt-2 grid ${level === "Postgraduate" ? "grid-cols-2 gap-x-3" : ""}`}>
                      {courses.filter((c) => c.level === level).map((c) => (
                        <li key={c.short}>
                          <Link href={c.href} onClick={close} aria-current={pathname === c.href ? "page" : undefined} className={`block border-l-2 px-2.5 py-1.5 transition-colors hover:border-gold hover:bg-gold-50 ${pathname === c.href ? "border-gold bg-gold-50" : "border-transparent"}`}>
                            <span className="block text-sm font-bold leading-snug text-navy">{c.short}</span>
                            <span className="block truncate text-xs text-muted">{c.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {help}
          </div>
        )}
      </nav>

      <RecognitionTicker />

      {/* Phone and tablet menu */}
      {open && (
        <div id="mobile-menu" className="mega absolute inset-x-0 top-full max-h-[calc(100dvh-6.6rem)] overflow-y-auto border-t-4 border-gold bg-white pb-16 shadow-xl md:max-h-[calc(100dvh-8.9rem)] lg:hidden">
          <ul className="container-x divide-y divide-line py-2 text-navy">
            <li><Link href="/" onClick={close} className={`block py-3.5 font-semibold ${pathname === "/" ? "text-royal" : ""}`}>Home</Link></li>
            <li><Link href="/about" onClick={close} className={`block py-3.5 font-semibold ${isActive("/about") ? "text-royal" : ""}`}>About Us</Link></li>
            {(["universities", "courses"] as const).map((id) => (
              <li key={id}>
                <button type="button" className="flex w-full items-center justify-between py-3.5 text-left font-semibold" aria-expanded={section === id} onClick={() => setSection((s) => (s === id ? null : id))}>
                  {id === "universities" ? "Universities" : "Courses"}
                  <ChevronDown className={`size-5 text-gold-600 transition-transform ${section === id ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {section === id && (id === "universities" ? (
                  <ul className="grid gap-2 pb-4 sm:grid-cols-2">
                    {universities.map((u) => (
                      <li key={u.href}>
                        <Link href={u.href} onClick={close} className="flex items-center gap-3 rounded-xl border border-line p-2.5 active:bg-gold-50">
                          <UniLogo u={{ ...u, logoTag: undefined }} className="h-12 w-32 shrink-0" />
                          <span className="min-w-0"><span className="block text-sm font-bold leading-snug">{u.shortName}</span><span className="block text-xs text-muted">{u.programmes} programmes{u.fee && <> · from {u.fee}</>}</span></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="grid gap-4 pb-4">
                    {LEVELS.map(({ level, label }) => (
                      <div key={level}>
                        <p className="text-xs font-bold uppercase tracking-wider text-royal">{label}</p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {courses.filter((c) => c.level === level).map((c) => (
                            <li key={c.short}><Link href={c.href} onClick={close} title={c.name} className="inline-flex min-h-10 items-center rounded-lg border border-line bg-surface px-3 text-sm font-semibold active:border-gold active:bg-gold-50">{c.short}</Link></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}
              </li>
            ))}
            <li><Link href="/contact" onClick={close} className={`block py-3.5 font-semibold ${isActive("/contact") ? "text-royal" : ""}`}>Contact Us</Link></li>
            <li className="grid gap-2.5 py-4 sm:grid-cols-2">
              <a href={applyHref} onClick={close} className="btn-gold w-full">Apply Now <ArrowRight className="size-4" aria-hidden /></a>
              <a href={site.contact.phoneHref} className="btn-outline w-full"><Phone className="size-4" aria-hidden /> Call {site.contact.phone}</a>
            </li>
            <li className="py-4">
              <ul className="flex justify-center gap-2" aria-label="Social media">
                {socialLinks.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full bg-navy text-gold transition-colors hover:bg-gold hover:text-navy">
                      <Icon className="size-5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
