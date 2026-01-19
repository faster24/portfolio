import { ArrowRight } from "lucide-react";
import { formatDate, getBlogPosts } from "@/lib/blog";

export default function BlogPage() {
    const posts = getBlogPosts();

    return (
        <main className="min-h-screen pt-32 pb-24">
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-10 right-0 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
                    <div className="absolute bottom-10 left-0 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
                </div>
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[var(--muted)] px-4 py-1 text-sm text-[color:var(--foreground)]">
                            Blog
                        </span>
                        <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">
                            Thoughts on design, systems, and engineering
                        </h1>
                        <p className="mt-6 text-lg text-[color:var(--muted-foreground)]">
                            Deep dives on product craftsmanship, motion, and the habits that keep modern web teams shipping with confidence.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mt-16">
                <div className="container mx-auto px-4">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post) => (
                            <a
                                key={post.slug}
                                href={post.url}
                                target="_blank"
                                rel="noreferrer"
                                className="group rounded-2xl border border-[color:var(--border)] bg-[var(--card)] overflow-hidden transition-all hover:bg-[var(--card-hover)] hover:border-[color:var(--border-strong)]"
                            >
                                <div className={`h-40 w-full ${post.cover}`} />
                                <div className="p-6">
                                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[color:var(--muted-foreground)]">
                                        <span className="rounded-full bg-[var(--muted)] px-3 py-1 text-[color:var(--foreground)]">
                                            {post.category}
                                        </span>
                                        <span>{formatDate(post.date)}</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                    <h2 className="mt-4 text-xl font-bold text-[color:var(--foreground)] transition-colors group-hover:text-indigo-300">
                                        {post.title}
                                    </h2>
                                    <p className="mt-3 text-sm text-[color:var(--muted-foreground)] line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]">
                                        Read article
                                        <ArrowRight className="h-4 w-4" />
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
