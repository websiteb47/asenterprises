import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Phone,
  MapPin,
  MessageCircle,
  User,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us — Address, Phone, WhatsApp & Enquiry Form",
  description:
    "Contact AS Enterprises (Proprietor: Shaik Muneer) near Dharani Paints, Near King Hotel, Main Road, Guntur. Call 81252 85680 or 90306 39181 or enquire online.",
};

export default function ContactPage() {
  const generalWhatsApp = buildWhatsAppUrl(
    "Hello AS Enterprises, I would like to enquire about pumps, water motors, or pipes."
  );

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#102B55] text-white py-10 sm:py-12 border-b border-[#155C9B]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
            Get in Touch
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Contact AS Enterprises, Guntur
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-2xl">
            Call, message on WhatsApp, visit our shop on Main Road, Guntur, or
            submit your product enquiry below.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Shop Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#D7E3F0] p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-[#102B55]">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="text-xs font-bold uppercase tracking-wider text-[#155C9B] mt-0.5">
                  {BUSINESS_INFO.category}
                </p>
              </div>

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
                  <Phone
                    className="w-5 h-5 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.primaryPhoneHref}
                        className="block font-bold text-[#102B55] hover:text-[#D62828] transition-colors"
                      >
                        Primary: {BUSINESS_INFO.primaryPhoneDisplay}
                      </a>
                      <a
                        href={BUSINESS_INFO.secondaryPhoneHref}
                        className="block font-semibold text-slate-700 hover:text-[#155C9B] transition-colors mt-1"
                      >
                        Secondary: {BUSINESS_INFO.secondaryPhoneDisplay}
                      </a>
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
                      Shop Address
                    </dt>
                    <dd className="text-slate-700 mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.address.fullDisplay}
                    </dd>
                    <p className="text-xs text-slate-500 mt-1">
                      {BUSINESS_INFO.address.confirmationNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#155C9B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Business Hours
                    </dt>
                    <dd className="text-slate-600 mt-0.5">
                      {BUSINESS_INFO.hoursNote}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-3 text-sm font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#102B55] hover:bg-[#155C9B] px-4 py-3 text-sm font-bold text-white transition-colors"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white rounded-2xl border border-[#D7E3F0] overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 border-b border-[#D7E3F0] flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#102B55]">
                  Google Maps Location
                </h3>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#155C9B] hover:underline"
                >
                  Open Full Map
                </a>
              </div>
              <div className="aspect-[4/3] w-full bg-[#F3F8FC]">
                <iframe
                  title="AS Enterprises Location on Main Road, Guntur"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div id="enquiry-form" className="lg:col-span-7 scroll-mt-24">
            <div className="bg-white rounded-2xl border border-[#D7E3F0] p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#155C9B]">
                  Product Enquiry
                </p>
                <h2 className="text-2xl font-extrabold text-[#102B55] mt-1">
                  Send Us Your Requirement
                </h2>
                <p className="text-sm text-slate-600 mt-1.5">
                  Tell us which pump, water motor, pipe, or control panel you
                  need. We will get back to you with specifications and pricing.
                </p>
              </div>

              <Suspense
                fallback={
                  <div className="py-8 text-center text-sm text-slate-500">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

