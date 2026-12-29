import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell, OrDivider } from "@/components/site/AuthShell";
import { GoogleButton } from "@/components/site/GoogleButton";
import { PasswordField } from "@/components/site/PasswordField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { describeGatewayError, login, register } from "@/lib/gateway";
import { setSession } from "@/lib/session";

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

const USERNAME_RE = /^[a-zA-Z0-9_.-]{3,20}$/;
const googleSoon = () => toast("O login com Google será ativado em breve.");

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const clean = username.trim();
    if (!USERNAME_RE.test(clean)) {
      toast.error("O usuário precisa ter de 3 a 20 caracteres, só letras, números, ponto, hífen ou _.");
      return;
    }
    if (password.length < 8) {
      toast.error("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }
    setLoading(true);
    try {
      await register({ username: clean, password });
      // The gateway creates the account then signs in with it right away.
      const data = await login(clean, password);
      setSession({
        token: data.access_token,
        expiresAt: data.access_expires_at || null,
        user: data.user,
      });
      toast.success("Conta criada! Bem-vindo à Sem Recusa.");
      await navigate({ to: "/console" });
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Criar uma conta" heading="Cadastro">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="username">Nome de usuário</Label>
          <Input
            id="username"
            type="text"
            autoComplete="username"
            required
            minLength={3}
            maxLength={20}
            placeholder="ex.: maria_silva"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-11 bg-muted"
          />
          <p className="text-xs text-muted-foreground">
            De 3 a 20 caracteres. É com ele que você entra na sua conta.
          </p>
        </div>
        <div>
          <PasswordField value={password} onChange={setPassword} autoComplete="new-password" />
          <p className="mt-2 text-xs text-muted-foreground">A senha tem pelo menos 8 caracteres.</p>
        </div>
        <Button type="submit" className="h-11 w-full" disabled={loading}>
          {loading ? "Criando conta…" : "Criar conta"}
        </Button>
      </form>
      <OrDivider />
      <GoogleButton onClick={googleSoon} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Já tem uma conta?{" "}
        <Link to="/login" className="text-foreground underline underline-offset-4">
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
