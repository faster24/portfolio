import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog";

type BlogCardProps = Readonly<{
    post: BlogPost;
    headingLevel?: "h2" | "h3";
}>;

export function BlogCard({ post, headingLevel = "h3" }: BlogCardProps) {
    const Heading = headingLevel;

    return (
        <a
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col border-t-2 border-[color:var(--foreground)] pt-5 transition-colors duration-200"
        >
            <p className="flex flex-wrap gap-x-3 font-mono text-xs text-[color:var(--muted-foreground)]">
                <span className="text-[color:var(--accent)]">{post.category}</span>
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
            </p>
            <Heading className="mt-4 text-xl font-bold tracking-tight transition-colors duration-200 group-hover:text-[color:var(--blue)]">
                {post.title}
            </Heading>
            <p className="mt-3 line-clamp-3 text-sm text-[color:var(--muted-foreground)]">{post.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                Read on Medium <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
        </a>
    );
}
