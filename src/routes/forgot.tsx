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
      { title: "Reset password — Sem Recusa" },
      { name: "description", content: "Reset the password of your Sem Recusa account." },
      { property: "og:title", content: "Reset password — Sem Recusa" },
      { property: "og:description", content: "Reset the password of your Sem Recusa account." },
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
    toast("Accounts are not connected yet.");
  };

  return (
    <AuthShell title="Reset password" heading="Email">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email" className="sr-only">
            Email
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
            We will send a 6-digit code. One request every 15 minutes.
          </p>
        </div>
        <Button type="submit" className="h-11 w-full">
          Send code
        </Button>
      </form>
      <p className="mt-5 text-center text-sm">
        <Link to="/login" className="underline underline-offset-4">
          Back to log in
        </Link>
      </p>
    </AuthShell>
  );
}
