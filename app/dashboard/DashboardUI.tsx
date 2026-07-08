"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  ChevronRight,
  Clock3,
  CreditCard,
  LayoutDashboard,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import SignOutButton from "../components/SignOutButton";

type DashboardUser = {
  email?: string | null;
};

export default function DashboardUI({ user }: { user: DashboardUser }) {
  const email = user.email ?? "unknown@example.com";
  const firstLetter = email.charAt(0).toUpperCase() || "U";
  const initials = useMemo(() => {
    const parts = email.split("@")[0].split(/[._-]/).filter(Boolean);
    return parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase() : firstLetter;
  }, [email, firstLetter]);

  const [stats, setStats] = useState({ projects: 0, uptime: 0, tasks: 0 });

  useEffect(() => {
    const targetStats = { projects: 24, uptime: 99, tasks: 18 };
    const duration = 800;
    const stepTime = 20;
    const steps = duration / stepTime;
    let step = 0;

    const timer = window.setInterval(() => {
      step += 1;
      const progress = step / steps;
      setStats({
        projects: Math.round(targetStats.projects * progress),
        uptime: Math.round(targetStats.uptime * progress),
        tasks: Math.round(targetStats.tasks * progress),
      });
      if (step >= steps) {
        window.clearInterval(timer);
        setStats(targetStats);
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, []);

  const quickActions = [
    { title: "Invite team", description: "Add collaborators and share access", icon: Sparkles },
    { title: "Review security", description: "Inspect active devices and sessions", icon: ShieldCheck },
    { title: "Open analytics", description: "Track growth and engagement", icon: TrendingUp },
  ];

  const activityItems = [
    { title: "New login detected", detail: "Signed in from a new secure device", time: "2m ago" },
    { title: "Weekly report generated", detail: "Performance snapshot ready to review", time: "35m ago" },
    { title: "API key rotated", detail: "Access tokens refreshed successfully", time: "1h ago" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.25),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.2),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#111827_35%,_#312e81_100%)] px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-[-4rem] top-10 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl"
          animate={{ x: [0, 28, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"
          animate={{ x: [0, -24, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[1.75rem] border border-white/15 bg-slate-950/55 px-5 py-4 shadow-[0_0_70px_rgba(59,130,246,0.2)] backdrop-blur-2xl sm:px-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-fuchsia-500 shadow-lg shadow-cyan-500/20">
                <LayoutDashboard className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">NovaFlow</p>
                <p className="text-sm text-slate-400">Operations Center</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
                <ShieldCheck className="h-4 w-4" />
                Authenticated
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-300">
                <Bell className="h-4 w-4" />
                3 updates
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-300">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/80 to-fuchsia-500/80 text-xs font-semibold text-white">
                  {initials}
                </div>
                {email}
              </div>
            </div>
          </div>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]"
        >
          <div className="rounded-[1.75rem] border border-white/15 bg-slate-950/55 p-6 shadow-[0_0_70px_rgba(59,130,246,0.18)] backdrop-blur-2xl sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                  <Sparkles className="h-4 w-4" />
                  Premium workspace ready
                </div>
                <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Welcome back, {firstLetter}.
                </h1>
                <p className="mt-3 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  Your authenticated session is active and your workspace is performing beautifully.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-fuchsia-500 text-xl font-semibold text-white">
                  {firstLetter}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Signed in as</p>
                  <p className="text-sm text-slate-300">{email}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-slate-400">Session status</p>
                <p className="mt-2 text-xl font-semibold text-white">Active</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-slate-400">Auth status</p>
                <p className="mt-2 text-xl font-semibold text-white">Verified</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-slate-400">Plan</p>
                <p className="mt-2 text-xl font-semibold text-white">Growth</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[1.75rem] border border-white/15 bg-gradient-to-br from-cyan-500/15 via-slate-950/70 to-fuchsia-500/15 p-6 shadow-[0_0_70px_rgba(59,130,246,0.16)] backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Profile</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Your workspace</h2>
              </div>
              <div className="rounded-full border border-white/10 bg-white/10 p-2 text-cyan-200">
                <CreditCard className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 text-lg font-semibold text-white">
                  {firstLetter}
                </div>
                <div>
                  <p className="font-semibold text-white">{email}</p>
                  <p className="text-sm text-slate-400">Account owner</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-3 text-sm text-emerald-200">
                <span>Secure connection</span>
                <span className="font-medium">Healthy</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-slate-400">Manage account</span>
              <SignOutButton />
            </div>
          </motion.div>
        </motion.section>

        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: "Active projects", value: stats.projects, suffix: "+" },
                { label: "Uptime", value: stats.uptime, suffix: "%" },
                { label: "Open tasks", value: stats.tasks, suffix: "" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + index * 0.06 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="rounded-[1.5rem] border border-white/15 bg-slate-950/55 p-5 shadow-[0_0_60px_rgba(59,130,246,0.16)] backdrop-blur-2xl"
                >
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">
                    {item.value}
                    {item.suffix}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-[1.75rem] border border-white/15 bg-slate-950/55 p-6 shadow-[0_0_70px_rgba(59,130,246,0.16)] backdrop-blur-2xl sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Quick Actions</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">Move fast with confidence</h3>
                </div>
                <button className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/20">
                  View all
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <motion.div
                      key={action.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.16 + index * 0.06 }}
                      whileHover={{ y: -4, scale: 1.01 }}
                      className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/80 to-fuchsia-500/80 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 font-semibold text-white">{action.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{action.description}</p>
                      <button className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-white">
                        Open <ChevronRight className="h-4 w-4" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="rounded-[1.75rem] border border-white/15 bg-slate-950/55 p-6 shadow-[0_0_70px_rgba(59,130,246,0.16)] backdrop-blur-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/80 to-fuchsia-500/80 text-white">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Security</p>
                  <h3 className="text-lg font-semibold text-white">Protected and monitored</h3>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  { label: "Multi-factor auth", value: "Enabled" },
                  { label: "Last review", value: "12 mins ago" },
                  { label: "Threat level", value: "Low" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-sm">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="font-medium text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="rounded-[1.75rem] border border-white/15 bg-slate-950/55 p-6 shadow-[0_0_70px_rgba(59,130,246,0.16)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Activity</p>
                  <h3 className="text-lg font-semibold text-white">Recent events</h3>
                </div>
                <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                  Live
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {activityItems.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-white">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Clock3 className="h-4 w-4" />
                        {item.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
