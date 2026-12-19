"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type SkillCategory = {
    title: string;
    skills: string[];
    muted?: boolean;
};

const skillCategories: SkillCategory[] = [
    {
        title: "Backend",
        skills: ["PHP", "Laravel", "Filament", "MySQL", "PostgreSQL", "SQL", "RESTful APIs", "JWT authentication", "Python", "FastAPI"],
    },
    { title: "Frontend", skills: ["React", "TypeScript", "HTML/CSS", "Tailwind CSS", "Bootstrap"] },
    { title: "CMS", skills: ["WordPress", "Drupal"] },
    {
        title: "Infrastructure",
        skills: ["Linux (Ubuntu)", "Apache", "NGINX", "Docker", "Git", "Windows Server", "Redis"],
    },
    {
        title: "Data & AI",
        skills: ["pandas", "scikit-learn", "XGBoost", "SHAP", "LangChain", "RAG", "MongoDB Atlas Vector Search"],
    },
    {
        title: "AI-assisted development",
        skills: ["Claude Code", "Spec Driven Development", "Agentic Software Framework"],
    },
    { title: "Familiar with", skills: ["Node.js", "Next.js", "GitHub Actions", "PHPUnit", "pytest"], muted: true },
];

export function Skills() {
    return (
        <section id="skills" className="scroll-mt-16 py-[clamp(4rem,8vw,8rem)]">
            <div className="mx-auto max-w-[1280px] px-6">
                <SectionHeading index="03" label="Skills" title="Tools I work with" />

                <dl>
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.42, ease: "easeOut", delay: index * 0.08 }}
                            className="grid gap-2 border-t border-[color:var(--border)] py-5 md:grid-cols-12 md:gap-6"
                        >
                            <dt className="text-sm font-medium uppercase tracking-wider text-[color:var(--muted-foreground)] md:col-span-3">
                                {category.title}
                            </dt>
                            <dd
                                className={cn(
                                    "text-lg md:col-span-9",
                                    category.muted && "text-[color:var(--muted-foreground)]"
                                )}
                            >
                                {category.skills.join(", ")}
                            </dd>
                        </motion.div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
