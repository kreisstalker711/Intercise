"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export function DashboardNavbar() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      await logout();
      router.replace("/login");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="mb-8 rounded-[28px] border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-400 text-lg font-bold text-slate-950">
            I
          </div>
          <div>
            <p className="text-lg font-semibold tracking-wide text-white">
              Intercise
            </p>
            <p className="text-xs text-slate-400">
              Wellness dashboard for focused work
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2 text-sm text-slate-300">
          {["Dashboard", "Reminders", "Exercises", "Progress", "Settings"].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
              >
                {item}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="max-w-[220px] truncate rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            {user?.email ?? "Profile"}
          </div>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:opacity-60"
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
}
