"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/data/site";
import { socialLinks } from "./social";

export type NavCollege = { href: string; name: string; city: string };

/** Pages that render an enquiry form with id="enquiry". */
const hasForm = (p: string) => p === "/" || p === "/about" || p === "/contact" || p.startsWith("/universities");

export default function Navbar({ collegeLinks }: { collegeLinks: NavCollege[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [dropdown, setDropdown] = useState(false); // desktop colleges menu
  const [mobileColleges, setMobileColleges] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  const applyHref = hasForm(pathname) ? "#enquiry" : "/contact#enquiry";

  useEffect(() => {
    setOpen(false);
    setDropdown(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdown(false);
        setOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkCls = (href: string) =>
    `relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-royal ${isActive(href) ? "text-royal" : "text-ink"}`;

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? "border-line shadow-sm" : "border-transparent"}`}>
      {/* Utility bar */}
      <div className="hidden bg-navy text-xs text-slate-200 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-4">
          <p className="hidden truncate lg:block">Admissions open for online degrees — weekend exams · 24×7 support</p>
          <div className="flex flex-1 items-center justify-between gap-5 lg:flex-none lg:justify-end">
            <div className="flex items-center gap-5">
              <a href={site.contact.phoneHref} className="inline-flex items-center gap-1.5 hover:text-gold">
                <Phone className="size-3.5" aria-hidden /> {site.contact.phone}
              </a>
              <a href={`mailto:${site.contact.email}`} className="hover:text-gold">
                {site.contact.email}
              </a>
            </div>
            <ul className="flex items-center gap-0.5 border-l border-white/15 pl-3" aria-label="Social media">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-7 place-items-center rounded-full text-slate-300 transition-colors hover:bg-gold hover:text-navy"
                  >
                    <Icon className="size-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <nav className="container-x flex h-18 items-center justify-between gap-4" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          <li>
            <Link href="/" className={linkCls("/")} aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className={linkCls("/about")} aria-current={isActive("/about") ? "page" : undefined}>
              About Us
            </Link>
          </li>
          <li className="relative" ref={dropRef}>
            <button
              type="button"
              className={`${linkCls("/universities")} inline-flex items-center gap-1`}
              aria-expanded={dropdown}
              aria-controls="colleges-menu"
              onClick={() => setDropdown((v) => !v)}
            >
              Universities
              <ChevronDown className={`size-4 transition-transform ${dropdown ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {dropdown && (
              <div id="colleges-menu" className="animate-rise absolute left-1/2 top-full mt-3 w-[min(44rem,90vw)] -translate-x-1/2 rounded-2xl border border-line bg-white p-3 shadow-[var(--shadow-lift)]">
                <ul className="grid grid-cols-2 gap-1">
                  {collegeLinks.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className={`block rounded-lg px-3 py-2.5 hover:bg-surface ${pathname === c.href ? "bg-royal-50" : ""}`}
                        aria-current={pathname === c.href ? "page" : undefined}
                      >
                        <span className="block text-sm font-semibold text-navy">{c.name}</span>
                        <span className="block text-xs text-muted">{c.city}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/universities" className="mt-2 block rounded-lg bg-surface px-3 py-2.5 text-center text-sm font-semibold text-royal hover:bg-royal-50">
                  View all universities & search →
                </Link>
              </div>
            )}
          </li>
          <li>
            <Link href="/contact" className={linkCls("/contact")} aria-current={isActive("/contact") ? "page" : undefined}>
              Contact Us
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <a href={applyHref} className="btn-gold hidden sm:inline-flex">
            Apply Now
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg text-navy hover:bg-surface lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <ul className="container-x grid gap-1 py-4">
            <li><Link href="/" className="block rounded-lg px-3 py-3 font-medium hover:bg-surface">Home</Link></li>
            <li><Link href="/about" className="block rounded-lg px-3 py-3 font-medium hover:bg-surface">About Us</Link></li>
            <li>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-medium hover:bg-surface"
                aria-expanded={mobileColleges}
                onClick={() => setMobileColleges((v) => !v)}
              >
                Universities
                <ChevronDown className={`size-5 transition-transform ${mobileColleges ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {mobileColleges && (
                <ul className="ml-3 grid gap-0.5 border-l border-line pl-3">
                  <li><Link href="/universities" className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-royal hover:bg-surface">All universities</Link></li>
                  {collegeLinks.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-surface">{c.name}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li><Link href="/contact" className="block rounded-lg px-3 py-3 font-medium hover:bg-surface">Contact Us</Link></li>
            <li className="mt-2 grid gap-2 sm:hidden">
              <a href={applyHref} onClick={() => setOpen(false)} className="btn-gold w-full">Apply Now</a>
              <a href={site.contact.phoneHref} className="btn-outline w-full"><Phone className="size-4" aria-hidden /> Call {site.contact.phone}</a>
            </li>
            <li className="mt-3 border-t border-line pt-4">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted">Follow us</p>
              <ul className="mt-2 flex gap-2 px-3" aria-label="Social media">
                {socialLinks.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full bg-surface text-navy transition-colors hover:bg-navy hover:text-gold">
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
