export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    tags: string[];
    cover: string;
    url: string;
};

const blogPosts: BlogPost[] = [
    {
        slug: "dummys-note-functional-programming-part-1",
        title: "Dummy's Note of Functional Programming, Part 1",
        excerpt:
            "A practical introduction to core functional programming ideas, written as a plain-language field note.",
        date: "2026-01-12",
        readTime: "6 min read",
        category: "Functional Programming",
        tags: ["Functional Programming", "Part 1", "Notes"],
        cover: "bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500",
        url: "https://medium.com/@nyiyenaing186/dummys-note-of-functional-programming-part-1-a8492937144f",
    },
    {
        slug: "dummys-note-functional-programming-part-2",
        title: "Dummy's Note of Functional Programming, Part 2",
        excerpt:
            "Continuing the walkthrough with more patterns and takeaways you can apply in daily coding work.",
        date: "2026-01-14",
        readTime: "7 min read",
        category: "Functional Programming",
        tags: ["Functional Programming", "Part 2", "Notes"],
        cover: "bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500",
        url: "https://medium.com/@nyiyenaing186/dummys-note-of-functional-programming-part-2-e03fa30cbab8",
    },
    {
        slug: "dummys-note-functional-programming-part-3",
        title: "Dummy's Note of Functional Programming, Part 3",
        excerpt:
            "Wrap up the series with a final set of functional concepts and reflections.",
        date: "2026-01-16",
        readTime: "6 min read",
        category: "Functional Programming",
        tags: ["Functional Programming", "Part 3", "Notes"],
        cover: "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500",
        url: "https://medium.com/@nyiyenaing186/dummys-note-of-functional-programming-part-3-993c3f9eac4b",
    },
];

export const getBlogPosts = () => blogPosts;

export const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(new Date(date));
