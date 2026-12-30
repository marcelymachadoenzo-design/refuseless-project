import { createFileRoute, Link } from "@tanstack/react-router";

import { AuthShell } from "@/components/site/AuthShell";

export const Route = createFileRoute("/forgot")({
  head: () => ({
    meta: [
      { title: "Redefinir senha — Sem Recusa" },
      { name: "description", content: "Redefina a senha da sua conta da Sem Recusa." },
      { property: "og:title", content: "Redefinir senha — Sem Recusa" },
      { property: "og:description", content: "Redefina a senha da sua conta da Sem Recusa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Forgot,
});

function Forgot() {
  return (
    <AuthShell title="Redefinir senha" heading="Recuperação de senha">
      <div className="space-y-4 text-sm text-muted-foreground">
        <p>
          A recuperação de senha por e-mail ainda não está ativa: o envio de e-mails da plataforma
          será configurado em breve.
        </p>
        <p>
          Enquanto isso, fale com o suporte pelo e-mail{" "}
          <a
            href="mailto:hello@semrecusa.com.br"
            className="text-foreground underline underline-offset-4"
          >
            hello@semrecusa.com.br
          </a>{" "}
          para redefinir o acesso da sua conta.
        </p>
      </div>
      <p className="mt-5 text-center text-sm">
        <Link to="/login" className="underline underline-offset-4">
          Voltar para o login
        </Link>
      </p>
    </AuthShell>
  );
}
