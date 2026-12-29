import type { ReactNode } from "react";

export function AuthShell({
  title,
  heading,
  children,
}: {
  title: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <div className="site-frame px-4 pb-24 pt-10">
      <h1 className="text-center text-4xl font-medium tracking-tight">{title}</h1>
      <section className="mx-auto mt-8 w-full max-w-[420px] rounded-2xl border bg-card p-7">
        <h2 className="mb-6 text-sm text-foreground">{heading}</h2>
        {children}
      </section>
    </div>
  );
}

export function OrDivider() {
  return (
    <div className="my-3 flex items-center gap-4 text-sm text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      or
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
