import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar title={title} subtitle={subtitle} />
        <main className="px-6 lg:px-10 py-8 lg:py-10 max-w-[1400px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
