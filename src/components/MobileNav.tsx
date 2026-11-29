"use client";

import { useState } from "react";
import Link from "next/link";

export interface NavItem {
  href: string;
  label: string;
}

export function MobileNav({ items, menuLabel, closeLabel }: { items: NavItem[]; menuLabel: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? closeLabel : menuLabel}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate transition-colors hover:bg-panel hover:text-fg"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-16 border-b border-rule bg-canvas/98 px-5 pb-6 pt-3 shadow-xl backdrop-blur">
          <nav aria-label={menuLabel} className="flex flex-col divide-y divide-rule/60">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-ink transition-colors hover:text-aizome"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
