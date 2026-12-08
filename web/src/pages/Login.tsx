import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { HeroArt } from "../components/Art";
import { ErrorBanner } from "../components/ErrorBanner";
import { Logo } from "../components/Logo";
import { MoonIcon, SpinnerIcon, SunIcon } from "../components/icons";

const HIGHLIGHTS = [
  "Browse multiple buckets from one place",
  "IRSA, Assume Role, or encrypted static keys",
  "Per-bucket write and delete permissions",
];

export default function Login() {
  const { user, login } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username, password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-paper-50 dark:bg-paper-950 lg:grid-cols-2">
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="fixed right-5 top-5 z-10 rounded-full border border-paper-200 bg-white/70 p-2 text-paper-500 backdrop-blur transition-colors hover:bg-paper-100 dark:border-paper-800 dark:bg-paper-900/70 dark:text-paper-400 dark:hover:bg-paper-800"
      >
        {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
      </button>

      {/* Brand panel (desktop only) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-paper-200 bg-[radial-gradient(40rem_30rem_at_20%_0%,theme(colors.ember.100),transparent)] p-12 dark:border-paper-800 dark:bg-[radial-gradient(40rem_30rem_at_20%_0%,theme(colors.ember.900/0.4),transparent)] lg:flex">
        <Logo size="md" />
        <div className="animate-fade-in">
          <HeroArt className="mx-auto w-full max-w-md" />
          <h2 className="mt-8 font-display text-3xl font-semibold leading-tight tracking-tight text-paper-900 dark:text-paper-50">
            Your S3 buckets,
            <br />
            one calm place.
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-paper-600 dark:text-paper-300">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ember-100 text-ember-600 dark:bg-ember-900/60 dark:text-ember-300">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-paper-400 dark:text-paper-500">Self-hosted · Role-based access · Audit logged</p>
      </aside>

      {/* Sign-in form */}
      <main className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm animate-fade-in">
          <div className="mb-8 lg:hidden">
            <Logo size="lg" />
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-paper-900 dark:text-paper-50">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-paper-500 dark:text-paper-400">
            Sign in with your username or email to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-paper-700 dark:text-paper-300">
                Username or email
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                autoComplete="username"
                className="input py-2.5"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-paper-700 dark:text-paper-300">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="input py-2.5"
              />
            </label>
            <ErrorBanner message={error} className="" />
            <button type="submit" disabled={submitting} className="btn-primary w-full py-2.5">
              {submitting && <SpinnerIcon className="h-4 w-4" />}
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
