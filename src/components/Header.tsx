import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { Logo } from "./Mark";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { MobileNav, type NavItem } from "./MobileNav";

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "nav" });

  const items: NavItem[] = [
    { href: `/${locale}#services`, label: t("services") },
    { href: `/${locale}#offers`, label: t("offers") },
    { href: `/${locale}#work`, label: t("work") },
    { href: `/${locale}/trust`, label: t("trust") },
    { href: `/${locale}#founder`, label: t("founder") },
    { href: `/${locale}#contact`, label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-rule/80 bg-canvas/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-canvas"
      >
        {t("skip")}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <Link href={`/${locale}`} className="shrink-0">
          <Logo label={t("home")} />
        </Link>
        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
          <nav aria-label={t("main")} className="hidden items-center gap-5 text-sm text-ink md:flex">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-aizome">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2 border-l border-rule/80 pl-2 sm:pl-4">
            <ThemeToggle />
            <LocaleSwitcher label={t("language")} />
            <MobileNav items={items} menuLabel={t("menu")} closeLabel={t("closeMenu")} />
          </div>
        </div>
      </div>
    </header>
  );
}
