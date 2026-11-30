import Link from "next/link";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/data/site";
import { colleges } from "@/data/colleges";

const popularCourses = [
  { id: "mba", label: "Online MBA" },
  { id: "mca", label: "Online MCA" },
  { id: "bba", label: "Online BBA" },
  { id: "bca", label: "Online BCA" },
  { id: "bcom", label: "Online B.Com" },
  { id: "mcom", label: "Online M.Com" },
  { id: "ba", label: "Online B.A." },
  { id: "ma-english", label: "Online M.A. English" },
]

export const socialLinks = [
  { href: site.social.facebook, label: "Facebook", Icon: Facebook },
  { href: site.social.instagram, label: "Instagram", Icon: Instagram },
  { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.social.youtube, label: "YouTube", Icon: Youtube },
  { href: site.social.x, label: "X (Twitter)", Icon: Twitter },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.description}</p>
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Quick Links" className="lg:col-span-2">
          <FooterLink href="/">Home</FooterLink>
          <FooterLink href="/about">About Us</FooterLink>
          <FooterLink href="/colleges">All Colleges</FooterLink>
          <FooterLink href="/contact">Contact Us</FooterLink>
          <FooterLink href="/contact#enquiry">Apply Now</FooterLink>
        </FooterCol>

        <FooterCol title="Colleges" className="lg:col-span-3">
          {colleges.slice(0, 7).map((c) => (
            <FooterLink key={c.slug} href={`/colleges/${c.slug}`}>
              {c.name}
            </FooterLink>
          ))}
          <FooterLink href="/colleges">View all {colleges.length} colleges →</FooterLink>
        </FooterCol>

        <div className="grid gap-10 sm:col-span-2 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:gap-8">
          <FooterCol title="Popular Courses">
            <div className="flex flex-wrap gap-2">
              {popularCourses.map((c) => (
                <Link key={c.id} href={`/colleges?course=${c.id}`} className="rounded-full border border-white/15 px-3 py-1.5 text-xs hover:border-gold hover:text-gold">
                  {c.label}
                </Link>
              ))}
            </div>
          </FooterCol>
          <FooterCol title="Contact">
            <ul className="grid gap-3 text-sm">
              <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><a href={site.contact.phoneHref} className="hover:text-white">{site.contact.phone}</a></li>
              <li className="flex gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><a href={`mailto:${site.contact.email}`} className="break-all hover:text-white">{site.contact.email}</a></li>
              <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><span>{site.contact.address}</span></li>
              <li className="flex gap-2.5"><Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /><span>{site.contact.hours}</span></li>
            </ul>
          </FooterCol>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          {site.showSampleNotice && (
            <p className="text-slate-400">Profiles marked as sample are placeholder content. Fees are as shared by the universities and may change.</p>
          )}
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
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
    <Link href={href} className="block py-1.5 text-sm transition-colors hover:text-gold">
      {children}
    </Link>
  );
}
