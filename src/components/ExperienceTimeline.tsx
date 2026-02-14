"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/data/experienceData";

export default function ExperienceTimeline() {
    return (
        <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-[23px] top-2 bottom-2 w-px bg-terminal-green/15" />

            <div className="flex flex-col gap-10">
                {experiences.map((entry, index) => (
                    <TimelineNode key={entry.id} index={index}>
                        <div className="flex gap-4 items-start">
                            {/* Dot on the timeline */}
                            <div className="relative z-10 mt-1.5 flex-shrink-0">
                                <div className="w-[9px] h-[9px] rounded-full bg-terminal-green/80 ring-[3px] ring-terminal-green/10 ring-offset-1 ring-offset-background" />
                            </div>

                            {/* Logo placeholder */}
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-surface-light border border-border-color flex items-center justify-center">
                                {entry.logo ? (
                                    <img
                                        src={entry.logo}
                                        alt={entry.company}
                                        className="w-8 h-8 object-contain"
                                    />
                                ) : (
                                    <span className="text-text-muted text-lg font-bold">
                                        {entry.company.charAt(0)}
                                    </span>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                {/* Header row */}
                                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                                    <div>
                                        <h3 className="text-foreground font-semibold text-sm leading-tight">
                                            {entry.role}
                                        </h3>
                                        <p className="text-terminal-green/70 text-xs mt-0.5">
                                            {entry.company}
                                        </p>
                                    </div>
                                    <span className="text-text-muted text-xs whitespace-nowrap font-mono">
                                        {entry.dateRange}
                                    </span>
                                </div>

                                {/* Highlights */}
                                <ul className="space-y-1.5">
                                    {entry.highlights.map((point, i) => (
                                        <li
                                            key={i}
                                            className="flex gap-2 text-foreground/60 text-xs leading-relaxed"
                                        >
                                            <span className="text-terminal-green/40 flex-shrink-0 mt-px">
                                                ▹
                                            </span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </TimelineNode>
                ))}
            </div>
        </div>
    );
}

function TimelineNode({
    children,
    index,
}: {
    children: React.ReactNode;
    index: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}
