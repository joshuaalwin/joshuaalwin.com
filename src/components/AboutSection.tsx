"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
    { value: 50, suffix: "+", label: "Systems Compromised" },
    { value: 30, suffix: "+", label: "Red Team Engagements" },
    { value: 12, suffix: "", label: "CVEs Discovered" },
    { value: 2, suffix: "+", label: "Years Experience" },
];

function AnimatedCounter({
    target,
    suffix,
    isInView,
}: {
    target: number;
    suffix: string;
    isInView: boolean;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const duration = 1800;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isInView, target]);

    return (
        <span>
            {count}
            {suffix}
        </span>
    );
}

export default function AboutSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <div ref={ref}>
            {/* Bio paragraphs */}
            <motion.div
                className="space-y-4 mb-8"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <p className="text-foreground/70 text-sm leading-relaxed">
                    I&apos;m a{" "}
                    <span className="text-foreground font-medium">
                        25-year-old offensive security professional
                    </span>
                    , red teamer, and penetration tester with over{" "}
                    <span className="text-foreground font-medium">
                        two years of hands-on experience
                    </span>{" "}
                    breaking into systems, applications, and cloud environments.
                    Self-taught from the ground up — I&apos;ve spent years studying
                    attack techniques, building custom tooling, and sharpening my
                    craft in live engagements.
                </p>

                <p className="text-foreground/70 text-sm leading-relaxed">
                    I specialize in{" "}
                    <span className="text-terminal-green/80 font-medium">
                        red team operations
                    </span>
                    ,{" "}
                    <span className="text-terminal-green/80 font-medium">
                        web &amp; API penetration testing
                    </span>
                    ,{" "}
                    <span className="text-terminal-green/80 font-medium">
                        cloud security assessments
                    </span>
                    , and{" "}
                    <span className="text-terminal-green/80 font-medium">
                        adversary simulation
                    </span>
                    . My work spans multiple industries — from fintech to healthcare —
                    with deep expertise in discovering, escalating, and exploiting
                    high-impact vulnerabilities across complex attack surfaces.
                </p>

                <p className="text-foreground/70 text-sm leading-relaxed">
                    Currently exploring the intersection of{" "}
                    <span className="text-foreground font-medium">
                        AI and offensive security
                    </span>
                    , building autonomous reconnaissance tools, and contributing to
                    the security community through research and open-source projects.
                </p>

                <p className="text-foreground/50 text-sm italic mt-2">
                    Or simply:{" "}
                    <span className="text-foreground/70 not-italic font-medium">
                        I break things so you can fix them.
                    </span>{" "}
                    <span className="text-terminal-green/50">:)</span>
                </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            >
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        className="group relative rounded-lg border border-border-color/60 bg-surface/50 backdrop-blur-sm px-4 py-4 text-center transition-all duration-300 hover:border-terminal-green/20 hover:bg-surface-light/40 overflow-hidden"
                        initial={{ opacity: 0, y: 12 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.5,
                            delay: 0.4 + index * 0.1,
                            ease: "easeOut",
                        }}
                    >
                        {/* Subtle glow on hover */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,0,0.06),transparent_70%)]" />

                        <div className="relative">
                            <div className="text-2xl font-bold text-terminal-green/90 font-mono tracking-tight">
                                <AnimatedCounter
                                    target={stat.value}
                                    suffix={stat.suffix}
                                    isInView={isInView}
                                />
                            </div>
                            <div className="text-foreground/40 text-xs mt-1 leading-tight">
                                {stat.label}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
