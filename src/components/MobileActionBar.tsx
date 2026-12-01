import { MessageCircle, Phone, Send } from "lucide-react";
import { site } from "@/data/site";

/** Sticky Apply / Call / WhatsApp bar on phones and small tablets. */
export default function MobileActionBar() {
  const wa = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${site.name}, I would like admission guidance for an online degree.`)}`;
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-navy pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgb(0_0_0/0.15)] lg:hidden">
      <a href="/contact#enquiry" className={`${item} bg-gold text-navy`}>
        <Send className="size-5" aria-hidden /> Apply Now
      </a>
      <a href={site.contact.phoneHref} className={`${item} text-white`}>
        <Phone className="size-5" aria-hidden /> Call Us
      </a>
      <a href={wa} target="_blank" rel="noopener noreferrer" className={`${item} text-white`}>
        <MessageCircle className="size-5 text-[#25D366]" aria-hidden /> WhatsApp
      </a>
    </nav>
  );
}
