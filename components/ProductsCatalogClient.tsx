"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, MessageCircle, SlidersHorizontal } from "lucide-react";
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  type BrandSlug,
  type CategorySlug,
} from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/business";
import { ProductCard } from "@/components/ProductCard";

const PHASE_OPTIONS = [
  "Single Phase",
  "Three Phase",
  "Single / Three Phase",
] as const;

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlQuery = searchParams.get("q") || "";
  const selectedCategory = searchParams.get("category") || "";
  const selectedBrand = searchParams.get("brand") || "";
  const selectedPhase = searchParams.get("phase") || "";

  const [typedQuery, setTypedQuery] = useState<{
    base: string;
    text: string;
  } | null>(null);

  const query =
    typedQuery && typedQuery.base === urlQuery ? typedQuery.text : urlQuery;

  function syncUrl(next: {
    q?: string;
    category?: string;
    brand?: string;
    phase?: string;
  }) {
    const params = new URLSearchParams();
    if (next.q?.trim()) params.set("q", next.q.trim());
    if (next.category) params.set("category", next.category);
    if (next.brand) params.set("brand", next.brand);
    if (next.phase) params.set("phase", next.phase);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }

  function handleQueryChange(val: string) {
    setTypedQuery({ base: urlQuery, text: val });
    syncUrl({
      q: val,
      category: selectedCategory,
      brand: selectedBrand,
      phase: selectedPhase,
    });
  }

  function handleCategoryChange(val: string) {
    syncUrl({
      q: query,
      category: val,
      brand: selectedBrand,
      phase: selectedPhase,
    });
  }

  function handleBrandChange(val: string) {
    syncUrl({
      q: query,
      category: selectedCategory,
      brand: val,
      phase: selectedPhase,
    });
  }

  function handlePhaseChange(val: string) {
    syncUrl({
      q: query,
      category: selectedCategory,
      brand: selectedBrand,
      phase: val,
    });
  }

  function clearFilters() {
    setTypedQuery(null);
    router.replace("/products", { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (
        selectedCategory &&
        product.categorySlug !== (selectedCategory as CategorySlug)
      ) {
        return false;
      }
      if (selectedBrand && product.brandSlug !== (selectedBrand as BrandSlug)) {
        return false;
      }
      if (selectedPhase && product.phase !== selectedPhase) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.brandName,
          product.categoryName,
          product.modelNumber,
          product.shortDescription,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [query, selectedCategory, selectedBrand, selectedPhase]);

  const hasActiveFilters = Boolean(
    query.trim() || selectedCategory || selectedBrand || selectedPhase
  );

  const customEnquiryUrl = buildWhatsAppUrl(
    `Hello AS Enterprises, I am looking for ${
      query.trim() ? `"${query.trim()}"` : "a specific pump / motor / pipe model"
    }. Please share availability and pricing.`
  );

  return (
    <div className="space-y-8">
      {/* Search & Filter Panel */}
      <div className="bg-white rounded-xl border border-[#D7E3F0] p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#102B55]">
            <SlidersHorizontal
              className="w-4 h-4 text-[#D62828]"
              aria-hidden="true"
            />
            <span>Search &amp; Filter Catalogue</span>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D62828] hover:text-[#B81F1F] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Search Input */}
          <div>
            <label
              htmlFor="catalog-search"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
            >
              Search Product / Model / Brand
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search name, model, brand..."
                className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 pl-9 pr-3 py-2.5 text-sm text-[#17243A] placeholder:text-slate-400 focus:border-[#155C9B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label
              htmlFor="catalog-category"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
            >
              Category
            </label>
            <select
              id="catalog-category"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3 py-2.5 text-sm text-[#17243A] focus:border-[#155C9B] focus:bg-white focus:outline-none"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Dropdown */}
          <div>
            <label
              htmlFor="catalog-brand"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
            >
              Brand
            </label>
            <select
              id="catalog-brand"
              value={selectedBrand}
              onChange={(e) => handleBrandChange(e.target.value)}
              className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3 py-2.5 text-sm text-[#17243A] focus:border-[#155C9B] focus:bg-white focus:outline-none"
            >
              <option value="">All Brands</option>
              {BRANDS.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Phase Dropdown */}
          <div>
            <label
              htmlFor="catalog-phase"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
            >
              Power Phase
            </label>
            <select
              id="catalog-phase"
              value={selectedPhase}
              onChange={(e) => handlePhaseChange(e.target.value)}
              className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3 py-2.5 text-sm text-[#17243A] focus:border-[#155C9B] focus:bg-white focus:outline-none"
            >
              <option value="">All Phases</option>
              {PHASE_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Quick Pills */}
        <div className="pt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange("")}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === ""
                ? "bg-[#102B55] text-white"
                : "bg-[#F3F8FC] text-[#17243A] border border-[#D7E3F0] hover:border-[#155C9B]"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() =>
                handleCategoryChange(
                  selectedCategory === cat.slug ? "" : cat.slug
                )
              }
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-[#102B55] text-white"
                  : "bg-[#F3F8FC] text-[#17243A] border border-[#D7E3F0] hover:border-[#155C9B]"
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-sm text-slate-600">
          Showing{" "}
          <strong className="text-[#102B55]">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
          {selectedBrand ? ` in ${selectedBrand.toUpperCase()}` : ""}
        </p>
        <p className="text-xs text-slate-500">
          Note: Exact model numbers, specifications, and prices are confirmed
          with the shop upon enquiry.
        </p>
      </div>

      {/* Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#D7E3F0] p-10 text-center space-y-4">
          <h3 className="text-lg font-bold text-[#102B55]">
            No matching products found in the online preview
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            We stock additional HP variants, pipe diameters, and electrical
            accessories at our Main Road, Guntur shop. Message us on WhatsApp or
            clear filters to browse all categories.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Reset Filters
            </button>
            <a
              href={customEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
