import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { EmptyState, Panel } from "@/components/site/ConsoleUI";
import { Button } from "@/components/ui/button";
import {
  formatDateTime,
  formatInt,
  formatQuotaUsd,
  getUsageLogs,
  type UsageLog,
} from "@/lib/gateway";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/console/consumo")({
  component: Usage,
});

const PAGE_SIZE = 20;

function tokenSummary(log: UsageLog): string {
  const prompt = formatInt(log.prompt_tokens);
  const completion = formatInt(log.completion_tokens);
  return `${prompt} → ${completion}`;
}

function Usage() {
  const session = useSession();
  const [page, setPage] = useState(1);

  const logs = useQuery({
    queryKey: ["logs", page],
    queryFn: () => getUsageLogs(page, PAGE_SIZE),
    enabled: !!session,
    retry: false,
  });

  if (!session) return null;
  const items = logs.data?.items ?? [];
  const total = logs.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="space-y-6">
      <Panel
        title="Histórico de requisições"
        action={
          <span className="text-xs text-muted-foreground">
            {total > 0 ? `${formatInt(total)} requisições` : ""}
          </span>
        }
      >
        <p className="text-sm text-muted-foreground">
          Cada linha é uma chamada feita com as suas chaves. O custo é debitado do saldo da conta
          conforme os preços do catálogo.
        </p>
      </Panel>

      <section className="overflow-x-auto border bg-card">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-normal">Quando</th>
              <th className="px-5 py-3 font-normal">Modelo</th>
              <th className="px-5 py-3 font-normal">Chave</th>
              <th className="px-5 py-3 font-normal">Tokens (entrada → saída)</th>
              <th className="px-5 py-3 font-normal">Custo</th>
              <th className="px-5 py-3 font-normal">Tempo</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((log) => (
              <tr key={log.id}>
                <td className="whitespace-nowrap px-5 py-3 text-muted-foreground">
                  {formatDateTime(log.created_at)}
                </td>
                <td className="px-5 py-3 font-mono text-xs">{log.model_name || "—"}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">
                  {log.token_name || "—"}
                </td>
                <td className="whitespace-nowrap px-5 py-3 font-mono text-xs">
                  {tokenSummary(log)}
                </td>
                <td className="whitespace-nowrap px-5 py-3 font-mono text-xs">
                  {formatQuotaUsd(log.quota)}
                </td>
                <td className="whitespace-nowrap px-5 py-3 text-xs text-muted-foreground">
                  {log.use_time ? `${log.use_time.toFixed(1)} s` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {logs.isLoading && <EmptyState>Carregando histórico…</EmptyState>}
        {logs.isError && <EmptyState>Não foi possível carregar o histórico agora.</EmptyState>}
        {!logs.isLoading && !logs.isError && items.length === 0 && (
          <EmptyState>
            Nenhuma requisição ainda. Crie uma chave em{" "}
            <Link to="/console/chaves" className="underline underline-offset-4">
              Chaves de API
            </Link>{" "}
            e faça sua primeira chamada.
          </EmptyState>
        )}
      </section>

      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-3 text-sm">
          <span className="text-muted-foreground">
            Página {page} de {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Anterior
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Próxima
          </Button>
        </div>
      )}
    </div>
  );
}
