"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { site } from "@/lib/site";

const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: "easeOut" as const } },
};

export function Hero() {
    return (
        <section className="pb-[clamp(4rem,8vw,8rem)] pt-28 md:pt-32">
            <motion.div
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.08 }}
                className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 md:grid-cols-12 md:gap-6"
            >
                <motion.div variants={fadeUp} className="md:col-span-8">
                    <p className="mb-6 font-mono text-sm text-[color:var(--muted-foreground)]">
                        <span className="text-[color:var(--accent)]">●</span> Open to full-time, part-time or remote roles
                    </p>
                    <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-bold leading-[0.9] tracking-tighter">
                        Nyi Ye
                        <br />
                        Naing<span className="text-[color:var(--accent)]">.</span>
                    </h1>
                </motion.div>

                <motion.div variants={fadeUp} className="flex flex-col justify-end md:col-span-4">
                    <dl className="mb-8 grid grid-cols-3 gap-4 border-t-2 border-[color:var(--foreground)] pt-4 text-sm md:grid-cols-1 md:gap-2">
                        <div>
                            <dt className="sr-only">Role</dt>
                            <dd className="font-bold">Full-Stack Developer</dd>
                        </div>
                        <div>
                            <dt className="sr-only">Location</dt>
                            <dd className="text-[color:var(--muted-foreground)]">Pathum Thani, Thailand</dd>
                        </div>
                        <div>
                            <dt className="sr-only">Experience</dt>
                            <dd className="font-mono text-[color:var(--muted-foreground)]">4+ years</dd>
                        </div>
                    </dl>
                    <p className="mb-8 max-w-[72ch] text-[color:var(--muted-foreground)]">
                        Full-stack developer with 4+ years building PHP applications in Laravel, WordPress and Drupal on
                        MySQL and PostgreSQL — from government websites to booking platforms with payments, invoicing and
                        refunds. I own features end-to-end: REST APIs and JWT authentication on the backend, React and
                        Filament admin dashboards on the front, built closely with UX designers. I also add AI features
                        with Python and FastAPI, including RAG pipelines and LLM APIs.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <a
                            href={site.cvPath}
                            download
                            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[color:var(--accent-foreground)] transition-colors duration-200 hover:bg-[var(--accent-hover)] active:translate-y-px"
                        >
                            <Download className="h-4 w-4" aria-hidden="true" /> Download CV
                        </a>
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[color:var(--border-strong)] px-5 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-[var(--surface-muted)]"
                        >
                            View work <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
