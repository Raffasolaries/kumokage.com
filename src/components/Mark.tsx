/* eslint-disable @next/next/no-img-element -- static export serves the SVGs as-is */

/**
 * The Kumokage crest (the designer's "Wolke F", 1448 × 913).
 * Uses the dark-sumi shadow variant in dark mode and the original paper shadow in light mode.
 */
export function Mark({ alt = "", className = "" }: { alt?: string; className?: string }) {
  return (
    <>
      <img
        src="/kumokage-mark-dark.svg"
        alt={alt}
        width={1448}
        height={913}
        className={`hidden dark:block ${className}`}
        decoding="async"
      />
      <img
        src="/kumokage-mark.svg"
        alt={alt}
        width={1448}
        height={913}
        className={`block dark:hidden ${className}`}
        decoding="async"
      />
    </>
  );
}

/** Mark plus the letter-spaced wordmark. */
export function Logo({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-3" aria-label={label}>
      <Mark className="h-6 sm:h-7 w-auto" />
      <span className="text-[0.74rem] sm:text-[0.82rem] font-semibold tracking-[0.18em] sm:tracking-[0.28em] text-fg">
        KUMOKAGE
      </span>
    </span>
  );
}
