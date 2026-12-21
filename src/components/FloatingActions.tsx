"use client";

import { useEffect, useState } from "react";
import { ChevronUp, Instagram, Phone } from "lucide-react";
import { site } from "@/data/site";

/** WhatsApp brand mark (Simple Icons, CC0). */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const btn =
  "group relative grid size-11 place-items-center lg:size-9 min-[1360px]:size-12 rounded-full text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/60";

/** Tooltip shown to the left of a button on hover / keyboard focus (desktop). */
function Tip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
      {children}
    </span>
  );
}

/**
 * Floating buttons on the right edge: back to top, Instagram, WhatsApp and Call.
 * Phones and tablets have the bottom action bar, so only "back to top" shows there.
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    // On phones and tablets it only appears while scrolling up, so it never sits on top of what is being read.
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setShowTop(y > 500 && (window.innerWidth >= 1024 || y < last));
      last = y;
    };
    setShowTop(last > 500 && window.innerWidth >= 1024);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${site.name}, I would like admission guidance for an online degree.`)}`;

  return (
    <div className="fixed bottom-20 right-3 z-40 flex flex-col items-center gap-3 lg:bottom-6 lg:right-0.5 min-[1360px]:right-5">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`${btn} border-2 border-gold bg-navy shadow-[0_0_18px_rgb(244_185_66/0.45)] ${showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        <ChevronUp className="size-6 text-gold" aria-hidden />
        <Tip>Back to top</Tip>
      </button>

      <a
        href={site.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className={`${btn} hidden bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] shadow-[0_0_18px_rgb(214_36_159/0.5)] lg:grid`}
      >
        <Instagram className="size-6" aria-hidden />
        <Tip>Follow us on Instagram</Tip>
      </a>

      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className={`${btn} hidden bg-[#25D366] shadow-[0_0_18px_rgb(37_211_102/0.55)] lg:grid`}
      >
        <WhatsAppIcon className="size-6" />
        <Tip>Chat on WhatsApp</Tip>
      </a>

      <a
        href={site.contact.phoneHref}
        aria-label={`Call us at ${site.contact.phone}`}
        className={`${btn} hidden bg-royal shadow-[0_0_18px_rgb(37_99_235/0.55)] lg:grid`}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-royal/40 motion-reduce:hidden" aria-hidden />
        <Phone className="relative size-5" aria-hidden />
        <Tip>Call {site.contact.phone}</Tip>
      </a>
    </div>
  );
}
