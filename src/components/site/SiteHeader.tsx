import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Brand } from "./Brand";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/session";

// Pages that exist get a link; the rest of the original menu is shown but not yet clickable.
const NAV: { label: string; to?: "/pricing" }[] = [
  { label: "Abliterados" },
  { label: "Documentação" },
  { label: "Preços", to: "/pricing" },
  { label: "Afiliados" },
  { label: "Revendedores" },
  { label: "Central de confiança" },
];

const navClass =
  "font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const session = useSession();

  return (
    <>
      <div className="bg-banner text-banner-foreground">
        <div className="flex h-11 items-center justify-center gap-2.5 px-4 text-sm font-medium">
          <span className="rounded-full bg-banner-foreground px-2 py-0.5 font-mono text-[10px] font-medium tracking-widest text-foreground">
            NOVO
          </span>
          Apresentando o GLM 5.4 Abliterated
        </div>
      </div>
      <header className="site-frame border-b border-dashed">
        <div className="grid h-[84px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/"
            aria-label="Página inicial da Sem Recusa"
            className="min-w-0 justify-self-start"
          >
            <Brand />
          </Link>
          <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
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
                <span key={item.label} className={`${navClass} cursor-default`} title="Em breve">
                  {item.label}
                </span>
              ),
            )}
          </nav>
          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            {session ? (
              <Button asChild size="sm" className="h-8 text-sm">
                <Link to="/console">Console</Link>
              </Button>
            ) : (
              <>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="hidden h-8 text-sm sm:inline-flex"
                >
                  <Link to="/login">Entrar</Link>
                </Button>
                <Button asChild size="sm" className="h-8 text-sm">
                  <Link to="/signup">Criar conta</Link>
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            aria-label="Menu"
            className="flex flex-col gap-4 border-t border-dashed px-6 py-5 lg:hidden"
          >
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
            {!session && (
              <Link to="/login" className={`${navClass} sm:hidden`} onClick={() => setOpen(false)}>
                Entrar
              </Link>
            )}
            {session && (
              <Link to="/console" className={navClass} onClick={() => setOpen(false)}>
                Console
              </Link>
            )}
          </nav>
        )}
      </header>
    </>
  );
}
