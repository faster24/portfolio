"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Rocket, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Blog", href: "/blog" },
    { name: "Certifications", href: "/certifications" },
    { name: "Contact", href: "#contact" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [theme, setTheme] = useState<"dark" | "light">("dark");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const storedTheme = window.localStorage.getItem("theme");
        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
        const initialTheme =
            storedTheme === "light" || storedTheme === "dark"
                ? storedTheme
                : prefersLight
                    ? "light"
                    : "dark";

        setTheme(initialTheme);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("theme-light", theme === "light");
        window.localStorage.setItem("theme", theme);
    }, [theme]);

    const handleThemeToggle = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b border-transparent",
                isScrolled ? "bg-[var(--surface-muted)] border-[color:var(--border)] py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-[var(--muted)] p-2 rounded-lg group-hover:bg-[var(--card-hover)] transition-colors">
                        <Rocket className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">Portfolio</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <a
                        href="mailto:contact@example.com"
                        className="px-4 py-2 bg-[var(--accent)] text-[color:var(--accent-foreground)] text-sm font-bold rounded-full transition-opacity hover:opacity-90"
                    >
                        Hire Me
                    </a>
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleThemeToggle}
                        aria-label="Toggle color theme"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] bg-[var(--card)] text-[color:var(--foreground)] transition hover:border-[color:var(--border-strong)] hover:bg-[var(--card-hover)]"
                    >
                        {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>
                    <button
                        className="md:hidden p-2 text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden absolute top-full left-0 w-full bg-[var(--surface-elevated)] border-b border-[color:var(--border)] backdrop-blur-xl"
                >
                    <div className="flex flex-col p-4 gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-lg font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <a
                            href="mailto:contact@example.com"
                            className="px-4 py-3 bg-[var(--accent)] text-[color:var(--accent-foreground)] text-center font-bold rounded-lg transition-opacity hover:opacity-90"
                        >
                            Hire Me
                        </a>
                    </div>
                </motion.div>
            )}
        </header>
    );
}
