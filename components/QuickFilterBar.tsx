"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { BRANDS, CATEGORIES } from "@/lib/catalog";

export function QuickFilterBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category) params.set("category", category);
    if (brand) params.set("brand", brand);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  return (
    <section
      aria-label="Quick product catalogue search"
      className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-[#D7E3F0] shadow-lg p-4 sm:p-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-end gap-3.5">
          <div className="flex items-center gap-2 text-[#102B55] font-bold text-sm lg:pb-2.5 lg:pr-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#D62828]" aria-hidden="true" />
            <span>Find Products</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
            <div>
              <label
                htmlFor="quick-search"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                Search Name or Model
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="quick-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., Submersible, Sabar, HDPE..."
                  className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 pl-9 pr-3 py-2.5 text-sm text-[#17243A] placeholder:text-slate-400 focus:border-[#155C9B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="quick-category"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                Category
              </label>
              <select
                id="quick-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3 py-2.5 text-sm text-[#17243A] focus:border-[#155C9B] focus:bg-white focus:outline-none"
              >
                <option value="">All Categories (8)</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-brand"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                Brand
              </label>
              <select
                id="quick-brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3 py-2.5 text-sm text-[#17243A] focus:border-[#155C9B] focus:bg-white focus:outline-none"
              >
                <option value="">All Brands</option>
                {BRANDS.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name} — {b.tagline}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D62828] hover:bg-[#B81F1F] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors shrink-0 cursor-pointer"
          >
            <span>Browse Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}

