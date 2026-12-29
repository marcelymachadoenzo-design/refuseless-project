import { Link } from "@tanstack/react-router";

import { useSession } from "@/lib/session";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  const session = useSession();
  return (
    <footer className="site-frame overflow-hidden border-t border-dashed">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-8">
        <Link to="/pricing" className={linkClass}>
          Preços
        </Link>
        {session ? (
          <Link to="/console" className={linkClass}>
            Console
          </Link>
        ) : (
          <>
            <Link to="/login" className={linkClass}>
              Entrar
            </Link>
            <Link to="/signup" className={linkClass}>
              Criar conta
            </Link>
          </>
        )}
      </div>
      <div
        aria-hidden="true"
        className="-mb-[0.28em] select-none px-2 text-[19vw] font-medium leading-none tracking-tighter text-foreground/5 whitespace-nowrap 2xl:text-[17rem]"
      >
        sem recusa
      </div>
    </footer>
  );
}
