import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the information you share through admission enquiry forms.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { h: "Information we collect", p: "When you submit an admission enquiry we collect the details you provide: name, mobile number, email address, preferred university and course, and any message you include." },
        { h: "How we use your information", p: "We use your details only to respond to your enquiry, provide admission guidance and share relevant information about the universities and courses you are interested in." },
        { h: "Sharing with institutions", p: "With your consent, your enquiry may be shared with the institution you selected so it can assist with your application. We do not sell your personal information." },
        { h: "Data security & retention", p: "We take reasonable measures to protect your information and keep it only as long as needed to provide our services or meet legal obligations." },
        { h: "Your choices", p: `You can ask us to update or delete your information, or stop contacting you, at any time by writing to ${site.contact.email}.` },
      ]}
    />
  );
}
