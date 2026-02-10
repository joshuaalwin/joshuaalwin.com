"use client";

import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";

export default function HeroSection() {
    return (
        <section className="section-container py-24 md:py-32 lg:py-40">
            <div className="flex flex-col gap-6">
                {/* Greeting */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-terminal-green font-mono text-sm md:text-base"
                >
                    Hello, I&apos;m
                </motion.p>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight"
                >
                    YourName
                </motion.h1>

                {/* Typing Animation */}
                <TypingAnimation />

                {/* Subtle line decoration */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="w-24 h-[1px] bg-gradient-to-r from-terminal-green to-transparent origin-left mt-4"
                />
            </div>
        </section>
    );
}
