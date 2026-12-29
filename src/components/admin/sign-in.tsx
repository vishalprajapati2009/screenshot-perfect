import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";

import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

function Panel({ children }: { children: ReactNode }) {
  return (
    <main className="site-route-transition flex min-h-screen items-center justify-center bg-ink p-5">
      <div className="w-full max-w-md border border-border bg-card p-8 md:p-12">
        <Link to="/" aria-label="Krupal Engineering, home" className="inline-block">
          <Logo />
        </Link>
        {children}
      </div>
    </main>
  );
}

export function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setFailed(false);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setFailed(true);
        return;
      }
      onSignedIn();
    } catch (error) {
      console.error("Administrator sign-in failed.", error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel>
      <h1 className="mt-10 text-2xl font-semibold">Administrator sign in</h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Sign in with your authorised administrator email and password.
      </p>
      <form className="mt-8 space-y-5" onSubmit={(event) => void signIn(event)}>
        <div className="space-y-2">
          <label htmlFor="admin-email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={busy}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="admin-password" className="text-sm font-medium">
            Password
          </label>
          <Input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={busy}
          />
        </div>
        <Button type="submit" className="h-11 w-full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      {failed && (
        <p role="alert" className="mt-4 text-sm">
          Sign-in failed. Check your email and password, then try again.
        </p>
      )}
    </Panel>
  );
}

export function AccessDenied({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  return (
    <Panel>
      <h1 className="mt-10 text-2xl font-semibold">This account isn’t authorised</h1>
      <p className="mt-3 leading-relaxed break-words text-muted-foreground">
        {email} can’t manage the product catalogue. Sign out and use the authorised account.
      </p>
      <Button size="lg" className="mt-8" onClick={onSignOut}>
        Sign out
      </Button>
    </Panel>
  );
}
