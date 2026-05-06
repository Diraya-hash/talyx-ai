// Mock data layer for TALYX AI MVP
// Replace with real API calls in production

export type Proficiency = 1 | 2 | 3 | 4 | 5;

export type Competency = {
  id: string;
  name: string;
  category: "Leadership" | "Technical" | "Behavioral" | "Strategic";
  description: string;
  targetLevel: Proficiency;
  currentLevel?: Proficiency;
};

export type User = {
  name: string;
  role: string;
  department: string;
  initials: string;
  email: string;
};

export type DevelopmentGoal = {
  id: string;
  competencyId: string;
  competencyName: string;
  currentLevel: Proficiency;
  targetLevel: Proficiency;
  priority: "high" | "medium" | "low";
  method: {
    experiential: string; // 70%
    social: string; // 20%
    formal: string; // 10%
  };
  deadline: string;
  status: "not_started" | "in_progress" | "completed";
  progress: number; // 0–100
};

export type ActivityItem = {
  id: string;
  type: "lna_completed" | "goal_started" | "goal_completed" | "idp_updated" | "milestone";
  title: string;
  timestamp: string;
};

// ---- Mock user ----
export const currentUser: User = {
  name: "Ibrahim Alwetaid",
  role: "Senior Specialist, Education & Awareness",
  department: "Learning & Development",
  initials: "IA",
  email: "i.alwetaid@talyx.ai",
};

// ---- Competency library ----
export const competencyLibrary: Competency[] = [
  {
    id: "c1",
    name: "Strategic Workforce Planning",
    category: "Strategic",
    description: "Aligning talent capacity with long-term organizational objectives.",
    targetLevel: 4,
  },
  {
    id: "c2",
    name: "Learning Program Design",
    category: "Technical",
    description: "Applying ADDIE, 70:20:10, and Kirkpatrick to design effective programs.",
    targetLevel: 5,
  },
  {
    id: "c3",
    name: "Stakeholder Management",
    category: "Behavioral",
    description: "Building trust and influence across senior business stakeholders.",
    targetLevel: 4,
  },
  {
    id: "c4",
    name: "Data-Driven Decision Making",
    category: "Technical",
    description: "Using L&D analytics and ROI frameworks to guide investment.",
    targetLevel: 4,
  },
  {
    id: "c5",
    name: "Coaching & Mentoring",
    category: "Behavioral",
    description: "Applying GROW, OSKAR, and CLEAR models to develop others.",
    targetLevel: 4,
  },
  {
    id: "c6",
    name: "Change Leadership",
    category: "Leadership",
    description: "Driving adoption of new ways of working across teams.",
    targetLevel: 4,
  },
  {
    id: "c7",
    name: "AI in Learning",
    category: "Technical",
    description: "Integrating AI tools and personalization into learning ecosystems.",
    targetLevel: 4,
  },
  {
    id: "c8",
    name: "Vendor & Budget Management",
    category: "Strategic",
    description: "Sourcing, negotiating, and governing external learning partners.",
    targetLevel: 3,
  },
];

// ---- Active IDP (mock) ----
export const activeIDP: DevelopmentGoal[] = [
  {
    id: "g1",
    competencyId: "c4",
    competencyName: "Data-Driven Decision Making",
    currentLevel: 2,
    targetLevel: 4,
    priority: "high",
    method: {
      experiential: "Lead the L&D dashboard redesign for Q2 reporting.",
      social: "Bi-weekly mentoring with Head of People Analytics.",
      formal: "Complete CIPD module on people analytics fundamentals.",
    },
    deadline: "Aug 30, 2026",
    status: "in_progress",
    progress: 45,
  },
  {
    id: "g2",
    competencyId: "c7",
    competencyName: "AI in Learning",
    currentLevel: 3,
    targetLevel: 4,
    priority: "high",
    method: {
      experiential: "Pilot an AI-powered onboarding assistant for new hires.",
      social: "Join the regional L&D AI community of practice.",
      formal: "Anthropic Academy: Applied AI for HR practitioners.",
    },
    deadline: "Jul 15, 2026",
    status: "in_progress",
    progress: 60,
  },
  {
    id: "g3",
    competencyId: "c3",
    competencyName: "Stakeholder Management",
    currentLevel: 3,
    targetLevel: 4,
    priority: "medium",
    method: {
      experiential: "Co-lead the Vision 2030 capability roadmap with Strategy team.",
      social: "Shadow Director of HR in executive committee meetings.",
      formal: "Harvard ManageMentor — Influencing Without Authority.",
    },
    deadline: "Oct 10, 2026",
    status: "not_started",
    progress: 0,
  },
  {
    id: "g4",
    competencyId: "c5",
    competencyName: "Coaching & Mentoring",
    currentLevel: 3,
    targetLevel: 4,
    priority: "medium",
    method: {
      experiential: "Coach two early-career talents in the Graduate Programme.",
      social: "Peer coaching circle with three L&D colleagues.",
      formal: "ICF-aligned coaching foundations workshop.",
    },
    deadline: "Sep 20, 2026",
    status: "in_progress",
    progress: 25,
  },
];

// ---- Activity feed ----
export const activityFeed: ActivityItem[] = [
  {
    id: "a1",
    type: "milestone",
    title: "Reached 60% on AI in Learning goal",
    timestamp: "2 hours ago",
  },
  {
    id: "a2",
    type: "idp_updated",
    title: "Updated method for Stakeholder Management",
    timestamp: "Yesterday",
  },
  {
    id: "a3",
    type: "goal_started",
    title: "Started Coaching & Mentoring development goal",
    timestamp: "3 days ago",
  },
  {
    id: "a4",
    type: "lna_completed",
    title: "Completed Q2 Learning Needs Analysis",
    timestamp: "1 week ago",
  },
  {
    id: "a5",
    type: "goal_completed",
    title: "Completed Learning Program Design assessment",
    timestamp: "2 weeks ago",
  },
];

// ---- Dashboard metrics ----
export const dashboardMetrics = {
  activeGoals: 4,
  completedItems: 12,
  skillGaps: 6,
  overallProgress: 42,
};

// ---- Helpers ----
export function calculateGap(current: Proficiency, target: Proficiency): number {
  return Math.max(0, target - current);
}

export function gapPriority(gap: number): "high" | "medium" | "low" {
  if (gap >= 2) return "high";
  if (gap === 1) return "medium";
  return "low";
}

export const proficiencyLabels: Record<Proficiency, string> = {
  1: "Novice",
  2: "Developing",
  3: "Proficient",
  4: "Advanced",
  5: "Expert",
};
