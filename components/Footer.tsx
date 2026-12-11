import Link from "next/link";
import { Phone, MapPin, MessageCircle, ArrowUpRight, User } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { BRANDS, CATEGORIES } from "@/lib/catalog";

export function Footer() {
  const generalWhatsApp = buildWhatsAppUrl(
    "Hello AS Enterprises, I would like to enquire about pumps, motors, or pipes."
  );

  return (
    <footer className="bg-[#102B55] text-slate-200 border-t border-[#155C9B]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Business Summary */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                {BUSINESS_INFO.name}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] mt-1">
                {BUSINESS_INFO.category}
              </p>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {BUSINESS_INFO.tagline}. Retail supplier for water motors,
              submersible pumps, monoblock pumps, HDPE pipes, SS nipples, and
              pump control panels in Guntur.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <User className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
              <span>
                Proprietor: <strong className="text-white">{BUSINESS_INFO.proprietor}</strong>
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links & Brands */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-white transition-colors">
                  Brands (Sabar, Samudra, Sabarplast)
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#93C5FD] mb-2">
                Featured Brands
              </h4>
              <div className="flex flex-wrap gap-2">
                {BRANDS.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/products?brand=${b.slug}`}
                    className="rounded bg-white/10 hover:bg-white/20 px-2.5 py-1 text-xs font-semibold text-white transition-colors"
                  >
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Product Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Product Categories
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Shop Address */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Shop Contact &amp; Location
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-slate-300 leading-relaxed">
                  {BUSINESS_INFO.address.fullDisplay}
                </p>
              </div>
              <div className="space-y-1.5">
                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="flex items-center gap-2.5 text-white font-semibold hover:text-[#93C5FD] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.primaryPhoneDisplay} (Primary / WhatsApp)</span>
                </a>
                <a
                  href={BUSINESS_INFO.secondaryPhoneHref}
                  className="flex items-center gap-2.5 text-slate-200 font-medium hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.secondaryPhoneDisplay} (Secondary)</span>
                </a>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/25 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>
            &copy; 2026 {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Main Road, Guntur, Andhra Pradesh • Product specifications &amp; prices confirmed on enquiry.
          </p>
        </div>
      </div>
    </footer>
  );
}

