import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "high" | "medium" | "low" | "success" | "info" | "saffron";

const tones: Record<Tone, string> = {
  neutral: "bg-ink/5 text-ink/70 border-ink/10",
  high: "bg-red-50 text-red-700 border-red-100",
  medium: "bg-saffron-50 text-saffron-600 border-saffron-100",
  low: "bg-sage-100 text-sage-500 border-sage-200",
  success: "bg-sage-100 text-sage-500 border-sage-200",
  info: "bg-ink-50 text-ink-700 border-ink-100",
  saffron: "bg-saffron-50 text-saffron-500 border-saffron-100",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] font-semibold",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
