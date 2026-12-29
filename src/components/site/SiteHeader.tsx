import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Brand } from "./Brand";
import { Button } from "@/components/ui/button";

// Pages that exist get a link; the rest of the original menu is shown but not yet clickable.
const NAV: { label: string; to?: "/pricing" }[] = [
  { label: "Abliterated" },
  { label: "Docs" },
  { label: "Pricing", to: "/pricing" },
  { label: "Affiliates" },
  { label: "Resellers" },
  { label: "Trust center" },
];

const navClass =
  "font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-banner text-banner-foreground">
        <div className="flex h-11 items-center justify-center gap-2.5 px-4 text-sm font-medium">
          <span className="rounded-full bg-banner-foreground px-2 py-0.5 font-mono text-[10px] font-medium tracking-widest text-foreground">
            NEW
          </span>
          Introducing GLM 5.4 Abliterated
        </div>
      </div>
      <header className="site-frame border-b border-dashed">
        <div className="grid h-[84px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link to="/" aria-label="Sem Recusa home" className="min-w-0 justify-self-start">
            <Brand />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`${navClass} hover:text-foreground`}
                  activeProps={{ className: "text-foreground" }}
                >
                  {item.label}
                </Link>
              ) : (
                <span key={item.label} className={`${navClass} cursor-default`} title="Coming soon">
                  {item.label}
                </span>
              ),
            )}
          </nav>
          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            <Button asChild variant="outline" size="sm" className="hidden h-8 text-sm sm:inline-flex">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild size="sm" className="h-8 text-sm">
              <Link to="/signup">Sign up</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile" className="flex flex-col gap-4 border-t border-dashed px-6 py-5 lg:hidden">
            {NAV.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`${navClass} hover:text-foreground`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <span key={item.label} className={navClass}>
                  {item.label}
                </span>
              ),
            )}
            <Link to="/login" className={`${navClass} sm:hidden`} onClick={() => setOpen(false)}>
              Log in
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
