import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell, OrDivider } from "@/components/site/AuthShell";
import { GoogleButton } from "@/components/site/GoogleButton";
import { PasswordField } from "@/components/site/PasswordField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — Sem Recusa" },
      { name: "description", content: "Log in to your Sem Recusa account." },
      { property: "og:title", content: "Log in — Sem Recusa" },
      { property: "og:description", content: "Log in to your Sem Recusa account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Login,
});

// Accounts are not connected yet: the form only shows this notice.
const notConnected = () => toast("Accounts are not connected yet.");

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    notConnected();
  };

  return (
    <AuthShell title="Log in" heading="Sign in">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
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
        <PasswordField value={password} onChange={setPassword} autoComplete="current-password" />
        <Button type="submit" className="h-11 w-full">
          Log in
        </Button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link to="/forgot" className="underline underline-offset-4">
          Forgot password?
        </Link>
      </p>
      <OrDivider />
      <GoogleButton onClick={notConnected} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        No account yet?{" "}
        <Link to="/signup" className="text-foreground underline underline-offset-4">
          Create one
        </Link>
      </p>
    </AuthShell>
  );
}
