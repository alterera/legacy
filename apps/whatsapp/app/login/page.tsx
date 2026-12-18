import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ChatsCircleIcon, CheckCircleIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

const highlights = [
  { icon: ChatsCircleIcon, text: "Reply to customers from one shared inbox" },
  { icon: CheckCircleIcon, text: "Track delivery and read receipts live" },
  { icon: ShieldCheckIcon, text: "Staff-only access with role permissions" },
];

export default function LoginPage() {
  return (
    <main className="grid min-h-svh lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-navy-800 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -bottom-40 size-[34rem] rounded-full bg-signal-400/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]"
        />

        <Image src="/brand/logo-green.svg" alt="Alterera" width={180} height={26} priority />

        <div className="relative max-w-md space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-signal-300 uppercase">
              WhatsApp Manager
            </p>
            <h1 className="text-4xl leading-tight font-semibold">
              Every customer conversation, in one place.
            </h1>
          </div>
          <ul className="space-y-4">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/80">
                <span className="grid size-8 place-items-center bg-white/10 text-signal-400">
                  <Icon weight="duotone" className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative font-mono text-xs text-white/50">
          Internal tool · Alterera Networks
        </p>
      </section>

      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="space-y-2">
            <Image
              src="/brand/logo-black.svg"
              alt="Alterera"
              width={139}
              height={20}
              className="mb-8 lg:hidden dark:invert"
              priority
            />
            <h2 className="text-2xl font-semibold">Sign in</h2>
            <p className="text-sm text-muted-foreground">
              Use your Alterera staff account to manage the company WhatsApp number.
            </p>
          </div>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
