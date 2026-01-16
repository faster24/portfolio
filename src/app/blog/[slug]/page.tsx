import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { formatDate, getBlogPost, getBlogPosts } from "@/lib/blog";

type PageProps = {
    params: {
        slug: string;
    };
};

export const dynamicParams = false;

export function generateStaticParams() {
    return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
    const post = getBlogPost(params.slug);

    if (!post) {
        return {
            title: "Post not found",
        };
    }

    return {
        title: `${post.title} | Developer Portfolio`,
        description: post.excerpt,
    };
}

export default function BlogPostPage({ params }: PageProps) {
    const post = getBlogPost(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-32 pb-24">
            <section className="container mx-auto px-4">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to blog
                </Link>

                <div className="mt-8 overflow-hidden rounded-3xl border border-[color:var(--border)] bg-[var(--card)]">
                    <div className={`h-64 w-full ${post.cover}`} />
                </div>

                <div className="mt-8 max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[var(--muted)] px-3 py-1 text-xs font-semibold text-[color:var(--foreground)]">
                        {post.category}
                    </span>
                    <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
                        {post.title}
                    </h1>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted-foreground)]">
                        <span>{formatDate(post.date)}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-4 mt-12">
                <div className="max-w-3xl">
                    {post.sections.map((section) => (
                        <div key={section.title} className="mb-10">
                            <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                            {section.body.map((paragraph, index) => (
                                <p key={`${section.title}-${index}`} className="text-[color:var(--muted-foreground)] leading-relaxed mb-4">
                                    {paragraph}
                                </p>
                            ))}
                            {section.bullets && (
                                <ul className="mt-4 space-y-2 text-[color:var(--muted-foreground)] list-disc list-inside">
                                    {section.bullets.map((bullet) => (
                                        <li key={bullet}>{bullet}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}

                    <div className="mt-14 rounded-2xl border border-[color:var(--border)] bg-[var(--card)] p-8">
                        <h3 className="text-2xl font-bold">Let&apos;s build something together</h3>
                        <p className="mt-3 text-[color:var(--muted-foreground)]">
                            If this article sparked an idea, I&apos;d love to hear about it. Let&apos;s discuss how we can bring it to life.
                        </p>
                        <a
                            href="mailto:contact@example.com"
                            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[color:var(--accent-foreground)] transition-opacity hover:opacity-90"
                        >
                            Start a conversation
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
