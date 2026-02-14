"use client";

import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";

const heroStats = [
    { icon: "◈", text: "50+ Systems Compromised" },
    { icon: "◈", text: "12 CVEs Discovered" },
];

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden">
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

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />

            {/* Content */}
            <div className="relative z-20 max-w-3xl mx-auto px-6 pt-28 pb-20 md:pt-36 md:pb-28">
                {/* Terminal prompt */}
                <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-sm text-text-muted mb-4 font-mono"
                >
                    <span className="text-terminal-green">
                        user@portfolio:~$
                    </span>{" "}
                    <span className="text-foreground/60">whoami</span>
                </motion.p>

                {/* Name — massive */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-foreground tracking-tighter leading-[0.9] mb-4"
                    style={{
                        textShadow: "0 0 40px rgba(0, 255, 0, 0.08)",
                    }}
                >
                    JOSHUA
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-terminal-green via-terminal-green to-terminal-green-dim">
                        ALWIN
                    </span>
                </motion.h1>

                {/* Typing subtitle */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="mb-6"
                >
                    <TypingAnimation />
                </motion.div>

                {/* Inline stats */}
                <motion.div
                    className="flex flex-wrap items-center gap-4 mb-8"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    {heroStats.map((stat) => (
                        <span
                            key={stat.text}
                            className="flex items-center gap-2 text-sm text-foreground/50"
                        >
                            <span className="text-terminal-green/70 text-xs">
                                {stat.icon}
                            </span>
                            {stat.text}
                        </span>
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
                        className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-terminal-green text-background font-semibold text-sm rounded transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,0,0.3)] hover:bg-terminal-green-dim"
                    >
                        <span>View Work</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                            →
                        </span>
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-foreground/20 text-foreground/70 font-medium text-sm rounded transition-all duration-300 hover:border-terminal-green/40 hover:text-terminal-green/80 hover:shadow-[0_0_15px_rgba(0,255,0,0.08)]"
                    >
                        Get In Touch
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
