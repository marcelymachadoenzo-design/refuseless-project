import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell, OrDivider } from "@/components/site/AuthShell";
import { GoogleButton } from "@/components/site/GoogleButton";
import { PasswordField } from "@/components/site/PasswordField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  describeGatewayError,
  getStatus,
  login,
  register,
  sendVerificationCode,
} from "@/lib/gateway";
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
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CODE_RE = /^\d{6}$/;
const googleSoon = () => toast("O login com Google será ativado em breve.");

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const navigate = useNavigate();

  // The gateway decides whether signup needs an e-mailed code (EmailVerificationEnabled).
  const status = useQuery({
    queryKey: ["gateway-status"],
    queryFn: getStatus,
    staleTime: 60_000,
    retry: false,
  });
  const emailRequired = status.data?.email_verification === true;

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const onSendCode = async () => {
    if (sending || cooldown > 0) return;
    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL_RE.test(cleanEmail)) {
      toast.error("Informe um e-mail válido.");
      return;
    }
    setSending(true);
    try {
      await sendVerificationCode(cleanEmail);
      setCooldown(60);
      toast.success("Se o e-mail for válido, enviamos um código de 6 dígitos. Confira também o spam.");
    } catch (error) {
      toast.error(describeGatewayError(error));
    } finally {
      setSending(false);
    }
  };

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
    const cleanEmail = email.trim().toLowerCase();
    const cleanCode = code.trim();
    if (emailRequired) {
      if (!EMAIL_RE.test(cleanEmail)) {
        toast.error("Informe um e-mail válido.");
        return;
      }
      if (!CODE_RE.test(cleanCode)) {
        toast.error("Digite o código de 6 dígitos enviado para o seu e-mail.");
        return;
      }
    }
    setLoading(true);
    try {
      if (emailRequired) {
        await register({
          username: clean,
          password,
          email: cleanEmail,
          verification_code: cleanCode,
        });
      } else {
        await register({ username: clean, password });
      }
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
        {emailRequired && (
          <>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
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
                Usado para confirmar a conta e recuperar a senha.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="verification-code">Código de verificação</Label>
              <div className="flex gap-2">
                <Input
                  id="verification-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="6 dígitos"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="h-11 bg-muted font-mono tracking-[0.3em]"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 shrink-0"
                  onClick={onSendCode}
                  disabled={sending || cooldown > 0}
                >
                  {sending ? "Enviando…" : cooldown > 0 ? `Reenviar em ${cooldown}s` : "Enviar código"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Enviamos um código de 6 dígitos para o seu e-mail. Ele vale por alguns minutos.
              </p>
            </div>
          </>
        )}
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
