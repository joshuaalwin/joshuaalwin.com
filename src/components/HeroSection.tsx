"use client";

import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";

export default function HeroSection() {
    return (
        <section className="pt-20 pb-6 md:pt-28 md:pb-8">
            <div className="flex flex-col gap-3">
                {/* Terminal prompt */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-sm text-text-muted"
                >
                    <span className="text-terminal-green">user@portfolio:~$</span>{" "}
                    <span className="text-foreground/70">whoami</span>
                </motion.p>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight"
                >
                    Joshua Alwin
                </motion.h1>

                {/* Typing Animation */}
                <TypingAnimation />

                {/* Subtle line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="w-16 h-[1px] bg-terminal-green/40 origin-left"
                />
            </div>
        </section>
    );
}
