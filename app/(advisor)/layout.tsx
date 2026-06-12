import { AppSidebar } from "@/components/AppSidebar";

export default function AdvisorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <main className="flex-1 lg:ml-60 min-w-0">
        {children}
      </main>
    </div>
  );
}
