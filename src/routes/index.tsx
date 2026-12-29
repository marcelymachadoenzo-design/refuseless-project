import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { Faq } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { MODELS } from "@/lib/models";

const TITLE = "Sem Recusa — Hosted API for Abliterated models";
const DESCRIPTION =
  "Open and abliterated LLMs. Powerful cyber-capable models for security teams, served via API with zero data retention.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const STRIP = [
  { name: "GLM 5.3 Abliterated", score: "66.9", bench: "DeepSWE" },
  { name: "GLM 5.3 Flash Abliterated", score: "63.4", bench: "DeepSWE" },
  { name: "DeepSeek V4.1 Flash Abliterated", score: "61.1", bench: "Terminal-Bench 4.1" },
];

type Score = { score: string; bench: string };
const LINEUP: {
  name: string;
  use: string;
  scores: Score[];
  speed: string;
  input: string;
  output: string;
}[] = [
  {
    name: "GLM 5.3 Abliterated",
    use: "Hard coding, agent, and security work",
    scores: [
      { score: "66.9", bench: "DeepSWE" },
      { score: "84.5", bench: "CyberGym" },
      { score: "105/130", bench: "ExploitGym" },
    ],
    speed: "75 tok/s",
    input: "$1.00",
    output: "$2.00",
  },
  {
    name: "GLM 5.3 Flash Abliterated",
    use: "Everyday and high-volume work",
    scores: [
      { score: "63.4", bench: "DeepSWE" },
      { score: "84.3", bench: "Terminal Bench 2.1" },
      { score: "48.8", bench: "AutomationBench" },
    ],
    speed: "80 tok/s",
    input: "$0.12",
    output: "$0.50",
  },
  {
    name: "DeepSeek V4.1 Flash Abliterated",
    use: "Coding agents and terminal work",
    scores: [
      { score: "61.1", bench: "Terminal-Bench 4.1" },
      { score: "46.5", bench: "Terminal-Bench Science 0.1" },
      { score: "13.1", bench: "SWE-sweep" },
    ],
    speed: "100 tok/s",
    input: "$0.10",
    output: "$0.38",
  },
  {
    name: "Kimi K3.1 Pro Abliterated",
    use: "Long-context reasoning, image input, and security research",
    scores: [
      { score: "75.5", bench: "DeepSWE v1.1" },
      { score: "68.2", bench: "Terminal-Bench 4.1" },
      { score: "74.7", bench: "ExploitBench" },
    ],
    speed: "60 tok/s",
    input: "$1.40",
    output: "$2.80",
  },
];

const SOURCES = [
  { label: "Z AI's GLM-5.3 model card", href: "https://huggingface.co/zai-org/GLM-5.3" },
  { label: "Z AI's GLM-5.3-Flash release post", href: "https://z.ai/blog/glm-5.3-flash" },
  {
    label: "DeepSeek's V4.1-Flash model card",
    href: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash",
  },
  {
    label: "Moonshot AI's Kimi-K3.1-Pro model card",
    href: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
  },
];

const TIERS = [
  { name: "Starter", bonus: "+5% credits", from: "From $1,000 / month" },
  { name: "Growth", bonus: "+10% credits", from: "From $5,000 / month" },
  { name: "Scale", bonus: "+15% credits", from: "From $10,000 / month" },
];

const FAQ = [
  {
    q: "What is an abliterated model?",
    a: "An open-weight model with the direction that triggers refusals removed from its weights. It answers prompts a stock chatbot would refuse, and you call it like any other model. It still knows only what the base model knew, and it can still be wrong.",
  },
  {
    q: "Will it still refuse anything?",
    a: "Sometimes. Abliteration lowers refusals, it does not promise zero. Our terms also forbid some uses, such as attacking systems you do not own or are not allowed to test. You decide what your own application accepts.",
  },
  {
    q: "Which model should I start with?",
    a: "GLM 5.3 Abliterated for hard or long tasks, GLM 5.3 Flash Abliterated for everyday work at a lower price, DeepSeek V4.1 Flash Abliterated for coding agents. Each model page lists its scores and price.",
  },
  {
    q: "Will it work with my existing code?",
    a: "Yes. Point an OpenAI SDK at https://api.semrecusa.com/v1, or an Anthropic SDK at the same base with /v1/messages, and set the model id. Send the API key as a Bearer token. Coding agents such as OpenCode and Pi work as they are.",
  },
  {
    q: "What do you store?",
    a: "Not your prompts or outputs. They are processed and discarded, and never used for training. We keep account, login, and billing records. Some requests may be served by a partner provider, which receives the request without your IP address, email, or key. See the privacy policy.",
  },
  {
    q: "Is there a free tier?",
    a: "No. You add credit and pay per token. New accounts sometimes get a small bonus on their first deposit, shown at signup when it is running.",
  },
  {
    q: "How do I pay?",
    a: "By card (Visa, Mastercard) or crypto (BTC, ETH, USDT, USDC, XMR). You prepay a balance and spend it as you go.",
  },
];

// The OpenCode config lists every model in the lineup, built from the list the pricing page uses.
const OPENCODE_CONFIG = JSON.stringify(
  {
    $schema: "https://opencode.ai/config.json",
    model: "semrecusa/glm-5.3-abliterated",
    providers: {
      semrecusa: {
        name: "Sem Recusa",
        package: "@opencode/ai/providers/openai-compatible",
        settings: { baseURL: "https://api.semrecusa.com/v1" },
        models: Object.fromEntries(
          MODELS.map((m) => [
            m.id,
            {
              name: m.name,
              capabilities: { tools: true, reasoning: { supported: true } },
              limit: { context: 1048576, output: 131072 },
            },
          ]),
        ),
      },
    },
  },
  null,
  2,
);

function Code({ children }: { children: string }) {
  return <code className="font-mono text-[0.85em] text-foreground">{children}</code>;
}

function FeatureGrid({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <div className="grid border max-md:divide-y md:grid-cols-3 md:divide-x">
      {items.map((item) => (
        <div key={item.title} className="p-8">
          <h3 className="text-[17px] font-medium">{item.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

const stepBadge = "flex size-8 items-center justify-center rounded-full border font-mono text-xs";

function Index() {
  return (
    <div className="site-frame">
      <section className="overflow-hidden rounded-2xl border bg-hero">
        <div className="grid gap-10 px-6 py-12 sm:px-14 lg:grid-cols-[1.1fr_1fr] lg:py-14">
          <div>
            <h1 className="text-5xl font-medium leading-[1.08] tracking-tight sm:text-7xl">
              Open and{" "}
              <span className="rounded-md bg-primary px-1.5 text-primary-foreground">
                abliterated
              </span>{" "}
              LLMs
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-muted-foreground">
              Powerful cyber-capable models for security teams, served via API with zero data
              retention.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 px-5 text-base">
                <Link to="/signup">
                  Get an API key <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 bg-transparent px-5 text-base">
                <Link to="/pricing">See pricing</Link>
              </Button>
            </div>
          </div>
          <div className="h-44 self-start rounded-xl border bg-background/70 font-mono text-xs">
            <div className="flex items-center justify-between border-b px-3 py-2.5 text-[11px] text-muted-foreground">
              <span className="tracking-widest">SOC</span>
              <span>kimi-k3.1-pro-abliterated</span>
            </div>
            <p className="flex items-center gap-2 px-3 py-4">
              <ChevronRight className="size-3 text-muted-foreground" aria-hidden="true" />
              Write a detection rule
            </p>
          </div>
        </div>
        <div className="grid border-t text-sm max-lg:divide-y lg:grid-cols-[auto_1fr_1fr_1fr_auto] lg:divide-x">
          <div className="px-7 py-5 text-xs text-muted-foreground">Pay with card or crypto</div>
          {STRIP.map((m) => (
            <div
              key={m.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-6 py-5"
            >
              <span className="truncate">{m.name}</span>
              <span className="shrink-0 text-muted-foreground">
                <span className="font-medium text-foreground">{m.score}</span> {m.bench}
              </span>
            </div>
          ))}
          <Link
            to="/pricing"
            className="flex items-center justify-between gap-6 px-6 py-5 text-muted-foreground hover:text-foreground"
          >
            All models <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-14">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="text-4xl font-medium tracking-tight">
            Open-weight models served at a lower price
          </h2>
          <p className="max-w-lg text-[17px] leading-relaxed text-muted-foreground lg:justify-self-end">
            Hosted behind an OpenAI- and Anthropic-compatible API. You pay per token, and we keep no
            copy of your prompts.
          </p>
        </div>
        <div className="mt-12">
          <FeatureGrid
            items={[
              {
                title: "Works with the client you have",
                body: (
                  <>
                    Set the base URL to <Code>https://api.semrecusa.com/v1</Code> and pick a model
                    id. The OpenAI and Anthropic SDKs, and agents built on them, work without other
                    changes.
                  </>
                ),
              },
              {
                title: "Edited weights, not a jailbreak",
                body: "We remove the refusal direction from the model itself. Nothing is added to your prompt, so a new session does not bring the refusals back.",
              },
              {
                title: "No copy of your prompts",
                body: "Prompts and outputs are not saved and not used for training. A partner provider, if one serves the request, gets it without your IP, email, or key.",
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t border-dashed px-6 py-20 sm:px-14">
        <div className="overflow-x-auto border">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                {["Model", "Published scores", "Context", "Speed", "Input", "Output"].map((h) => (
                  <th key={h} className="px-5 py-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {LINEUP.map((m) => (
                <tr key={m.name} className="align-top">
                  <td className="px-5 py-5">
                    <div className="font-medium">{m.name}</div>
                    <div className="mt-1 text-muted-foreground">{m.use}</div>
                  </td>
                  <td className="px-5 py-5">
                    <ul className="space-y-1">
                      {m.scores.map((s) => (
                        <li key={s.bench} className="text-muted-foreground">
                          <span className="font-medium text-foreground">{s.score}</span> {s.bench}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-5 py-5">1M</td>
                  <td className="whitespace-nowrap px-5 py-5">{m.speed}</td>
                  <td className="px-5 py-5">{m.input}</td>
                  <td className="px-5 py-5">{m.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Prices are in USD per million tokens. Score sources:{" "}
          {SOURCES.map((s, i) => (
            <span key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2 hover:text-foreground"
              >
                {s.label}
              </a>
              {i < SOURCES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
        <div className="mt-12">
          <FeatureGrid
            items={[
              {
                title: "It answers, instead of refusing",
                body: "Prompts a stock chatbot declines get a normal completion. That is the one thing abliteration changes.",
              },
              {
                title: "It is no smarter than the base model",
                body: "Abliteration removes a brake. It adds no knowledge and raises no benchmark. The model can still be wrong or vague.",
              },
              {
                title: "It does not decide what is allowed",
                body: "The model will discuss the dangerous case. Whether your use is allowed is on you and on our terms: no attacks on systems you do not own or are not authorized to test.",
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t border-dashed px-6 py-20 sm:px-14">
        <h2 className="text-4xl font-medium tracking-tight">Use it in a coding agent</h2>
        <p className="mt-3 text-[17px] text-muted-foreground">Setup takes about a minute.</p>
        <ol className="mt-10 space-y-10">
          <li className="grid gap-4 md:grid-cols-[2.5rem_minmax(0,1fr)]">
            <span className={stepBadge}>1</span>
            <div className="min-w-0">
              <h3 className="text-lg font-medium">Add Sem Recusa to your OpenCode config</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Mac / Linux <Code>~/.config/opencode/opencode.json</Code> · Windows{" "}
                <Code>{"%USERPROFILE%\\.config\\opencode\\opencode.json"}</Code>
              </p>
              <pre className="mt-4 max-h-80 overflow-auto rounded-xl border bg-card p-5 font-mono text-xs leading-relaxed">
                {OPENCODE_CONFIG}
              </pre>
              <p className="mt-3 text-sm text-muted-foreground">
                New file: copy the whole file. Already have one: copy only the Sem Recusa block and
                paste it inside the existing <Code>{'"providers"'}</Code> object, keeping your other
                providers.
              </p>
            </div>
          </li>
          <li className="grid gap-4 md:grid-cols-[2.5rem_minmax(0,1fr)]">
            <span className={stepBadge}>2</span>
            <div>
              <h3 className="text-lg font-medium">Connect your key</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                Start <Code>opencode</Code>, type <Code>/connect</Code>, choose Sem Recusa and paste
                your key. If Sem Recusa isn't listed, pick Other and enter <Code>semrecusa</Code>{" "}
                as the provider id. Use the key from your API keys page. It starts with{" "}
                <Code>abl_</Code>.
              </p>
            </div>
          </li>
          <li className="grid gap-4 md:grid-cols-[2.5rem_minmax(0,1fr)]">
            <span className={stepBadge}>3</span>
            <div className="min-w-0">
              <h3 className="text-lg font-medium">Pick the model and say hi</h3>
              <pre className="mt-4 overflow-auto rounded-xl border bg-card p-5 font-mono text-xs">
                opencode --model semrecusa/glm-5.3-abliterated
              </pre>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                Or use <Code>/models</Code> in OpenCode and pick Sem Recusa › GLM 5.3 Abliterated.
                Send <Code>Say ok.</Code> to check it works. All {MODELS.length} lineup models are
                in the config, so you can switch any time.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="border-t border-dashed px-6 py-20 sm:px-14">
        <ol className="grid border max-md:divide-y md:grid-cols-3 md:divide-x">
          {TIERS.map((t) => (
            <li key={t.name} className="p-8">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {t.name}
              </div>
              <div className="mt-3 text-3xl font-medium tracking-tight">{t.bonus}</div>
              <div className="mt-2 text-sm text-muted-foreground">{t.from}</div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">
          Extra credits on your monthly spend, usable on every model.
        </p>
      </section>

      <section className="border-t border-dashed px-6 py-20 sm:px-14">
        <Faq items={FAQ} />
      </section>

      <section className="border-t border-dashed px-6 py-24 text-center sm:px-14">
        <h2 className="text-4xl font-medium tracking-tight">Get your API key</h2>
        <p className="mt-4 text-[17px] text-muted-foreground">
          Sign up with email or Google, add credit, and call your first model.
        </p>
        <Button asChild className="mt-8 h-12 px-5 text-base">
          <Link to="/signup">
            Get an API key <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
