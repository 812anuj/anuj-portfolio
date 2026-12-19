import Link from "next/link";
import {ArrowUpRight } from "lucide-react";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden bg-[#09090b] px-6 pt-24"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 py-20 md:grid-cols-2">

                {/* Left Content */}
                <div>
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        <span className="text-sm text-emerald-300">
                            Open to opportunities
                        </span>
                    </div>

                    <p className="mb-4 text-lg text-zinc-400">
                        Hello, I&apos;m
                    </p>

                    <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
                        Anuj
                        <br />
                        <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                            Mendhe.
                        </span>
                    </h1>

                    <h2 className="mt-6 text-xl font-medium text-zinc-300 md:text-2xl">
                        Aspiring AI Engineer & Full Stack Developer
                    </h2>

                    <p className="mt-6 max-w-xl leading-8 text-zinc-400">
                        I build AI-powered applications, intelligent
                        retrieval systems, and modern web experiences.
                        Passionate about Python, LLMs, RAG, and
                        full-stack development.
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="#projects"
                            className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-3 font-medium text-white transition hover:bg-violet-600"
                        >
                            View Projects
                            <ArrowUpRight size={18} />
                        </Link>

                        <Link
                            href="#contact"
                            className="rounded-full border border-white/20 px-7 py-3 font-medium text-white transition hover:bg-white/10"
                        >
                            Contact Me
                        </Link>
                    </div>

                    {/* Social Links */}
                    <div className="mt-12 flex items-center gap-6">
                        <Link
                            href="https://github.com/812anuj"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-zinc-400 transition hover:text-white"
                        >
                            GitHub ↗
                        </Link>

                        <Link
                            href="https://www.linkedin.com/in/anuj-mendhe-005673325/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-zinc-400 transition hover:text-white"
                        >
                            LinkedIn ↗
                        </Link>
                    </div>
                </div>

                {/* Right Content */}
                <div className="relative mx-auto w-full max-w-md">
                    <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-2xl shadow-violet-500/10">

                        <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                            <span className="h-3 w-3 rounded-full bg-red-400" />
                            <span className="h-3 w-3 rounded-full bg-yellow-400" />
                            <span className="h-3 w-3 rounded-full bg-green-400" />

                            <span className="ml-auto text-xs text-zinc-500">
                                developer.ts
                            </span>
                        </div>

                        <div className="space-y-4 font-mono text-sm leading-7">
                            <p className="text-violet-400">
                                const developer = {"{"}
                            </p>

                            <p className="pl-6 text-zinc-400">
                                name: <span className="text-emerald-300">&quot;Anuj Mendhe&quot;</span>,
                            </p>

                            <p className="pl-6 text-zinc-400">
                                role: <span className="text-emerald-300">&quot;AI Engineer&quot;</span>,
                            </p>

                            <p className="pl-6 text-zinc-400">
                                passion: <span className="text-emerald-300">&quot;Building AI&quot;</span>,
                            </p>

                            <p className="pl-6 text-zinc-400">
                                learning: <span className="text-emerald-300">&quot;TypeScript&quot;</span>,
                            </p>

                            <p className="pl-6 text-zinc-400">
                                available: <span className="text-blue-400">true</span>
                            </p>

                            <p className="text-violet-400">{"}"}</p>
                        </div>
                    </div>

                    <div className="absolute -bottom-6 -right-4 rounded-xl border border-violet-400/20 bg-zinc-900 px-5 py-3 shadow-xl">
                        <p className="text-sm text-zinc-400">
                            Currently exploring
                        </p>
                        <p className="font-semibold text-violet-300">
                            TypeScript + Next.js
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}