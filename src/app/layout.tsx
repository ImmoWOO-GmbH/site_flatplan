import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { EntryTracker } from "@/components/EntryTracker";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/JsonLd";
import Script from 'next/script';
import MobileBar from "@/components/site/MobileBar";
import ClickTracker from '@/components/ClickTracker';
import { site } from "@/lib/site";
import { LeadDq } from "@/components/LeadDq";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | flatplan.de",
  },
  description: site.description,
  applicationName: site.name,
  verification: {
    google: "bpJ2DiIH1PxIhuL_ZejfuBQMhhCfFQlal6QK9UD2ZQw",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: "flatplan",
      legalName: site.company.legalName,
      url: site.url,
      logo: `${site.url}/logo.png`,
      sameAs: ["https://www.linkedin.com/company/flatplan-de/"],
      email: site.company.email,
      telephone: site.company.phone,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: site.company.email,
          telephone: site.company.phone,
          availableLanguage: ["de"],
        },
      ],
      areaServed: ["DE", "AT", "CH"],
      address: {
        "@type": "PostalAddress",
        streetAddress: site.company.street,
        postalCode: site.company.zip,
        addressLocality: site.company.city,
        addressCountry: "DE",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: "flatplan",
      inLanguage: "de-DE",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Script defer data-domain="flatplan.de" src="https://s.immowoo-group.de/js/script.js" strategy="afterInteractive" />
        <LeadDq />
        <ClickTracker />
        <EntryTracker />
        <JsonLd data={organizationSchema} />
        <Header />
        <div id="main" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
