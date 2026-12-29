import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, Outlet, useRouter, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import { AccessDenied, SignIn } from "@/components/admin/sign-in";
import { Logo } from "@/components/site/logo";
import { LoadError } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getAdminAccess } from "@/lib/admin";

// The session lives in the browser, so this area renders there. Every read and write
// is enforced again by the database access rules.
export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Administrator | Krupal Engineering" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  beforeLoad: async () => ({ access: await getAdminAccess() }),
  pendingComponent: () => (
    <p role="status" className="p-10 text-muted-foreground">
      Checking access…
    </p>
  ),
  errorComponent: LoadError,
  component: AdminLayout,
});

function AdminLayout() {
  const { access } = Route.useRouteContext();
  const router = useRouter();
  const queryClient = useQueryClient();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") queryClient.removeQueries({ queryKey: ["admin"] });
      // Deferred: the auth client holds its lock while this callback runs.
      if (event === "SIGNED_OUT" || (event === "SIGNED_IN" && access.status === "signed-out")) {
        setTimeout(() => void router.invalidate(), 0);
      }
    });
    return () => data.subscription.unsubscribe();
  }, [access.status, queryClient, router]);

  const signOut = () => void supabase.auth.signOut();

  if (access.status === "signed-out") return <SignIn onSignedIn={() => void router.invalidate()} />;
  if (access.status === "denied") return <AccessDenied email={access.email} onSignOut={signOut} />;

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-ink">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
          <Link to="/" aria-label="View website">
            <Logo />
          </Link>
          <nav aria-label="Administrator" className="flex items-center gap-1 text-sm font-medium">
            {(
              [
                ["/admin", "Products"],
                ["/admin/categories", "Categories"],
              ] as const
            ).map(([to, label]) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: true }}
                className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-foreground"
              >
                {label}
              </Link>
            ))}
            <Button variant="ghost" className="text-muted-foreground" onClick={signOut}>
              Sign out
            </Button>
          </nav>
        </div>
      </header>
      <main key={pathname} className="site-route-transition shell py-10 md:py-14">
        <Outlet />
      </main>
    </div>
  );
}
