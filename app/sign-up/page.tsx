"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { createClient } from "../../lib/supabase/client";

const passwordChecks = [
  {
    label: "At least 8 characters",
    test: (value: string) => value.length >= 8,
  },
  {
    label: "Includes a number",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "Includes a symbol",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
];

export default function SignUpPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const isEmailValid = email.length > 0 && /\S+@\S+\.\S+/.test(email);
  const emailHasError = email.length > 0 && !isEmailValid;
  const passwordScore = password.length === 0
    ? 0
    : passwordChecks.filter((check) => check.test(password)).length / passwordChecks.length;
  const strengthLabel =
    passwordScore === 0
      ? "Start typing"
      : passwordScore < 0.5
        ? "Weak"
        : passwordScore < 1
          ? "Strong"
          : "Excellent";
  const strengthColor =
    passwordScore === 0
      ? "from-slate-600 to-slate-500"
      : passwordScore < 0.5
        ? "from-rose-500 to-orange-400"
        : passwordScore < 1
          ? "from-cyan-500 to-blue-500"
          : "from-emerald-500 to-cyan-500";
  const isSuccessMessage =
    message.includes("✅") || message.toLowerCase().includes("success");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("✅ Account created successfully!");
      setTimeout(() => {
        router.push("/sign-in");
      }, 1500);
    }

    setLoading(false);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.35),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.25),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#111827_35%,_#312e81_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-16 top-10 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-500/25 blur-3xl"
          animate={{ x: [0, -24, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-5rem] left-1/3 h-96 w-96 rounded-full bg-fuchsia-500/25 blur-3xl"
          animate={{ x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950/55 shadow-[0_0_120px_rgba(59,130,246,0.25)] backdrop-blur-2xl"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative hidden overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-10 lg:flex lg:flex-col lg:justify-between">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_30%)]" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-300 backdrop-blur">
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  Premium onboarding
                </div>
                <div className="mt-10 max-w-md">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                    Secure launchpad
                  </p>
                  <h2 className="mt-4 text-4xl font-semibold text-white leading-tight">
                    Elevate your workflow from day one.
                  </h2>
                  <p className="mt-4 text-lg leading-8 text-slate-300">
                    Join a beautifully crafted experience designed for modern teams who value speed, clarity, and protection.
                  </p>
                </div>
              </div>

              <div className="relative z-10 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/70 to-fuchsia-500/70 shadow-lg shadow-cyan-500/20">
                    <ShieldCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Protected by enterprise-grade security</p>
                    <p className="text-sm text-slate-300">Fast sign-up with reliable authentication.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="mx-auto max-w-md">
                <div className="flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-300 backdrop-blur lg:justify-start">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-fuchsia-500 shadow-lg shadow-cyan-500/20">
                    <UserPlus className="h-5 w-5 text-white" />
                  </div>
                  NovaFlow Studio
                </div>

                <div className="mt-8 flex flex-col items-center lg:items-start">
                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-fuchsia-500/20 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
                    <Sparkles className="h-10 w-10 text-cyan-200" />
                  </div>
                  <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
                    Create Your Account
                  </h1>
                  <p className="mt-3 text-center text-sm leading-7 text-slate-300 sm:text-base lg:text-left">
                    Build your workspace with a seamless sign-up experience designed for modern SaaS teams.
                  </p>
                </div>

                <form onSubmit={handleSignUp} className="mt-8 space-y-5">
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <label
                      className={`pointer-events-none absolute left-11 transition-all ${
                        emailFocused || email.length > 0
                          ? "-top-2 text-[0.7rem] text-cyan-300"
                          : "top-1/2 -translate-y-1/2 text-sm text-slate-400"
                      }`}
                    >
                      Work email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      required
                      className={`w-full rounded-2xl border bg-slate-900/80 py-4 pl-12 pr-4 text-sm text-white shadow-inner outline-none transition-all ${
                        emailHasError
                          ? "border-rose-400/70 shadow-[0_0_0_4px_rgba(251,113,133,0.16)]"
                          : "border-white/10 focus:border-cyan-400/60 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.16)]"
                      }`}
                      placeholder=""
                    />
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      {email.length > 0 && (
                        <span className={isEmailValid ? "text-emerald-300" : "text-rose-300"}>
                          {isEmailValid ? "Looks great" : "Please enter a valid email"}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <label
                      className={`pointer-events-none absolute left-11 transition-all ${
                        passwordFocused || password.length > 0
                          ? "-top-2 text-[0.7rem] text-cyan-300"
                          : "top-1/2 -translate-y-1/2 text-sm text-slate-400"
                      }`}
                    >
                      Password
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setPasswordFocused(true)}
                      onBlur={() => setPasswordFocused(false)}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 py-4 pl-12 pr-12 text-sm text-white shadow-inner outline-none transition-all focus:border-cyan-400/60 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.16)]"
                      placeholder=""
                    />
                    <button
                      type="button"
                      className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                      onClick={() => setShowPassword((value) => !value)}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Password strength</span>
                      <span className={passwordScore === 0 ? "text-slate-400" : passwordScore < 1 ? "text-cyan-300" : "text-emerald-300"}>
                        {strengthLabel}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800/80">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${strengthColor}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${passwordScore * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <ul className="space-y-2 text-sm text-slate-400">
                      {passwordChecks.map((check) => {
                        const passed = check.test(password);
                        return (
                          <li key={check.label} className={`flex items-center gap-2 ${passed ? "text-emerald-300" : "text-slate-400"}`}>
                            <div className={`flex h-5 w-5 items-center justify-center rounded-full ${passed ? "bg-emerald-500/20" : "bg-slate-800"}`}>
                              {passed ? <Check className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />}
                            </div>
                            {check.label}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-4 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(56,189,248,0.24)] transition-all disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                        />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5" />
                        Create account
                      </>
                    )}
                  </motion.button>

                  <AnimatePresence mode="wait">
                    {message && (
                      <motion.div
                        key={message}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className={`rounded-2xl border px-4 py-3 text-sm ${
                          isSuccessMessage
                            ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                            : "border-rose-400/40 bg-rose-500/10 text-rose-200"
                        }`}
                      >
                        {message}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>

                <p className="mt-8 text-center text-sm text-slate-300">
                  Already have an account?
                  <Link href="/sign-in" className="ml-2 font-semibold text-cyan-300 transition hover:text-white">
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}