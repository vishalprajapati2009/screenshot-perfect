import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: import("react").ReactNode }) => children,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { signInWithPassword: vi.fn() } },
}));

import { SignIn } from "@/components/admin/sign-in";
import { supabase } from "@/integrations/supabase/client";

describe("administrator sign-in", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("submits email and password and reports a failed sign-in", async () => {
    const signInWithPassword = vi.mocked(supabase.auth.signInWithPassword);
    signInWithPassword.mockRejectedValueOnce(new Error("Network error"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const onSignedIn = vi.fn();

    render(<SignIn onSignedIn={onSignedIn} />);
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "admin@example.com" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "secret-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(signInWithPassword).toHaveBeenCalledWith({
        email: "admin@example.com",
        password: "secret-password",
      });
      expect(screen.getByRole("alert")).toHaveTextContent("Sign-in failed.");
    });
    expect(onSignedIn).not.toHaveBeenCalled();
  });
});
