"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-[var(--muted)] text-sm font-medium mb-6 backdrop-blur-sm border border-[color:var(--border)]">
                        Available for freelance work
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[color:var(--foreground)] via-[color:var(--foreground)] to-[color:var(--muted-foreground)]">
                        Building Digital <br />
                        Experiences
                    </h1>
                    <p className="text-xl text-[color:var(--muted-foreground)] max-w-2xl mx-auto mb-10">
                        I&apos;m a full-stack developer passionate about building accessible, pixel-perfect, and performant web applications.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="#projects"
                            className="px-8 py-3 bg-[var(--accent)] text-[color:var(--accent-foreground)] font-bold rounded-full transition-opacity hover:opacity-90 flex items-center gap-2"
                        >
                            View Projects <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-[var(--muted)] text-[color:var(--foreground)] font-bold rounded-full transition-colors border border-[color:var(--border)] backdrop-blur-sm hover:bg-[var(--card-hover)]"
                        >
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
