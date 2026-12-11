import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Wrench,
  Tractor,
  Building2,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { BRANDS, CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { QuickFilterBar } from "@/components/QuickFilterBar";
import { ProductCard } from "@/components/ProductCard";

const CUSTOMER_GROUPS = [
  {
    title: "Farmers & Agriculture",
    description:
      "Borewell submersible pumps, slow-speed monoblocks, HDPE delivery pipes, and starter panels for farm irrigation.",
    icon: Tractor,
  },
  {
    title: "Homeowners & Borewells",
    description:
      "Self-priming domestic pumps, water motors, and borewell sets for reliable overhead tank and residential water supply.",
    icon: Droplets,
  },
  {
    title: "Technicians & Electricians",
    description:
      "Motor control panel boards, replacement water motors, and compatible electrical pump accessories.",
    icon: Wrench,
  },
  {
    title: "Plumbers & Contractors",
    description:
      "HDPE pipes, corrosion-resistant SS nipples, threaded fittings, and surface pumps for residential & commercial sites.",
    icon: Building2,
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const generalWhatsApp = buildWhatsAppUrl(
    "Hello AS Enterprises, I would like to enquire about water motors, pumps, or pipes."
  );

  return (
    <div className="pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#102B55] text-white overflow-hidden">
        {/* Background Showcase Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-pumps.jpg"
            alt="Submersible pumps, centrifugal monoblock pumps, and electric water motors at AS Enterprises"
            fill
            priority
            className="object-cover object-right opacity-80 lg:opacity-95"
          />
          {/* Navy gradient overlay for crisp readable typography on the left */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#102B55] via-[#102B55]/90 to-[#102B55]/35 lg:to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#102B55] via-transparent to-[#102B55]/40 lg:hidden"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#93C5FD] backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Main Road, Guntur, Andhra Pradesh • {BUSINESS_INFO.category}</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-bold uppercase tracking-widest text-[#93C5FD]">
                {BUSINESS_INFO.name}
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                {BUSINESS_INFO.tagline}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Trusted retail and wholesale supplier in Guntur for{" "}
                <strong className="text-white font-semibold">
                  water motors, submersible pumps, monoblock pumps, HDPE pipes,
                  SS nipples, and panel boards
                </strong>{" "}
                from Sabar, Samudra, and Sabarplast.
              </p>
            </div>

            {/* Key highlights strictly matching PRD facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-100">
              <div className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <span>Sabar, Samudra &amp; Sabarplast Range</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <span>Agricultural, Domestic &amp; Commercial</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <span>Retail &amp; Contractor Enquiries Welcome</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <span>Direct WhatsApp &amp; Phone Support</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D62828] hover:bg-[#B81F1F] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-colors"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-[#F3F8FC] px-6 py-3.5 text-sm sm:text-base font-bold text-[#102B55] shadow-md transition-colors"
              >
                <span>Contact Us</span>
              </Link>
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK FILTER / SEARCH STRIP */}
      <QuickFilterBar />

      {/* 3. FEATURED PRODUCT CATEGORIES (ALL 8) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#155C9B]">
              Product Range
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B55] mt-1">
              Explore Our 8 Product Categories
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
              Complete water pumping, piping, and motor control solutions stocked for
              Guntur farmers, homeowners, plumbers, and technicians.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155C9B] hover:text-[#102B55] shrink-0"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group bg-white rounded-xl border border-[#D7E3F0] p-4 shadow-sm hover:shadow-md hover:border-[#155C9B]/60 transition-all flex flex-col"
            >
              <div className="rounded-lg bg-white border border-[#EEF3F8] aspect-[4/3] overflow-hidden flex items-center justify-center p-3 mb-4">
                <Image
                  src={category.image}
                  alt={`${category.name} at AS Enterprises`}
                  width={400}
                  height={300}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <h3 className="text-base font-bold text-[#102B55] group-hover:text-[#155C9B] transition-colors">
                {category.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 flex-1 leading-relaxed">
                {category.description}
              </p>
              <div className="mt-3 pt-3 border-t border-[#EEF3F8] flex items-center justify-between text-xs font-bold text-[#155C9B]">
                <span>{category.typicalUsers}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED BRANDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-white rounded-2xl border border-[#D7E3F0] p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#155C9B]">
                Trusted Brands
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B55] mt-1">
                Brands Available at AS Enterprises
              </h2>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155C9B] hover:text-[#102B55]"
            >
              <span>Compare All Brands</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRANDS.map((brand) => (
              <div
                key={brand.slug}
                className="rounded-xl bg-[#F3F8FC] border border-[#D7E3F0] p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-3 border border-[#D7E3F0] inline-block">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} — ${brand.tagline}`}
                      width={240}
                      height={72}
                      className="h-14 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#102B55]">
                      {brand.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#155C9B]">
                      {brand.tagline}
                    </p>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {brand.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D7E3F0]">
                  <Link
                    href={`/products?brand=${brand.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#102B55] hover:text-[#D62828] transition-colors"
                  >
                    <span>View {brand.name} Products</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#155C9B]">
              Product Highlights
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B55] mt-1">
              Featured Pumps, Motors &amp; Fittings
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Enquire directly on WhatsApp for exact model numbers, confirmed HP
              ratings, and latest shop prices.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-5 py-2.5 text-sm font-bold text-white transition-colors shrink-0"
          >
            <span>View All {PRODUCTS.length} Products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* 6. WHO WE SERVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#155C9B]">
            Serving Guntur &amp; Nearby Areas
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B55] mt-1">
            Built for Every Water Requirement
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CUSTOMER_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="bg-white rounded-xl border border-[#D7E3F0] p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-lg bg-[#F3F8FC] border border-[#D7E3F0] flex items-center justify-center text-[#155C9B] mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#102B55]">
                  {group.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {group.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. BUSINESS CONTACT & LOCATION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-[#102B55] rounded-2xl text-white p-6 sm:p-10 shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
                Visit Our Shop or Enquire Today
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Need Help Selecting the Right Motor or Pump?
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Speak directly with{" "}
                <strong className="text-white">{BUSINESS_INFO.proprietor}</strong>{" "}
                at {BUSINESS_INFO.name} for product availability, borewell HP
                guidance, HDPE pipe sizes, and price enquiries.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-[#F3F8FC] px-5 py-3 text-sm font-bold text-[#102B55] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D62828]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.secondaryPhoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-sm font-bold text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 border border-white/15 rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#93C5FD] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-white">Shop Address</h3>
                  <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                    {BUSINESS_INFO.address.fullDisplay}
                  </p>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D62828] hover:bg-[#B81F1F] px-4 py-2.5 text-xs font-bold text-white transition-colors"
                >
                  <span>Get Directions on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                >
                  <span>Send Enquiry Form</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
