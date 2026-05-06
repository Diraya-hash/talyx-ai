import Link from "next/link";
import {
  Target,
  CheckCircle2,
  TrendingUp,
  Activity,
  ArrowRight,
  ClipboardList,
  Compass,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  currentUser,
  dashboardMetrics,
  activeIDP,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const featuredGoal = activeIDP[0];

  return (
    <AppShell title="Dashboard" subtitle="Overview · Q2 2026">
      {/* Hero greeting */}
      <section className="mb-10 animate-fade-up">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ink/50 font-medium mb-3">
          Welcome back
        </p>
        <h2 className="font-display text-[44px] lg:text-[56px] leading-[0.95] tracking-tightest text-ink font-semibold max-w-3xl">
          Good morning,{" "}
          <span className="italic text-ink/70">{currentUser.name.split(" ")[0]}.</span>
        </h2>
        <p className="mt-5 text-ink/60 text-base max-w-xl leading-relaxed">
          Your development plan is{" "}
          <span className="text-ink font-medium">42% complete</span>. Two
          high-priority goals are in motion this quarter.
        </p>
      </section>

      {/* Metrics grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <MetricCard
          label="Active Goals"
          value={dashboardMetrics.activeGoals}
          icon={Target}
          delta={{ value: "2 new", positive: true }}
        />
        <MetricCard
          label="Completed Items"
          value={dashboardMetrics.completedItems}
          icon={CheckCircle2}
          delta={{ value: "5 more", positive: true }}
        />
        <MetricCard
          label="Skill Gaps Identified"
          value={dashboardMetrics.skillGaps}
          icon={Activity}
          delta={{ value: "1 closed", positive: true }}
        />
        <MetricCard
          label="Overall Progress"
          value={dashboardMetrics.overallProgress}
          suffix="%"
          icon={TrendingUp}
          accent
          delta={{ value: "8%", positive: true }}
        />
      </section>

      {/* Two-column: featured goal + activity */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Current plan featured card */}
        <Card className="lg:col-span-2 overflow-hidden">
          <CardHeader>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-ink/40 font-semibold mb-1.5">
                Current Focus
              </p>
              <CardTitle>Active Development Goal</CardTitle>
            </div>
            <Link href="/idp">
              <Button variant="outline" size="sm">
                View full plan
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardBody>
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge tone="high">High priority</Badge>
                  <span className="text-[11px] text-ink/50">
                    Due {featuredGoal.deadline}
                  </span>
                </div>
                <h4 className="font-display text-[24px] tracking-tight text-ink leading-tight font-semibold">
                  {featuredGoal.competencyName}
                </h4>
                <p className="text-sm text-ink/60 mt-2">
                  Currently <span className="font-medium text-ink">Developing</span>{" "}
                  · target <span className="font-medium text-ink">Advanced</span>
                </p>
              </div>
              <div className="text-right">
                <div className="font-display text-[32px] leading-none tracking-tightest text-saffron font-semibold">
                  {featuredGoal.progress}%
                </div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-ink/40 mt-1 font-semibold">
                  Complete
                </div>
              </div>
            </div>

            <Progress value={featuredGoal.progress} tone="saffron" className="mb-6" />

            {/* 70:20:10 methods */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: "70 · Experiential", text: featuredGoal.method.experiential },
                { label: "20 · Social", text: featuredGoal.method.social },
                { label: "10 · Formal", text: featuredGoal.method.formal },
              ].map((m, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-ink/10 bg-cream p-3.5"
                >
                  <div className="text-[10px] uppercase tracking-[0.16em] text-saffron font-semibold mb-1.5 font-mono">
                    {m.label}
                  </div>
                  <p className="text-[13px] text-ink/80 leading-snug">{m.text}</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <button className="text-[11px] text-ink/50 hover:text-ink font-medium">
              View all
            </button>
          </CardHeader>
          <CardBody>
            <ActivityFeed />
          </CardBody>
        </Card>
      </section>

      {/* Quick actions */}
      <section>
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink/40 font-semibold mb-4">
          Quick Actions
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/lna"
            className="group relative overflow-hidden rounded-xl border border-ink/10 bg-cream-50 p-6 hover:border-ink/20 hover:shadow-soft transition-all"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-saffron-50 text-saffron-500">
                <ClipboardList className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="flex-1">
                <h4 className="font-display text-[18px] tracking-tight text-ink font-semibold">
                  Start a Learning Needs Analysis
                </h4>
                <p className="text-sm text-ink/60 mt-1.5 leading-relaxed">
                  Self-assess across competencies and surface your priority gaps in
                  under 5 minutes.
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-ink/30 group-hover:text-ink group-hover:translate-x-1 transition-all" />
            </div>
          </Link>

          <Link
            href="/idp"
            className="group relative overflow-hidden rounded-xl border border-ink/10 bg-cream-50 p-6 hover:border-ink/20 hover:shadow-soft transition-all"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-sage-100 text-sage-500">
                <Compass className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="flex-1">
                <h4 className="font-display text-[18px] tracking-tight text-ink font-semibold">
                  Review your Development Plan
                </h4>
                <p className="text-sm text-ink/60 mt-1.5 leading-relaxed">
                  Update goal status, refine learning methods, and export to share
                  with your manager.
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-ink/30 group-hover:text-ink group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
