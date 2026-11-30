import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mark } from "@/components/Mark";
import { CopyEmail } from "@/components/CopyEmail";
import { CREDENTIALS, badgeUrl } from "@/lib/credentials";
import {
  CAPABILITY_STATEMENT_DE,
  CAPABILITY_STATEMENT_EN,
  CASE_SLUGS,
  COMPANY,
  FOUNDER,
  capabilityStatementFor,
  isLocale,
  pageMetadata,
  type CaseSlug,
} from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.home" });
  return {
    ...pageMetadata({ locale, path: "", title: t("title"), description: t("description") }),
    // The home title already contains the company name; skip the "%s · Kumokage GmbH" template.
    title: { absolute: t("title") },
  };
}

const SERVICES = ["landing", "security", "platforms", "ai", "leadership"] as const;
const SWISS_PILLARS = ["finma", "residency", "regions"] as const;
const OFFERS = ["review", "drill", "landing", "edge", "ai", "retainer"] as const;
const RECORD = ["zones", "accounts", "archive", "domains"] as const;
const WORK = ["gaming", "iot", "fintech", "reevo", "institution"] as const;
const HOW = ["code", "change", "privilege", "resilience", "docs"] as const;
const GLANCE = ["principal", "company", "insurance", "platforms", "languages", "serving"] as const;
const NEXT_STEPS = ["reply", "call", "nda"] as const;

const WORK_TO_CASE: Partial<Record<(typeof WORK)[number], CaseSlug>> = {
  gaming: "edge-security-migration",
  iot: "governed-agentic-platform",
  fintech: "compliance-archive-incident-response",
};

const STACKS: Record<(typeof WORK)[number], string[]> = {
  gaming: ["Terraform", "EKS", "Aurora", "CloudFront", "WAFv2", "Shield Advanced", "Valkey", "AWS Backup", "Amazon MQ"],
  iot: ["Bedrock AgentCore", "Lambda", "EventBridge", "DynamoDB", "AWS CDK", "GitLab OIDC", "Cognito", "Entra ID"],
  fintech: ["Control Tower", "IAM Identity Center", "ECS", "AppSync", "S3 Object Lock", "KMS", "Managed Grafana", "Route 53"],
  reevo: ["EKS", "ArgoCD", "Karpenter", "Transit Gateway", "Direct Connect", "Network Firewall", "Terraform"],
  institution: ["AWS Backup", "Network Firewall", "Security Hub", "Config", "StackSets", "CDK", "Step Functions"],
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function DownloadIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  setRequestLocale(locale);
  const t = await getTranslations();
  const certifications = CREDENTIALS.filter((c) => c.kind === "certification");
  const roles = CREDENTIALS.filter((c) => c.kind === "badge");
  const mailto = `mailto:${FOUNDER.email}`;
  const pdfHref = capabilityStatementFor(locale);

  return (
    <>
      {/* Hero */}
      <section className="kumo-hero-bg relative overflow-hidden">
        <span
          aria-hidden="true"
          lang="ja"
          className="pointer-events-none select-none absolute -right-4 top-6 hidden text-[14rem] font-light leading-none tracking-[0.12em] text-fg/[0.03] lg:block"
        >
          雲影
        </span>
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            <div>
              <span className="rule-accent" aria-hidden="true" />
              <p className="eyebrow mt-3.5 sm:mt-4">{t("hero.eyebrow")}</p>
              <h1 className="mt-3 sm:mt-4 text-[2.15rem] font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
              <p className="mt-4 sm:mt-6 max-w-2xl text-base leading-relaxed text-ink sm:text-xl">{t("hero.lead")}</p>
              <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={`/${locale}#contact`}
                  className="inline-flex items-center gap-2 rounded-md bg-fg px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-medium text-canvas transition-colors hover:bg-aizome hover:text-sumi"
                >
                  {t("hero.ctaContact")}
                  <ArrowIcon />
                </a>
                <a
                  href={pdfHref}
                  className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface/70 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-fg transition-colors hover:border-aizome hover:text-aizome"
                >
                  <DownloadIcon />
                  {t("hero.ctaPdf")}
                </a>
              </div>
              <div className="mt-7 sm:mt-10 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 border-t border-rule/70 pt-5 sm:pt-6 font-mono text-xs text-slate">
                <span>{t("hero.trust1")}</span>
                <span aria-hidden="true" className="hidden text-rule sm:inline">·</span>
                <span>{t("hero.trust2")}</span>
                <span aria-hidden="true" className="hidden text-rule sm:inline">·</span>
                <span>{t("hero.trust3")}</span>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Mark alt={t("hero.markAlt")} className="w-44 sm:w-72 lg:w-full lg:max-w-md drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Swiss regulated & high-uptime focus */}
      <section id="switzerland" className="border-t border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow>{t("swiss.eyebrow")}</Eyebrow>
              <h2 className="mt-2.5 sm:mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                {t("swiss.title")}
              </h2>
            </div>
            <Link
              href={`/${locale}/trust`}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-aizome transition-colors hover:text-aizome-hover"
            >
              {t("swiss.trustLink")}
              <ArrowIcon />
            </Link>
          </div>
          <div className="mt-7 sm:mt-10 grid gap-4 sm:gap-6 md:grid-cols-3">
            {SWISS_PILLARS.map((key) => (
              <div key={key} className="rounded-lg border border-rule bg-panel/60 p-5 sm:p-6">
                <p className="font-mono text-xs text-aizome">{t(`swiss.items.${key}.tag`)}</p>
                <h3 className="mt-2 text-base font-semibold text-fg">{t(`swiss.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">{t(`swiss.items.${key}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do + at a glance */}
      <section id="services" className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          <h2 className="mt-2.5 sm:mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {t("services.title")}
          </h2>
          <div className="mt-8 sm:mt-12 grid gap-x-10 gap-y-7 sm:gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((key) => (
              <div key={key} className="border-t border-rule pt-4 sm:pt-5">
                <h3 className="text-base font-semibold text-fg">{t(`services.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">{t(`services.items.${key}.text`)}</p>
              </div>
            ))}
            <aside className="rounded-lg border border-rule bg-surface p-5 sm:p-6">
              <Eyebrow>{t("glance.eyebrow")}</Eyebrow>
              <dl className="mt-4 space-y-3 text-sm">
                {GLANCE.map((key) => (
                  <div key={key}>
                    <dt className="font-semibold text-fg">{t(`glance.${key}Label`)}</dt>
                    <dd className="text-ink">{t(`glance.${key}`)}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Productised Engagement Modules */}
      <section id="offers" className="border-t border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Eyebrow>{t("offers.eyebrow")}</Eyebrow>
          <h2 className="mt-2.5 sm:mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {t("offers.title")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate">{t("offers.subtitle")}</p>
          <div className="mt-7 sm:mt-10 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OFFERS.map((key) => {
              const subject = encodeURIComponent(t(`offers.items.${key}.subject`));
              return (
                <article
                  key={key}
                  className="flex flex-col justify-between rounded-lg border border-rule bg-canvas/80 p-5 sm:p-6 transition-colors hover:border-aizome/60"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-aizome">{t(`offers.items.${key}.stage`)}</span>
                      <span className="text-slate">{t(`offers.items.${key}.duration`)}</span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-fg">{t(`offers.items.${key}.title`)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{t(`offers.items.${key}.text`)}</p>
                    <p className="mt-4 border-t border-rule/70 pt-3 text-xs leading-relaxed text-slate">
                      <strong className="font-medium text-fg">{t("offers.deliverableLabel")}:</strong>{" "}
                      {t(`offers.items.${key}.deliverable`)}
                    </p>
                  </div>
                  <a
                    href={`${mailto}?subject=${subject}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-aizome transition-colors hover:text-aizome-hover"
                  >
                    {t("offers.inquire")}
                    <ArrowIcon />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Track record */}
      <section id="record" className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Eyebrow>{t("record.eyebrow")}</Eyebrow>
          <ul className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {RECORD.map((key) => (
              <li key={key} className="rounded-lg border border-rule bg-surface p-4 sm:p-6">
                <p className="text-2xl sm:text-4xl font-semibold tracking-tight text-fg">{t(`record.items.${key}.value`)}</p>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-ink">{t(`record.items.${key}.text`)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-l-2 border-aizome pl-4">
            <p className="text-sm text-ink">{t("record.drill")}</p>
            <Link
              href={`/${locale}/work/live-failover-drill`}
              className="shrink-0 font-mono text-xs text-aizome transition-colors hover:text-aizome-hover"
            >
              {t("record.drillLink")} →
            </Link>
          </div>
        </div>
      </section>

      {/* Selected engagements + Case Notes */}
      <section id="work" className="border-t border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Eyebrow>{t("work.eyebrow")}</Eyebrow>
          <h2 className="mt-2.5 sm:mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {t("work.title")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm text-slate">{t("work.note")}</p>

          {/* Featured Case Note Cards */}
          <div className="mt-7 sm:mt-10 grid gap-4 sm:gap-5 sm:grid-cols-2">
            {CASE_SLUGS.map((slug) => (
              <Link
                key={slug}
                href={`/${locale}/work/${slug}`}
                className="group flex flex-col justify-between rounded-lg border border-rule bg-canvas/85 p-5 sm:p-6 transition-colors hover:border-aizome/70"
              >
                <div>
                  <p className="font-mono text-xs text-aizome">{t(`cases.items.${slug}.tag`)}</p>
                  <h3 className="mt-2 text-lg font-semibold text-fg transition-colors group-hover:text-aizome">
                    {t(`cases.items.${slug}.title`)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink">{t(`cases.items.${slug}.summary`)}</p>
                </div>
                <div className="mt-5 flex flex-col gap-1.5 border-t border-rule/70 pt-3 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <span className="text-slate">{t(`cases.items.${slug}.metric`)}</span>
                  <span className="shrink-0 whitespace-nowrap text-aizome group-hover:text-aizome-hover">{t("cases.readNote")} →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Full engagement log */}
          <ol className="mt-10 sm:mt-14 divide-y divide-rule border-y border-rule">
            {WORK.map((key) => {
              const caseSlug = WORK_TO_CASE[key];
              return (
                <li key={key} className="grid gap-2.5 py-6 sm:gap-3 sm:py-8 md:grid-cols-[11rem_1fr] md:gap-8">
                  <p className="font-mono text-xs text-slate">{t(`work.items.${key}.period`)}</p>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-fg">{t(`work.items.${key}.title`)}</h3>
                      {caseSlug ? (
                        <Link
                          href={`/${locale}/work/${caseSlug}`}
                          className="shrink-0 whitespace-nowrap font-mono text-xs text-aizome transition-colors hover:text-aizome-hover"
                        >
                          {t("cases.readNote")} →
                        </Link>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-aizome">{t(`work.items.${key}.client`)}</p>
                    <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-ink">{t(`work.items.${key}.text`)}</p>
                    <p className="mt-3 sm:mt-4 font-mono text-xs leading-relaxed text-slate">{STACKS[key].join(" · ")}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* How we work + Trust / B2B Bridge */}
      <section id="how" className="border-t border-rule">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:py-20">
          <div>
            <Eyebrow>{t("how.eyebrow")}</Eyebrow>
            <h2 className="mt-2.5 sm:mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{t("how.title")}</h2>
            <ul className="mt-6 sm:mt-8 space-y-3 sm:space-y-3.5 text-sm leading-relaxed text-ink">
              {HOW.map((key) => (
                <li key={key} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aizome" aria-hidden="true" />
                  {t(`how.items.${key}`)}
                </li>
              ))}
            </ul>
          </div>
          <aside className="flex flex-col justify-between rounded-lg border border-rule bg-surface p-5 sm:p-7">
            <div>
              <Eyebrow>{t("trustCard.eyebrow")}</Eyebrow>
              <h3 className="mt-2.5 sm:mt-3 text-xl font-semibold text-fg">{t("trustCard.title")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink">{t("trustCard.text")}</p>
              <ul className="mt-5 space-y-2 font-mono text-xs text-slate">
                <li>· {t("trustCard.fact1")}</li>
                <li>· {t("trustCard.fact2")}</li>
                <li>· {t("trustCard.fact3")}</li>
              </ul>
            </div>
            <div className="mt-6 sm:mt-7 flex flex-wrap gap-2.5 sm:gap-3">
              <Link
                href={`/${locale}/trust`}
                className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-aizome hover:text-sumi"
              >
                {t("trustCard.cta")}
                <ArrowIcon />
              </Link>
              <a
                href={CAPABILITY_STATEMENT_EN}
                className="inline-flex items-center gap-1.5 rounded-md border border-rule px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-aizome hover:text-fg"
              >
                <DownloadIcon />
                PDF (EN)
              </a>
              <a
                href={CAPABILITY_STATEMENT_DE}
                className="inline-flex items-center gap-1.5 rounded-md border border-rule px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-aizome hover:text-fg"
              >
                <DownloadIcon />
                PDF (DE)
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="border-t border-rule bg-surface">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            <picture className="shrink-0">
              <source srcSet="/founder-portrait.webp" type="image/webp" />
              <img
                src="/founder-portrait.jpg"
                alt={t("founder.portraitAlt")}
                width={880}
                height={1100}
                loading="lazy"
                className="h-40 w-32 rounded-lg border border-rule object-cover sm:h-56 sm:w-44"
              />
            </picture>
            <div>
              <Eyebrow>{t("founder.eyebrow")}</Eyebrow>
              <h2 className="mt-2.5 sm:mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{t("founder.name")}</h2>
              <p className="mt-1 text-sm font-medium text-aizome">{t("founder.role")}</p>
              <p className="mt-4 sm:mt-5 text-sm leading-relaxed text-ink sm:text-base">{t("founder.bio")}</p>
              <div className="mt-5 sm:mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="text-aizome hover:text-aizome-hover">
                  {t("founder.linkedin")} ↗
                </a>
                <a href={FOUNDER.website} target="_blank" rel="noopener noreferrer" className="text-aizome hover:text-aizome-hover">
                  {t("founder.website")} ↗
                </a>
                <a href={FOUNDER.credly} target="_blank" rel="noopener noreferrer" className="text-aizome hover:text-aizome-hover">
                  {t("founder.credly")} ↗
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-rule bg-canvas/80 p-5 sm:p-6 text-sm">
            <Eyebrow>{t("founder.certsTitle")}</Eyebrow>
            <ul className="mt-4 space-y-2">
              {certifications.map((c) => (
                <li key={c.badgeId}>
                  <a href={badgeUrl(c)} target="_blank" rel="noopener noreferrer" className="text-ink transition-colors hover:text-aizome">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Eyebrow>{t("founder.rolesTitle")}</Eyebrow>
            </div>
            <ul className="mt-4 space-y-2">
              {roles.map((c, i) => (
                <li key={c.badgeId}>
                  <a href={badgeUrl(c)} target="_blank" rel="noopener noreferrer" className="text-ink transition-colors hover:text-aizome">
                    {c.name}
                  </a>
                  {i === 0 ? <span className="block text-xs text-slate">{t("founder.smeNote")}</span> : null}
                </li>
              ))}
            </ul>
            <a href={FOUNDER.credly} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-mono text-xs text-slate hover:text-aizome">
              {t("founder.verify")} ↗
            </a>
          </div>
        </div>
      </section>

      {/* The name */}
      <section className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 sm:flex-row sm:items-center sm:gap-12 sm:px-8 sm:py-16">
          <p className="shrink-0 text-4xl sm:text-5xl font-light tracking-[0.28em] text-aizome/80" lang="ja" aria-hidden="true">
            雲影
          </p>
          <div>
            <Eyebrow>{t("name.eyebrow")}</Eyebrow>
            <p className="mt-2 text-base sm:text-lg leading-relaxed text-ink">{t("name.text")}</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-rule bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12 lg:py-20">
          <div>
            <Eyebrow>{t("contact.eyebrow")}</Eyebrow>
            <h2 className="mt-2.5 sm:mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-4xl">{t("contact.title")}</h2>
            <p className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-ink">{t("contact.text")}</p>

            <ol className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 sm:grid-cols-3">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="rounded-lg border border-rule bg-canvas/80 p-4">
                  <p className="font-mono text-xs text-aizome">0{i + 1}</p>
                  <p className="mt-1.5 text-sm font-medium text-fg">{t(`contact.steps.${step}.title`)}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate">{t(`contact.steps.${step}.text`)}</p>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm text-slate">
              {t("contact.languages")} {t("contact.serving")}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-lg border border-rule bg-canvas p-5 sm:p-7 text-sm">
            <div className="space-y-5">
              <div>
                <p className="eyebrow">{t("contact.email")}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={mailto}
                    className="break-all sm:break-normal text-base sm:text-lg font-medium text-fg underline decoration-aizome/50 underline-offset-4 transition-colors hover:text-aizome hover:decoration-aizome"
                  >
                    {FOUNDER.email}
                  </a>
                  <CopyEmail
                    email={FOUNDER.email}
                    copyLabel={t("contact.copyEmail")}
                    copiedLabel={t("contact.copiedEmail")}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-slate">
                  {t("contact.generalEmail")}:{" "}
                  <a href={`mailto:${COMPANY.email}`} className="text-ink hover:text-aizome">
                    {COMPANY.email}
                  </a>
                </p>
              </div>

              <div className="space-y-2 border-t border-rule/80 pt-5">
                <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer" className="block text-ink transition-colors hover:text-aizome">
                  {t("contact.linkedin")} ↗
                </a>
                <a href={CAPABILITY_STATEMENT_EN} className="flex items-center gap-2 text-ink transition-colors hover:text-aizome">
                  <DownloadIcon />
                  {t("contact.pdfEn")}
                </a>
                <a href={CAPABILITY_STATEMENT_DE} className="flex items-center gap-2 text-ink transition-colors hover:text-aizome">
                  <DownloadIcon />
                  {t("contact.pdfDe")}
                </a>
              </div>
            </div>

            <div className="rounded-md border border-rule bg-surface p-4">
              <p className="font-mono text-xs uppercase tracking-wider text-aizome">{t("contact.partnerTitle")}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink">{t("contact.partnerText")}</p>
              <Link href={`/${locale}/trust`} className="mt-2.5 inline-block font-mono text-xs text-aizome hover:text-aizome-hover">
                {t("contact.partnerLink")} →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
