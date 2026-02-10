"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { href: "/", label: "Index" },
    { href: "/blog", label: "Blog" },
    { href: "/links", label: "Links" },
];

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border-color bg-background/80 backdrop-blur-md">
            <nav
                className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between"
                aria-label="Main navigation"
            >
                {/* Logo / Name */}
                <Link
                    href="/"
                    className="text-lg font-bold text-foreground hover:text-terminal-green transition-colors duration-300 font-mono"
                >
                    <span className="text-terminal-green">~/</span>YourName
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-8" role="list">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="relative text-sm text-text-muted hover:text-terminal-green transition-colors duration-300 font-mono group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-terminal-green transition-all duration-300 group-hover:w-full" />
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                >
                    <motion.span
                        className="block w-5 h-[1.5px] bg-foreground origin-center"
                        animate={
                            isMobileMenuOpen
                                ? { rotate: 45, y: 4.5 }
                                : { rotate: 0, y: 0 }
                        }
                        transition={{ duration: 0.2 }}
                    />
                    <motion.span
                        className="block w-5 h-[1.5px] bg-foreground"
                        animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                        transition={{ duration: 0.1 }}
                    />
                    <motion.span
                        className="block w-5 h-[1.5px] bg-foreground origin-center"
                        animate={
                            isMobileMenuOpen
                                ? { rotate: -45, y: -4.5 }
                                : { rotate: 0, y: 0 }
                        }
                        transition={{ duration: 0.2 }}
                    />
                </button>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="md:hidden overflow-hidden border-t border-border-color bg-background/95 backdrop-blur-md"
                    >
                        <ul className="flex flex-col p-6 gap-4" role="list">
                            {navLinks.map((link, index) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-sm text-text-muted hover:text-terminal-green transition-colors duration-300 font-mono"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <span className="text-terminal-green mr-2">&gt;</span>
                                        {link.label}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
