"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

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
        <section id="books" className="py-24 bg-[var(--surface-muted)]">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
                >
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Books I Read & Recommend</h2>
                        <p className="text-[color:var(--muted-foreground)] max-w-2xl">
                            A rotating shelf of books that shaped how I build products, lead teams, and keep learning.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => handleScroll("left")}
                            aria-label="Scroll books left"
                            className="h-10 w-10 rounded-full border border-[color:var(--border)] bg-[var(--card)] text-[color:var(--foreground)] transition hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                        >
                            <ChevronLeft className="h-5 w-5 mx-auto" />
                        </button>
                        <button
                            type="button"
                            onClick={() => handleScroll("right")}
                            aria-label="Scroll books right"
                            className="h-10 w-10 rounded-full border border-[color:var(--border)] bg-[var(--card)] text-[color:var(--foreground)] transition hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                        >
                            <ChevronRight className="h-5 w-5 mx-auto" />
                        </button>
                    </div>
                </motion.div>

                <div
                    ref={sliderRef}
                    className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
                >
                    {books.map((book, index) => (
                        <motion.article
                            key={book.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="min-w-[260px] sm:min-w-[320px] max-w-sm snap-start rounded-2xl border border-[color:var(--border)] bg-[var(--card)] p-6 transition hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                        >
                            <div className="relative mb-5 overflow-hidden rounded-xl border border-[color:var(--border)]">
                                <Image
                                    src={book.image}
                                    alt={`${book.title} cover`}
                                    width={320}
                                    height={420}
                                    className="h-60 w-full object-cover"
                                />
                                <span className="absolute left-3 top-3 rounded-full bg-[var(--surface-elevated)] px-3 py-1 text-xs font-semibold text-[color:var(--foreground)]">
                                    {book.status}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold mb-1">{book.title}</h3>
                            <p className="text-sm text-indigo-500 mb-3">{book.author}</p>
                            <p className="text-[color:var(--muted-foreground)] text-sm leading-relaxed mb-4">{book.description}</p>
                            <div className="flex items-center justify-between text-xs font-medium text-[color:var(--muted-foreground)]">
                                <span>Published {book.year}</span>
                                <span>Personal Shelf</span>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
