"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Compass,
  Settings,
  LifeBuoy,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/lna", label: "Learning Needs", icon: ClipboardList },
  { href: "/idp", label: "Development Plan", icon: Compass },
];

const secondaryItems = [
  { href: "#", label: "Settings", icon: Settings },
  { href: "#", label: "Support", icon: LifeBuoy },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-ink/10 bg-cream/60 backdrop-blur-sm z-30">
      {/* Brand */}
      <div className="px-6 pt-7 pb-8">
        <Link href="/dashboard" className="group inline-flex items-center gap-2.5">
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-md bg-ink text-cream">
            <span className="font-display text-[15px] font-semibold leading-none tracking-tight">T</span>
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-saffron"></span>
          </span>
          <div className="leading-tight">
            <div className="font-display text-[17px] font-semibold tracking-tight text-ink">
              TALYX
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-ink/50 font-medium">
              AI · L&amp;D Platform
            </div>
          </div>
        </Link>
      </div>

      {/* Primary nav */}
      <nav className="px-3 flex-1">
        <div className="px-3 mb-2 text-[10px] uppercase tracking-[0.18em] text-ink/40 font-semibold">
          Workspace
        </div>
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                    active
                      ? "bg-ink text-cream shadow-soft"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      active ? "text-saffron" : "text-ink/50 group-hover:text-ink/80"
                    )}
                    strokeWidth={1.75}
                  />
                  <span className="font-medium tracking-tight">{item.label}</span>
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-saffron" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="px-3 mt-8 mb-2 text-[10px] uppercase tracking-[0.18em] text-ink/40 font-semibold">
          Account
        </div>
        <ul className="space-y-0.5">
          {secondaryItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink/70 hover:bg-ink/5 hover:text-ink transition-colors"
                >
                  <Icon className="h-4 w-4 text-ink/50" strokeWidth={1.75} />
                  <span className="font-medium tracking-tight">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* AI tip card */}
      <div className="m-3 rounded-xl border border-ink/10 bg-ink p-4 text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 text-saffron mb-2">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            <span className="text-[10px] uppercase tracking-[0.18em] font-semibold">
              AI Insight
            </span>
          </div>
          <p className="font-display text-[15px] leading-snug text-cream/95 mb-3">
            Your AI in Learning gap closed by 15% this month.
          </p>
          <button className="text-[11px] font-medium text-cream/70 hover:text-cream underline underline-offset-4 decoration-saffron/60">
            View recommendation →
          </button>
        </div>
      </div>
    </aside>
  );
}
