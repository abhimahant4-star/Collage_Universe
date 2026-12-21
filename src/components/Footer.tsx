import Link from "next/link";
import { Clock, LockKeyhole, Mail, MapPin, Phone } from "lucide-react";
import { socialLinks } from "./social";
export { socialLinks };
import Logo from "./Logo";
import { site } from "@/data/site";
import { colleges } from "@/data/colleges";

const popularCourses = [
  { id: "mba", label: "Online MBA" },
  { id: "mca", label: "Online MCA" },
  { id: "bba", label: "Online BBA" },
  { id: "bca", label: "Online BCA" },
  { id: "ma-english", label: "Online M.A. English" },
  { id: "ma-jmc", label: "Online M.A. JMC" },
  { id: "msc-data-science", label: "Online M.Sc Data Science" },
  { id: "ba-jmc", label: "Online B.A. JMC" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-x grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand + social */}
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white">{site.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-lg border border-white/30 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/admin/login"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            <LockKeyhole className="size-4" aria-hidden /> Admin Login
          </Link>
        </div>

        <FooterCol title="Quick Links" className="lg:col-span-2">
          <FooterLink href="/">Home</FooterLink>
          <FooterLink href="/about">About Us</FooterLink>
          <FooterLink href="/#universities">Partner Universities</FooterLink>
          <FooterLink href="/contact">Contact Us</FooterLink>
          <FooterLink href="/contact#enquiry">Apply Now</FooterLink>
        </FooterCol>

        <FooterCol title="Universities" className="lg:col-span-3">
          {colleges.slice(0, 7).map((c) => (
            <FooterLink key={c.slug} href={`/universities/${c.slug}`}>
              {c.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-3">
          <ul className="grid gap-3 text-sm text-white">
            <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><a href={site.contact.phoneHref} className="-my-2 py-2 hover:text-gold">{site.contact.phone}</a></li>
            <li className="flex gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><a href={`mailto:${site.contact.email}`} className="-my-2 break-all py-2 hover:text-gold">{site.contact.email}</a></li>
            <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><span>{site.contact.address}</span></li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><span>{site.contact.hours}</span></li>
          </ul>
        </FooterCol>

        {/* Full-width row so no column is left with empty space */}
        <FooterCol title="Popular Courses" className="sm:col-span-2 lg:col-span-12">
          <div className="flex flex-wrap gap-2">
            {popularCourses.map((c) => (
              <Link key={c.id} href={`/universities/cu-online/programmes/${c.id}`} className="inline-flex min-h-9 items-center rounded-full border border-white/30 px-3.5 text-xs text-white transition-colors hover:border-gold hover:text-gold">
                {c.label}
              </Link>
            ))}
          </div>
        </FooterCol>
      </div>

      <div className="border-t border-white/20">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Fees are as shared by the universities and may change.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 [&>a]:inline-block [&>a]:py-2.5 lg:[&>a]:py-1.5">
            <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms & Conditions</Link>
            <Link href="/admin/login" className="hover:text-gold">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-white">{title}</h2>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="block py-2 text-sm lg:py-1.5 text-white transition-colors hover:text-gold">
      {children}
    </Link>
  );
}
