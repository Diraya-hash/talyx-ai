"use client";

import { Bell, Search, ChevronDown } from "lucide-react";
import { currentUser } from "@/lib/mock-data";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-cream/75 border-b border-ink/10">
      <div className="flex items-center gap-4 px-6 lg:px-10 h-16">
        {/* Title block */}
        <div className="min-w-0">
          <h1 className="font-display text-[19px] leading-none tracking-tight text-ink truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink/50 font-medium truncate">
              {subtitle}
            </p>
          )}
        </div>

        {/* Search */}
        <div className="ml-auto hidden md:flex items-center gap-2 rounded-lg border border-ink/10 bg-cream px-3 py-1.5 w-72 focus-within:border-ink/30 transition-colors">
          <Search className="h-4 w-4 text-ink/40" strokeWidth={1.75} />
          <input
            type="text"
            placeholder="Search competencies, goals…"
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink/40 outline-none"
          />
          <kbd className="hidden lg:inline-block text-[10px] font-mono text-ink/40 border border-ink/10 rounded px-1.5 py-0.5">
            ⌘K
          </kbd>
        </div>

        {/* Notifications */}
        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink/10 hover:border-ink/20 hover:bg-ink/5 transition-colors">
          <Bell className="h-4 w-4 text-ink/70" strokeWidth={1.75} />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-saffron" />
        </button>

        {/* User */}
        <button className="flex items-center gap-2.5 pl-2 pr-2.5 py-1.5 rounded-lg hover:bg-ink/5 transition-colors">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage-400 text-cream font-display text-[13px] font-semibold">
            {currentUser.initials}
          </span>
          <div className="hidden sm:block text-left leading-tight">
            <div className="text-[13px] font-medium text-ink tracking-tight">
              {currentUser.name.split(" ")[0]}
            </div>
            <div className="text-[10px] text-ink/50 truncate max-w-[140px]">
              {currentUser.department}
            </div>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-ink/40" strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
