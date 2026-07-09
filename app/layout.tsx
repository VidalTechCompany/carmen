import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { siteUrlValue } from "@/lib/seo";
import { Providers } from "@/app/providers";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrlValue),
  title: {
    default: "Carmen Fruits Ltd",
    template: "%s | Carmen Fruits Ltd",
  },
  description: "Fresh Fruits Direct from Trusted Kenyan Farmers.",
  keywords: [
    "Carmen Fruits Ltd",
    "Kenya fruit supplier",
    "wholesale fruits Kenya",
    "farmer partnerships",
    "Embu fruits",
    "compost manure Kenya",
  ],
  openGraph: {
    title: "Carmen Fruits Ltd",
    description: "Fresh Fruits Direct from Trusted Kenyan Farmers.",
    url: siteUrlValue,
    siteName: "Carmen Fruits Ltd",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carmen Fruits Ltd",
    description: "Fresh Fruits Direct from Trusted Kenyan Farmers.",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Carmen Fruits Ltd",
    url: siteUrlValue,
    slogan: "Fresh Fruits Direct from Trusted Kenyan Farmers",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Embu",
      addressCountry: "KE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+254712345678",
      email: "info@carmenfruits.co.ke",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full font-body text-slate-900">
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
