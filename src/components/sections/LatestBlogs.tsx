import { ArrowRight } from "lucide-react";
import { formatDate, getBlogPosts } from "@/lib/blog";

export function LatestBlogs() {
    const posts = [...getBlogPosts()]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);

    return (
        <section id="latest-blogs" className="py-24 bg-[var(--background)]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Articles</h2>
                        <p className="text-[color:var(--muted-foreground)] max-w-2xl">
                            Recent writing on design, engineering, and the systems behind great products.
                        </p>
                    </div>
                    <a
                        href="https://medium.com/@nyiyenaing186"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)] hover:text-indigo-400 transition-colors"
                    >
                        View all posts
                        <ArrowRight className="h-4 w-4" />
                    </a>
                </div>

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
                                <h3 className="mt-4 text-xl font-bold text-[color:var(--foreground)] transition-colors group-hover:text-indigo-300">
                                    {post.title}
                                </h3>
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
    );
}
