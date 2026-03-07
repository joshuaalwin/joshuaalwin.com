"use client";

import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";
import ScrollIndicator from "./ScrollIndicator";
import TerminalCodeBlock from "./TerminalCodeBlock";

const socialLinks = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
        href: "https://github.com",
        label: "GitHub",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
        href: "https://linkedin.com",
        label: "LinkedIn",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
        href: "https://x.com",
        label: "X",
    },
];

export default function HeroSection() {
    return (
        <section className="h-[calc(100vh-65px)] flex flex-col relative overflow-hidden">
            {/* Background layers */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />

            {/* Animated grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(0, 255, 0, 0.3) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 255, 0, 0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Radial glow from center-left */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(0,255,0,0.06),transparent_60%)]" />

            {/* Scanline effect */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.1) 2px, rgba(0,255,0,0.1) 4px)",
                }}
            />

            {/* Content — grows to fill, centers grid inside */}
            <div className="flex-1 flex items-center relative z-20 min-h-0">
                <div className="max-w-6xl mx-auto px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        {/* Left column — text */}
                        <div className="lg:col-span-5">

                            {/* Headline — Name */}
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-3"
                            >
                                <span className="text-foreground">Joshua</span>
                                <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-terminal-green via-terminal-green to-terminal-green-dim">
                                    Alwin
                                </span>
                            </motion.h1>

                            {/* Short description */}
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.25 }}
                                className="text-foreground/50 text-sm sm:text-base leading-relaxed mb-4 max-w-md"
                            >
                                Red teamer and penetration tester breaking into systems
                                &amp; securing them against real-world threats.
                            </motion.p>

                            {/* Typing subtitle — cycling roles */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4, delay: 0.35 }}
                                className="mb-5"
                            >
                                <TypingAnimation />
                            </motion.div>

                            {/* Social icons */}
                            <motion.div
                                className="flex items-center gap-3 mb-6"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                            >
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={link.label}
                                        className="w-9 h-9 rounded-lg border border-border-color/60 bg-surface/60 flex items-center justify-center text-foreground/50 transition-all duration-300 hover:border-terminal-green/40 hover:text-terminal-green hover:shadow-[0_0_12px_rgba(0,255,0,0.15)]"
                                    >
                                        {link.icon}
                                    </a>
                                ))}
                            </motion.div>

                            {/* CTA Buttons */}
                            <motion.div
                                className="flex flex-wrap gap-3"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.65 }}
                            >
                                <a
                                    href="#experience"
                                    className="group relative inline-flex items-center gap-2 px-6 py-3 bg-terminal-green text-background font-semibold text-xs rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,0,0.3)] hover:bg-terminal-green-dim uppercase tracking-wider"
                                >
                                    <span>View Work</span>
                                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                                        →
                                    </span>
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/20 text-foreground/70 font-medium text-xs rounded-lg transition-all duration-300 hover:border-terminal-green/40 hover:text-terminal-green/80 hover:shadow-[0_0_15px_rgba(0,255,0,0.08)] uppercase tracking-wider"
                                >
                                    Get In Touch
                                </a>
                            </motion.div>
                        </div>

                        {/* Right column — terminal code snippet */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="hidden lg:block lg:col-span-7"
                        >
                            <TerminalCodeBlock />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Zone 3: Scroll indicator — always visible at bottom */}
            <div className="shrink-0 relative z-20">
                <ScrollIndicator />
            </div>
        </section>
    );
}
