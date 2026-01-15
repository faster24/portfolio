import Link from "next/link";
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
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-sm text-gray-200">
                            Blog
                        </span>
                        <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">
                            Thoughts on design, systems, and engineering
                        </h1>
                        <p className="mt-6 text-lg text-gray-400">
                            Deep dives on product craftsmanship, motion, and the habits that keep modern web teams shipping with confidence.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mt-16">
                <div className="container mx-auto px-4">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group rounded-2xl border border-white/10 bg-white/5 overflow-hidden transition-all hover:bg-white/10 hover:border-white/20"
                            >
                                <div className={`h-40 w-full ${post.cover}`} />
                                <div className="p-6">
                                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-gray-400">
                                        <span className="rounded-full bg-white/10 px-3 py-1 text-gray-200">
                                            {post.category}
                                        </span>
                                        <span>{formatDate(post.date)}</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                    <h2 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-indigo-300">
                                        {post.title}
                                    </h2>
                                    <p className="mt-3 text-sm text-gray-400 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
                                        Read article
                                        <ArrowRight className="h-4 w-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
