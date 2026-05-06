import {
  Award,
  ClipboardCheck,
  PlayCircle,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { activityFeed, type ActivityItem } from "@/lib/mock-data";

const iconMap = {
  lna_completed: ClipboardCheck,
  goal_started: PlayCircle,
  goal_completed: CheckCircle2,
  idp_updated: RefreshCw,
  milestone: Award,
};

const accentMap = {
  lna_completed: "text-sage-400 bg-sage-100",
  goal_started: "text-ink/70 bg-ink/5",
  goal_completed: "text-sage-500 bg-sage-100",
  idp_updated: "text-ink/70 bg-ink/5",
  milestone: "text-saffron bg-saffron-50",
};

export function ActivityFeed() {
  return (
    <ul className="space-y-1">
      {activityFeed.map((item, i) => {
        const Icon = iconMap[item.type as keyof typeof iconMap];
        const accent = accentMap[item.type as keyof typeof accentMap];
        return (
          <li
            key={item.id}
            className="flex items-start gap-3 py-2.5 border-b border-ink/5 last:border-0 animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${accent}`}>
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-ink/90 leading-snug">{item.title}</p>
              <p className="text-[11px] text-ink/40 mt-0.5">{item.timestamp}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
