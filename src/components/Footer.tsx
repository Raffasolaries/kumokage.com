import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { COMPANY, capabilityStatementFor } from "@/lib/site";
import { Logo } from "./Mark";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const year = new Date().getFullYear();
  const pdfHref = capabilityStatementFor(locale);

  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate sm:px-8 sm:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo label={COMPANY.name} />
            <p className="mt-3 text-ink">{t("tagline")}</p>
          </div>
          <nav aria-label={t("legal")} className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href={`/${locale}/trust`} className="transition-colors hover:text-fg">
              {t("trust")}
            </Link>
            <a href={pdfHref} className="transition-colors hover:text-fg">
              {t("pdf")}
            </a>
            <Link href={`/${locale}/legal`} className="transition-colors hover:text-fg">
              {t("legal")}
            </Link>
            <Link href={`/${locale}/legal#privacy`} className="transition-colors hover:text-fg">
              {t("privacy")}
            </Link>
            <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
              {t("linkedin")} ↗
            </a>
          </nav>
        </div>
        <p className="mt-8 border-t border-rule/70 pt-6 font-mono text-xs leading-relaxed text-slate">
          {COMPANY.name} · {COMPANY.careOf} · {COMPANY.street} · {COMPANY.postalCode} {COMPANY.locality} · UID {COMPANY.vatId} · {COMPANY.registerNumber}
          <br />© {year} {COMPANY.name}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
