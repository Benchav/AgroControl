import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  index?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export function PageHeader({ index, eyebrow, title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {(index || eyebrow) && (
        <div className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {index && <span className="text-primary">{index}</span>}
          {index && <span className="h-px w-8 bg-border" aria-hidden="true" />}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-[2rem] font-semibold leading-[0.95] tracking-[-0.02em] text-foreground sm:text-[2.6rem]">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
