import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "@/lib/data";

export default function Contact() {
    const { contact } = profileData;

    return (
        <section id="contact" aria-labelledby="contact-heading" className="relative scroll-mt-24 border-t border-zinc-800 py-24">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="mb-3 font-mono text-xs font-bold tracking-[0.25em] text-red-500">CLOSE THE CASE</p>
                    <h2 id="contact-heading" className="text-4xl font-black tracking-tight text-white sm:text-6xl">
                        Let&apos;s build something together
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">
                        I&apos;m {profileData.availability.toLowerCase()} as a full-stack or frontend engineer. The fastest way to reach me is email.
                    </p>

                    <a
                        href={`mailto:${contact.email}`}
                        className="mt-10 inline-flex max-w-full items-center gap-3 rounded-xl bg-white px-6 py-4 text-base font-bold text-zinc-950 shadow-xl transition-colors hover:bg-zinc-200 sm:text-lg"
                    >
                        <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{contact.email}</span>
                    </a>

                    <ul className="mt-8 flex flex-wrap justify-center gap-3">
                        <li>
                            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 font-semibold text-zinc-200 transition-colors hover:border-zinc-400 hover:text-white">
                                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                            </a>
                        </li>
                        <li>
                            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 font-semibold text-zinc-200 transition-colors hover:border-zinc-400 hover:text-white">
                                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                            </a>
                        </li>
                        <li>
                            <a href={contact.cv} download className="inline-flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/10 px-4 py-2.5 font-semibold text-red-200 transition-colors hover:bg-red-600/20">
                                <Download className="h-4 w-4" aria-hidden="true" /> Download CV (PDF)
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <footer className="container mx-auto mt-24 flex flex-col items-center justify-between gap-2 px-4 text-sm text-zinc-500 sm:flex-row">
                <p>© {new Date().getFullYear()} {profileData.name}</p>
                <p>Built with Next.js, Tailwind CSS and Framer Motion · Deployed on Vercel</p>
            </footer>
        </section>
    );
}
