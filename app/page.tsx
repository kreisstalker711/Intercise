"use client";

import type { ReactNode } from "react";
import { AuthGuard } from "../src/components/auth/auth-guard";
import { DashboardNavbar } from "../src/components/dashboard/navbar";

const overviewCards = [
  {
    title: "Next Break In",
    value: "18 min",
    note: "Desk reset scheduled soon"
  },
  {
    title: "Water Reminder",
    value: "Due in 25 min",
    note: "Stay ahead of afternoon fatigue"
  },
  {
    title: "Eye Exercise",
    value: "2/5 completed",
    note: "Two short relief sessions done"
  },
  {
    title: "Work Session",
    value: "1h 40m",
    note: "Steady deep-focus block"
  }
];

const quickActions = [
  {
    title: "Roll Eyes",
    description: "A fast anti-strain reset for your screen focus muscles.",
    cta: "Start"
  },
  {
    title: "Drink Water",
    description: "Hydrate now to keep energy and concentration steady.",
    cta: "Mark Done"
  },
  {
    title: "Neck Stretch",
    description: "Release upper-neck tension from laptop posture.",
    cta: "Start"
  },
  {
    title: "Shoulder Roll",
    description: "Open the chest and reset rounded shoulders.",
    cta: "Start"
  },
  {
    title: "Wrist Relief",
    description: "Ease keyboard strain with a quick wrist reset.",
    cta: "Start"
  },
  {
    title: "Stand Up",
    description: "Refresh circulation and lower sitting fatigue.",
    cta: "Mark Done"
  }
];

const progressItems = [
  { title: "Breaks Taken", value: "4 / 6", progress: 67 },
  { title: "Water Goals", value: "5 / 8", progress: 63 },
  { title: "Eye Care Sessions", value: "2 / 5", progress: 40 },
  { title: "Stretch Sessions", value: "3 / 4", progress: 75 }
];

const reminders = [
  { time: "10:30 AM", label: "Drink Water", detail: "250 ml hydration check" },
  { time: "11:00 AM", label: "Eye Roll Exercise", detail: "20-second eye relief" },
  { time: "11:30 AM", label: "Stand and Stretch", detail: "Full-body reset" },
  { time: "12:00 PM", label: "Hydration Check", detail: "Refill and re-center" }
];

function Card({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function DashboardContent() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_22%),linear-gradient(180deg,#08111f_0%,#050b14_50%,#040912_100%)] px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <DashboardNavbar />

        <div className="space-y-6">
          <Card className="relative overflow-hidden px-6 py-7 md:px-8 md:py-8">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl" />

            <div className="relative grid gap-8 xl:grid-cols-[1.4fr_0.8fr]">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-100/80">
                  Daily wellness companion
                </div>

                <div className="space-y-3">
                  <h1 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
                    Stay healthy while you work
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                    Build a calmer workday with eye care, hydration reminders,
                    and quick movement resets for long laptop sessions.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button className="rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
                    Start Session
                  </button>
                  <button className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                    Configure Break Plan
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                {[
                  { label: "Hydration Goal", value: "63%" },
                  { label: "Focus Quality", value: "High" },
                  { label: "Recovery Rhythm", value: "On Track" }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[24px] border border-white/10 bg-black/20 p-4"
                  >
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {overviewCards.map((card) => (
              <Card key={card.title} className="rounded-[24px] p-5">
                <p className="text-sm text-slate-400">{card.title}</p>
                <p className="mt-3 text-2xl font-semibold">{card.value}</p>
                <p className="mt-4 text-sm leading-6 text-slate-300">{card.note}</p>
              </Card>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.45fr_0.8fr]">
            <div className="space-y-6">
              <Card className="relative overflow-hidden p-6 md:p-7">
                <div className="absolute -right-6 top-8 h-28 w-28 rounded-full bg-cyan-400/10 blur-2xl" />
                <div className="space-y-8">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-3">
                      <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
                        Focused Work
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                          Main focus timer
                        </p>
                        <h2 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
                          01:40:12
                        </h2>
                      </div>
                    </div>

                    <div className="max-w-sm rounded-[24px] border border-white/10 bg-black/20 p-4">
                      <p className="text-sm font-medium text-cyan-100">
                        Upcoming reminder
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Next reminder: Drink water and stretch shoulders in 18
                        minutes.
                      </p>
                    </div>
                  </div>

                  <p className="max-w-2xl text-sm leading-7 text-slate-300">
                    Current block is tuned for deep work with mindful reset
                    prompts between focus sessions.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {["Start", "Pause", "Reset"].map((action, index) => (
                      <button
                        key={action}
                        className={
                          index === 0
                            ? "rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                            : index === 1
                              ? "rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
                              : "rounded-full border border-transparent bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/10 hover:bg-slate-800/60"
                        }
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>

              <section className="space-y-5">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
                    Wellness actions
                  </p>
                  <h2 className="text-xl font-semibold md:text-2xl">
                    Quick resets for your workday
                  </h2>
                  <p className="max-w-2xl text-sm leading-6 text-slate-300">
                    Small physical resets keep long work sessions comfortable
                    and sustainable.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {quickActions.map((action) => (
                    <Card
                      key={action.title}
                      className="flex h-full flex-col justify-between rounded-[24px] p-5"
                    >
                      <div className="space-y-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                          +
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-lg font-semibold">{action.title}</h3>
                          <p className="text-sm leading-6 text-slate-300">
                            {action.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <button className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium transition hover:bg-white/10">
                          {action.cta}
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="space-y-5">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
                    Daily progress
                  </p>
                  <h2 className="text-xl font-semibold md:text-2xl">
                    A simple view of today&apos;s recovery goals
                  </h2>
                  <p className="max-w-2xl text-sm leading-6 text-slate-300">
                    Track your break rhythm, hydration, eye care, and movement
                    at a glance.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {progressItems.map((item) => (
                    <Card key={item.title} className="rounded-[24px] p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm text-slate-400">{item.title}</p>
                          <p className="mt-2 text-2xl font-semibold">
                            {item.value}
                          </p>
                        </div>
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-black/20">
                          <span className="text-sm font-semibold">
                            {item.progress}%
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 space-y-3">
                        <ProgressBar value={item.progress} />
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <Card className="rounded-[28px] p-5">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
                      Upcoming
                    </p>
                    <h2 className="text-xl font-semibold md:text-2xl">
                      Reminder queue
                    </h2>
                    <p className="text-sm leading-6 text-slate-300">
                      Your next wellness prompts lined up for the work stretch
                      ahead.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {reminders.map((item) => (
                      <div
                        key={`${item.time}-${item.label}`}
                        className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium">{item.label}</p>
                            <p className="mt-2 text-sm text-slate-400">
                              {item.detail}
                            </p>
                          </div>
                          <p className="text-xs uppercase tracking-[0.22em] text-cyan-100/70">
                            {item.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="rounded-[28px] p-6">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.22em] text-amber-100/70">
                    Health Tip
                  </p>
                  <p className="text-base leading-7 text-white/90">
                    Looking away from your screen for 20 seconds every 20
                    minutes can reduce eye strain and help your focus feel
                    sharper.
                  </p>
                </div>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
