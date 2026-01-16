import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Certifications | Developer Portfolio",
    description: "A list of professional certifications and learning milestones.",
};

type Certification = {
    name: string;
    issuer: string;
    date: string;
    credentialId: string;
    summary: string;
    url: string;
};

const certifications: Certification[] = [
    {
        name: "AWS Certified Solutions Architect",
        issuer: "Amazon Web Services",
        date: "2024",
        credentialId: "AWS-123456",
        summary: "Validated expertise in designing scalable cloud architectures and best practices.",
        url: "https://drive.google.com/",
    },
    {
        name: "Google Professional Cloud Developer",
        issuer: "Google Cloud",
        date: "2023",
        credentialId: "GCP-987654",
        summary: "Demonstrated ability to build, test, and deploy applications on Google Cloud.",
        url: "https://www.datacamp.com/",
    },
    {
        name: "Meta Front-End Developer",
        issuer: "Meta",
        date: "2022",
        credentialId: "META-456789",
        summary: "Covered advanced React patterns, UI engineering, and modern frontend tooling.",
        url: "https://www.coursera.org/",
    },
];

export default function CertificationsPage() {
    return (
        <main className="min-h-screen pt-32 pb-24">
            <section className="container mx-auto px-4">
                <div className="max-w-2xl">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Certifications</h1>
                    <p className="text-lg text-[color:var(--muted-foreground)]">
                        A focused list of certifications that reflect the skills I use in my day-to-day work.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {certifications.map((cert) => (
                        <article
                            key={cert.credentialId}
                            className="rounded-2xl border border-[color:var(--border)] bg-[var(--card)] p-6 transition hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                        >
                            <div className="flex flex-col gap-4">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                                        {cert.credentialId}
                                    </p>
                                    <h2 className="text-xl font-bold mt-3">{cert.name}</h2>
                                    <p className="text-sm text-[color:var(--muted-foreground)] mt-2">
                                        {cert.issuer} · {cert.date}
                                    </p>
                                </div>
                                <p className="text-[color:var(--muted-foreground)] leading-relaxed">
                                    {cert.summary}
                                </p>
                                <a
                                    href={cert.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-semibold text-[color:var(--foreground)] transition hover:border-[color:var(--border-strong)] hover:bg-[var(--muted)]"
                                >
                                    View Certificate
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
