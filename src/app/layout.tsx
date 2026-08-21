import type { Metadata } from "next";
import { Figtree, Syne } from "next/font/google";
import { Header } from "@/components/Header";
import { BrandMarquee } from "@/components/BrandMarquee";
import { Footer } from "@/components/Footer";
import { company } from "@/lib/company";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `${company.pageName} | Đà Nẵng`,
    template: `%s | ${company.brand}`,
  },
  description: `${company.tagline} tại Đà Nẵng. Hotline ${company.phoneDisplay}.`,
  keywords: [
    "Highdoor",
    "nhôm kính Highdoor",
    "nhôm kính Đà Nẵng",
    "kính cường lực Đà Nẵng",
    "nhôm Xingfa Đà Nẵng",
    "mặt dựng kính ALU",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: company.siteUrl,
    siteName: company.brand,
    title: `${company.pageName} | Đà Nẵng`,
    description: `${company.tagline} tại Đà Nẵng.`,
    images: [{ url: company.logoSrc, alt: company.brand }],
  },
  twitter: {
    card: "summary",
    title: `${company.pageName} | Đà Nẵng`,
    description: `${company.tagline} tại Đà Nẵng.`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "oovIXTyYXQpdVG6rncZYHS1Yh5NuVZmvt3ivSYkXAdI",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.brand,
  legalName: company.legalName,
  description: company.tagline,
  url: company.siteUrl,
  telephone: company.phoneHref.replace("tel:", ""),
  email: company.email,
  image: `${company.siteUrl}${company.logoSrc}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "216/22 Hoàng Văn Thái",
    addressLocality: "Đà Nẵng",
    addressCountry: "VN",
  },
  sameAs: [company.facebookHref],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${syne.variable} ${figtree.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <BrandMarquee />
        <Footer />
      </body>
    </html>
  );
}
