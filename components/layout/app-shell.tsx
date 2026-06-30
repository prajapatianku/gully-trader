import Link from "next/link";
import { sidebarLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent">
      <div className="container grid gap-6 py-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="grain-panel rounded-[32px] border border-white/70 p-5 shadow-panel">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Workspace</p>
            <h1 className="mt-2 text-2xl font-semibold">Gully Trader</h1>
            <p className="mt-1 text-sm text-muted-foreground">A fast MVP shell for journaling, risk, and review.</p>
          </div>

          <nav className="space-y-2">
            {sidebarLinks.map((item) => (
              <Link
                className={cn(
                  "block rounded-2xl border border-transparent px-4 py-3 transition hover:border-primary/10 hover:bg-primary/5"
                )}
                href={item.href}
                key={item.href}
              >
                <p className="font-medium">{item.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}

