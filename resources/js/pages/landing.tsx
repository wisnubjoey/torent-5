import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ShieldCheck,
    Sparkles,
    Zap,
    Globe2,
    Palette,
} from 'lucide-react';

const features = [
    {
        name: 'Instant onboarding',
        description:
            'Launch projects in minutes with prebuilt authentication, settings, and navigation flows.',
        icon: Zap,
    },
    {
        name: 'Polished dark UI',
        description:
            'Production-ready Tailwind components tuned for high contrast experiences out of the box.',
        icon: Palette,
    },
    {
        name: 'Secure by default',
        description:
            'Fortify delivers encrypted sessions, two-factor authentication, and password recovery.',
        icon: ShieldCheck,
    },
    {
        name: 'Global ready',
        description:
            'Inertia SPA architecture keeps responses fast worldwide with SSR support when you need it.',
        icon: Globe2,
    },
];

export default function Landing() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Build fast. Launch dark.">
                <meta
                    name="description"
                    content="A modern Laravel + React starter kit with a blacked-out marketing experience and production-ready foundations."
                />
            </Head>
            <div className="min-h-screen bg-gradient-to-b from-black via-black to-[#080812] text-slate-100">
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 lg:px-12">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                            <Sparkles className="h-5 w-5 text-violet-300" />
                        </div>
                        <div>
                            <p className="text-lg font-semibold tracking-wide text-white">
                                Torent
                            </p>
                            <p className="text-xs uppercase tracking-[0.28em] text-white/50">
                                Build without compromise
                            </p>
                        </div>
                    </div>
                    <nav className="flex items-center gap-3 text-sm font-medium text-white/70">
                        <a
                            href="#features"
                            className="rounded-md px-3 py-2 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Features
                        </a>
                        <a
                            href="#platform"
                            className="rounded-md px-3 py-2 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Platform
                        </a>
                        {!auth.user && (
                            <div className="hidden items-center gap-3 sm:flex">
                                <Link
                                    href={login()}
                                    className="rounded-md px-3 py-2 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={register()}
                                    className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
                                >
                                    Create account
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        )}
                        {auth.user && (
                            <Link
                                href={dashboard()}
                                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
                            >
                                Go to dashboard
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        )}
                    </nav>
                </header>
                <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-20 pt-12 lg:px-12 lg:pb-32 lg:pt-20">
                    <div className="absolute inset-x-0 top-1/3 -z-10 h-[400px] bg-gradient-to-r from-violet-700/40 via-fuchsia-500/30 to-indigo-600/40 blur-[120px]" />
                    <section className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                        <div className="space-y-6">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-violet-200">
                                New release
                            </span>
                            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Build your next Laravel product with a black
                                label experience.
                            </h1>
                            <p className="max-w-xl text-lg text-white/70">
                                Ship authenticated SaaS frontends without the
                                boilerplate. Torent pairs Laravel with a refined
                                Inertia React stack so you can focus on
                                customers, not scaffolding.
                            </p>
                            <div className="flex flex-wrap items-center gap-4">
                                {!auth.user && (
                                    <Link
                                        href={register()}
                                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
                                    >
                                        Start building
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                )}
                                <a
                                    href="#features"
                                    className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
                                >
                                    Explore features
                                    <ArrowRight className="h-4 w-4" />
                                </a>
                            </div>
                            <div className="grid gap-6 sm:grid-cols-3">
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="text-3xl font-semibold text-white">
                                        15+
                                    </p>
                                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                        Ready pages
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="text-3xl font-semibold text-white">
                                        0 config
                                    </p>
                                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                        Secure auth
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="text-3xl font-semibold text-white">
                                        100%
                                    </p>
                                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                        Type-safe
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative isolate flex h-full items-center justify-center">
                            <div className="absolute inset-0 -z-10 rounded-full bg-violet-500/30 blur-3xl" />
                            <div className="h-full w-full rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-1 backdrop-blur">
                                <div className="flex h-full w-full flex-col gap-4 rounded-[28px] border border-white/10 bg-black/70 p-6 text-sm text-white/60">
                                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white">
                                        <div className="flex flex-col">
                                            <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                                                Project
                                            </span>
                                            <span className="text-base font-medium text-white">
                                                torent/app
                                            </span>
                                        </div>
                                        <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                                            Live
                                        </span>
                                    </div>
                                    <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
                                        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                                            Deployment timeline
                                        </p>
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center gap-3">
                                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                                                    01
                                                </span>
                                                <span>Install starter via CLI</span>
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                                                    02
                                                </span>
                                                <span>Configure brand palette</span>
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
                                                    03
                                                </span>
                                                <span>Launch your SaaS in days</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="mt-auto rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/20 to-indigo-500/20 p-4 text-sm text-white/80">
                                        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                                            Tip
                                        </p>
                                        <p className="mt-2">
                                            Pair with the settings dashboard to
                                            deliver subscription upgrades,
                                            notifications, and more without
                                            leaving the stack.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        id="features"
                        className="space-y-12 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur lg:p-12"
                    >
                        <div className="space-y-3">
                            <h2 className="text-3xl font-semibold text-white">
                                Everything you need to launch
                            </h2>
                            <p className="max-w-2xl text-base text-white/70">
                                We obsessed over the essentials so you can
                                obsess over your users. From auth flows to
                                dashboard scaffolding, Torent has it covered.
                            </p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2">
                            {features.map(({ name, description, icon: Icon }) => (
                                <div
                                    key={name}
                                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/70 p-6 transition hover:border-violet-400/50 hover:bg-black/60"
                                >
                                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-violet-500/40 opacity-0 transition-opacity group-hover:opacity-100" />
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-violet-200">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mt-5 text-xl font-semibold text-white">
                                        {name}
                                    </h3>
                                    <p className="mt-3 text-sm text-white/70">
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section
                        id="platform"
                        className="flex flex-col gap-10 rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 px-8 py-12 backdrop-blur lg:flex-row lg:items-center lg:px-12"
                    >
                        <div className="flex-1 space-y-4">
                            <h2 className="text-3xl font-semibold text-white">
                                Built for marketing teams and developers alike
                            </h2>
                            <p className="text-base text-white/70">
                                Marketing teams get a pixel-perfect hero,
                                story-driven sections, and conversion-ready CTA.
                                Developers unlock a fully typed Laravel +
                                Inertia foundation engineered for scale.
                            </p>
                            <div className="flex items-center gap-6 text-sm text-white/70">
                                <div>
                                    <p className="text-2xl font-semibold text-white">
                                        8x
                                    </p>
                                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                        Faster launches
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold text-white">
                                        24/7
                                    </p>
                                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                        Team support
                                    </p>
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold text-white">
                                        5 min
                                    </p>
                                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                        Setup time
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 rounded-3xl border border-white/10 bg-black/70 p-8 shadow-[0_0_60px_-24px_rgba(139,92,246,0.6)]">
                            <blockquote className="space-y-6 text-white/80">
                                <p className="text-lg italic">
                                    “Torent helped us ship our latest SaaS in
                                    days, not weeks. The dark theme landed with
                                    our audience and the auth scaffolding saved
                                    us sprint cycles.”
                                </p>
                                <footer className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
                                        <Sparkles className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            Avery Quinn
                                        </p>
                                        <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                                            Founder, Nightshift Labs
                                        </p>
                                    </div>
                                </footer>
                            </blockquote>
                        </div>
                    </section>
                    <section className="flex flex-col items-center justify-between gap-6 rounded-[32px] border border-white/10 bg-black/70 px-8 py-12 text-center lg:flex-row lg:text-left">
                        <div className="space-y-3">
                            <h2 className="text-3xl font-semibold text-white">
                                Ready to make the leap?
                            </h2>
                            <p className="text-base text-white/70">
                                Spin up your next product with a midnight-ready
                                landing page and a production-grade application
                                shell.
                            </p>
                        </div>
                        <div className="flex flex-col items-center gap-3 sm:flex-row">
                            {!auth.user && (
                                <Link
                                    href={register()}
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
                                >
                                    Join the beta
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            )}
                            <a
                                href="#features"
                                className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
                            >
                                See capabilities
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </section>
                </main>
                <footer className="border-t border-white/10 bg-black/80">
                    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                        <div>
                            <p className="text-base font-semibold text-white">
                                Torent
                            </p>
                            <p className="text-xs uppercase tracking-[0.28em] text-white/40">
                                Crafted in the dark
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <a
                                href="mailto:hello@torent.dev"
                                className="transition hover:text-white"
                            >
                                hello@torent.dev
                            </a>
                            <a
                                href="https://github.com"
                                className="transition hover:text-white"
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </a>
                            <a
                                href="https://x.com"
                                className="transition hover:text-white"
                                target="_blank"
                                rel="noreferrer"
                            >
                                X / Twitter
                            </a>
                        </div>
                        {!auth.user && (
                            <div className="flex items-center gap-3">
                                <Link
                                    href={login()}
                                    className="rounded-md px-3 py-2 transition hover:bg-white/5 hover:text-white"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={register()}
                                    className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/40 hover:text-white"
                                >
                                    Register
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        )}
                    </div>
                </footer>
            </div>
        </>
    );
}
