import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${site.name} admission guidance website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={[
        { h: "About this website", p: `${site.name} provides information about colleges, universities and their programmes, and offers admission guidance. We are not the admitting authority for any institution listed.` },
        { h: "Accuracy of information", p: "We aim to keep information accurate and up to date, but course details, eligibility, fees and schedules are set by each institution and may change. Always confirm details with the institution before applying or paying any fee." },
        { h: "Admission decisions", p: "Admission decisions are made solely by the respective institutions. Submitting an enquiry does not guarantee admission." },
        { h: "Use of the website", p: "You agree to provide accurate information in enquiry forms and not to misuse the website or submit enquiries on behalf of others without their consent." },
        { h: "Changes to these terms", p: "We may update these terms from time to time. Continued use of the website means you accept the updated terms." },
      ]}
    />
  );
}
