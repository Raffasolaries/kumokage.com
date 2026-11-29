import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { fontVariables } from "@/lib/fonts";
import { THEME_COLORS, THEME_INIT_SCRIPT } from "@/lib/theme";
import { COMPANY, FOUNDER, FOUNDER_ID, ORG_ID, SITE_URL, WEBSITE_ID, isLocale } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

/** Site-wide defaults. Canonical, hreflang and OpenGraph are set per page via pageMetadata(). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: t("template") },
    description: t("description"),
    applicationName: COMPANY.name,
    authors: [{ name: COMPANY.name, url: SITE_URL }],
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export const viewport: Viewport = {
  themeColor: THEME_COLORS,
};

/** Organization entity shared by every localized page. */
const orgGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: COMPANY.name,
      legalName: COMPANY.name,
      alternateName: [...COMPANY.alternateNames],
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og-image.png`,
      email: COMPANY.email,
      foundingDate: COMPANY.foundingDate,
      vatID: COMPANY.vatId,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${COMPANY.careOf}, ${COMPANY.street}`,
        postalCode: COMPANY.postalCode,
        addressLocality: COMPANY.locality,
        addressRegion: "ZH",
        addressCountry: "CH",
      },
      identifier: [
        { "@type": "PropertyValue", propertyID: "CH-UID", value: COMPANY.uid },
        { "@type": "PropertyValue", propertyID: "CH-MWST", value: COMPANY.vatId },
        { "@type": "PropertyValue", propertyID: "Handelsregister Zürich", value: COMPANY.registerNumber },
      ],
      areaServed: [
        { "@type": "Country", name: "Switzerland" },
        { "@type": "City", name: "Zürich" },
        { "@type": "City", name: "Zug" },
        { "@type": "City", name: "Lugano" },
        { "@type": "Place", name: "Europe" },
      ],
      knowsLanguage: ["en", "it"],
      knowsAbout: [
        "Amazon Web Services",
        "Cloud architecture",
        "Cloud security",
        "Information security",
        "Operational resilience",
        "FINMA Circular 2023/1 technical controls",
        "AWS landing zones",
        "Disaster recovery",
        "Amazon EKS",
        "Infrastructure as code",
        "Amazon Bedrock",
        "Agentic AI",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Principal-led AWS Cloud & Security Engagements",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AWS Security & Resilience Review" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Live Failover Drill & Auditor Evidence Pack" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AWS Landing Zone Foundation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Edge Security Migration & Credential-less OIDC Delivery" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Governed Agentic Engineering Pilot (Amazon Bedrock)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fractional Principal Architect Retainer & Workshops" } },
        ],
      },
      founder: {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: FOUNDER.name,
        url: FOUNDER.website,
        sameAs: [FOUNDER.linkedin, FOUNDER.credly],
      },
      sameAs: [COMPANY.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: COMPANY.name,
      inLanguage: [...locales],
      publisher: { "@id": ORG_ID },
    },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`dark ${fontVariables}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <JsonLd data={orgGraph} />
        <Header locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
