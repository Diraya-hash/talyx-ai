import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  suffix,
  delta,
  icon: Icon,
  accent = false,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  delta?: { value: string; positive: boolean };
  icon: LucideIcon;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border p-5 transition-all hover:-translate-y-0.5",
        accent
          ? "bg-ink text-cream border-ink"
          : "bg-cream-50 border-ink/10 shadow-soft"
      )}
    >
      {accent && <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />}
      <div className="relative flex items-start justify-between">
        <div>
          <div
            className={cn(
              "text-[10px] uppercase tracking-[0.18em] font-semibold mb-3",
              accent ? "text-saffron" : "text-ink/50"
            )}
          >
            {label}
          </div>
          <div className="flex items-baseline gap-1.5">
            <div
              className={cn(
                "font-display text-[34px] leading-none tracking-tightest font-semibold",
                accent ? "text-cream" : "text-ink"
              )}
            >
              {value}
            </div>
            {suffix && (
              <span
                className={cn(
                  "text-sm font-medium",
                  accent ? "text-cream/60" : "text-ink/40"
                )}
              >
                {suffix}
              </span>
            )}
          </div>
          {delta && (
            <div
              className={cn(
                "mt-3 inline-flex items-center gap-1 text-[11px] font-medium",
                delta.positive
                  ? accent
                    ? "text-sage-200"
                    : "text-sage-500"
                  : "text-red-500"
              )}
            >
              <span>{delta.positive ? "↑" : "↓"}</span>
              <span>{delta.value}</span>
              <span className={cn(accent ? "text-cream/40" : "text-ink/40")}>
                vs last quarter
              </span>
            </div>
          )}
        </div>
        <div
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-lg",
            accent ? "bg-cream/10 text-saffron" : "bg-ink/5 text-ink/60"
          )}
        >
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}
