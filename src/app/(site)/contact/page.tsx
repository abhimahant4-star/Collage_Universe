import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import { socialLinks } from "@/components/Footer";
import { PageHero } from "@/components/ui";
import { heroPhoto } from "@/data/images";
import { imageUrl } from "@/data/colleges";
import { photosFor } from "@/data/photoPlan";

const PH = photosFor("contact");
import Image from "next/image";
import { site } from "@/data/site";
import Aurora from "@/components/Aurora";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} for admission guidance. Call, email or send an enquiry and a counsellor will help you choose the right university and course.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact ${site.name}`, url: "/contact" },
};

export default function ContactPage() {
  const items = [
    { img: imageUrl(PH.list("items")[0]), Icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phoneHref },
    { img: imageUrl(PH.list("items")[1]), Icon: MessageCircle, label: "WhatsApp", value: site.contact.whatsapp, href: `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}` },
    { img: imageUrl(PH.list("items")[2]), Icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { img: imageUrl(PH.list("items")[3]), Icon: MapPin, label: "Office address", value: site.contact.address },
    { img: imageUrl(PH.list("items")[4]), Icon: Clock, label: "Office hours", value: site.contact.hours },
  ];

  return (
    <>
      <PageHero
        title="Contact Us"
        text="Have a question about universities, courses or admissions? Reach out — we're happy to help."
        image={PH.list("hero").map((id) => heroPhoto(id))}
        captions={[
          { title: "Talk to a counsellor 24×7", text: "Have a question about universities, courses or admissions? Reach out — we're happy to help." },
          { title: "Call, WhatsApp or email", text: "Choose the way that suits you — our team replies quickly, day or night." },
          { title: "Free admission guidance", text: "Get help with eligibility, fees, documents and the right online programme for you." },
        ]}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div data-reveal="left">
            <h2 className="font-display text-3xl font-bold">Get in touch</h2>
            <p className="mt-3 text-muted">Call, message or visit us. For admission enquiries, the quickest way is the form on this page.</p>
            <ul className="mt-8 grid gap-4">
              {items.map(({ img, Icon, label, value, href }) => (
                <li key={label} className="tile card-hover flex items-center gap-4 p-4 pr-5">
                  <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                    <span className="absolute bottom-1 right-1 grid size-6 place-items-center rounded-md bg-gold text-navy shadow">
                      <Icon className="size-3.5" aria-hidden />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="inline-block break-words py-2 -my-1 font-semibold text-navy hover:text-royal" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        <span className="min-w-0 [overflow-wrap:anywhere]">{value}</span>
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

      <section aria-label="Office location map" className="relative isolate overflow-hidden bg-tint pb-16 sm:pb-20">
        <Aurora flip />
        <div className="container-x">
          <div data-reveal className="card overflow-hidden">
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
