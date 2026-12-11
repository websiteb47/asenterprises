import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  ArrowLeft,
  CheckCircle2,
  Info,
  MapPin,
} from "lucide-react";
import { BUSINESS_INFO, buildProductWhatsAppUrl } from "@/lib/business";
import { PRODUCTS, getProductBySlug } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} — ${product.brandName} ${product.categoryName}`,
    description: `${product.shortDescription} Available at AS Enterprises, Main Road, Guntur. Enquire on WhatsApp at 81252 85680 for confirmed price and specifications.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const whatsappUrl = buildProductWhatsAppUrl(product.name);
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.slug !== product.slug &&
      (p.categorySlug === product.categorySlug ||
        p.brandSlug === product.brandSlug)
  ).slice(0, 4);

  return (
    <div className="pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#D7E3F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-slate-600">
            <Link href="/" className="hover:text-[#102B55] font-medium">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#102B55] font-medium">
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="hover:text-[#102B55] font-medium"
            >
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="text-[#102B55] font-bold truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#155C9B] hover:text-[#102B55]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </Link>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="bg-white rounded-2xl border border-[#D7E3F0] shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10">
            {/* Left: Image Container */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-white border border-[#D7E3F0] aspect-[4/3] flex items-center justify-center p-6">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={640}
                  height={480}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Notice about specs confirmation */}
              <div className="mt-4 rounded-xl bg-[#F3F8FC] border border-[#D7E3F0] p-4 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
                <Info className="w-4 h-4 text-[#155C9B] mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  Representative catalogue preview. Exact model numbers, motor
                  dimensions, and current prices are confirmed with AS
                  Enterprises before order finalization.
                </p>
              </div>
            </div>

            {/* Right: Key Specs & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <Link
                    href={`/products?brand=${product.brandSlug}`}
                    className="inline-flex items-center rounded bg-[#102B55] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    {product.brandName}
                  </Link>
                  <Link
                    href={`/products?category=${product.categorySlug}`}
                    className="inline-flex items-center rounded bg-[#F3F8FC] border border-[#D7E3F0] px-2.5 py-1 text-xs font-bold text-[#155C9B]"
                  >
                    {product.categoryName}
                  </Link>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {product.availability}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102B55] leading-tight">
                  {product.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Highlight Spec Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-lg bg-[#F3F8FC] border border-[#D7E3F0] p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Model Number
                  </p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-[#102B55] mt-1">
                    {product.modelNumber}
                  </p>
                </div>

                <div className="rounded-lg bg-[#F3F8FC] border border-[#D7E3F0] p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {product.horsepower ? "Motor HP" : "Rating"}
                  </p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-[#102B55] mt-1">
                    {product.horsepower || product.powerRating}
                  </p>
                </div>

                <div className="rounded-lg bg-[#F3F8FC] border border-[#D7E3F0] p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Voltage
                  </p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-[#102B55] mt-1">
                    {product.voltage}
                  </p>
                </div>

                <div className="rounded-lg bg-[#F3F8FC] border border-[#D7E3F0] p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Phase
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#102B55] mt-1">
                    {product.phase}
                  </p>
                </div>
              </div>

              {/* Price & Power Rating */}
              <div className="rounded-xl border border-[#D7E3F0] p-4 flex flex-wrap items-center justify-between gap-4 bg-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Price &amp; Quotation
                  </p>
                  <p className="text-xl font-extrabold text-[#D62828] mt-0.5">
                    {product.priceDisplay}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Power Rating
                  </p>
                  <p className="font-mono text-sm font-bold text-[#102B55] mt-0.5">
                    {product.powerRating}
                  </p>
                </div>
              </div>

              {/* Enquiry CTAs */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors flex-1 sm:flex-none"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
                </a>
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}#enquiry-form`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D62828] hover:bg-[#B81F1F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors"
                >
                  <span>Request Callback</span>
                </Link>
              </div>

              {/* Applications */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#102B55] mb-2.5">
                  Suitable Applications
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#155C9B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="border-t border-[#D7E3F0] bg-[#F3F8FC]/60 p-6 sm:p-8 lg:p-10">
            <h2 className="text-xl font-extrabold text-[#102B55] mb-4">
              Technical Specifications
            </h2>
            <div className="bg-white rounded-xl border border-[#D7E3F0] overflow-hidden">
              <dl className="divide-y divide-[#EEF3F8]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3.5 text-sm"
                  >
                    <dt className="font-semibold text-slate-600">{spec.label}</dt>
                    <dd className="sm:col-span-2 font-mono font-semibold text-[#17243A]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#155C9B]" aria-hidden="true" />
                <span>
                  Available for enquiry at {BUSINESS_INFO.name},{" "}
                  {BUSINESS_INFO.address.fullDisplay}
                </span>
              </div>
              <a
                href={BUSINESS_INFO.secondaryPhoneHref}
                className="font-semibold text-[#155C9B] hover:underline"
              >
                Alternate Phone: {BUSINESS_INFO.secondaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <h2 className="text-2xl font-extrabold text-[#102B55] mb-6">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

