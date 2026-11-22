"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "@/lib/data";

export default function About() {
    const { contact } = profileData;

    return (
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 px-4 py-24">
            <div className="relative mx-auto w-full max-w-5xl bg-paper p-6 text-zinc-900 shadow-2xl sm:p-10 md:p-12">
                <div className="absolute -top-4 left-1/2 z-10 h-10 w-40 -translate-x-1/2 -rotate-1 bg-zinc-200/60 shadow-sm backdrop-blur-sm" aria-hidden="true" />

                <header className="mb-10 flex flex-col justify-between gap-2 border-b-4 border-zinc-900 pb-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="font-mono text-xs font-bold tracking-[0.25em] text-red-800">CASE FILE #404 // PROFILE</p>
                        <h2 id="about-heading" className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
                            About me
                        </h2>
                    </div>
                    <p className="font-mono text-sm text-zinc-700">
                        {profileData.location} · {profileData.timezone}
                    </p>
                </header>

                <div className="grid gap-10 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="relative mx-auto max-w-xs -rotate-2 bg-white p-3 pb-12 shadow-polaroid transition-transform duration-300 hover:rotate-0 md:max-w-none"
                        >
                            <span className="absolute -top-2 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border border-red-800 bg-red-600 shadow" aria-hidden="true" />
                            <div className="relative aspect-[4/5] overflow-hidden bg-zinc-200">
                                <Image
                                    src={profileData.portrait}
                                    alt={`${profileData.name} in a suit, standing in a studio`}
                                    fill
                                    sizes="(min-width: 768px) 360px, 320px"
                                    className="object-cover object-[50%_20%]"
                                />
                            </div>
                            <p className="absolute inset-x-0 bottom-3 text-center font-typewriter text-sm font-bold uppercase tracking-widest">
                                {profileData.title}
                            </p>
                        </motion.div>
                    </div>

                    <div className="space-y-8 md:col-span-7">
                        <div className="space-y-4 text-base leading-relaxed text-zinc-800 sm:text-lg">
                            {profileData.about.map((p) => (
                                <p key={p.slice(0, 24)}>{p}</p>
                            ))}
                        </div>

                        <dl className="grid gap-4 border-y-2 border-dashed border-zinc-400 py-6 sm:grid-cols-2">
                            {profileData.highlights.map((h) => (
                                <div key={h.label}>
                                    <dt className="font-mono text-xs font-bold uppercase tracking-widest text-red-800">{h.label}</dt>
                                    <dd className="mt-1 font-semibold text-zinc-900">{h.value}</dd>
                                </div>
                            ))}
                        </dl>

                        <ul className="flex flex-wrap gap-3">
                            <li>
                                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 bg-zinc-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-red-700">
                                    <Mail className="h-4 w-4" aria-hidden="true" /> Email me
                                </a>
                            </li>
                            <li>
                                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-zinc-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-700">
                                    <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-zinc-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-zinc-700">
                                    <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
