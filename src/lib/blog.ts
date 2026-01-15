export type BlogSection = {
    title: string;
    body: string[];
    bullets?: string[];
};

export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    tags: string[];
    cover: string;
    sections: BlogSection[];
};

const blogPosts: BlogPost[] = [
    {
        slug: "designing-with-motion",
        title: "Designing Interfaces With Motion That Feel Alive",
        excerpt:
            "Motion is more than decoration. Learn how subtle transitions and intentional choreography can make a product feel confident and easy to use.",
        date: "2026-01-05",
        readTime: "6 min read",
        category: "Design",
        tags: ["Motion", "UI", "Experience"],
        cover: "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500",
        sections: [
            {
                title: "Why motion matters",
                body: [
                    "The human eye is tuned to movement. Thoughtful animation helps users understand hierarchy, discover new content, and build trust in the interface.",
                    "Start with purpose: every animation should reinforce a change of state, guide attention, or communicate system feedback.",
                ],
            },
            {
                title: "Choose the right tempo",
                body: [
                    "Micro-interactions should feel crisp and responsive. Use shorter durations for frequent actions and longer easing for narrative transitions.",
                ],
                bullets: [
                    "Quick tap feedback: 120–180ms",
                    "Panel transitions: 240–320ms",
                    "Hero reveals: 480–600ms",
                ],
            },
            {
                title: "Layering and depth",
                body: [
                    "Combine fades, slides, and blur to create depth without overwhelming the layout. Keep the motion subtle enough to never steal focus from the content.",
                ],
            },
        ],
    },
    {
        slug: "building-ui-systems",
        title: "Building a UI System That Scales With Your Team",
        excerpt:
            "A design system should empower teams, not slow them down. Here is a lightweight approach to tokens, components, and documentation that stays flexible.",
        date: "2025-12-18",
        readTime: "8 min read",
        category: "Systems",
        tags: ["Design System", "Tokens", "Process"],
        cover: "bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500",
        sections: [
            {
                title: "Start with principles",
                body: [
                    "Define a few guiding principles such as clarity, consistency, and speed. These principles help teams make decisions when a component library cannot cover every scenario.",
                ],
            },
            {
                title: "Tokenize early",
                body: [
                    "Tokens provide the shared vocabulary for color, spacing, and typography. They also make global updates fast and predictable.",
                ],
                bullets: [
                    "Color tokens that map to intent",
                    "Spacing scale with logical steps",
                    "Typography for hierarchy and rhythm",
                ],
            },
            {
                title: "Documentation keeps it alive",
                body: [
                    "A system is only as good as its usage patterns. Capture real examples, common pitfalls, and accessible defaults in your docs.",
                ],
            },
        ],
    },
    {
        slug: "nextjs-performance",
        title: "Next.js Performance Wins You Can Apply Today",
        excerpt:
            "From streaming to image optimization, here are the top adjustments that consistently improve Core Web Vitals for modern Next.js applications.",
        date: "2025-11-30",
        readTime: "7 min read",
        category: "Engineering",
        tags: ["Next.js", "Performance", "Web Vitals"],
        cover: "bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500",
        sections: [
            {
                title: "Audit before you optimize",
                body: [
                    "Run Lighthouse and WebPageTest to establish a baseline. Knowing which metric is the bottleneck keeps performance work focused and measurable.",
                ],
            },
            {
                title: "Stream content thoughtfully",
                body: [
                    "Server Components and Suspense can reduce time-to-first-byte. Prioritize the critical content first, then progressively stream secondary sections.",
                ],
                bullets: [
                    "Keep layout shifts under control",
                    "Preload fonts with the `next/font` API",
                    "Use the Image component for optimized media",
                ],
            },
            {
                title: "Measure after shipping",
                body: [
                    "Monitor real user metrics after each release. Performance can drift quickly as features evolve, so keep an eye on the trends.",
                ],
            },
        ],
    },
];

export const getBlogPosts = () => blogPosts;

export const getBlogPost = (slug: string) =>
    blogPosts.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(new Date(date));
