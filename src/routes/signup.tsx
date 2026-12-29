import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell, OrDivider } from "@/components/site/AuthShell";
import { GoogleButton } from "@/components/site/GoogleButton";
import { PasswordField } from "@/components/site/PasswordField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Criar uma conta — Sem Recusa" },
      { name: "description", content: "Crie uma conta na Sem Recusa para obter uma chave de API." },
      { property: "og:title", content: "Criar uma conta — Sem Recusa" },
      {
        property: "og:description",
        content: "Crie uma conta na Sem Recusa para obter uma chave de API.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Signup,
});

// Accounts are not connected yet: the form only shows this notice.
const notConnected = () => toast("As contas ainda não estão conectadas.");

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("A senha tem pelo menos 8 caracteres.");
      return;
    }
    notConnected();
  };

  return (
    <AuthShell title="Criar uma conta" heading="Cadastro">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 bg-muted"
          />
        </div>
        <div>
          <PasswordField value={password} onChange={setPassword} autoComplete="new-password" />
          <p className="mt-2 text-xs text-muted-foreground">A senha tem pelo menos 8 caracteres.</p>
        </div>
        <Button type="submit" className="h-11 w-full">
          Criar conta
        </Button>
      </form>
      <OrDivider />
      <GoogleButton onClick={notConnected} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Já tem uma conta?{" "}
        <Link to="/login" className="text-foreground underline underline-offset-4">
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
