import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import {
  MessageSquare,
  Zap,
  Shield,
  Cpu,
  Globe,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react"
import { currentUser } from "@/modules/authentication/actions"
import { UserButton } from "@/modules/authentication/components/user-button"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Models", href: "#models" },
  { label: "Docs", href: "#docs" },
  { label: "Pricing", href: "#pricing" },
]

const features = [
  {
    icon: Cpu,
    title: "Multi-Model",
    description: "Switch between GPT, Claude, Gemini, and open-source models in one conversation.",
  },
  {
    icon: MessageSquare,
    title: "Context Memory",
    description: "Persistent threads with long-context awareness across every supported provider.",
  },
  {
    icon: Zap,
    title: "Streaming",
    description: "Real-time token streaming for instant feedback and faster iterations.",
  },
  {
    icon: Shield,
    title: "Secure Auth",
    description: "Built-in email, password, and OAuth authentication with session management.",
  },
  {
    icon: Globe,
    title: "API First",
    description: "RESTful endpoints to integrate chat capabilities into any product.",
  },
  {
    icon: Sparkles,
    title: "Custom Agents",
    description: "Define personalities, tools, and workflows for specialized AI agents.",
  },
]

const highlights = [
  "OpenAI, Anthropic, Google",
  "Self-hosted option",
  "Role-based access",
]

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const user = await currentUser();

  return (
    <div className="relative min-h-screen bg-background">
      {/* Background grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--foreground) / 0.04) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 0%, black, transparent)",
        }}
      />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 text-foreground">
              <div className="flex size-7 items-center justify-center rounded-md bg-foreground text-background">
                <Sparkles className="size-4" />
              </div>
              <span className="text-sm font-semibold tracking-tight">
                Multimodal
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {session?.user ? (
              <UserButton user={user} />
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="hidden text-sm sm:inline-flex"
                >
                  <Link href="/sign-in">Log In</Link>
                </Button>
                <Button size="sm" asChild className="text-sm">
                  <Link href="/sign-up">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Now with Better Auth integration
            </div>

            <h1 className="text-balance font-sans text-5xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
              One chatbot.
              <br />
              <span className="bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground bg-clip-text text-transparent">
                Every model.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-balance text-lg text-muted-foreground sm:text-xl">
              Build, deploy, and scale AI conversations with the models you already use. Secure auth included.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild className="min-w-[160px] gap-2 text-base">
                <Link href={session?.user ? "/chat" : "/sign-up"}>
                  {session?.user ? "Start Chatting" : "Get Started"}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="min-w-[160px] gap-2 text-base"
              >
                <Link href="https://github.com">
                  <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View on GitHub
                </Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              {highlights.map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Terminal preview */}
        <section className="mx-auto max-w-5xl px-4 pb-32 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted/30 shadow-2xl shadow-foreground/5">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <div className="size-3 rounded-full bg-red-500/80" />
              <div className="size-3 rounded-full bg-amber-500/80" />
              <div className="size-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs text-muted-foreground">chat</span>
            </div>
            <div className="grid gap-px bg-border md:grid-cols-2">
              <div className="space-y-4 bg-background p-6 text-sm">
                <div className="flex gap-3">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                    U
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-muted px-4 py-2.5 text-foreground">
                    Explain multimodal AI in one sentence.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background">
                    AI
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-muted px-4 py-2.5 text-foreground">
                    Multimodal AI processes and reasons across text, images, audio, and video in a single model.
                  </div>
                </div>
              </div>
              <div className="bg-black p-6 font-mono text-xs text-white/90 dark:bg-zinc-950">
                <div className="text-muted-foreground">{"// Route any model"}</div>
                <div className="mt-2">
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">response</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-400">await</span>{" "}
                  <span className="text-blue-400">chat</span>.send({`
                `}
                  <span className="text-green-400">model</span>:{" "}
                  <span className="text-orange-400">&quot;claude-3-opus&quot;</span>,{"\n"}
                  {"  "}
                  <span className="text-green-400">messages</span>: [&quot;What do you see?&quot;]{`
                `});
                </div>
              </div>
            </div>
          </div>
        </section>

        <Separator className="mx-auto max-w-6xl" />

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Everything you need to ship AI chat.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From authentication to multi-provider routing, the stack is ready for production.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-border/50 bg-card/50 transition-colors hover:bg-muted/30"
              >
                <CardContent className="p-5">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg border border-border bg-background">
                    <feature.icon className="size-5 text-foreground" />
                  </div>
                  <h3 className="font-sans text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-muted/30 px-6 py-16 text-center sm:px-12">
            <div className="relative z-10">
              <h2 className="font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Ready to build with AI
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
                {session?.user
                  ? "Welcome back. Continue your conversation."
                  : "Start for free. No credit card required."}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {session?.user ? (
                  <Button size="lg" asChild>
                    <Link href="/chat">Start Chatting</Link>
                  </Button>
                ) : (
                  <>
                    <Button size="lg" asChild>
                      <Link href="/sign-up">Create Free Account</Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link href="/sign-in">Sign In</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 text-foreground">
            <Sparkles className="size-4" />
            <span className="text-sm font-semibold">Multimodal</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Multimodal Chatbot. Built with Next.js + Better Auth.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            {session?.user ? (
              <>
                <Link href="/" className="hover:text-foreground">Chat</Link>
                <Link href="#features" className="hover:text-foreground">Features</Link>
              </>
            ) : (
              <>
                <Link href="/sign-in" className="hover:text-foreground">Log In</Link>
                <Link href="/sign-up" className="hover:text-foreground">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
