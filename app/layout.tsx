import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS_INFO } from "@/lib/business";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.siteUrl),
  title: {
    default:
      "AS Enterprises | Water Motors, Submersible Pumps, Pipes & Fittings in Guntur",
    template: "%s | AS Enterprises, Guntur",
  },
  description:
    "AS Enterprises in Main Road, Guntur supplies water motors, submersible pumps, monoblock pumps, HDPE pipes, SS nipples, and panel boards from Sabar, Samudra, and Sabarplast.",
  keywords: [
    "Water motor shop in Guntur",
    "Submersible pumps in Guntur",
    "Water pump dealers in Guntur",
    "Sabar water motors in Guntur",
    "Pump and motor suppliers in Guntur",
    "HDPE pipes in Guntur",
    "AS Enterprises Guntur",
    "Samudra pumps Guntur",
    "Sabarplast pipes Guntur",
  ],
  openGraph: {
    title: "AS Enterprises — Your Reliable Partner in Water Solutions",
    description:
      "Pumps, Water Motors, HDPE Pipes, SS Nipples & Panel Boards in Main Road, Guntur, Andhra Pradesh. Contact Shaik Muneer at 81252 85680.",
    type: "website",
    locale: "en_IN",
    siteName: "AS Enterprises",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: BUSINESS_INFO.name,
    description:
      "Retail supplier of water motors, submersible pumps, monoblock pumps, HDPE pipes, SS nipples, and pump control panel boards in Guntur, Andhra Pradesh.",
    url: BUSINESS_INFO.siteUrl,
    telephone: ["+918125285680", "+919030639181"],
    founder: {
      "@type": "Person",
      name: BUSINESS_INFO.proprietor,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS_INFO.address.landmarkLine}, ${BUSINESS_INFO.address.street}`,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Guntur",
    },
    brand: [
      { "@type": "Brand", name: "Sabar" },
      { "@type": "Brand", name: "Samudra" },
      { "@type": "Brand", name: "Sabarplast" },
    ],
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F3F8FC] text-[#17243A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
