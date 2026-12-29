import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell } from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
  const [email, setEmail] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Accounts are not connected yet: no code is sent.
    toast("As contas ainda não estão conectadas.");
  };

  return (
    <AuthShell title="Redefinir senha" heading="E-mail">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email" className="sr-only">
            E-mail
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 bg-muted"
          />
          <p className="text-xs text-muted-foreground">
            Vamos enviar um código de 6 dígitos. Um pedido a cada 15 minutos.
          </p>
        </div>
        <Button type="submit" className="h-11 w-full">
          Enviar código
        </Button>
      </form>
      <p className="mt-5 text-center text-sm">
        <Link to="/login" className="underline underline-offset-4">
          Voltar para o login
        </Link>
      </p>
    </AuthShell>
  );
}
