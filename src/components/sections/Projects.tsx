"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const trexImage = "data:image/png;base64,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";

const projects = [
    {
        title: "Trex ( React Clone )",
        description:
            "Trex is an educational React clone built to explore how React works behind the scenes, from rendering to reconciliation.",
        tags: ["Vanilla JavaScript"],
        image: "bg-[var(--muted)]",
        imageUrl: trexImage,
        link: "",
        github: "https://github.com/faster24/Trex",
    },
    {
        title: "ME-Travel (Travel Booking Platform)",
        description:
            "A travel booking experience built for Myanmar, helping customers discover trips, browse itineraries, and plan getaways with ease.",
        tags: ["Laravel", "React", "CI/CD", "REST", "AWS", "MySQL", "TailwindCSS"],
        image: "bg-[var(--muted)]",
        imageUrl: "/assets/ME-Travel.png",
        link: "https://tripsmyanmar.com",
        github: "",
    },
    {
        title: "University Learning Management System",
        description: "A centralized LMS for universities to manage courses, content delivery, and student progress tracking.",
        tags: ["Node.js", "Next.js", "Laravel", "Tailwind", "REST", "Nginx"],
        image: "bg-[var(--muted)]",
        imageUrl: "/assets/LMS.png",
        link: "",
        github: "https://github.com/faster24/electronic-dep-LMS",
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
                    {projects.map((project, index) => {
                        const headerStyle = project.imageUrl
                            ? { backgroundImage: `url(${project.imageUrl})` }
                            : undefined;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group bg-[var(--card)] border border-[color:var(--border)] rounded-2xl overflow-hidden transition-all hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                            >
                                <div
                                    className={`h-48 w-full bg-cover bg-center ${project.image}`}
                                    style={headerStyle}
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-[color:var(--muted-foreground)] mb-4">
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
                                        {project.link ? (
                                            <a
                                                href={project.link}
                                                className="flex items-center gap-2 text-sm font-medium hover:text-indigo-400 transition-colors"
                                            >
                                                <ExternalLink className="w-4 h-4" /> Live Demo
                                            </a>
                                        ) : null}
                                        {project.github ? (
                                            <a
                                                href={project.github}
                                                className="flex items-center gap-2 text-sm font-medium hover:text-indigo-400 transition-colors"
                                            >
                                                <Github className="w-4 h-4" /> Source
                                            </a>
                                        ) : null}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
