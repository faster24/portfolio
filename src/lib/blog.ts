export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    tags: string[];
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
