import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";
import SiteChrome from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <SearchX className="mx-auto size-14 text-royal" aria-hidden />
        <h1 className="mt-6 font-display text-4xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or may have moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Go to home</Link>
          <Link href="/#universities" className="btn-outline">Browse universities <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </div>
    </section>
    </SiteChrome>
  );
}
