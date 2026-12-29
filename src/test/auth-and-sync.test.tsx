import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider, buildAppUrl, sanitizeRedirect } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import LoginPage from "@/pages/LoginPage";
import { normalizeWorkoutDays } from "@/lib/workout-days-api";

const mockAuth = vi.hoisted(() => ({
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  signInWithPassword: vi.fn(),
  resend: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: mockAuth,
  },
}));

beforeEach(() => {
  window.scrollTo = vi.fn();
  mockAuth.getSession.mockResolvedValue({ data: { session: null } });
  mockAuth.onAuthStateChange.mockReturnValue({
    data: { subscription: { unsubscribe: vi.fn() } },
  });
  mockAuth.signInWithPassword.mockReset();
  mockAuth.resend.mockReset();
  mockAuth.signOut.mockReset();
});

afterEach(() => {
  cleanup();
});

describe("sanitizeRedirect", () => {
  it("allows safe internal paths", () => {
    expect(sanitizeRedirect("/tracker")).toBe("/tracker");
    expect(sanitizeRedirect("/account?tab=upcoming")).toBe("/account?tab=upcoming");
  });

  it("falls back for external or malformed targets", () => {
    expect(sanitizeRedirect("https://evil.example")).toBe("/account");
    expect(sanitizeRedirect("//evil.example")).toBe("/account");
    expect(sanitizeRedirect("/\\evil.example")).toBe("/account");
    expect(sanitizeRedirect("", "/home")).toBe("/home");
    expect(sanitizeRedirect(null)).toBe("/account");
  });
});

describe("buildAppUrl", () => {
  it("builds root and subpath URLs cleanly", () => {
    expect(buildAppUrl("/auth/callback", "http://localhost:8080", "/")).toBe(
      "http://localhost:8080/auth/callback",
    );
    expect(
      buildAppUrl("/auth/callback?next=%2Ftracker", "https://zhannach.github.io", "/becoming-you-web/"),
    ).toBe("https://zhannach.github.io/becoming-you-web/auth/callback?next=%2Ftracker");
  });
});

describe("normalizeWorkoutDays", () => {
  it("deduplicates, filters invalid dates, and sorts chronologically", () => {
    expect(normalizeWorkoutDays(["2026-11-03", "invalid", "2026-11-01", "2026-11-03", 42])).toEqual([
      "2026-11-01",
      "2026-11-03",
    ]);
    expect(normalizeWorkoutDays(null)).toEqual([]);
  });
});

describe("ProtectedRoute", () => {
  it("redirects signed-out visitors to /login", async () => {
    render(
      <MemoryRouter initialEntries={["/account"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login screen</div>} />
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <div>Secret account</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(await screen.findByText("Login screen")).toBeInTheDocument();
    expect(screen.queryByText("Secret account")).not.toBeInTheDocument();
  });

  it("renders protected content when signed in", async () => {
    mockAuth.getSession.mockResolvedValue({
      data: {
        session: {
          user: { id: "user-1", email: "mother@example.com", user_metadata: {} },
        },
      },
    });

    render(
      <MemoryRouter initialEntries={["/account"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login screen</div>} />
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <div>Secret account</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(await screen.findByText("Secret account")).toBeInTheDocument();
  });
});

describe("LoginPage email confirmation handling", () => {
  it("offers to resend the verification email when email is not confirmed", async () => {
    mockAuth.signInWithPassword.mockResolvedValue({
      error: { message: "Email not confirmed" },
    });
    mockAuth.resend.mockResolvedValue({ error: null });

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("EMAIL"), { target: { value: "mama@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("PASSWORD"), { target: { value: "secret123" } });
    fireEvent.click(screen.getByRole("button", { name: /log in/i }));

    const resendBtn = await screen.findByRole("button", { name: /resend verification email/i });
    fireEvent.click(resendBtn);

    await waitFor(() => {
      expect(mockAuth.resend).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "signup",
          email: "mama@example.com",
        }),
      );
    });
  });
});
