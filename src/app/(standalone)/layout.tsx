import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Mark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { fontVariables } from "@/lib/fonts";
import { THEME_COLORS, THEME_INIT_SCRIPT } from "@/lib/theme";
import { COMPANY, SITE_URL } from "@/lib/site";
import "../globals.css";

/** English-only pages at fixed paths (/privacy, /workspace-mcp) used by the Google OAuth app's branding. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: COMPANY.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS,
};

export default function StandaloneLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${fontVariables}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <header className="border-b border-rule/80 bg-canvas/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-8">
            <Link href="/en">
              <Logo label="Kumokage GmbH, home" />
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale="en" />
      </body>
    </html>
  );
}
