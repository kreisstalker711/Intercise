import type { ReactNode } from "react";

export function AuthShell({
  title,
  subtitle,
  footer,
  children
}: {
  title: string;
  subtitle: string;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_24%),linear-gradient(180deg,#08111f_0%,#050b14_50%,#040912_100%)] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">
        <div className="w-full rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl sm:p-8">
          <div className="mb-8 space-y-3 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-300 text-xl font-bold text-slate-950">
              I
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/70">
                Intercise
              </p>
              <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
              <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p>
            </div>
          </div>

          {children}

          <div className="mt-6 text-center text-sm text-slate-400">{footer}</div>
        </div>
      </div>
    </main>
  );
}
