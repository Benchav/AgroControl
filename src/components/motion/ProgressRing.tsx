import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type ProgressRingProps = {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
  trackClassName?: string;
  barClassName?: string;
};

/** Anillo de progreso accesible (role=progressbar) con transición CSS y estado final exacto. */
export function ProgressRing({
  value,
  size = 96,
  strokeWidth = 8,
  label,
  className,
  valueClassName,
  labelClassName,
  trackClassName,
  barClassName,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(clamped);
      return;
    }
    if (document.visibilityState === "hidden") {
      setProgress(clamped);
      return;
    }
    const frame = requestAnimationFrame(() => setProgress(clamped));
    return () => cancelAnimationFrame(frame);
  }, [clamped]);

  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label ?? "Progreso"}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className={cn("stroke-muted", trackClassName)}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn("stroke-primary transition-[stroke-dashoffset] duration-1000 ease-out", barClassName)}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className={cn("font-display text-xl font-semibold text-foreground", valueClassName)}>
          {clamped}%
        </span>
        {label && (
          <span
            className={cn(
              "mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
              labelClassName,
            )}
          >
            {label}
          </span>
        )}
      </span>
    </div>
  );
}
