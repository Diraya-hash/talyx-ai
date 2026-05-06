"use client";

import { useState } from "react";
import {
  Calendar,
  Download,
  Share2,
  ChevronDown,
  Circle,
  Clock,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  activeIDP,
  proficiencyLabels,
  type DevelopmentGoal,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusConfig = {
  not_started: {
    label: "Not started",
    icon: Circle,
    tone: "neutral" as const,
  },
  in_progress: {
    label: "In progress",
    icon: Clock,
    tone: "saffron" as const,
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    tone: "success" as const,
  },
};

export default function IDPPage() {
  const [goals, setGoals] = useState<DevelopmentGoal[]>(activeIDP);
  const [expandedId, setExpandedId] = useState<string | null>(goals[0]?.id ?? null);

  function cycleStatus(id: string) {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const order: DevelopmentGoal["status"][] = [
          "not_started",
          "in_progress",
          "completed",
        ];
        const next = order[(order.indexOf(g.status) + 1) % order.length];
        const progress =
          next === "not_started" ? 0 : next === "completed" ? 100 : g.progress || 25;
        return { ...g, status: next, progress };
      })
    );
  }

  const overallProgress = Math.round(
    goals.reduce((sum, g) => sum + g.progress, 0) / Math.max(1, goals.length)
  );

  const completed = goals.filter((g) => g.status === "completed").length;
  const inProgress = goals.filter((g) => g.status === "in_progress").length;

  return (
    <AppShell title="Individual Development Plan" subtitle="Cycle · 2026 Q2 – Q4">
      {/* Plan summary header */}
      <section className="mb-10 animate-fade-up">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mb-3">
              Your plan
            </p>
            <h2 className="font-display text-[40px] lg:text-[52px] leading-[0.95] tracking-tightest text-ink font-semibold max-w-3xl">
              Four goals.{" "}
              <span className="italic text-ink/60">One trajectory.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="md">
              <Share2 className="h-3.5 w-3.5" />
              Share with manager
            </Button>
            <Button size="md">
              <Download className="h-3.5 w-3.5" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Plan stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl border border-ink/10 overflow-hidden bg-ink/10">
          {[
            { label: "Overall progress", value: `${overallProgress}%` },
            { label: "Total goals", value: goals.length.toString() },
            { label: "In progress", value: inProgress.toString() },
            { label: "Completed", value: completed.toString() },
          ].map((s, i) => (
            <div key={i} className="bg-cream-50 px-5 py-4">
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink/40 font-semibold mb-2">
                {s.label}
              </div>
              <div className="font-display text-[28px] leading-none tracking-tightest text-ink font-semibold">
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Goals list */}
      <section className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display text-[20px] tracking-tight text-ink font-semibold">
            Development Goals
          </h3>
          <Button variant="ghost" size="sm">
            <Plus className="h-3.5 w-3.5" />
            Add goal
          </Button>
        </div>

        {goals.map((goal, idx) => {
          const expanded = expandedId === goal.id;
          const Status = statusConfig[goal.status];
          const StatusIcon = Status.icon;

          return (
            <Card
              key={goal.id}
              className="animate-fade-up overflow-hidden"
              style={{ animationDelay: `${idx * 70}ms` } as React.CSSProperties}
            >
              {/* Goal header (always visible) */}
              <button
                onClick={() => setExpandedId(expanded ? null : goal.id)}
                className="w-full text-left px-5 py-4 hover:bg-ink/[0.02] transition-colors"
              >
                <div className="flex flex-wrap items-center gap-4">
                  {/* Index */}
                  <span className="font-mono text-[11px] text-ink/40 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  {/* Title block */}
                  <div className="flex-1 min-w-[240px]">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge tone={goal.priority}>{goal.priority}</Badge>
                      <span className="text-[11px] text-ink/50 inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {goal.deadline}
                      </span>
                    </div>
                    <h4 className="font-display text-[18px] tracking-tight text-ink font-semibold leading-tight">
                      {goal.competencyName}
                    </h4>
                    <p className="text-[12px] text-ink/50 mt-0.5">
                      {proficiencyLabels[goal.currentLevel]} →{" "}
                      <span className="text-saffron font-semibold">
                        {proficiencyLabels[goal.targetLevel]}
                      </span>
                    </p>
                  </div>

                  {/* Progress */}
                  <div className="hidden md:block w-40">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-ink/40 font-semibold">
                        Progress
                      </span>
                      <span className="text-[11px] font-mono text-ink/70">
                        {goal.progress}%
                      </span>
                    </div>
                    <Progress value={goal.progress} tone="saffron" />
                  </div>

                  {/* Status pill (clickable) */}
                  <div
                    role="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cycleStatus(goal.id);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors hover:scale-[1.02] cursor-pointer select-none",
                      goal.status === "not_started" &&
                        "border-ink/15 bg-cream text-ink/60",
                      goal.status === "in_progress" &&
                        "border-saffron-200 bg-saffron-50 text-saffron-500",
                      goal.status === "completed" &&
                        "border-sage-200 bg-sage-100 text-sage-500"
                    )}
                  >
                    <StatusIcon className="h-3 w-3" strokeWidth={2.5} />
                    {Status.label}
                  </div>

                  {/* Chevron */}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-ink/40 shrink-0 transition-transform",
                      expanded && "rotate-180"
                    )}
                  />
                </div>
              </button>

              {/* Expanded panel */}
              {expanded && (
                <div className="border-t border-ink/10 bg-cream/40">
                  <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-3">
                    {[
                      {
                        label: "70 · Experiential",
                        sub: "Learning by doing",
                        text: goal.method.experiential,
                      },
                      {
                        label: "20 · Social",
                        sub: "Learning from others",
                        text: goal.method.social,
                      },
                      {
                        label: "10 · Formal",
                        sub: "Structured learning",
                        text: goal.method.formal,
                      },
                    ].map((m, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-ink/10 bg-cream-50 p-4"
                      >
                        <div className="flex items-center justify-between mb-2.5">
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-saffron font-semibold">
                              {m.label}
                            </div>
                            <div className="text-[11px] text-ink/40 mt-0.5">
                              {m.sub}
                            </div>
                          </div>
                        </div>
                        <p className="text-[13px] text-ink/80 leading-relaxed">
                          {m.text}
                        </p>
                        <button className="mt-3 text-[11px] text-ink/50 hover:text-ink font-medium underline underline-offset-4 decoration-ink/20">
                          Edit method
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Footer actions */}
                  <div className="px-5 pb-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[12px] text-ink/50">
                      Click the status pill above to cycle through{" "}
                      <span className="font-mono">Not started</span> →{" "}
                      <span className="font-mono">In progress</span> →{" "}
                      <span className="font-mono">Completed</span>.
                    </p>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        Edit goal
                      </Button>
                      <Button variant="outline" size="sm">
                        Add reflection
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </section>

      {/* Footer note */}
      <section className="mt-10 rounded-xl border border-dashed border-ink/15 p-6 text-center bg-cream/40">
        <p className="text-sm text-ink/60 leading-relaxed max-w-xl mx-auto">
          Your plan is reviewed quarterly. Update goal status as you progress, and
          reflect on what you've learned to make future analyses sharper.
        </p>
      </section>
    </AppShell>
  );
}
