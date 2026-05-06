"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Check, RotateCcw } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  competencyLibrary,
  proficiencyLabels,
  calculateGap,
  gapPriority,
  type Proficiency,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const ROLES = [
  "Senior Specialist, L&D",
  "L&D Manager",
  "HR Business Partner",
  "Capability Lead",
  "Talent Development Director",
];

export default function LNAPage() {
  const [step, setStep] = useState<"role" | "assess" | "results">("role");
  const [role, setRole] = useState(ROLES[0]);
  const [ratings, setRatings] = useState<Record<string, Proficiency>>({});

  const completedCount = Object.keys(ratings).length;
  const totalCount = competencyLibrary.length;
  const completionPct = (completedCount / totalCount) * 100;

  const results = useMemo(() => {
    return competencyLibrary
      .map((c) => {
        const current = ratings[c.id] ?? 1;
        const gap = calculateGap(current, c.targetLevel);
        return {
          ...c,
          currentLevel: current,
          gap,
          priority: gapPriority(gap),
        };
      })
      .sort((a, b) => b.gap - a.gap);
  }, [ratings]);

  function handleRate(competencyId: string, level: Proficiency) {
    setRatings((prev) => ({ ...prev, [competencyId]: level }));
  }

  function handleReset() {
    setRatings({});
    setStep("role");
  }

  return (
    <AppShell title="Learning Needs Analysis" subtitle="Step 1 · Capability self-assessment">
      {/* Stepper */}
      <div className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] font-semibold">
        {[
          { id: "role", label: "Role" },
          { id: "assess", label: "Assess" },
          { id: "results", label: "Results" },
        ].map((s, i) => {
          const active = step === s.id;
          const done =
            (step === "assess" && s.id === "role") ||
            (step === "results" && s.id !== "results");
          return (
            <div key={s.id} className="flex items-center gap-3">
              <div
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors",
                  active
                    ? "bg-ink text-cream border-ink"
                    : done
                    ? "bg-saffron text-cream border-saffron"
                    : "bg-cream border-ink/15 text-ink/40"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : i + 1}
              </div>
              <span
                className={cn(
                  active ? "text-ink" : done ? "text-ink/70" : "text-ink/40"
                )}
              >
                {s.label}
              </span>
              {i < 2 && <span className="h-px w-8 bg-ink/15" />}
            </div>
          );
        })}
      </div>

      {/* STEP 1 — Role selection */}
      {step === "role" && (
        <div className="animate-fade-up">
          <h2 className="font-display text-[36px] lg:text-[44px] leading-tight tracking-tightest text-ink font-semibold max-w-2xl mb-3">
            Let's begin with your role.
          </h2>
          <p className="text-ink/60 max-w-xl mb-8 leading-relaxed">
            We'll tailor the assessment around the competencies that matter most for
            your position. You can always re-run the analysis later.
          </p>

          <Card className="max-w-2xl">
            <CardBody>
              <label className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-semibold mb-3 block">
                Select your role
              </label>
              <div className="space-y-2">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={cn(
                      "w-full text-left flex items-center justify-between rounded-lg border px-4 py-3 transition-all",
                      role === r
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/10 hover:border-ink/25 hover:bg-ink/5"
                    )}
                  >
                    <span className="text-sm font-medium tracking-tight">{r}</span>
                    {role === r && (
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-saffron text-cream">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Button onClick={() => setStep("assess")}>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* STEP 2 — Assessment */}
      {step === "assess" && (
        <div className="animate-fade-up">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-display text-[32px] lg:text-[40px] leading-tight tracking-tightest text-ink font-semibold mb-2">
                Rate your current proficiency.
              </h2>
              <p className="text-ink/60 max-w-xl leading-relaxed">
                For each competency, choose the level that best reflects where you
                are <span className="italic">today</span>.
              </p>
            </div>
            <div className="hidden md:block text-right">
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink/40 font-semibold mb-1.5">
                Progress
              </div>
              <div className="font-display text-[28px] leading-none tracking-tightest text-ink font-semibold">
                {completedCount}
                <span className="text-ink/30">/{totalCount}</span>
              </div>
            </div>
          </div>

          <Progress value={completionPct} tone="saffron" className="mb-8" />

          <div className="space-y-4">
            {competencyLibrary.map((c, idx) => {
              const current = ratings[c.id];
              return (
                <Card
                  key={c.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${idx * 40}ms` } as React.CSSProperties}
                >
                  <CardBody>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Badge tone="info">{c.category}</Badge>
                          <span className="text-[11px] text-ink/40">
                            Target: {proficiencyLabels[c.targetLevel]}
                          </span>
                        </div>
                        <h4 className="font-display text-[18px] tracking-tight text-ink font-semibold">
                          {c.name}
                        </h4>
                        <p className="text-sm text-ink/60 mt-1 leading-relaxed">
                          {c.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {([1, 2, 3, 4, 5] as Proficiency[]).map((lvl) => {
                        const selected = current === lvl;
                        return (
                          <button
                            key={lvl}
                            onClick={() => handleRate(c.id, lvl)}
                            className={cn(
                              "group rounded-lg border py-3 px-2 transition-all text-center",
                              selected
                                ? "border-ink bg-ink text-cream"
                                : "border-ink/10 hover:border-ink/30 bg-cream"
                            )}
                          >
                            <div
                              className={cn(
                                "font-display text-lg font-semibold leading-none mb-1",
                                selected ? "text-saffron" : "text-ink/70"
                              )}
                            >
                              {lvl}
                            </div>
                            <div
                              className={cn(
                                "text-[10px] uppercase tracking-[0.12em] font-semibold",
                                selected ? "text-cream/80" : "text-ink/50"
                              )}
                            >
                              {proficiencyLabels[lvl]}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <Button variant="outline" onClick={() => setStep("role")}>
              ← Back
            </Button>
            <Button
              onClick={() => setStep("results")}
              disabled={completedCount < totalCount}
            >
              {completedCount < totalCount
                ? `Rate ${totalCount - completedCount} more to continue`
                : "See results"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* STEP 3 — Results */}
      {step === "results" && (
        <div className="animate-fade-up">
          <div className="flex items-start justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 text-saffron">
                <Sparkles className="h-4 w-4" strokeWidth={2} />
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                  Analysis complete
                </span>
              </div>
              <h2 className="font-display text-[36px] lg:text-[44px] leading-tight tracking-tightest text-ink font-semibold max-w-2xl">
                Your top capability gaps.
              </h2>
              <p className="text-ink/60 mt-3 max-w-xl leading-relaxed">
                Based on your role as <span className="font-medium text-ink">{role}</span>,
                we've ranked your competencies by the size of the gap between current
                and target proficiency.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </Button>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Prioritized Gaps</CardTitle>
              <span className="text-[11px] text-ink/50">
                {results.filter((r) => r.gap > 0).length} gaps identified
              </span>
            </CardHeader>
            <CardBody className="p-0">
              {results.map((r, i) => (
                <div
                  key={r.id}
                  className="grid grid-cols-12 items-center gap-4 px-5 py-4 border-b border-ink/5 last:border-0 hover:bg-ink/[0.02] transition-colors"
                >
                  <div className="col-span-12 md:col-span-5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[11px] text-ink/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h5 className="font-display text-[15px] tracking-tight font-semibold text-ink">
                        {r.name}
                      </h5>
                    </div>
                    <p className="text-[12px] text-ink/50 ml-6">{r.category}</p>
                  </div>

                  <div className="col-span-6 md:col-span-3">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-ink/40 mb-1 font-semibold">
                      Level
                    </div>
                    <div className="text-sm text-ink">
                      <span className="font-mono">{r.currentLevel}</span>
                      <span className="text-ink/30 mx-1.5">→</span>
                      <span className="font-mono text-saffron font-semibold">
                        {r.targetLevel}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-3 md:col-span-2">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-ink/40 mb-1 font-semibold">
                      Gap
                    </div>
                    <div className="font-display text-lg font-semibold text-ink">
                      {r.gap > 0 ? `+${r.gap}` : "—"}
                    </div>
                  </div>

                  <div className="col-span-3 md:col-span-2 flex justify-end">
                    {r.gap === 0 ? (
                      <Badge tone="success">On target</Badge>
                    ) : (
                      <Badge tone={r.priority}>{r.priority}</Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>

          {/* Generate IDP CTA */}
          <Card className="bg-ink text-cream border-ink overflow-hidden relative">
            <div className="absolute inset-0 bg-grain opacity-25 pointer-events-none" />
            <CardBody className="relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-saffron mb-2">
                    <Sparkles className="h-4 w-4" strokeWidth={2} />
                    <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                      Next step
                    </span>
                  </div>
                  <h4 className="font-display text-[24px] tracking-tight text-cream font-semibold leading-tight">
                    Generate your Individual Development Plan
                  </h4>
                  <p className="text-cream/60 mt-2 max-w-xl text-sm leading-relaxed">
                    We'll auto-draft a 70:20:10 plan targeting your top gaps. You can
                    edit goals, methods, and deadlines before saving.
                  </p>
                </div>
                <Link href="/idp">
                  <Button variant="secondary" size="lg">
                    Generate IDP
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardBody>
          </Card>
        </div>
      )}
    </AppShell>
  );
}
