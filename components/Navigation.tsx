"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profileData } from "@/lib/data";
import { cn } from "@/lib/utils";

const links = [
    { href: "#projects", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("");

    // Highlight the section currently in view.
    useEffect(() => {
        const sections = links
            .map((l) => document.querySelector(l.href))
            .filter((el): el is Element => el !== null);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(`#${e.target.id}`);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    // Close the mobile menu with Escape.
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen]);

    return (
        <header className="fixed inset-x-0 top-0 z-40 border-b border-zinc-800/60 bg-background/80 backdrop-blur-md">
            <nav aria-label="Main" className="container mx-auto flex h-16 items-center justify-between px-4">
                <a href="#top" className="flex items-center gap-2 font-mono text-sm font-bold tracking-widest text-white">
                    <span className="-rotate-3 bg-red-600 px-1.5 py-0.5 text-xs text-white">#404</span>
                    <span className="hidden sm:inline">NATNAEL YOHANNES</span>
                    <span className="sm:hidden">N. YOHANNES</span>
                </a>

                <ul className="hidden items-center gap-1 md:flex">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                aria-current={active === link.href ? "true" : undefined}
                                className={cn(
                                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    active === link.href ? "bg-[#e2d5b5] text-red-900" : "text-zinc-400 hover:text-white"
                                )}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li className="ml-2">
                        <a
                            href={profileData.contact.cv}
                            download
                            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-red-500"
                        >
                            <Download className="h-4 w-4" aria-hidden="true" /> CV
                        </a>
                    </li>
                </ul>

                <button
                    type="button"
                    className="rounded-md p-2 text-foreground md:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsOpen((o) => !o)}
                >
                    {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
            </nav>

            {isOpen && (
                <ul id="mobile-menu" className="flex flex-col gap-1 border-t border-zinc-800 bg-card p-4 md:hidden">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block rounded-md px-4 py-3 font-mono text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href={profileData.contact.cv}
                            download
                            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-3 text-sm font-bold text-white"
                        >
                            <Download className="h-4 w-4" aria-hidden="true" /> Download CV
                        </a>
                    </li>
                </ul>
            )}
        </header>
    );
}
