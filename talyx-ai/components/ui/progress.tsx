import { cn } from "@/lib/utils";

export function Progress({
  value,
  className,
  tone = "ink",
}: {
  value: number;
  className?: string;
  tone?: "ink" | "saffron" | "sage";
}) {
  const colors = {
    ink: "bg-ink",
    saffron: "bg-saffron",
    sage: "bg-sage-400",
  };
  return (
    <div className={cn("h-1.5 w-full rounded-full bg-ink/10 overflow-hidden", className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-500", colors[tone])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
