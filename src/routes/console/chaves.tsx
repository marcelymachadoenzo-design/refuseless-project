import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { EmptyState, Panel } from "@/components/site/ConsoleUI";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createToken,
  deleteToken,
  describeGatewayError,
  formatDateTime,
  formatQuotaUsd,
  listTokens,
  revealTokenKey,
  type GatewayToken,
} from "@/lib/gateway";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/console/chaves")({
  component: Keys,
});

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success("Chave copiada.");
  } catch {
    toast.error("Não foi possível copiar. Selecione e copie manualmente.");
  }
}

function Keys() {
  const session = useSession();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<number | null>(null);
  // Two-step delete: first click arms the button, second confirms.
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const tokens = useQuery({
    queryKey: ["tokens"],
    queryFn: () => listTokens(1, 100),
    enabled: !!session,
    retry: false,
  });

  if (!session) return null;

  const onCreate = async (e: FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) {
      toast.error("Dê um nome para a chave.");
      return;
    }
    setCreating(true);
    try {
      await createToken({ name: clean.slice(0, 50) });
      setName("");
      await queryClient.invalidateQueries({ queryKey: ["tokens"] });
      toast.success("Chave criada. Clique em “Revelar” para ver a chave completa.");
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setCreating(false);
    }
  };

  const onReveal = async (token: GatewayToken) => {
    if (revealed[token.id]) {
      setRevealed((prev) => {
        const next = { ...prev };
        delete next[token.id];
        return next;
      });
      return;
    }
    setBusyId(token.id);
    try {
      const key = await revealTokenKey(token.id);
      setRevealed((prev) => ({ ...prev, [token.id]: key }));
      await copyText(key);
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setBusyId(null);
    }
  };

  const onDelete = async (token: GatewayToken) => {
    if (confirmId !== token.id) {
      setConfirmId(token.id);
      return;
    }
    setBusyId(token.id);
    try {
      await deleteToken(token.id);
      await queryClient.invalidateQueries({ queryKey: ["tokens"] });
      toast.success(`Chave “${token.name}” excluída.`);
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setBusyId(null);
      setConfirmId(null);
    }
  };

  const items = tokens.data?.items ?? [];

  return (
    <div className="space-y-6">
      <Panel
        title="Criar nova chave"
        action={
          <form onSubmit={onCreate} className="flex w-full max-w-md items-center gap-2 sm:w-auto">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome da chave (ex.: produção)"
              maxLength={50}
              className="h-9 bg-muted"
              aria-label="Nome da chave"
            />
            <Button type="submit" size="sm" className="h-9 shrink-0" disabled={creating}>
              {creating ? "Criando…" : "Criar chave"}
            </Button>
          </form>
        }
      >
        <p className="text-sm text-muted-foreground">
          Cada chave começa com <code className="font-mono text-xs text-foreground">sk-</code> e
          usa o saldo da sua conta. Guarde a chave em local seguro: por segurança, a lista mostra
          só o começo e o fim dela.
        </p>
      </Panel>

      <section className="overflow-x-auto border bg-card">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-normal">Nome</th>
              <th className="px-5 py-3 font-normal">Chave</th>
              <th className="px-5 py-3 font-normal">Criada em</th>
              <th className="px-5 py-3 font-normal">Último uso</th>
              <th className="px-5 py-3 font-normal">Consumo</th>
              <th className="px-5 py-3 font-normal">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((token) => {
              const full = revealed[token.id];
              return (
                <tr key={token.id}>
                  <td className="px-5 py-3">
                    <span className="font-medium">{token.name}</span>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {token.unlimited_quota
                        ? "Sem limite próprio · usa o saldo da conta"
                        : `Limite: ${formatQuotaUsd(token.remain_quota)}`}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <code className="font-mono text-xs">{full ?? `sk-${token.key}`}</code>
                    {full && (
                      <button
                        type="button"
                        onClick={() => void copyText(full)}
                        className="ml-2 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                      >
                        copiar
                      </button>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-muted-foreground">
                    {formatDateTime(token.created_time)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-muted-foreground">
                    {formatDateTime(token.accessed_time)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-xs">
                    {formatQuotaUsd(token.used_quota)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs"
                        disabled={busyId === token.id}
                        onClick={() => void onReveal(token)}
                      >
                        {full ? "Ocultar" : "Revelar"}
                      </Button>
                      <Button
                        variant={confirmId === token.id ? "destructive" : "ghost"}
                        size="sm"
                        className="h-8 text-xs"
                        disabled={busyId === token.id}
                        onClick={() => void onDelete(token)}
                        onBlur={() => {
                          if (confirmId === token.id) setConfirmId(null);
                        }}
                      >
                        {confirmId === token.id ? "Confirmar exclusão" : "Excluir"}
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {tokens.isLoading && <EmptyState>Carregando chaves…</EmptyState>}
        {!tokens.isLoading && items.length === 0 && (
          <EmptyState>Você ainda não tem chaves de API. Crie a primeira acima.</EmptyState>
        )}
      </section>
    </div>
  );
}
