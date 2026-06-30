import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  return (
    <main className="container flex min-h-screen items-center justify-center py-10">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Sign in to Gully Trader</CardTitle>
          <CardDescription>Email/password and Google OAuth are both part of the MVP auth plan.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <form className="space-y-4">
            <label className="space-y-2">
              <span className="text-sm font-medium">Email</span>
              <Input placeholder="trader@example.com" type="email" />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium">Password</span>
              <Input placeholder="••••••••" type="password" />
            </label>
            <Button className="w-full" type="button">
              Continue with email
            </Button>
          </form>

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            Or
            <span className="h-px flex-1 bg-border" />
          </div>

          <Button className="w-full" type="button" variant="outline">
            Continue with Google
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Want to preview the shell first?{" "}
            <Link className="font-medium text-primary" href="/dashboard">
              Open the app
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}

