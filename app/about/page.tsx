import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  User,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { BRANDS, CATEGORIES } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "About Us — Shaik Muneer, Pumps & Water Motors Shop in Guntur",
  description:
    "Learn about AS Enterprises, managed by Shaik Muneer on Main Road, Guntur. Retail supplier of water motors, submersible pumps, HDPE pipes, SS nipples, and panel boards.",
};

export default function AboutPage() {
  const generalWhatsApp = buildWhatsAppUrl(
    "Hello AS Enterprises, I would like to know more about your available pumps and motors."
  );

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#102B55] text-white py-10 sm:py-12 border-b border-[#155C9B]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
            About AS Enterprises
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
            {BUSINESS_INFO.tagline}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-2xl">
            Retail business on Main Road, Guntur specializing in water motors,
            submersible pumps, pipes, fittings, and pump control panels.
          </p>
        </div>
      </section>

      {/* Business Introduction & Proprietor */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#D7E3F0] p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-2xl font-extrabold text-[#102B55]">
              Who We Are
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>AS Enterprises</strong> is a retail business located on
              Main Road, Guntur, Andhra Pradesh, specializing in water motors,
              submersible pumps, monoblock pumps, HDPE pipes, stainless steel
              nipples, fittings, and related electrical control panel boards.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Led by proprietor <strong>{BUSINESS_INFO.proprietor}</strong>, we
              assist farmers, agricultural customers, homeowners, borewell users,
              electricians, pump technicians, plumbers, contractors, builders,
              and commercial establishments with reliable water pumping and
              piping products.
            </p>

            <div className="pt-2">
              <h3 className="text-base font-extrabold text-[#102B55] mb-3">
                Our Customer Service Commitment
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Helping customers compare motor ratings, phases, and pump
                    types suited to domestic, borewell, and agricultural needs.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Clear and responsive enquiry support over phone and WhatsApp
                    for prices, model specifications, and stock availability.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Supporting both single-unit retail buyers and bulk/contractor
                    requirements across Guntur and nearby areas.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Shop Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#D7E3F0] p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="text-xl font-extrabold text-[#102B55]">
                Business Details
              </h2>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User
                    className="w-5 h-5 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Proprietor
                    </dt>
                    <dd className="font-bold text-[#102B55] mt-0.5">
                      {BUSINESS_INFO.proprietor}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Shop Location
                    </dt>
                    <dd className="text-slate-700 mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.address.fullDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Contact Numbers
                    </dt>
                    <dd className="mt-1 space-y-1">
                      <a
                        href={BUSINESS_INFO.primaryPhoneHref}
                        className="block font-bold text-[#102B55] hover:text-[#155C9B]"
                      >
                        {BUSINESS_INFO.primaryPhoneDisplay} (Primary / WhatsApp)
                      </a>
                      <a
                        href={BUSINESS_INFO.secondaryPhoneHref}
                        className="block font-semibold text-slate-700 hover:text-[#155C9B]"
                      >
                        {BUSINESS_INFO.secondaryPhoneDisplay} (Secondary)
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-4 py-2.5 text-sm font-bold text-white transition-colors"
                >
                  <span>Contact &amp; Directions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Brands Box */}
            <div className="bg-white rounded-2xl border border-[#D7E3F0] p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-[#102B55]">
                Brands We Showcase
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {BRANDS.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={`/products?brand=${brand.slug}`}
                    className="rounded-lg bg-[#F3F8FC] border border-[#D7E3F0] hover:border-[#155C9B] p-2 flex items-center justify-center transition-colors"
                  >
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      width={120}
                      height={36}
                      className="h-9 w-auto object-contain"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Supplied */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-2xl border border-[#D7E3F0] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#102B55]">
                Product Categories Supplied
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Complete range of pumps, motors, pipes, fittings, and panel
                boards available at our shop.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155C9B] hover:text-[#102B55]"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="rounded-xl bg-[#F3F8FC] border border-[#D7E3F0] hover:border-[#155C9B] p-4 transition-colors"
              >
                <h3 className="text-sm font-bold text-[#102B55]">{cat.name}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

