import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { AuthShell, OrDivider } from "@/components/site/AuthShell";
import { GoogleButton } from "@/components/site/GoogleButton";
import { PasswordField } from "@/components/site/PasswordField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { describeGatewayError, login } from "@/lib/gateway";
import { setSession } from "@/lib/session";

const searchSchema = z.object({
  redirect: z.string().optional(),
});

export const Route = createFileRoute("/login")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Entrar — Sem Recusa" },
      { name: "description", content: "Entre na sua conta da Sem Recusa." },
      { property: "og:title", content: "Entrar — Sem Recusa" },
      { property: "og:description", content: "Entre na sua conta da Sem Recusa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Login,
});

const googleSoon = () => toast("O login com Google será ativado em breve.");

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const data = await login(username.trim(), password);
      setSession({
        token: data.access_token,
        expiresAt: data.access_expires_at || null,
        user: data.user,
      });
      toast.success(`Bem-vindo de volta, ${data.user.username}!`);
      const target = redirect && redirect.startsWith("/") ? redirect : "/console";
      await navigate({ to: target });
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Entrar" heading="Acesse sua conta">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail ou usuário</Label>
          <Input
            id="email"
            type="text"
            autoComplete="username"
            required
            placeholder="seu usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-11 bg-muted"
          />
        </div>
        <PasswordField value={password} onChange={setPassword} autoComplete="current-password" />
        <Button type="submit" className="h-11 w-full" disabled={loading}>
          {loading ? "Entrando…" : "Entrar"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link to="/forgot" className="underline underline-offset-4">
          Esqueceu a senha?
        </Link>
      </p>
      <OrDivider />
      <GoogleButton onClick={googleSoon} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Ainda não tem conta?{" "}
        <Link to="/signup" className="text-foreground underline underline-offset-4">
          Crie uma
        </Link>
      </p>
    </AuthShell>
  );
}
