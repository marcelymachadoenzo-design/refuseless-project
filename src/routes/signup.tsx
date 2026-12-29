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
      { title: "Create an account — Sem Recusa" },
      { name: "description", content: "Create a Sem Recusa account to get an API key." },
      { property: "og:title", content: "Create an account — Sem Recusa" },
      { property: "og:description", content: "Create a Sem Recusa account to get an API key." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Signup,
});

// Accounts are not connected yet: the form only shows this notice.
const notConnected = () => toast("Accounts are not connected yet.");

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password is at least 8 characters.");
      return;
    }
    notConnected();
  };

  return (
    <AuthShell title="Create an account" heading="Sign up">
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
        <div>
          <PasswordField value={password} onChange={setPassword} autoComplete="new-password" />
          <p className="mt-2 text-xs text-muted-foreground">Password is at least 8 characters.</p>
        </div>
        <Button type="submit" className="h-11 w-full">
          Sign up
        </Button>
      </form>
      <OrDivider />
      <GoogleButton onClick={notConnected} />
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="text-foreground underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
