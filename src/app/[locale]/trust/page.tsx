import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import {
  CAPABILITY_STATEMENT_DE,
  CAPABILITY_STATEMENT_EN,
  COMPANY,
  FOUNDER,
  SITE_URL,
  isLocale,
  localizedUrl,
  pageMetadata,
} from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.trust" });
  return pageMetadata({ locale, path: "trust", title: t("title"), description: t("description") });
}

const SECURITY_CONTROLS = ["access", "isolation", "residency", "ai", "change", "incident"] as const;
const CONTRACTING_ROWS = ["entity", "uid", "register", "address", "structure", "insurance", "languages"] as const;

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[15rem_1fr] sm:gap-6">
      <dt className="text-sm font-semibold text-fg">{label}</dt>
      <dd className="text-sm leading-relaxed text-ink">{children}</dd>
    </div>
  );
}

export default async function TrustPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations("trust");
  const tn = await getTranslations("nav");

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: COMPANY.name, item: localizedUrl(locale) },
      { "@type": "ListItem", position: 2, name: tn("trust"), item: localizedUrl(locale, "trust") },
    ],
  };

  return (
    <article className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-14">
      <JsonLd data={breadcrumbLd} />
      <span className="rule-accent" aria-hidden="true" />
      <p className="eyebrow mt-4">{t("eyebrow")}</p>
      <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-fg sm:text-5xl">{t("title")}</h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink sm:text-lg">{t("lead")}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={CAPABILITY_STATEMENT_EN}
          className="inline-flex items-center gap-2 rounded-md bg-fg px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-aizome hover:text-sumi"
        >
          {t("ctaPdfEn")}
        </a>
        <a
          href={CAPABILITY_STATEMENT_DE}
          className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-aizome hover:text-aizome"
        >
          {t("ctaPdfDe")}
        </a>
        <a
          href={COMPANY.registerExtract}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-rule px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-aizome hover:text-aizome"
        >
          {t("ctaRegister")} ↗
        </a>
      </div>

      {/* Swiss B2B Supplier Facts */}
      <section className="mt-10 sm:mt-16">
        <p className="eyebrow">{t("supplier.eyebrow")}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg">{t("supplier.title")}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate">{t("supplier.subtitle")}</p>

        <dl className="mt-8 border-b border-rule">
          {CONTRACTING_ROWS.map((key) => (
            <Row key={key} label={t(`supplier.rows.${key}.label`)}>
              {key === "uid" ? (
                <>
                  <span className="font-mono text-fg">{COMPANY.vatId}</span> ·{" "}
                  <a href={COMPANY.registerExtract} target="_blank" rel="noopener noreferrer" className="text-aizome hover:text-aizome-hover">
                    {t("ctaRegister")} ↗
                  </a>
                </>
              ) : key === "register" ? (
                <>
                  {t(`supplier.rows.${key}.value`)}{" "}
                  <span className="font-mono text-fg">({COMPANY.registerNumber})</span>
                </>
              ) : key === "address" ? (
                <>
                  {COMPANY.name}, {COMPANY.careOf}, {COMPANY.street}, {COMPANY.postalCode} {COMPANY.locality},{" "}
                  {t("supplier.country")}
                </>
              ) : (
                t(`supplier.rows.${key}.value`)
              )}
            </Row>
          ))}
        </dl>
      </section>

      {/* Security & Data-Handling Statement */}
      <section className="mt-10 sm:mt-16">
        <p className="eyebrow">{t("security.eyebrow")}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg">{t("security.title")}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate">{t("security.subtitle")}</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {SECURITY_CONTROLS.map((key) => (
            <div key={key} className="rounded-lg border border-rule bg-surface p-6">
              <h3 className="text-base font-semibold text-fg">{t(`security.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{t(`security.items.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Onboarding pack CTA */}
      <section className="mt-10 sm:mt-16 rounded-lg border border-rule bg-surface p-6 sm:p-8">
        <p className="eyebrow">{t("onboarding.eyebrow")}</p>
        <h2 className="mt-2 text-xl font-semibold text-fg">{t("onboarding.title")}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink">{t("onboarding.text")}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          <a
            href={`mailto:${FOUNDER.email}?subject=${encodeURIComponent("Kumokage GmbH — B2B Supplier Qualification")}`}
            className="inline-flex items-center rounded-md bg-fg px-5 py-2.5 font-medium text-canvas transition-colors hover:bg-aizome hover:text-sumi"
          >
            {t("onboarding.cta")}
          </a>
          <Link href={`/${locale}/legal`} className="text-aizome hover:text-aizome-hover">
            {t("onboarding.legalLink")} →
          </Link>
          <a href={`${SITE_URL}/llms.txt`} className="font-mono text-xs text-slate hover:text-aizome">
            llms.txt
          </a>
        </div>
      </section>
    </article>
  );
}
