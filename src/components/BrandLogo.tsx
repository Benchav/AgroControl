import { useId } from "react";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  /** "dark" = texto oscuro para fondos claros · "light" = texto claro para fondos oscuros */
  tone?: "light" | "dark";
  showText?: boolean;
  subtitle?: boolean;
  markClassName?: string;
};

export function BrandLogo({
  className,
  tone = "dark",
  showText = true,
  subtitle = false,
  markClassName,
}: BrandLogoProps) {
  const gradientId = useId().replace(/:/g, "");

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={cn("h-10 w-10 shrink-0 drop-shadow-sm", markClassName)}
      >
        <defs>
          <linearGradient id={gradientId} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8ED16A" />
            <stop offset="1" stopColor="#166B4B" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill={`url(#${gradientId})`} />
        <path d="M24 37V22" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M24 23.5c0-7.4 5.6-11.9 12.4-11.9 0 7.7-4.8 12.3-12.4 12.3v-.4Z"
          fill="#fff"
          fillOpacity=".95"
        />
        <path
          d="M24 27.5c-7 0-11.5-4-11.5-10.6 6.7 0 11.2 4 11.5 10.6Z"
          fill="#fff"
          fillOpacity=".65"
        />
        <path d="M15 37h18" stroke="#fff" strokeOpacity=".55" strokeWidth="2.4" strokeLinecap="round" />
      </svg>

      {showText && (
        <span className="flex min-w-0 flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.35rem] font-semibold tracking-tight",
              tone === "light" ? "text-white" : "text-foreground",
            )}
          >
            AgroControl
          </span>
          {subtitle && (
            <span
              className={cn(
                "mt-1 text-[9.5px] font-semibold uppercase tracking-[0.24em]",
                tone === "light" ? "text-lime-200/75" : "text-primary/60",
              )}
            >
              Agricultura de precisión
            </span>
          )}
        </span>
      )}
    </span>
  );
}
