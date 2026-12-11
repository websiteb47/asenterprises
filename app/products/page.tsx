import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";

export const metadata: Metadata = {
  title: "Products Catalogue — Pumps, Water Motors, HDPE Pipes & Panel Boards",
  description:
    "Browse water motors, submersible pumps, monoblock pumps, self-priming pumps, slow-speed monoblocks, HDPE pipes, SS nipples, and panel boards at AS Enterprises, Guntur.",
};

export default function ProductsPage() {
  const customOrderWhatsApp = buildWhatsAppUrl(
    "Hello AS Enterprises, I would like to enquire about product prices and available models."
  );

  return (
    <div className="pb-16">
      {/* Page Header */}
      <section className="bg-[#102B55] text-white py-10 sm:py-12 border-b border-[#155C9B]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
            AS Enterprises Catalogue
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Pumps, Water Motors, Pipes &amp; Fittings
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-2xl">
            Search and filter across our 8 product categories from Sabar,
            Samudra, and Sabarplast. Click any product to view specifications or
            enquire directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main Catalogue */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Suspense
          fallback={
            <div className="bg-white rounded-xl border border-[#D7E3F0] p-8 text-center text-sm text-slate-600">
              Loading product catalogue...
            </div>
          }
        >
          <ProductsCatalogClient />
        </Suspense>
      </section>

      {/* Bulk / Custom Requirement Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-xl border border-[#D7E3F0] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-[#102B55]">
              Need a Specific HP Rating, Stage Count, or Pipe Diameter?
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Share your borewell depth, voltage phase, or contractor list with
              our Guntur counter for confirmed model specifications and pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={customOrderWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={BUSINESS_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-5 py-3 text-sm font-bold text-white transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
            </a>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D7E3F0] hover:bg-[#F3F8FC] px-5 py-3 text-sm font-bold text-[#102B55] transition-colors"
            >
              <span>Enquiry Form</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

