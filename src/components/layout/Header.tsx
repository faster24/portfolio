"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const navItems = [
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/#contact" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 z-[100] w-full border-b bg-[var(--background)] transition-colors duration-200",
                isScrolled || mobileMenuOpen ? "border-[color:var(--border)]" : "border-transparent"
            )}
        >
            <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-3 text-base font-bold tracking-tight">
                    <span className="h-4 w-4 bg-[var(--accent)]" aria-hidden="true" />
                    {site.name}
                </Link>

                <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-[color:var(--muted-foreground)] transition-colors duration-200 hover:text-[color:var(--foreground)]"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <a
                        href={`mailto:${site.email}`}
                        className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[color:var(--accent-foreground)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                    >
                        Hire Me
                    </a>
                </nav>

                <button
                    type="button"
                    className="p-2 text-[color:var(--foreground)] md:hidden"
                    onClick={() => setMobileMenuOpen((open) => !open)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-nav"
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {mobileMenuOpen && (
                <nav
                    id="mobile-nav"
                    aria-label="Mobile"
                    className="border-t border-[color:var(--border)] bg-[var(--background)] md:hidden"
                >
                    <div className="flex flex-col gap-4 px-6 py-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-lg font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <a
                            href={`mailto:${site.email}`}
                            className="rounded-lg bg-[var(--accent)] px-4 py-3 text-center font-semibold text-[color:var(--accent-foreground)]"
                        >
                            Hire Me
                        </a>
                    </div>
                </nav>
            )}
        </header>
    );
}
