import { ArrowRight } from "lucide-react";
import { getBlogPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { BlogCard } from "@/components/ui/BlogCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LatestBlogs() {
    const posts = [...getBlogPosts()]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);

    return (
        <section id="latest-blogs" className="scroll-mt-16 py-[clamp(4rem,8vw,8rem)]">
            <div className="mx-auto max-w-[1280px] px-6">
                <SectionHeading
                    index="05"
                    label="Writing"
                    title="Latest articles"
                    description="Notes on engineering and the systems behind the products I build."
                />

                <div className="grid gap-10 md:grid-cols-12 md:gap-6">
                    {posts.map((post, index) => (
                        <div key={post.slug} className={index === 0 ? "md:col-span-6" : "md:col-span-3"}>
                            <BlogCard post={post} />
                        </div>
                    ))}
                </div>

                <a
                    href={site.medium}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--blue)] hover:underline"
                >
                    View all posts <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}
