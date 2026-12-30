import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { Faq } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCatalog } from "@/lib/catalog";
import { filterModels, type Model } from "@/lib/models";

const TITLE = "Preços — Sem Recusa";
const DESCRIPTION =
  "Preços por token de todos os modelos da Sem Recusa. Pague conforme o uso, com cartões e cripto aceitos para recargas.";

const searchSchema = z.object({
  q: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/pricing")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pricing,
});

const price = (v: string) => Number.parseFloat(v.slice(1));

type SortKey = "default" | "input" | "output" | "speed";
const SORTS: { key: SortKey; label: string; compare?: (a: Model, b: Model) => number }[] = [
  { key: "default", label: "Padrão" },
  { key: "input", label: "Preço de entrada", compare: (a, b) => price(a.input) - price(b.input) },
  { key: "output", label: "Preço de saída", compare: (a, b) => price(a.output) - price(b.output) },
  { key: "speed", label: "Velocidade", compare: (a, b) => b.tps - a.tps },
];

const FAQ = [
  {
    q: "Como funciona a cobrança?",
    a: "Você carrega um saldo antecipado e o gasta por token. Não há assinatura nem mínimo mensal. Entrada, entrada em cache e saída têm preço por milhão de tokens, nos valores da tabela.",
  },
  {
    q: "O que é a coluna de entrada em cache?",
    a: "Um valor menor para tokens de entrada que o modelo consegue reaproveitar de uma requisição anterior com o mesmo prefixo. Um prompt de sistema estável no início de uma conversa longa é cobrado nesse valor depois da primeira chamada.",
  },
  {
    q: "Quantas requisições posso rodar ao mesmo tempo?",
    a: "Seu limite de requisições simultâneas sobe conforme o total dos seus depósitos cresce. Uma requisição acima do limite retorna HTTP 429; tente de novo quando uma das requisições em andamento terminar.",
  },
  {
    q: "Posso pedir reembolso?",
    a: "Uma recarga por cartão pode ser reembolsada se você usou menos de 5% do crédito que ela adicionou. Escreva para hello@semrecusa.com.br a partir do e-mail da sua conta. Pagamentos em cripto não são reembolsáveis.",
  },
  { q: "Como eu pago?", a: "Visa, Mastercard, BTC, ETH, USDT, USDC e XMR." },
];

const HEADERS = [
  "Modelo",
  "Entrada",
  "Entrada em cache",
  "Saída",
  "Contexto",
  "Velocidade",
  "Quantização",
];

function Pricing() {
  const { q = "", sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = SORTS.find((s) => s.key === sort);
  const compare = active?.compare;

  const { models } = useCatalog();
  const visible = filterModels(models, q);
  const sorted = compare ? [...visible].sort(compare) : visible;
  const groups = [
    { title: "Modelos abliterados", rows: sorted.filter((m) => m.group === "abliterated") },
    { title: "Modelos padrão", rows: sorted.filter((m) => m.group === "standard") },
  ].filter((g) => g.rows.length > 0);

  return (
    <div className="site-frame px-6 py-12 sm:px-14">
      <h1 className="text-4xl font-medium tracking-tight">Preços</h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Input
          type="search"
          aria-label="Buscar modelos"
          placeholder="Buscar modelos"
          value={q}
          onChange={(e) => {
            const value = e.target.value;
            void navigate({
              to: ".",
              replace: true,
              search: (prev) => ({
                ...(prev.sort ? { sort: prev.sort } : {}),
                ...(value ? { q: value } : {}),
              }),
            });
          }}
          className="h-10 w-full max-w-xs bg-muted"
        />
        <Select
          value={active?.key ?? "default"}
          onValueChange={(value) =>
            void navigate({
              to: ".",
              replace: true,
              search: (prev) => ({
                ...(prev.q ? { q: prev.q } : {}),
                ...(value === "default" ? {} : { sort: value }),
              }),
            })
          }
        >
          <SelectTrigger aria-label="Ordenar por" className="h-10 w-44 bg-muted">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORTS.map((s) => (
              <SelectItem key={s.key} value={s.key}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground sm:ml-auto">
          URL base{" "}
          <code className="font-mono text-xs text-foreground">https://api.semrecusa.com.br/v1</code>
        </p>
      </div>

      <div className="mt-6 overflow-x-auto border">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <tr>
              {HEADERS.map((h) => (
                <th key={h} className="px-5 py-4 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.title} className="divide-y border-t first:border-t-0">
              <tr>
                <th colSpan={HEADERS.length} className="bg-muted px-5 py-2.5 text-xs font-medium">
                  {g.title}
                </th>
              </tr>
              {g.rows.map((m) => (
                <tr key={m.id}>
                  <td className="px-5 py-4">
                    <span className="font-medium">{m.name}</span>
                    {m.tag && (
                      <span className="ml-2 rounded-full bg-primary px-2 py-0.5 font-mono text-[10px] text-primary-foreground">
                        {m.tag}
                      </span>
                    )}
                    <div className="mt-1 text-xs text-muted-foreground">{m.modalities}</div>
                  </td>
                  <td className="px-5 py-4">{m.input}</td>
                  <td className="px-5 py-4 text-muted-foreground">{m.cached}</td>
                  <td className="px-5 py-4">{m.output}</td>
                  <td className="px-5 py-4">{m.context}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    {m.tps} tps
                    {m.ttft && <span className="text-muted-foreground"> · {m.ttft} TTFT</span>}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs">{m.quant}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        {groups.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">
            Nenhum modelo corresponde à sua busca.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Preços por token em USD por 1M de tokens, contexto máximo, modalidades de entrada,
        quantização, velocidade média de saída e tempo até o primeiro token (TTFT), para cada
        modelo.
      </p>

      <section className="mt-20">
        <Faq items={FAQ} />
      </section>

      <section className="py-24 text-center">
        <h2 className="text-4xl font-medium tracking-tight">Pague conforme o uso</h2>
        <p className="mt-4 text-[17px] text-muted-foreground">
          Cartões e cripto aceitos para recargas.
        </p>
        <Button asChild className="mt-8 h-12 px-5 text-base">
          <Link to="/signup">Criar uma conta</Link>
        </Button>
      </section>
    </div>
  );
}
