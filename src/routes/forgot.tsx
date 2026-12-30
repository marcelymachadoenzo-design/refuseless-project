import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell } from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { describeGatewayError, sendPasswordResetEmail } from "@/lib/gateway";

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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Forgot() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const clean = email.trim().toLowerCase();
    if (!EMAIL_RE.test(clean)) {
      toast.error("Informe um e-mail válido.");
      return;
    }
    setLoading(true);
    try {
      await sendPasswordResetEmail(clean);
      // The gateway always answers the same, whether or not the e-mail exists.
      setSent(true);
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Redefinir senha" heading="Recuperação de senha">
      {sent ? (
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Se existir uma conta com{" "}
            <span className="font-mono text-foreground">{email.trim().toLowerCase()}</span>, enviamos
            um e-mail com o link para redefinir a senha. Confira a caixa de entrada e o spam.
          </p>
          <p>
            O link abre a página da sua conta, onde você gera uma nova senha. Depois é só entrar com
            ela.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail da conta</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 bg-muted"
            />
            <p className="text-xs text-muted-foreground">
              Enviamos um link de redefinição para o e-mail cadastrado na sua conta.
            </p>
          </div>
          <Button type="submit" className="h-11 w-full" disabled={loading}>
            {loading ? "Enviando…" : "Enviar link de redefinição"}
          </Button>
        </form>
      )}
      <p className="mt-5 text-center text-sm">
        <Link to="/login" className="underline underline-offset-4">
          Voltar para o login
        </Link>
      </p>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Não recebeu ou precisa de ajuda? Fale com{" "}
        <a href="mailto:hello@semrecusa.com.br" className="underline underline-offset-4">
          hello@semrecusa.com.br
        </a>
        .
      </p>
    </AuthShell>
  );
}
