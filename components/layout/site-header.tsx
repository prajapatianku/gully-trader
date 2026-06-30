import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/40 bg-background/80 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-4">
        <Link className="flex items-center gap-3" href="/">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-sm font-black uppercase tracking-[0.2em] text-primary-foreground">
            GT
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Gully Trader</p>
            <p className="text-xs text-muted-foreground">Free journal for Indian traders</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link className="text-sm text-muted-foreground transition hover:text-foreground" href="#features">
            Features
          </Link>
          <Link className="text-sm text-muted-foreground transition hover:text-foreground" href="#modules">
            Modules
          </Link>
          <Link className="text-sm text-muted-foreground transition hover:text-foreground" href="#mvp">
            MVP Scope
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link className={buttonVariants({ variant: "ghost" })} href="/sign-in">
            Sign in
          </Link>
          <Link className={buttonVariants()} href="/dashboard">
            Open app
          </Link>
        </div>
      </div>
    </header>
  );
}
