import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable";

function Panel({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink p-5">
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

  const signIn = async () => {
    setBusy(true);
    setFailed(false);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/admin`,
      extraParams: { prompt: "select_account" },
    });
    if (result.redirected) return;
    setBusy(false);
    if (result.error) setFailed(true);
    else onSignedIn();
  };

  return (
    <Panel>
      <h1 className="mt-10 text-2xl font-semibold">Administrator sign in</h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Use the Google account authorised to manage the product catalogue.
      </p>
      {/* Colours below are fixed by Google's sign-in branding rules (dark theme). */}
      <Button
        className="mt-8 h-11 w-full gap-2.5 border border-[#8E918F] bg-[#131314] px-3 text-sm font-medium text-[#E3E3E3] hover:bg-[#1f1f20]"
        disabled={busy}
        onClick={() => void signIn()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="!size-[18px]">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
          />
        </svg>
        Sign in with Google
      </Button>
      {failed && (
        <p role="alert" className="mt-4 text-sm">
          Sign-in didn’t finish. Please try again.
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
