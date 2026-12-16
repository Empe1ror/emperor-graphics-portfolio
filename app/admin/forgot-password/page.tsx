"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });

    setLoading(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setMessage("If an account exists for that email, a password recovery link will be sent. Check your inbox and spam folder.");
  }

  return (
    <main className="min-h-screen bg-[#05010b] text-white grid place-items-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 space-y-5">
        <p className="text-xs tracking-[.3em] text-violet-300">EMPEROR GRAPHICS</p>
        <h1 className="text-3xl font-semibold">Forgot password?</h1>
        <p className="text-sm text-white/60">Enter the email address connected to your admin account. We’ll send you a secure recovery link.</p>
        <label className="block text-sm">Admin email
          <input name="email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" />
        </label>
        {message && <p role="status" className="text-sm text-emerald-300">{message}</p>}
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        <button disabled={loading} className="w-full rounded-full bg-violet-600 p-3 disabled:opacity-50">{loading ? "Sending…" : "Send recovery link"}</button>
        <Link href="/admin/login" className="block text-sm text-violet-300">← Back to admin sign in</Link>
      </form>
    </main>
  );
}
