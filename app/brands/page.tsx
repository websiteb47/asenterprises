import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { BRANDS, CATEGORIES, getCategoryBySlug } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/business";

export const metadata: Metadata = {
  title: "Brands — Sabar, Samudra & Sabarplast Pumps, Motors & Pipes",
  description:
    "Explore brands available at AS Enterprises, Guntur: Sabar (Pumps, Motors & Cables), Samudra (Pumping Solutions), and Sabarplast (Pipes & Fittings).",
};

export default function BrandsPage() {
  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#102B55] text-white py-10 sm:py-12 border-b border-[#155C9B]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
            Featured Brands
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Brands Showcased at AS Enterprises
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-2xl">
            Browse water motors, submersible pumps, monoblock pumps, HDPE pipes,
            and fittings across Sabar, Samudra, and Sabarplast.
          </p>
        </div>
      </section>

      {/* Brand Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        {BRANDS.map((brand) => {
          const brandWhatsapp = buildWhatsAppUrl(
            `Hello AS Enterprises, I would like to enquire about ${brand.name} products and pricing.`
          );

          return (
            <article
              key={brand.slug}
              className="bg-white rounded-2xl border border-[#D7E3F0] shadow-sm p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Brand Logo & Overview */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-block bg-[#F3F8FC] rounded-xl border border-[#D7E3F0] p-4">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} — ${brand.tagline}`}
                      width={240}
                      height={72}
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#102B55]">
                      {brand.name}
                    </h2>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#155C9B] mt-0.5">
                      {brand.tagline}
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {brand.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={`/products?brand=${brand.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-5 py-3 text-sm font-bold text-white transition-colors"
                    >
                      <span>View {brand.name} Products</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={brandWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Associated Categories & Highlights */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B55] mb-3">
                      Key Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {brand.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#155C9B] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#102B55] mb-3">
                      Associated Product Categories
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {brand.categorySlugs.map((catSlug) => {
                        const cat = getCategoryBySlug(catSlug);
                        if (!cat) return null;
                        return (
                          <Link
                            key={catSlug}
                            href={`/products?brand=${brand.slug}&category=${cat.slug}`}
                            className="group flex items-center justify-between gap-3 rounded-xl bg-[#F3F8FC] border border-[#D7E3F0] hover:border-[#155C9B] px-4 py-3 transition-colors"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#102B55] group-hover:text-[#155C9B]">
                                {cat.name}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {cat.typicalUsers}
                              </p>
                            </div>
                            <ArrowRight
                              className="w-4 h-4 text-[#155C9B] shrink-0 group-hover:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* All Categories Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-xl border border-[#D7E3F0] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#102B55]">
              Looking Across All {CATEGORIES.length} Product Categories?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Use our interactive catalogue filters to compare water motors,
              submersible pumps, pipes, and panel boards.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D62828] hover:bg-[#B81F1F] px-5 py-3 text-sm font-bold text-white shrink-0 transition-colors"
          >
            <span>Browse All Products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

