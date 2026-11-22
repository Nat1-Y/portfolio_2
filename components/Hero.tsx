"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { profileData, featuredProject } from "@/lib/data";

const item = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
});

export default function Hero() {
    const { contact } = profileData;

    return (
        <section
            id="top"
            aria-label="Introduction"
            className="relative grid min-h-[calc(100svh-6rem)] items-center gap-12 py-10 lg:grid-cols-[1.4fr_1fr]"
        >
            <div className="relative border-l-2 border-red-600/40 pl-6 sm:pl-8">
                <span className="absolute -left-[3px] top-0 h-24 w-1 bg-red-600" aria-hidden="true" />

                <motion.div {...item(0)} className="mb-6 flex flex-wrap items-center gap-3">
                    <span className="-rotate-2 bg-red-600 px-3 py-1 font-mono text-xs font-bold tracking-widest text-white">
                        CASE FILE #404
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                        {profileData.availability} · {profileData.timezone}
                    </span>
                </motion.div>

                {/* LCP element: rendered without an entrance animation */}
                <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-7xl lg:text-8xl">
                    {profileData.name}
                </h1>

                <motion.p {...item(0.1)} className="mt-5 font-mono text-lg text-red-400 sm:text-2xl">
                    {profileData.title} <span className="text-zinc-500">·</span>{" "}
                    <span className="text-zinc-300">{profileData.stack.replaceAll(" · ", ", ")}</span>
                </motion.p>

                <motion.p {...item(0.15)} className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
                    {profileData.tagline} Most recently I launched{" "}
                    <a href="#projects" className="font-semibold text-white underline decoration-red-500 decoration-2 underline-offset-4 hover:text-red-300">
                        {featuredProject.title}
                    </a>
                    , a paid Chrome extension for website QA, on the Chrome Web Store.
                </motion.p>

                <motion.div {...item(0.2)} className="mt-8 flex flex-wrap gap-3">
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-bold text-white shadow-lg shadow-red-900/30 transition-colors hover:bg-red-500"
                    >
                        <Sparkles className="h-4 w-4" aria-hidden="true" /> View SiteProof
                    </a>
                    <a
                        href={contact.cv}
                        download
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-600 bg-zinc-900 px-5 py-3 font-bold text-white transition-colors hover:border-zinc-400"
                    >
                        <Download className="h-4 w-4" aria-hidden="true" /> Download CV
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-3 py-3 font-bold text-zinc-200 underline-offset-4 hover:text-white hover:underline"
                    >
                        Contact <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                </motion.div>

                <motion.ul {...item(0.25)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-400">
                    <li className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4" aria-hidden="true" /> {profileData.location}
                    </li>
                    <li>
                        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                            <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                        </a>
                    </li>
                    <li>
                        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                            <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                        </a>
                    </li>
                    <li>
                        <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-white">
                            <Mail className="h-4 w-4" aria-hidden="true" /> Email
                        </a>
                    </li>
                </motion.ul>
            </div>

            <motion.figure {...item(0.15)} className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
                <div className="relative rotate-2 bg-white p-3 pb-14 shadow-2xl shadow-black/60 transition-transform duration-300 hover:rotate-0">
                    <span className="absolute -top-2 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border border-red-900 bg-red-600 shadow" aria-hidden="true" />
                    <div className="relative aspect-square overflow-hidden bg-zinc-200">
                        <Image
                            src={profileData.headshot}
                            alt={`Portrait of ${profileData.name}`}
                            fill
                            priority
                            sizes="(min-width: 1024px) 400px, 340px"
                            className="object-cover"
                        />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-3 text-center font-typewriter text-sm font-bold uppercase tracking-widest text-zinc-800">
                        {profileData.name}
                    </figcaption>
                </div>
            </motion.figure>
        </section>
    );
}
