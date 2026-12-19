"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";

const ghostClass =
    "inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[color:var(--border-strong)] px-5 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-[var(--surface-muted)]";

export function Contact() {
    return (
        <section id="contact" className="scroll-mt-16 py-[clamp(4rem,8vw,8rem)]">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="mx-auto grid max-w-[1280px] gap-10 border-t-2 border-[color:var(--foreground)] px-6 pt-10 md:grid-cols-12 md:gap-6"
            >
                <p className="font-mono text-sm text-[color:var(--muted-foreground)] md:col-span-3">
                    <span className="text-[color:var(--accent)]">07</span> / Contact
                </p>
                <div className="md:col-span-9">
                    <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-tighter">
                        Let&apos;s work together<span className="text-[color:var(--accent)]">.</span>
                    </h2>
                    <p className="mt-6 max-w-[72ch] text-lg text-[color:var(--muted-foreground)]">
                        Available for full-time, part-time or remote roles. Email is the fastest way to reach me.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <a
                            href={`mailto:${site.email}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[color:var(--accent-foreground)] transition-colors duration-200 hover:bg-[var(--accent-hover)] active:translate-y-px"
                        >
                            <Mail className="h-4 w-4" aria-hidden="true" /> {site.email}
                        </a>
                        <a href={site.linkedin} target="_blank" rel="noreferrer" className={ghostClass}>
                            <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                        </a>
                        <a href={site.github} target="_blank" rel="noreferrer" className={ghostClass}>
                            <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
