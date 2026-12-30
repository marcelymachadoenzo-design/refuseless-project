import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { Faq } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { MODELS } from "@/lib/models";

const TITLE = "Sem Recusa — API hospedada para modelos abliterados";
const DESCRIPTION =
  "LLMs abertos e abliterados. Modelos poderosos com capacidade cibernética para equipes de segurança, servidos via API com zero retenção de dados.";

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
    use: "Programação difícil, agentes e trabalho de segurança",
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
    use: "Trabalho do dia a dia e de alto volume",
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
    use: "Agentes de programação e trabalho no terminal",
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
    use: "Raciocínio com contexto longo, entrada de imagem e pesquisa de segurança",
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
  { label: "model card do GLM-5.3 da Z AI", href: "https://huggingface.co/zai-org/GLM-5.3" },
  { label: "post de lançamento do GLM-5.3-Flash da Z AI", href: "https://z.ai/blog/glm-5.3-flash" },
  {
    label: "model card do V4.1-Flash da DeepSeek",
    href: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash",
  },
  {
    label: "model card do Kimi-K3.1-Pro da Moonshot AI",
    href: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
  },
];

const TIERS = [
  { name: "Starter", bonus: "+5% de créditos", from: "A partir de $1.000 / mês" },
  { name: "Growth", bonus: "+10% de créditos", from: "A partir de $5.000 / mês" },
  { name: "Scale", bonus: "+15% de créditos", from: "A partir de $10.000 / mês" },
];

const FAQ = [
  {
    q: "O que é um modelo abliterado?",
    a: "Um modelo de pesos abertos com a direção que dispara recusas removida dos seus pesos. Ele responde a prompts que um chatbot comum recusaria, e você o chama como qualquer outro modelo. Ele continua sabendo apenas o que o modelo base sabia, e ainda pode errar.",
  },
  {
    q: "Ele ainda recusa alguma coisa?",
    a: "Às vezes. A abliteração reduz as recusas, mas não promete zero. Nossos termos também proíbem alguns usos, como atacar sistemas que não são seus ou que você não tem permissão para testar. Você decide o que a sua própria aplicação aceita.",
  },
  {
    q: "Com qual modelo devo começar?",
    a: "GLM 5.3 Abliterated para tarefas difíceis ou longas, GLM 5.3 Flash Abliterated para o dia a dia por um preço menor, DeepSeek V4.1 Flash Abliterated para agentes de programação. A página de cada modelo lista suas pontuações e preço.",
  },
  {
    q: "Funciona com o código que eu já tenho?",
    a: "Sim. Aponte um SDK da OpenAI para https://api.semrecusa.com.br/v1, ou um SDK da Anthropic para a mesma base com /v1/messages, e defina o id do modelo. Envie a chave de API como token Bearer. Agentes de programação como OpenCode e Pi funcionam como estão.",
  },
  {
    q: "O que vocês armazenam?",
    a: "Nem seus prompts nem as respostas. Eles são processados e descartados, e nunca usados para treinamento. Guardamos registros de conta, login e cobrança. Algumas requisições podem ser atendidas por um provedor parceiro, que recebe a requisição sem seu endereço IP, e-mail ou chave. Veja a política de privacidade.",
  },
  {
    q: "Existe um plano gratuito?",
    a: "Não. Você adiciona crédito e paga por token. Contas novas às vezes ganham um pequeno bônus no primeiro depósito, mostrado no cadastro quando está ativo.",
  },
  {
    q: "Como eu pago?",
    a: "Com cartão (Visa, Mastercard) ou cripto (BTC, ETH, USDT, USDC, XMR). Você carrega um saldo antecipado e gasta conforme usa.",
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
        settings: { baseURL: "https://api.semrecusa.com.br/v1" },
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
              LLMs abertos e{" "}
              <span className="rounded-md bg-primary px-1.5 text-primary-foreground">
                abliterados{" "}
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-muted-foreground">
              Modelos poderosos com capacidade cibernética para equipes de segurança, servidos via
              API com zero retenção de dados.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 px-5 text-base">
                <Link to="/signup">
                  Obter uma chave de API <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 bg-transparent px-5 text-base">
                <Link to="/pricing">Ver preços</Link>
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
              Escreva uma regra de detecção
            </p>
          </div>
        </div>
        <div className="grid border-t text-sm max-lg:divide-y lg:grid-cols-[auto_1fr_1fr_1fr_auto] lg:divide-x">
          <div className="px-7 py-5 text-xs text-muted-foreground">Pague com cartão ou cripto</div>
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
            Todos os modelos <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-14">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="text-4xl font-medium tracking-tight">
            Modelos de pesos abertos servidos por um preço menor
          </h2>
          <p className="max-w-lg text-[17px] leading-relaxed text-muted-foreground lg:justify-self-end">
            Hospedados atrás de uma API compatível com OpenAI e Anthropic. Você paga por token, e
            não guardamos nenhuma cópia dos seus prompts.
          </p>
        </div>
        <div className="mt-12">
          <FeatureGrid
            items={[
              {
                title: "Funciona com o cliente que você já tem",
                body: (
                  <>
                    Defina a URL base como <Code>https://api.semrecusa.com.br/v1</Code> e escolha o id
                    de um modelo. Os SDKs da OpenAI e da Anthropic, e os agentes construídos sobre
                    eles, funcionam sem outras mudanças.
                  </>
                ),
              },
              {
                title: "Pesos editados, não um jailbreak",
                body: "Removemos a direção de recusa do próprio modelo. Nada é adicionado ao seu prompt, então uma nova sessão não traz as recusas de volta.",
              },
              {
                title: "Nenhuma cópia dos seus prompts",
                body: "Prompts e respostas não são salvos nem usados para treinamento. Um provedor parceiro, se atender a requisição, a recebe sem seu IP, e-mail ou chave.",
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
                {[
                  "Modelo",
                  "Pontuações publicadas",
                  "Contexto",
                  "Velocidade",
                  "Entrada",
                  "Saída",
                ].map((h) => (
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
          Preços em USD por milhão de tokens. Fontes das pontuações:{" "}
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
                title: "Ele responde, em vez de recusar",
                body: "Prompts que um chatbot comum recusa recebem uma resposta normal. Essa é a única coisa que a abliteração muda.",
              },
              {
                title: "Ele não é mais inteligente que o modelo base",
                body: "A abliteração remove um freio. Não adiciona conhecimento nem melhora nenhum benchmark. O modelo ainda pode errar ou ser vago.",
              },
              {
                title: "Ele não decide o que é permitido",
                body: "O modelo vai discutir o caso perigoso. Se o seu uso é permitido depende de você e dos nossos termos: nada de ataques a sistemas que não são seus ou que você não está autorizado a testar.",
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t border-dashed px-6 py-20 sm:px-14">
        <h2 className="text-4xl font-medium tracking-tight">Use em um agente de programação</h2>
        <p className="mt-3 text-[17px] text-muted-foreground">
          A configuração leva cerca de um minuto.
        </p>
        <ol className="mt-10 space-y-10">
          <li className="grid gap-4 md:grid-cols-[2.5rem_minmax(0,1fr)]">
            <span className={stepBadge}>1</span>
            <div className="min-w-0">
              <h3 className="text-lg font-medium">
                Adicione a Sem Recusa à sua configuração do OpenCode
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Mac / Linux <Code>~/.config/opencode/opencode.json</Code> · Windows{" "}
                <Code>{"%USERPROFILE%\\.config\\opencode\\opencode.json"}</Code>
              </p>
              <pre className="mt-4 max-h-80 overflow-auto rounded-xl border bg-card p-5 font-mono text-xs leading-relaxed">
                {OPENCODE_CONFIG}
              </pre>
              <p className="mt-3 text-sm text-muted-foreground">
                Arquivo novo: copie o arquivo inteiro. Já tem um: copie só o bloco da Sem Recusa e
                cole dentro do objeto <Code>{'"providers"'}</Code> existente, mantendo seus outros
                provedores.
              </p>
            </div>
          </li>
          <li className="grid gap-4 md:grid-cols-[2.5rem_minmax(0,1fr)]">
            <span className={stepBadge}>2</span>
            <div>
              <h3 className="text-lg font-medium">Conecte sua chave</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                Inicie <Code>opencode</Code>, digite <Code>/connect</Code>, escolha Sem Recusa e
                cole sua chave. Se a Sem Recusa não aparecer, escolha Other e digite{" "}
                <Code>semrecusa</Code> como id do provedor. Use a chave da sua página de chaves de
                API. Ela começa com <Code>abl_</Code>.
              </p>
            </div>
          </li>
          <li className="grid gap-4 md:grid-cols-[2.5rem_minmax(0,1fr)]">
            <span className={stepBadge}>3</span>
            <div className="min-w-0">
              <h3 className="text-lg font-medium">Escolha o modelo e diga oi</h3>
              <pre className="mt-4 overflow-auto rounded-xl border bg-card p-5 font-mono text-xs">
                opencode --model semrecusa/glm-5.3-abliterated
              </pre>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                Ou use <Code>/models</Code> no OpenCode e escolha Sem Recusa › GLM 5.3 Abliterated.
                Envie <Code>Say ok.</Code> para conferir se funciona. Todos os {MODELS.length}{" "}
                modelos da linha estão na configuração, então você pode trocar quando quiser.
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
          Créditos extras sobre o seu gasto mensal, válidos em todos os modelos.
        </p>
      </section>

      <section className="border-t border-dashed px-6 py-20 sm:px-14">
        <Faq items={FAQ} />
      </section>

      <section className="border-t border-dashed px-6 py-24 text-center sm:px-14">
        <h2 className="text-4xl font-medium tracking-tight">Obtenha sua chave de API</h2>
        <p className="mt-4 text-[17px] text-muted-foreground">
          Cadastre-se com e-mail ou Google, adicione crédito e chame seu primeiro modelo.
        </p>
        <Button asChild className="mt-8 h-12 px-5 text-base">
          <Link to="/signup">
            Obter uma chave de API <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
