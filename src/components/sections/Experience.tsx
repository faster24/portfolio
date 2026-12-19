"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Role = {
    title: string;
    company: string;
    period: string;
    context?: string;
    link?: { label: string; href: string };
    highlights: string[];
};

const roles: Role[] = [
    {
        title: "Full-Stack Developer",
        company: "InnoSys",
        period: "Jun 2025 – Present",
        context: "Startup: 4 developers and 1 UX designer",
        link: { label: "TripsMyanmar.com", href: "https://tripsmyanmar.com" },
        highlights: [
            "TripsMyanmar.com (travel booking platform): owned the order management module end-to-end, covering the order status workflow, admin order dashboard, and payments, invoicing and refunds.",
            "Built with Laravel (PHP) and PostgreSQL, working with the UX designer to turn designs into working screens.",
        ],
    },
    {
        title: "Senior Backend Developer",
        company: "MyanAnt Co.",
        period: "Jun 2024 – Dec 2024",
        link: {
            label: "MyanAnt on Google Play",
            href: "https://play.google.com/store/apps/details?id=com.myanants.app&hl=en",
        },
        highlights: [
            "Designed and built the Laravel (PHP) backend for a domestic service booking application, including JWT authentication.",
            "Built admin dashboards with Filament and React so staff could manage bookings, service providers and customers without developer help.",
            "Integrated payment and third-party APIs, following OWASP practices for input validation and authentication.",
        ],
    },
    {
        title: "Mid-level Web Developer",
        company: "Securelink Co.",
        period: "Jun 2023 – May 2024",
        highlights: [
            "Delivered client projects using Laravel, WordPress and Drupal (PHP/MySQL).",
            "Built REST APIs connecting client systems with partner platforms, replacing manual data entry between them.",
            "Wrote user documentation and trained client staff on the systems we delivered.",
        ],
    },
    {
        title: "Junior Web Developer",
        company: "Global Technology Service Provider Co.",
        period: "May 2022 – Jun 2023",
        highlights: [
            "Developed and maintained government websites using WordPress, Drupal (PHP/MySQL) and React.",
            "Handled deployments and hosting on Windows Server end-to-end.",
            "Improved the UI/UX of site pages based on client feedback.",
        ],
    },
];

export function Experience() {
    return (
        <section id="experience" className="scroll-mt-16 py-[clamp(4rem,8vw,8rem)]">
            <div className="mx-auto max-w-[1280px] px-6">
                <SectionHeading index="01" label="Experience" title="Where I've worked" />

                <ol>
                    {roles.map((role, index) => (
                        <motion.li
                            key={`${role.company}-${role.period}`}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.42, ease: "easeOut", delay: index * 0.08 }}
                            className="grid gap-4 border-t border-[color:var(--border)] py-10 md:grid-cols-12 md:gap-6"
                        >
                            <p className="font-mono text-sm text-[color:var(--muted-foreground)] md:col-span-3">
                                {role.period}
                            </p>
                            <div className="md:col-span-9">
                                <h3 className="text-2xl font-bold tracking-tight">
                                    {role.title}
                                    <span className="font-normal text-[color:var(--muted-foreground)]"> — {role.company}</span>
                                </h3>
                                {role.context ? (
                                    <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">{role.context}</p>
                                ) : null}
                                <ul className="mt-4 max-w-[72ch] space-y-2">
                                    {role.highlights.map((highlight) => (
                                        <li key={highlight} className="flex gap-3">
                                            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                                {role.link ? (
                                    <a
                                        href={role.link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--blue)] hover:underline"
                                    >
                                        {role.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                    </a>
                                ) : null}
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
