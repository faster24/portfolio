"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive dashboard for managing products, orders, and analytics.",
        tags: ["Next.js", "TailwindCSS", "Supabase"],
        image: "bg-gradient-to-br from-pink-500 to-rose-500", // Placeholder for actual image
        link: "#",
        github: "#",
    },
    {
        title: "AI Chat Application",
        description: "Real-time chat interface powered by modern LLMs and WebSocket technology.",
        tags: ["React", "Node.js", "OpenAI"],
        image: "bg-gradient-to-br from-indigo-500 to-blue-500",
        link: "#",
        github: "#",
    },
    {
        title: "Task Management Tool",
        description: "Collaborative task management with drag-and-drop functionality.",
        tags: ["Vue.js", "Firebase", "Pinia"],
        image: "bg-gradient-to-br from-emerald-500 to-teal-500",
        link: "#",
        github: "#",
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-24 bg-[var(--surface-muted)]">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Featured Projects</h2>
                    <p className="text-[color:var(--muted-foreground)] max-w-xl">
                        A selection of projects I&apos;ve worked on, ranging from web applications to open source tools.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-[var(--card)] border border-[color:var(--border)] rounded-2xl overflow-hidden transition-all hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                        >
                            <div className={`h-48 w-full ${project.image}`} />
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-[color:var(--muted-foreground)] mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs font-medium px-2 py-1 bg-[var(--muted)] rounded-md text-[color:var(--muted-foreground)]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4">
                                    <a
                                        href={project.link}
                                        className="flex items-center gap-2 text-sm font-medium hover:text-indigo-400 transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4" /> Live Demo
                                    </a>
                                    <a
                                        href={project.github}
                                        className="flex items-center gap-2 text-sm font-medium hover:text-indigo-400 transition-colors"
                                    >
                                        <Github className="w-4 h-4" /> Source
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
