import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ArrowRight } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { buildProductWhatsAppUrl } from "@/lib/business";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = buildProductWhatsAppUrl(product.name);

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#D7E3F0] shadow-sm hover:shadow-md hover:border-[#155C9B]/50 transition-all overflow-hidden">
      {/* Header Tags */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded bg-[#F3F8FC] border border-[#D7E3F0] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#102B55]">
          {product.brandName}
        </span>
        <span className="text-[11px] font-semibold text-[#155C9B] truncate">
          {product.categoryName}
        </span>
      </div>

      {/* Product Title */}
      <div className="px-4 pb-3">
        <h3 className="text-base font-bold text-[#102B55] leading-snug line-clamp-2 min-h-[2.75rem]">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-[#155C9B] transition-colors"
          >
            {product.name}
          </Link>
        </h3>
      </div>

      {/* Product Image — aspect-4/3 with object-contain so zero cropping */}
      <Link
        href={`/products/${product.slug}`}
        className="relative mx-4 rounded-lg bg-white border border-[#E5EEF7] aspect-[4/3] overflow-hidden flex items-center justify-center p-3"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={480}
          height={360}
          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
        />
      </Link>

      {/* Spec Table */}
      <div className="px-4 pt-4 pb-3 flex-1 flex flex-col justify-between">
        <dl className="divide-y divide-[#EEF3F8] text-xs">
          <div className="py-1.5 flex items-center justify-between gap-2">
            <dt className="text-slate-500 font-medium">Model</dt>
            <dd className="font-mono font-semibold text-[#17243A] text-right truncate">
              {product.modelNumber}
            </dd>
          </div>
          {product.horsepower && (
            <div className="py-1.5 flex items-center justify-between gap-2">
              <dt className="text-slate-500 font-medium">HP Rating</dt>
              <dd className="font-mono font-semibold text-[#17243A] text-right">
                {product.horsepower}
              </dd>
            </div>
          )}
          <div className="py-1.5 flex items-center justify-between gap-2">
            <dt className="text-slate-500 font-medium">Phase</dt>
            <dd className="font-semibold text-[#17243A] text-right">
              {product.phase}
            </dd>
          </div>
          <div className="py-1.5 flex items-center justify-between gap-2">
            <dt className="text-slate-500 font-medium">Price</dt>
            <dd className="font-bold text-[#D62828] text-right">
              {product.priceDisplay}
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-[#EEF3F8] grid grid-cols-2 gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-3 py-2.5 text-xs font-bold text-white transition-colors"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

