import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Panel, StatCard } from "@/components/site/ConsoleUI";
import { Button } from "@/components/ui/button";
import {
  formatInt,
  formatQuotaUsd,
  getUsageStat,
  listTokens,
  publicApiBase,
} from "@/lib/gateway";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/console/")({
  component: Overview,
});

function startOfTodayUnix(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return Math.floor(d.getTime() / 1000);
}

function daysAgoUnix(days: number): number {
  return Math.floor(Date.now() / 1000) - days * 86_400;
}

function Overview() {
  const session = useSession();
  const tokens = useQuery({ queryKey: ["tokens"], queryFn: () => listTokens(1, 100) });
  const today = useQuery({
    queryKey: ["stat", "today"],
    queryFn: () => getUsageStat(startOfTodayUnix()),
  });
  const week = useQuery({
    queryKey: ["stat", "7d"],
    queryFn: () => getUsageStat(daysAgoUnix(7)),
  });
  const month = useQuery({
    queryKey: ["stat", "30d"],
    queryFn: () => getUsageStat(daysAgoUnix(30)),
  });

  if (!session) return null;
  const user = session.user;
  const apiBase = publicApiBase();

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Saldo disponível" value={formatQuotaUsd(user.quota)} hint="Créditos pré-pagos" />
        <StatCard label="Consumo total" value={formatQuotaUsd(user.used_quota)} hint="Desde a criação da conta" />
        <StatCard
          label="Requisições"
          value={formatInt(user.request_count)}
          hint="Chamadas feitas à API"
        />
        <StatCard
          label="Chaves de API"
          value={tokens.data ? formatInt(tokens.data.total) : "—"}
          hint="Ativas na conta"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Consumo hoje" value={today.data ? formatQuotaUsd(today.data.quota) : "—"} />
        <StatCard label="Últimos 7 dias" value={week.data ? formatQuotaUsd(week.data.quota) : "—"} />
        <StatCard label="Últimos 30 dias" value={month.data ? formatQuotaUsd(month.data.quota) : "—"} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Primeiros passos"
          action={
            <Button asChild size="sm" className="h-8 text-xs">
              <Link to="/console/chaves">Gerenciar chaves</Link>
            </Button>
          }
        >
          <div className="space-y-4 text-sm">
            <p className="text-muted-foreground">
              A Sem Recusa é compatível com a API da OpenAI. Use a URL base abaixo e a sua chave
              de API (começando com <code className="font-mono text-xs text-foreground">sk-</code>).
            </p>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                URL base
              </p>
              <code className="mt-1 block break-all border bg-muted px-3 py-2 font-mono text-xs">
                {apiBase}
              </code>
            </div>
            <pre className="overflow-x-auto border bg-muted px-3 py-2 font-mono text-xs leading-relaxed">
              {`curl ${apiBase}/chat/completions \\
  -H "Authorization: Bearer sk-SUA_CHAVE" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"deepseek-v4.1-flash-fast","messages":[{"role":"user","content":"Olá!"}]}'`}
            </pre>
          </div>
        </Panel>

        <Panel title="Atalhos">
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/pricing" className="border p-4 transition-colors hover:bg-muted">
              <span className="font-medium">Catálogo de modelos</span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Preços por milhão de tokens de entrada, cache e saída.
              </span>
            </Link>
            <Link to="/console/consumo" className="border p-4 transition-colors hover:bg-muted">
              <span className="font-medium">Histórico de consumo</span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Acompanhe requisições, tokens e custo por chamada.
              </span>
            </Link>
            <Link to="/console/carteira" className="border p-4 transition-colors hover:bg-muted">
              <span className="font-medium">Carteira</span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Saldo disponível e recargas de crédito.
              </span>
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}
