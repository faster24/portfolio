import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/blog";
import { BlogCard } from "@/components/ui/BlogCard";

export const metadata: Metadata = {
    title: "Blog | Nyi Ye Naing",
    description: "Articles by Nyi Ye Naing on engineering and software systems.",
};

export default function BlogPage() {
    const posts = getBlogPosts();

    return (
        <main className="min-h-[100dvh] pb-[clamp(4rem,8vw,8rem)] pt-40">
            <div className="mx-auto max-w-[1280px] px-6">
                <div className="grid gap-6 md:grid-cols-12">
                    <p className="font-mono text-sm text-[color:var(--muted-foreground)] md:col-span-3">
                        <span className="text-[color:var(--accent)]">Blog</span> / All posts
                    </p>
                    <div className="md:col-span-9">
                        <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-tight">
                            Notes on engineering and systems
                        </h1>
                        <p className="mt-6 max-w-[72ch] text-lg text-[color:var(--muted-foreground)]">
                            Plain-language write-ups of what I learn while building web applications.
                        </p>
                    </div>
                </div>

                <div className="mt-20 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <BlogCard key={post.slug} post={post} headingLevel="h2" />
                    ))}
                </div>
            </div>
        </main>
    );
}
