"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
    SiAmazon,
    SiApache,
    SiDocker,
    SiGithubactions,
    SiGo,
    SiGraphql,
    SiLaravel,
    SiLinux,
    SiMongodb,
    SiMysql,
    SiNextdotjs,
    SiNginx,
    SiNodedotjs,
    SiPostgresql,
    SiProtocolsdotio,
    SiReact,
    SiRedis,
    SiSwagger,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si";
import { RiDatabaseLine, RiSmartphoneLine } from "react-icons/ri";

type Skill = {
    label: string;
    icon: IconType;
};

type SkillCategory = {
    title: string;
    skills: Skill[];
};

const skillCategories: SkillCategory[] = [
    {
        title: "Frontend",
        skills: [
            { label: "TypeScript", icon: SiTypescript },
            { label: "React", icon: SiReact },
            { label: "React Native", icon: RiSmartphoneLine },
            { label: "Next.js", icon: SiNextdotjs },
            { label: "TailwindCSS", icon: SiTailwindcss },
        ],
    },
    {
        title: "Backend & APIs",
        skills: [
            { label: "Node.js", icon: SiNodedotjs },
            { label: "Golang", icon: SiGo },
            { label: "Laravel", icon: SiLaravel },
            { label: "REST", icon: SiSwagger },
            { label: "gRPC", icon: SiProtocolsdotio },
            { label: "GraphQL", icon: SiGraphql },
        ],
    },
    {
        title: "Databases & Caching",
        skills: [
            { label: "PostgreSQL", icon: SiPostgresql },
            { label: "MySQL", icon: SiMysql },
            { label: "MongoDB", icon: SiMongodb },
            { label: "Redis", icon: SiRedis },
            { label: "Neo4j", icon: RiDatabaseLine },
            { label: "Pinecone", icon: RiDatabaseLine },
        ],
    },
    {
        title: "DevOps & Infrastructure",
        skills: [
            { label: "AWS", icon: SiAmazon },
            { label: "Docker", icon: SiDocker },
            { label: "CI/CD", icon: SiGithubactions },
            { label: "Linux", icon: SiLinux },
            { label: "Nginx", icon: SiNginx },
            { label: "Apache", icon: SiApache },
        ],
    },
];

export function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 z-10 relative">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">About Me</h2>
                        <p className="text-[color:var(--muted-foreground)] text-lg mb-6 leading-relaxed">
                            I am a dedicated developer with a strong foundation in modern web technologies.
                            My journey began with a curiosity for how things work on the internet, which led me to
                            master the art of building scalable and user-friendly applications.
                        </p>
                        <p className="text-[color:var(--muted-foreground)] text-lg mb-8 leading-relaxed">
                            When I&apos;m not coding, you can find me exploring new technologies, contributing to open source,
                            or sharing my knowledge with the community.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-[var(--card)] p-8 rounded-2xl border border-[color:var(--border)]"
                    >
                        <h3 className="text-xl font-bold mb-6">Technologies</h3>
                        <div className="space-y-6">
                            {skillCategories.map((category, categoryIndex) => (
                                <div key={category.title}>
                                    <h4 className="text-sm font-semibold uppercase tracking-wide text-[color:var(--muted-foreground)] mb-3">
                                        {category.title}
                                    </h4>
                                    <div className="flex flex-wrap gap-3">
                                        {category.skills.map((skill, skillIndex) => {
                                            const Icon = skill.icon;

                                            return (
                                                <motion.span
                                                    key={skill.label}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: (categoryIndex * 5 + skillIndex) * 0.05 }}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--muted)] rounded-lg text-sm font-medium text-[color:var(--foreground)] hover:bg-indigo-500/20 hover:text-indigo-300 transition-colors"
                                                >
                                                    <Icon className="h-4 w-4 text-indigo-400" />
                                                    {skill.label}
                                                </motion.span>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
