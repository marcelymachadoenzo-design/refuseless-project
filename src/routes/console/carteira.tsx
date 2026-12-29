import { createFileRoute } from "@tanstack/react-router";

import { Panel, StatCard } from "@/components/site/ConsoleUI";
import { formatQuotaUsd } from "@/lib/gateway";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/console/carteira")({
  component: Wallet,
});

function Wallet() {
  const session = useSession();
  if (!session) return null;
  const user = session.user;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Saldo disponível" value={formatQuotaUsd(user.quota)} hint="Créditos pré-pagos" />
        <StatCard label="Consumo total" value={formatQuotaUsd(user.used_quota)} hint="Desde a criação da conta" />
        <StatCard
          label="Requisições"
          value={user.request_count.toLocaleString("pt-BR")}
          hint="Chamadas feitas à API"
        />
      </div>

      <Panel title="Adicionar créditos">
        <div className="space-y-4 text-sm">
          <p className="text-muted-foreground">
            O saldo é pré-pago e não expira: cada requisição debita o custo da chamada conforme o
            modelo usado.
          </p>
          <div className="border border-dashed bg-muted/40 p-4">
            <p className="font-medium">Recarga online em breve</p>
            <p className="mt-1 text-xs text-muted-foreground">
              A compra de créditos com cartão e PIX pela própria plataforma está em implementação.
              Enquanto isso, fale com o suporte para adicionar saldo à sua conta.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}
