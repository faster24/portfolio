"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type Project = {
    title: string;
    meta: string;
    tech: string[];
    highlights: string[];
    imageUrl?: string;
    imageAlt?: string;
    link?: string;
    github?: string;
};

const projects: Project[] = [
    {
        title: "Golf Course ERP",
        meta: "RSU Hospitality ERP Hackathon 2025 · 3rd place of 30+ teams",
        tech: ["Laravel", "PHP", "React", "Docker", "PHPUnit"],
        highlights: [
            "Built an ERP prototype for golf course management covering the essential ERP modules.",
            "Containerised with Docker and covered with PHPUnit tests.",
        ],
        imageUrl: "/assets/golf-erp-award.jpg",
        imageAlt: "Team receiving the 3rd Place Award at the CIMSO–RSU Hospitality ERP Hackathon 2025",
        github: "https://github.com/faster24/Golf-ERP",
    },
    {
        title: "StudyBuddy RAG: AI Study Assistant",
        meta: "2026",
        tech: ["FastAPI", "LangChain", "MongoDB Atlas Vector Search", "Redis", "React", "TypeScript", "Docker"],
        highlights: [
            "React/TypeScript frontend (Vite, Tailwind, shadcn/ui) and a FastAPI backend with JWT access/refresh tokens and student/admin roles.",
            "RAG pipeline that chunks uploaded PDF, Markdown and text files, embeds them with a local HuggingFace model and searches them in MongoDB Atlas Vector Search.",
            "AI tutor chat (via OpenRouter), flashcard and quiz generation, Redis caching and pytest backend tests.",
        ],
        github: "https://github.com/faster24/StudyBuddyRAG",
    },
    {
        title: "LLM API Market Tiers",
        meta: "Data mining course project, built end-to-end · 2026",
        tech: ["Python", "pandas", "scikit-learn", "XGBoost", "SHAP", "FastAPI"],
        highlights: [
            "Cleaned and merged two Kaggle datasets on 144 text LLMs, grouped the market into 7 price/quality tiers and predicted tiers with Random Forest and XGBoost.",
            "Shipped a budget-based model picker as a FastAPI service with a web demo.",
        ],
        link: "https://llm-price-classifier.vercel.app",
    },
    {
        title: "TripsMyanmar.com",
        meta: "Travel booking platform · InnoSys · 2025 – Present",
        tech: ["Laravel", "PHP", "PostgreSQL"],
        highlights: [
            "Owned the order management module end-to-end: order status workflow, admin order dashboard, and payments, invoicing and refunds.",
            "Worked with the UX designer to turn designs into working screens.",
        ],
        imageUrl: "/assets/ME-Travel.png",
        link: "https://tripsmyanmar.com",
    },
];

const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export function Projects() {
    return (
        <section id="projects" className="scroll-mt-16 bg-[var(--surface-muted)] py-[clamp(4rem,8vw,8rem)]">
            <div className="mx-auto max-w-[1280px] px-6">
                <SectionHeading
                    index="02"
                    label="Projects"
                    title="Selected work"
                    description="Production, hackathon and course projects across Laravel, React and Python/FastAPI."
                />

                <div className="grid gap-6 md:grid-cols-12">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.42, ease: "easeOut", delay: index * 0.08 }}
                            className={cn(
                                "flex flex-col overflow-hidden rounded-lg border border-[color:var(--border)] bg-[var(--card)] shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
                                spans[index % spans.length]
                            )}
                        >
                            {project.imageUrl ? (
                                <Image
                                    src={project.imageUrl}
                                    alt={project.imageAlt ?? `${project.title} screenshot`}
                                    width={1200}
                                    height={675}
                                    className="aspect-video w-full border-b border-[color:var(--border)] object-cover object-top"
                                />
                            ) : null}
                            <div className="flex flex-1 flex-col p-8">
                                <p className="font-mono text-5xl font-bold text-[color:var(--accent)]">
                                    {String(index + 1).padStart(2, "0")}
                                </p>
                                <h3 className="mt-6 text-2xl font-bold tracking-tight">{project.title}</h3>
                                <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">{project.meta}</p>
                                <ul className="mt-6 space-y-2 text-[0.9375rem]">
                                    {project.highlights.map((highlight) => (
                                        <li key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                                <p className="mt-6 font-mono text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                                    {project.tech.join(" · ")}
                                </p>
                                <div className="mt-auto flex gap-6 pt-6">
                                    {project.link ? (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--blue)] hover:underline"
                                        >
                                            <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live demo
                                        </a>
                                    ) : null}
                                    {project.github ? (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--blue)] hover:underline"
                                        >
                                            <Github className="h-4 w-4" aria-hidden="true" /> Source
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
