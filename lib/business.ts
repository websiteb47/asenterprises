export const BUSINESS_INFO = {
  name: "AS Enterprises",
  tagline: "Your Reliable Partner in Water Solutions",
  category: "Pumps, Water Motors, Pipes & Fittings",
  proprietor: "Shaik Muneer",
  primaryPhoneDisplay: "81252 85680",
  primaryPhoneRaw: "8125285680",
  primaryPhoneHref: "tel:+918125285680",
  secondaryPhoneDisplay: "90306 39181",
  secondaryPhoneRaw: "9030639181",
  secondaryPhoneHref: "tel:+919030639181",
  whatsappNumber: "918125285680",
  address: {
    landmarkLine: "Near Dharani Paints, Near King Hotel",
    street: "Main Road",
    city: "Guntur",
    state: "Andhra Pradesh",
    country: "India",
    fullDisplay:
      "Near Dharani Paints, Near King Hotel, Main Road, Guntur, Andhra Pradesh, India",
    confirmationNote:
      "Exact door/postal PIN details are being confirmed with the shop before final publication.",
  },
  hoursNote: "Shop timings confirmed on call / WhatsApp prior to visit.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://asenterprisesguntur.in",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Near+Dharani+Paints+Near+King+Hotel+Main+Road+Guntur+Andhra+Pradesh",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Main%20Road%20Guntur%20Andhra%20Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildProductWhatsAppUrl(productName: string): string {
  return buildWhatsAppUrl(
    `Hello AS Enterprises, I am interested in ${productName}. Please share the price and specifications.`
  );
}

