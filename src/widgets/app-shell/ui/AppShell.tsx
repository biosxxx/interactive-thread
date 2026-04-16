import type { PropsWithChildren, ReactNode } from 'react';

type AppShellProps = PropsWithChildren<{
  eyebrow: string;
  title: string;
  subtitle: string;
  toolbar: ReactNode;
}>;

export const AppShell = ({ eyebrow, title, subtitle, toolbar, children }: AppShellProps) => (
  <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-[1600px]">
      <header className="metal-rule rounded-[2rem] border border-white/12 bg-white/5 px-6 py-6 shadow-panel backdrop-blur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <div className="text-xs font-semibold uppercase tracking-[0.32em] text-signal-info">{eyebrow}</div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-metal-50 sm:text-4xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-metal-300 sm:text-base">{subtitle}</p>
          </div>
          <div className="w-full max-w-xl">{toolbar}</div>
        </div>
      </header>
      <main className="mt-6">{children}</main>
    </div>
  </div>
);
