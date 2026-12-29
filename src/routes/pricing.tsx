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
import { filterModels, MODELS, type Model } from "@/lib/models";

const TITLE = "Pricing — Sem Recusa";
const DESCRIPTION =
  "Per-token prices for every Sem Recusa model. Pay as you go, with cards and crypto accepted for top-ups.";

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
  { key: "default", label: "Default" },
  { key: "input", label: "Input price", compare: (a, b) => price(a.input) - price(b.input) },
  { key: "output", label: "Output price", compare: (a, b) => price(a.output) - price(b.output) },
  { key: "speed", label: "Speed", compare: (a, b) => b.tps - a.tps },
];

const FAQ = [
  {
    q: "How does billing work?",
    a: "You prepay a balance and spend it per token. There is no subscription and no monthly minimum. Input, cached input, and output are each priced per million tokens, at the rates in the table.",
  },
  {
    q: "What is the cached input column?",
    a: "A lower rate for input tokens the model can reuse from an earlier request with the same prefix. A stable system prompt in front of a long conversation is billed at this rate after the first call.",
  },
  {
    q: "How many requests can I run at once?",
    a: "Your concurrency limit rises as your total deposits grow. A request over the limit returns HTTP 429; retry when one of your running requests finishes.",
  },
  {
    q: "Can I get a refund?",
    a: "A card top-up can be refunded if you have used less than 5% of the credit it added. Email hello@semrecusa.com from your account address. Crypto payments are non-refundable.",
  },
  { q: "How do I pay?", a: "Visa, Mastercard, BTC, ETH, USDT, USDC, and XMR." },
];

const HEADERS = ["Model", "Input", "Cached input", "Output", "Context", "Speed", "Quantization"];

function Pricing() {
  const { q = "", sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = SORTS.find((s) => s.key === sort);
  const compare = active?.compare;

  const visible = filterModels(MODELS, q);
  const sorted = compare ? [...visible].sort(compare) : visible;
  const groups = [
    { title: "Abliterated models", rows: sorted.filter((m) => m.group === "abliterated") },
    { title: "Standard models", rows: sorted.filter((m) => m.group === "standard") },
  ].filter((g) => g.rows.length > 0);

  return (
    <div className="site-frame px-6 py-12 sm:px-14">
      <h1 className="text-4xl font-medium tracking-tight">Pricing</h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Input
          type="search"
          aria-label="Search models"
          placeholder="Search models"
          value={q}
          onChange={(e) => {
            const value = e.target.value;
            void navigate({
              to: ".",
              replace: true,
              search: (prev) => ({ ...(prev.sort ? { sort: prev.sort } : {}), ...(value ? { q: value } : {}) }),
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
          <SelectTrigger aria-label="Sort by" className="h-10 w-44 bg-muted">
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
          Base URL{" "}
          <code className="font-mono text-xs text-foreground">https://api.semrecusa.com/v1</code>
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
            No models match your search.
          </p>
        )}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Per-token prices in USD per 1M tokens, max context, input modalities, quantization, and
        average output speed and time to first token, for each model.
      </p>

      <section className="mt-20">
        <Faq items={FAQ} />
      </section>

      <section className="py-24 text-center">
        <h2 className="text-4xl font-medium tracking-tight">Pay as you go</h2>
        <p className="mt-4 text-[17px] text-muted-foreground">
          Cards and crypto accepted for top-ups.
        </p>
        <Button asChild className="mt-8 h-12 px-5 text-base">
          <Link to="/signup">Create an account</Link>
        </Button>
      </section>
    </div>
  );
}
