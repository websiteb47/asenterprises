"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/business";

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const productFromQuery = searchParams.get("product") || "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [customProduct, setCustomProduct] = useState<string | null>(null);
  const productInterest =
    customProduct ?? (productFromQuery || "General Product Enquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          product: productInterest,
          message,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Please check your details and try submitting again."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setFeedback(
        data.message ||
          "Thank you! Your enquiry has been recorded. You may also send it directly on WhatsApp for an immediate reply."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting the form. Please call 81252 85680 or message us on WhatsApp."
      );
    }
  }

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello AS Enterprises, my name is ${name || "a customer"} (${
      phone || "contact pending"
    }). I am interested in: ${productInterest}. ${message}`
  );

  if (status === "success") {
    return (
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-extrabold text-emerald-950">
              Enquiry Submitted Successfully
            </h3>
            {referenceId && (
              <p className="text-xs font-mono font-semibold text-emerald-700 mt-0.5">
                Reference: {referenceId}
              </p>
            )}
            <p className="text-sm text-emerald-900 mt-2 leading-relaxed">
              {feedback}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Copy on WhatsApp Now</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setName("");
              setPhone("");
              setMessage("");
              setStatus("idle");
            }}
            className="rounded-lg border border-emerald-300 bg-white hover:bg-emerald-100 px-4 py-2.5 text-sm font-bold text-emerald-900 cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {status === "error" && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 p-3.5 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-[#D62828] mt-0.5 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#102B55] mb-1.5"
          >
            Customer Name <span className="text-[#D62828]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3.5 py-2.5 text-sm text-[#17243A] placeholder:text-slate-400 focus:border-[#155C9B] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#102B55] mb-1.5"
          >
            Mobile Number <span className="text-[#D62828]">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3.5 py-2.5 text-sm text-[#17243A] placeholder:text-slate-400 focus:border-[#155C9B] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-product"
          className="block text-xs font-bold uppercase tracking-wider text-[#102B55] mb-1.5"
        >
          Product of Interest <span className="text-[#D62828]">*</span>
        </label>
        <select
          id="enquiry-product"
          name="product"
          value={productInterest}
          onChange={(e) => setCustomProduct(e.target.value)}
          className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3.5 py-2.5 text-sm text-[#17243A] focus:border-[#155C9B] focus:bg-white focus:outline-none"
        >
          <option value="General Product Enquiry">General Product Enquiry</option>
          {productFromQuery &&
            !PRODUCTS.some((p) => p.name === productFromQuery) && (
              <option value={productFromQuery}>{productFromQuery}</option>
            )}
          <optgroup label="Categories">
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Catalogue Products">
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-bold uppercase tracking-wider text-[#102B55] mb-1.5"
        >
          Message / Requirement <span className="text-[#D62828]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mention HP requirement, borewell depth, phase (Single/Three), or pipe size..."
          className="w-full rounded-lg border border-[#D7E3F0] bg-[#F3F8FC]/60 px-3.5 py-2.5 text-sm text-[#17243A] placeholder:text-slate-400 focus:border-[#155C9B] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D62828] hover:bg-[#B81F1F] disabled:opacity-60 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>
            {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
          </span>
        </button>

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Enquire via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}

