"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { profileData } from "@/lib/data";

export default function Experience() {
    const { experience, education } = profileData;

    return (
        <section id="experience" aria-labelledby="experience-heading" className="relative scroll-mt-24 border-t border-red-900/30 bg-black/40 py-24">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(30,30,30,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(30,30,30,0.5)_1px,transparent_1px)] bg-[size:40px_40px]" aria-hidden="true" />

            <div className="container relative mx-auto px-4">
                <header className="mb-12 max-w-2xl">
                    <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.25em] text-red-500">
                        <Briefcase className="h-4 w-4" aria-hidden="true" /> CHRONOLOGY
                    </p>
                    <h2 id="experience-heading" className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                        Experience
                    </h2>
                </header>

                <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
                    <ol className="relative space-y-8 border-l border-red-900/50 pl-6 sm:pl-8">
                        {experience.map((exp, index) => (
                            <motion.li
                                key={exp.company}
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                                className="relative"
                            >
                                <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-zinc-950 bg-red-600 sm:-left-[39px]" aria-hidden="true" />
                                <article className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-6">
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                        <h3 className="text-xl font-bold text-white">
                                            {exp.position}{" "}
                                            <span className="text-zinc-400">·</span>{" "}
                                            {"link" in exp && exp.link ? (
                                                <a href={exp.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-red-400 hover:text-red-300">
                                                    {exp.company}
                                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                                    <span className="sr-only">(opens in a new tab)</span>
                                                </a>
                                            ) : (
                                                <span className="text-red-400">{exp.company}</span>
                                            )}
                                        </h3>
                                        <p className="font-mono text-sm text-zinc-400">{exp.period}</p>
                                    </div>
                                    <p className="mt-1 text-sm text-zinc-400">{exp.location}</p>
                                    <ul className="mt-4 space-y-2">
                                        {exp.achievements.map((a) => (
                                            <li key={a} className="flex gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                                                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-red-500" aria-hidden="true" />
                                                {a}
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                                        {exp.tech.map((t) => (
                                            <li key={t} className="rounded-full border border-zinc-800 px-2.5 py-0.5 font-mono text-xs text-zinc-400">
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            </motion.li>
                        ))}
                    </ol>

                    <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
                        <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-6">
                            <h3 className="mb-3 flex items-center gap-2 font-bold text-white">
                                <GraduationCap className="h-5 w-5 text-red-400" aria-hidden="true" /> Education
                            </h3>
                            <p className="font-semibold text-zinc-200">{education.degree}</p>
                            <p className="text-sm text-zinc-400">{education.institution}</p>
                            <p className="text-sm text-zinc-400">{education.location}</p>
                        </div>
                        <div className="rounded-xl border border-red-900/40 bg-red-950/10 p-6">
                            <h3 className="mb-2 font-bold text-white">What I&apos;m looking for</h3>
                            <p className="text-sm leading-relaxed text-zinc-300">
                                A remote full-stack or frontend role on a product team that ships often. My {profileData.timezone} time zone overlaps fully with European hours and partly with US hours.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
