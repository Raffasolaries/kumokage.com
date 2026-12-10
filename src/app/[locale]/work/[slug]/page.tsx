import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { JsonLd } from "@/components/JsonLd";
import {
  CASE_SLUGS,
  COMPANY,
  FOUNDER,
  FOUNDER_ID,
  NAMED_CASES,
  ORG_ID,
  isCaseSlug,
  isLocale,
  localizedUrl,
  pageMetadata,
  type CaseSlug,
} from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((locale) => CASE_SLUGS.map((slug) => ({ locale, slug })));
}

export const dynamicParams = false;

const CASE_STACKS: Record<CaseSlug, string[]> = {
  "edge-security-migration": [
    "Terraform",
    "Amazon CloudFront",
    "Origin Shield",
    "AWS WAFv2",
    "AWS Shield Advanced",
    "Route 53",
    "ACM",
    "Amazon EKS",
    "Amazon Aurora",
  ],
  "live-failover-drill": [
    "Terraform",
    "Amazon EKS",
    "Amazon Aurora",
    "Amazon ElastiCache (Valkey)",
    "AWS Backup Vault Lock",
    "Route 53",
    "Amazon MQ",
  ],
  "ucapital24-landing-zone-finops": [
    "Terraform",
    "AWS Control Tower",
    "IAM Identity Center",
    "Security Hub",
    "AWS Backup",
    "GitLab OIDC",
    "Amazon MSK",
    "Amazon OpenSearch Service",
    "Amazon ECS on Fargate",
    "Amazon Aurora",
    "AWS Cloud WAN",
    "AWS Cost Explorer",
  ],
  "ucapital24-immutable-archive": [
    "Terraform",
    "Amazon S3 Object Lock",
    "S3 Glacier Deep Archive",
    "AWS Lambda",
    "Amazon DynamoDB",
    "AWS KMS",
    "Amazon SQS",
    "IAM Identity Center",
    "Google Workspace",
  ],
  "governed-agentic-platform": [
    "Amazon Bedrock AgentCore",
    "AWS Lambda",
    "Amazon EventBridge",
    "Amazon DynamoDB",
    "AWS CDK (Python)",
    "GitLab OIDC",
    "Amazon Cognito",
    "Microsoft Entra ID",
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isCaseSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: `cases.items.${slug}` });
  return pageMetadata({
    locale,
    path: `work/${slug}`,
    title: t("title"),
    description: t("summary"),
    type: "article",
  });
}

export default async function CaseNotePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isCaseSlug(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("cases");
  const item = await getTranslations(`cases.items.${slug}`);
  const others = CASE_SLUGS.filter((s) => s !== slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: item("title"),
        description: item("summary"),
        inLanguage: locale,
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: localizedUrl(locale, `work/${slug}`),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: COMPANY.name, item: localizedUrl(locale) },
          { "@type": "ListItem", position: 2, name: item("title"), item: localizedUrl(locale, `work/${slug}`) },
        ],
      },
    ],
  };

  const mailtoSubject = encodeURIComponent(item("title"));

  return (
    <article className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-14">
      <JsonLd data={articleLd} />

      <Link
        href={`/${locale}#work`}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate transition-colors hover:text-aizome"
      >
        ← {t("backLink")}
      </Link>

      <header className="mt-6 border-b border-rule pb-8">
        <span className="rule-accent" aria-hidden="true" />
        <p className="eyebrow mt-4">{item("tag")}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-5xl">{item("title")}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">{item("summary")}</p>
        <dl className="mt-6 grid gap-4 rounded-lg border border-rule bg-surface p-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-slate">{t("metaClient")}</dt>
            <dd className="mt-1 text-fg">{item("client")}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-slate">{t("metaPeriod")}</dt>
            <dd className="mt-1 font-mono text-fg">{item("period")}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-slate">{t("metaOutcome")}</dt>
            <dd className="mt-1 font-medium text-aizome">{item("metric")}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-12 space-y-10 text-base leading-relaxed text-ink">
        <section>
          <h2 className="eyebrow">{t("sectionContext")}</h2>
          <p className="mt-3">{item("context")}</p>
        </section>

        <section>
          <h2 className="eyebrow">{t("sectionArchitecture")}</h2>
          <p className="mt-3">{item("architecture")}</p>
        </section>

        <section>
          <h2 className="eyebrow">{t("sectionOutcome")}</h2>
          <p className="mt-3">{item("outcome")}</p>
        </section>

        <section>
          <h2 className="eyebrow">{t("sectionSwiss")}</h2>
          <p className="mt-3 rounded-lg border border-rule bg-surface p-5 text-sm leading-relaxed text-ink">
            {item("swissRelevance")}
          </p>
        </section>

        <section>
          <h2 className="eyebrow">{t("sectionStack")}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {CASE_STACKS[slug].map((tech) => (
              <li
                key={tech}
                className="rounded border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-10 text-xs text-slate">
        {NAMED_CASES.includes(slug) ? t("namedNote") : t("confidentialityNote")}
      </p>

      {/* CTA */}
      <section className="mt-10 sm:mt-12 rounded-lg border border-rule bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-fg">{t("ctaTitle")}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink">{t("ctaText")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${FOUNDER.email}?subject=${mailtoSubject}`}
            className="inline-flex items-center rounded-md bg-fg px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-aizome hover:text-sumi"
          >
            {t("ctaButton")}
          </a>
          <Link
            href={`/${locale}/trust`}
            className="inline-flex items-center rounded-md border border-rule px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-aizome hover:text-aizome"
          >
            {t("ctaTrust")}
          </Link>
        </div>
      </section>

      {/* Other Case Notes */}
      <section className="mt-14 border-t border-rule pt-10">
        <p className="eyebrow">{t("moreTitle")}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other}
              href={`/${locale}/work/${other}`}
              className="rounded-lg border border-rule bg-surface p-4 transition-colors hover:border-aizome/70"
            >
              <p className="font-mono text-[0.7rem] text-aizome">{t(`items.${other}.tag`)}</p>
              <p className="mt-1.5 text-sm font-semibold text-fg">{t(`items.${other}.title`)}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
