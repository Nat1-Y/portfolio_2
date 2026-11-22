"use client";

import { motion } from "framer-motion";
import { Blocks, Cloud, Database, Layout, Puzzle, Server, Smartphone } from "lucide-react";
import { skillGroups } from "@/lib/data";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    Frontend: Layout,
    Backend: Server,
    Databases: Database,
    "Browser Extensions": Puzzle,
    "Tooling & Cloud": Cloud,
    Mobile: Smartphone,
};

export default function Skills() {
    return (
        <section id="skills" aria-labelledby="skills-heading" className="relative scroll-mt-24 py-24">
            <div className="container mx-auto px-4">
                <header className="mb-12 max-w-2xl">
                    <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.25em] text-red-500">
                        <Blocks className="h-4 w-4" aria-hidden="true" /> MODUS OPERANDI
                    </p>
                    <h2 id="skills-heading" className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                        Skills &amp; tools
                    </h2>
                    <p className="mt-4 text-lg text-zinc-400">
                        The stack I use day to day, from the browser to the database.
                    </p>
                </header>

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {skillGroups.map((group, i) => {
                        const Icon = icons[group.name] ?? Blocks;
                        return (
                            <motion.li
                                key={group.name}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.06 }}
                                className="relative rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-red-900/60"
                            >
                                <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-white">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600/10 text-red-400">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    {group.name}
                                </h3>
                                <ul className="flex flex-wrap gap-2">
                                    {group.items.map((s) => (
                                        <li key={s} className="rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-sm text-zinc-300">
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
