"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Book = {
    title: string;
    author: string;
    description: string;
    image: string;
    year: string;
    status: "Reading" | "Recommended";
};

const books: Book[] = [
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        description:
            "A classic guide to writing readable, maintainable code with practical principles and real-world examples.",
        image: "/assets/CleanCode.jpg",
        year: "2008",
        status: "Recommended",
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        description:
            "An actionable framework for building good habits and breaking bad ones through small, consistent changes.",
        image: "/assets/atomic-habits.jpg",
        year: "2018",
        status: "Recommended",
    },
    {
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        description:
            "A deep dive into building reliable, scalable systems with modern data infrastructure patterns.",
        image: "/assets/designing-data-intensive-applications.jpg",
        year: "2017",
        status: "Reading",
    },
    {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt & David Thomas",
        description:
            "Timeless advice on becoming a better developer through practical habits and mindful craftsmanship.",
        image: "/assets/the-pragmatic-programmer.jpg",
        year: "1999",
        status: "Recommended",
    },
    {
        title: "Deep Work",
        author: "Cal Newport",
        description:
            "Strategies for focused, distraction-free work that helps produce high-value output and learning.",
        image: "/assets/deep-work.jpg",
        year: "2016",
        status: "Recommended",
    },
];

export function Books() {
    const sliderRef = useRef<HTMLDivElement>(null);

    const handleScroll = (direction: "left" | "right") => {
        if (!sliderRef.current) {
            return;
        }
        const scrollAmount = sliderRef.current.clientWidth * 0.9;
        sliderRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    return (
        <section id="books" className="scroll-mt-16 bg-[var(--surface-muted)] py-[clamp(4rem,8vw,8rem)]">
            <div className="mx-auto max-w-[1280px] px-6">
                <SectionHeading
                    index="06"
                    label="Reading"
                    title="Books I read & recommend"
                    description="Books that shaped how I write code and plan my work."
                />

                <div className="mb-6 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => handleScroll("left")}
                        aria-label="Scroll books left"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] border-[color:var(--border-strong)] transition-colors duration-200 hover:bg-[var(--background)]"
                    >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={() => handleScroll("right")}
                        aria-label="Scroll books right"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] border-[color:var(--border-strong)] transition-colors duration-200 hover:bg-[var(--background)]"
                    >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>

                <div
                    ref={sliderRef}
                    className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4"
                >
                    {books.map((book, index) => (
                        <motion.article
                            key={book.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.42, ease: "easeOut", delay: index * 0.08 }}
                            className="w-[260px] shrink-0 snap-start sm:w-[300px]"
                        >
                            <Image
                                src={book.image}
                                alt={`${book.title} cover`}
                                width={300}
                                height={420}
                                className="h-72 w-full rounded-lg border border-[color:var(--border)] object-cover"
                            />
                            <p className="mt-5 font-mono text-xs text-[color:var(--muted-foreground)]">
                                <span className="text-[color:var(--accent)]">{book.status}</span> · {book.year}
                            </p>
                            <h3 className="mt-2 text-lg font-bold tracking-tight">{book.title}</h3>
                            <p className="text-sm text-[color:var(--muted-foreground)]">{book.author}</p>
                            <p className="mt-3 text-sm leading-relaxed">{book.description}</p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
