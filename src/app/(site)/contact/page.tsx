import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import { socialLinks } from "@/components/Footer";
import { PageHero } from "@/components/ui";
import { imageUrl } from "@/data/colleges";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} for admission guidance. Call, email or send an enquiry and an advisor will help you choose the right college and course.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact ${site.name}`, url: "/contact" },
};

export default function ContactPage() {
  const items = [
    { Icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phoneHref },
    { Icon: MessageCircle, label: "WhatsApp", value: site.contact.whatsapp, href: `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}` },
    { Icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { Icon: MapPin, label: "Office address", value: site.contact.address },
    { Icon: Clock, label: "Office hours", value: site.contact.hours },
  ];

  return (
    <>
      <PageHero
        title="Contact Us"
        text="Have a question about colleges, courses or admissions? Reach out — we're happy to help."
        image={imageUrl("1497633762265-9d179a990aa6")}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-display text-3xl font-bold">Get in touch</h2>
            <p className="mt-3 text-muted">Call, message or visit us. For admission enquiries, the quickest way is the form on this page.</p>
            <ul className="mt-8 grid gap-4">
              {items.map(({ Icon, label, value, href }) => (
                <li key={label} className="card flex items-start gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-royal-50 text-royal">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="break-words font-semibold text-navy hover:text-royal" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-navy">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-semibold text-navy">Follow us</h3>
            <ul className="mt-3 flex gap-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-lg border border-line bg-white text-navy transition-colors hover:border-royal hover:text-royal">
                    <Icon className="size-5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <AdmissionEnquiryForm title="Send us an enquiry" subtitle="Fill in the form and our admission team will get back to you." />
        </div>
      </section>

      <section aria-label="Office location map" className="pb-16 sm:pb-20">
        <div className="container-x">
          <div className="card overflow-hidden">
            <iframe
              title={`Map showing ${site.name} office location`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="block h-80 w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
