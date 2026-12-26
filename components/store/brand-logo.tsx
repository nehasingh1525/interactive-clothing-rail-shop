import * as React from "react";

export function BrandLogo({
  showSubtitle = true,
  className = "",
}: {
  showSubtitle?: boolean;
  className?: string;
}) {
  return (
    <span className={`group inline-flex items-center gap-3 select-none ${className}`}>
      {/* Architectural Hanger + Rail Monogram */}
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-foreground/15 bg-foreground text-background shadow-sm transition-all duration-300 group-hover:-translate-y-px group-hover:shadow-md">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-background/15"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="size-7 overflow-visible"
          fill="none"
        >
          {/* Hanger hook */}
          <path
            d="M20 11.5V9.8C20 7.9 21.5 6.8 23.1 7.6C24.1 8.1 24.4 9.2 23.7 10.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="transition-transform duration-300 origin-[20px_11px] group-hover:rotate-[-6deg]"
          />
          {/* Hanger shoulder bar */}
          <path
            d="M9.5 19.2L19.1 13.5C19.7 13.15 20.3 13.15 20.9 13.5L30.5 19.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 origin-[20px_13px] group-hover:rotate-[-3deg]"
          />
          {/* Horizontal clothing rail line */}
          <path
            d="M7.5 22.5H32.5"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Stylized A · R monogram below the rail */}
          <path
            d="M12.5 31L15.4 24.5L18.3 31M13.5 29H17.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.6" cy="27.8" r="0.9" fill="currentColor" fillOpacity="0.7" />
          <path
            d="M23.2 31V24.5H26.1C27.2 24.5 27.9 25.15 27.9 26.2C27.9 27.25 27.2 27.9 26.1 27.9H23.2M25.7 27.9L28 31"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {/* Editorial Wordmark */}
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span className="font-serif text-[18px] italic font-normal tracking-tight text-foreground">
            Atelier
          </span>
          <span className="text-[13px] font-semibold uppercase tracking-[0.26em] text-foreground">
            Rail
          </span>
        </span>
        {showSubtitle && (
          <span className="mt-1 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.26em] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-3 bg-foreground/30 transition-all duration-300 group-hover:w-4" />
            <span>Garment Studio</span>
          </span>
        )}
      </span>
    </span>
  );
}
