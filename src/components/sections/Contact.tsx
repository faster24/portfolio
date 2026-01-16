"use client";

import { motion } from "framer-motion";

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-[var(--background)]">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Let&apos;s Work Together</h2>
                    <p className="text-[color:var(--muted-foreground)] text-lg mb-10">
                        Have a project in mind or just want to say hi? I&apos;m always open to discussing new opportunities and ideas.
                    </p>
                    <a
                        href="mailto:contact@example.com"
                        className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--accent)] px-8 text-sm font-bold text-[color:var(--accent-foreground)] transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[color:var(--border-strong)] focus:ring-offset-2 focus:ring-offset-[color:var(--background)]"
                    >
                        Say Hello
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
