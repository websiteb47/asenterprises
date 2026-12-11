"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  MapPin,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/brands", label: "Brands" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const generalWhatsApp = buildWhatsAppUrl(
    "Hello AS Enterprises, I would like to enquire about pumps, water motors, or pipes."
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#102B55] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2 text-slate-200 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#93C5FD] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {BUSINESS_INFO.address.landmarkLine}, {BUSINESS_INFO.address.street},{" "}
              {BUSINESS_INFO.address.city}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href={BUSINESS_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#93C5FD] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
              <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              |
            </span>
            <a
              href={BUSINESS_INFO.secondaryPhoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
              <span>{BUSINESS_INFO.secondaryPhoneDisplay}</span>
            </a>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded bg-emerald-600 hover:bg-emerald-500 px-2.5 py-0.5 text-xs font-semibold text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className="bg-white/95 backdrop-blur-md border-b border-[#D7E3F0] shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155C9B] rounded-md"
          >
            <Image
              src="/images/as-enterprises-logo.svg"
              alt="AS Enterprises logo"
              width={230}
              height={50}
              priority
              className="h-10 sm:h-11 w-auto"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${isActive
                      ? "bg-[#F3F8FC] text-[#102B55] border border-[#D7E3F0]"
                      : "text-[#17243A] hover:text-[#155C9B] hover:bg-[#F3F8FC]/70"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact#enquiry-form"
              className="ml-3 inline-flex items-center gap-1.5 rounded-md bg-[#D62828] hover:bg-[#B81F1F] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={BUSINESS_INFO.primaryPhoneHref}
              aria-label={`Call AS Enterprises at ${BUSINESS_INFO.primaryPhoneDisplay}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#F3F8FC] text-[#102B55] border border-[#D7E3F0]"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#102B55] text-white hover:bg-[#155C9B] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden overflow-hidden transition-all duration-200 border-t border-[#D7E3F0] bg-white ${mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 border-t-0"
            }`}
        >
          <div className="px-4 py-4 space-y-1.5">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  className={`block px-3.5 py-2.5 rounded-md text-sm font-semibold ${isActive
                      ? "bg-[#102B55] text-white"
                      : "text-[#17243A] hover:bg-[#F3F8FC]"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-[#D7E3F0] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                href="/contact#enquiry-form"
                onClick={() => setOpenPath(null)}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D62828] hover:bg-[#B81F1F] px-4 py-2.5 text-sm font-bold text-white"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Shop</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

