import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Link,
  Outlet,
  createFileRoute,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { GatewayError, formatQuotaUsd, getSelf } from "@/lib/gateway";
import { getSession, setSession, updateSessionUser, useSession } from "@/lib/session";

export const Route = createFileRoute("/console")({
  head: () => ({
    meta: [
      { title: "Console — Sem Recusa" },
      { name: "description", content: "Sua conta, chaves de API e consumo na Sem Recusa." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ConsoleLayout,
});

const TABS = [
  { to: "/console", label: "Visão geral" },
  { to: "/console/chaves", label: "Chaves de API" },
  { to: "/console/consumo", label: "Consumo" },
  { to: "/console/carteira", label: "Carteira" },
] as const;

function ConsoleLayout() {
  const session = useSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const queryClient = useQueryClient();
  const [leaving, setLeaving] = useState(false);

  // Guard: the console only exists for signed-in customers.
  // getSession() reads localStorage on the client, so a hard reload of /console/*
  // does not see the SSR snapshot (null) and bounce a signed-in user to /login.
  useEffect(() => {
    if (!getSession()) {
      void navigate({ to: "/login", search: { redirect: pathname }, replace: true });
    }
  }, [session, pathname, navigate]);

  // Live account data straight from the gateway (balance, usage, requests).
  const self = useQuery({
    queryKey: ["self"],
    queryFn: getSelf,
    enabled: !!session,
    retry: false,
    refetchInterval: 30_000,
  });

  useEffect(() => {
    if (self.data) updateSessionUser(self.data);
  }, [self.data]);

  useEffect(() => {
    if (self.error instanceof GatewayError && self.error.status === 401) {
      toast.error("Sua sessão expirou. Entre novamente.");
      void navigate({ to: "/login", search: { redirect: pathname }, replace: true });
    }
  }, [self.error, navigate, pathname]);

  if (!session) {
    return (
      <div className="site-frame px-6 py-24 text-center text-sm text-muted-foreground">
        Verificando sua sessão…
      </div>
    );
  }

  const user = self.data ?? session.user;

  const logout = async () => {
    setLeaving(true);
    setSession(null);
    queryClient.clear();
    await navigate({ to: "/" });
  };

  return (
    <div className="site-frame px-6 py-10 sm:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Console
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight">
            Olá, {user.display_name || user.username}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Conta <span className="font-mono text-foreground">{user.username}</span>
            {user.email ? ` · ${user.email}` : ""}
          </p>
        </div>
        <div className="flex items-end gap-6">
          <div className="text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Saldo disponível
            </p>
            <p className="mt-1 font-mono text-2xl tracking-tight">{formatQuotaUsd(user.quota)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Consumo total: {formatQuotaUsd(user.used_quota)} ·{" "}
              {user.request_count.toLocaleString("pt-BR")} requisições
            </p>
          </div>
          <Button variant="outline" size="sm" className="h-8" onClick={logout} disabled={leaving}>
            Sair
          </Button>
        </div>
      </div>

      <nav aria-label="Seções do console" className="mt-8 flex flex-wrap gap-2 border-b pb-4">
        {TABS.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            activeOptions={{ exact: tab.to === "/console" }}
            className="rounded-full border border-transparent px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "border-border bg-muted text-foreground" }}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      <div className="mt-8">
        <Outlet />
      </div>
    </div>
  );
}
