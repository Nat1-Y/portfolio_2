"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Chrome, FileText } from "lucide-react";
import { featuredProject as fp, projects, type Project } from "@/lib/data";

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.5 },
};

function TechChips({ tech, tone = "dark" }: { tech: string[]; tone?: "dark" | "light" }) {
    return (
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {tech.map((t) => (
                <li
                    key={t}
                    className={
                        tone === "dark"
                            ? "rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-300"
                            : "rounded-full border border-zinc-300 bg-white px-3 py-1 font-mono text-xs text-zinc-700"
                    }
                >
                    {t}
                </li>
            ))}
        </ul>
    );
}

function StoryRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="grid gap-1 sm:grid-cols-[88px_1fr] sm:gap-4">
            <dt className="pt-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-red-400">{label}</dt>
            <dd className="text-sm leading-relaxed text-zinc-300">{children}</dd>
        </div>
    );
}

function FeaturedProject() {
    return (
        <motion.article
            {...fadeUp}
            aria-labelledby="siteproof-title"
            className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 shadow-2xl"
        >
            {/* Case-file tab */}
            <div className="absolute left-0 top-0 z-10 rounded-br-lg bg-[#e2d5b5] px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-red-900">
                {fp.id} · FLAGSHIP
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
                {/* Visual */}
                <div className="relative border-b border-zinc-800 bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.25),transparent_60%)] p-5 pt-12 sm:p-8 sm:pt-14 lg:border-b-0 lg:border-r">
                    <div className="overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900 shadow-2xl">
                        <div className="flex items-center gap-1.5 border-b border-zinc-800 px-3 py-2" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                            <span className="ml-3 truncate font-mono text-[11px] text-zinc-400">SiteProof · side panel audit</span>
                        </div>
                        <div className="relative aspect-[16/10]">
                            <Image
                                src={fp.image!}
                                alt={fp.imageAlt!}
                                fill
                                sizes="(min-width: 1024px) 55vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="relative -mt-10 ml-auto mr-2 hidden w-2/5 overflow-hidden rounded-md border border-zinc-700 shadow-2xl sm:block">
                        <div className="relative aspect-[16/10]">
                            <Image
                                src={fp.secondaryImage!}
                                alt={fp.secondaryImageAlt!}
                                fill
                                sizes="25vw"
                                className="object-cover object-left"
                            />
                        </div>
                    </div>
                </div>

                {/* Story */}
                <div className="flex flex-col gap-6 p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                        <Image src={fp.icon!} alt="" width={56} height={56} className="rounded-xl" />
                        <div>
                            <h3 id="siteproof-title" className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                                {fp.title}
                            </h3>
                            <p className="mt-1 text-zinc-400">{fp.tagline}</p>
                        </div>
                    </div>

                    <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        {fp.status}
                    </p>

                    <dl className="space-y-3">
                        <StoryRow label="Problem">{fp.problem}</StoryRow>
                        <StoryRow label="Built">{fp.solution}</StoryRow>
                        <StoryRow label="Result">{fp.result}</StoryRow>
                    </dl>

                    <TechChips tech={fp.tech} />

                    <div className="mt-auto flex flex-wrap gap-3">
                        <a
                            href={fp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition-colors hover:bg-zinc-200"
                        >
                            <Chrome className="h-4 w-4" aria-hidden="true" />
                            {fp.linkLabel}
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Hard problems */}
            <div className="border-t border-zinc-800 p-6 sm:p-8">
                <h4 className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                    Hard problems solved
                </h4>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {fp.highlights!.map((h) => (
                        <li key={h.title} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
                            <p className="mb-2 flex items-center gap-2 font-semibold text-white">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                                {h.title}
                            </p>
                            <p className="text-sm leading-relaxed text-zinc-400">{h.body}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.article>
    );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.article
            {...fadeUp}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="relative flex flex-col rounded-xl bg-[#f0e6d2] p-6 text-zinc-900 shadow-xl"
        >
            <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                    <p className="font-mono text-[11px] font-bold tracking-widest text-red-800">{project.id}</p>
                    <h3 className="mt-1 font-typewriter text-2xl font-bold">{project.title}</h3>
                    <p className="text-sm text-zinc-600">{project.tagline}</p>
                </div>
                <span className="shrink-0 -rotate-6 border-2 border-red-800/70 px-2 py-0.5 font-mono text-[10px] font-black uppercase text-red-800/80">
                    {project.status}
                </span>
            </div>

            <dl className="mb-5 space-y-2 text-sm leading-relaxed text-zinc-700">
                <div>
                    <dt className="inline font-bold text-zinc-900">Problem: </dt>
                    <dd className="inline">{project.problem}</dd>
                </div>
                <div>
                    <dt className="inline font-bold text-zinc-900">Built: </dt>
                    <dd className="inline">{project.solution}</dd>
                </div>
                <div>
                    <dt className="inline font-bold text-zinc-900">Result: </dt>
                    <dd className="inline">{project.result}</dd>
                </div>
            </dl>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
                <TechChips tech={project.tech} tone="light" />
                {project.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-bold text-red-800 underline-offset-4 hover:underline"
                    >
                        {project.linkLabel ?? "Visit"}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                )}
            </div>
        </motion.article>
    );
}

export default function Evidence() {
    return (
        <section id="projects" aria-labelledby="projects-heading" className="relative scroll-mt-24 py-24">
            <div className="container mx-auto px-4">
                <header className="mb-12 max-w-2xl">
                    <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.25em] text-red-500">
                        <FileText className="h-4 w-4" aria-hidden="true" /> EVIDENCE BOARD
                    </p>
                    <h2 id="projects-heading" className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                        Selected work
                    </h2>
                    <p className="mt-4 text-lg text-zinc-400">
                        Products I&apos;ve designed, built and shipped, starting with the one I took from idea to the Chrome Web Store on my own.
                    </p>
                </header>

                <FeaturedProject />

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {projects.map((p, i) => (
                        <ProjectCard key={p.title} project={p} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
