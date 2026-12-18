"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleNotchIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { login, type LoginState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const next = useSearchParams().get("next") ?? "/";
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next} />

      <div className="space-y-2">
        <Label htmlFor="email">Work email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="you@alterera.net"
          defaultValue={state.email}
          required
          autoFocus
          className="h-10"
          aria-invalid={!!state.error || undefined}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="h-10"
          aria-invalid={!!state.error || undefined}
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="flex items-start gap-2 border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          <WarningCircleIcon weight="fill" className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" className="h-10 w-full text-sm" disabled={pending}>
        {pending && <CircleNotchIcon className="size-4 animate-spin" />}
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
