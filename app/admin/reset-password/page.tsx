"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [ready, setReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      setHasSession(Boolean(data.session) && !sessionError);
      setReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active && session) {
        setHasSession(true);
        setReady(true);
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    await supabase.auth.signOut();
    setHasSession(false);
    setMessage("Your password has been updated. You can now sign in with your new password.");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <main className="min-h-screen bg-[#05010b] text-white grid place-items-center p-6">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 space-y-5">
        <p className="text-xs tracking-[.3em] text-violet-300">EMPEROR GRAPHICS</p>
        <h1 className="text-3xl font-semibold">Set a new password</h1>
        {!ready ? (
          <p className="text-sm text-white/60">Verifying your recovery link…</p>
        ) : message ? (
          <>
            <p role="status" className="text-sm text-emerald-300">{message}</p>
            <Link href="/admin/login" className="block w-full rounded-full bg-violet-600 p-3 text-center">Go to admin sign in</Link>
          </>
        ) : !hasSession ? (
          <>
            <p className="text-sm text-red-300">This recovery link is invalid, expired, or has already been used. Request a new password recovery email and open the newest link.</p>
            <Link href="/admin/forgot-password" className="block text-sm text-violet-300">Request another recovery link</Link>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-white/60">Choose a new password with at least 8 characters.</p>
            <label className="block text-sm">New password
              <input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" />
            </label>
            <label className="block text-sm">Confirm new password
              <input type="password" required minLength={8} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" />
            </label>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button disabled={loading} className="w-full rounded-full bg-violet-600 p-3 disabled:opacity-50">{loading ? "Updating…" : "Update password"}</button>
          </form>
        )}
      </section>
    </main>
  );
}
