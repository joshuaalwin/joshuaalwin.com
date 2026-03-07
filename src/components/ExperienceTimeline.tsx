"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { experiences, ExperienceEntry } from "@/data/experienceData";
import ExperienceModal from "@/components/ExperienceModal";

export default function ExperienceTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });
    const [selectedEntry, setSelectedEntry] = useState<ExperienceEntry | null>(null);

    return (
        <>
            <div ref={containerRef} className="relative pl-8">
                {/* Vertical timeline line */}
                <motion.div
                    className="absolute left-[7px] top-4 bottom-4 w-px origin-top"
                    style={{
                        background:
                            "linear-gradient(to bottom, rgba(0,255,0,0.3), rgba(0,255,0,0.08))",
                    }}
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                />

                <div className="flex flex-col gap-8">
                    {experiences.map((entry, index) => (
                        <TimelineNode key={entry.id} index={index}>
                            {/* Timeline dot */}
                            <div className="absolute -left-8 top-6 z-10">
                                <div className="relative">
                                    <motion.div
                                        className="absolute -inset-1.5 rounded-full bg-terminal-green/20"
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={
                                            isInView
                                                ? {
                                                    scale: [0, 1.6, 0],
                                                    opacity: [0, 0.4, 0],
                                                }
                                                : {}
                                        }
                                        transition={{
                                            duration: 2,
                                            delay: index * 0.3 + 0.8,
                                            repeat: Infinity,
                                            repeatDelay: 4,
                                        }}
                                    />
                                    <motion.div
                                        className={`w-[11px] h-[11px] rounded-full shadow-[0_0_8px_rgba(0,255,0,0.4)] ${entry.featured
                                            ? "bg-terminal-green"
                                            : "bg-terminal-green/90"
                                            }`}
                                        initial={{ scale: 0 }}
                                        animate={isInView ? { scale: 1 } : { scale: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.3 + 0.5,
                                            type: "spring",
                                            stiffness: 300,
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Card */}
                            <motion.div
                                className={`group rounded-xl border bg-surface/60 backdrop-blur-sm p-5 sm:p-6 transition-all duration-300 hover:bg-surface-light/50 cursor-pointer ${entry.featured
                                    ? "border-terminal-green/30 border-t-2 border-t-terminal-green/60 hover:border-terminal-green/40"
                                    : "border-border-color/60 hover:border-terminal-green/20"
                                    }`}
                                whileHover={{ y: -2 }}
                                transition={{ duration: 0.2 }}
                                onClick={() => setSelectedEntry(entry)}
                            >
                                {/* Featured tag */}
                                {entry.featured && (
                                    <div className="absolute top-3 right-4">
                                        <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-terminal-green/70 font-mono">
                                            Featured
                                        </span>
                                    </div>
                                )}

                                <div className="flex gap-4 sm:gap-5 items-start">
                                    {/* Logo initial */}
                                    <div
                                        className={`flex-shrink-0 w-14 h-14 rounded-xl bg-white overflow-hidden border flex items-center justify-center transition-colors duration-300 ${entry.featured
                                            ? "border-terminal-green/30 group-hover:border-terminal-green/50"
                                            : "border-border-color/80 group-hover:border-terminal-green/20"
                                            }`}
                                    >
                                        {entry.logo ? (
                                            <img
                                                src={entry.logo}
                                                alt={entry.company}
                                                className="w-full h-full object-contain p-1"
                                            />
                                        ) : (
                                            <span
                                                className={`text-xl font-bold transition-colors duration-300 ${entry.featured
                                                    ? "text-terminal-green/70 group-hover:text-terminal-green"
                                                    : "text-text-muted group-hover:text-terminal-green/50"
                                                    }`}
                                                style={{
                                                    fontFamily:
                                                        "system-ui, -apple-system, sans-serif",
                                                }}
                                            >
                                                {entry.initial}
                                            </span>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        {/* Header */}
                                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                                            <div>
                                                <h3
                                                    className="text-foreground font-semibold text-base leading-snug"
                                                    style={{
                                                        fontFamily:
                                                            "system-ui, -apple-system, sans-serif",
                                                    }}
                                                >
                                                    {entry.role}
                                                </h3>
                                                <p className="text-terminal-green/60 text-sm mt-1 transition-colors duration-300 group-hover:text-terminal-green/80 font-mono">
                                                    @ {entry.company}
                                                </p>
                                            </div>
                                            <span className="text-text-muted text-xs whitespace-nowrap font-mono mt-0.5 sm:mt-1 px-2 py-0.5 rounded bg-surface-light/60 border border-border-color/40">
                                                {entry.dateRange}
                                            </span>
                                        </div>

                                        {/* Description */}
                                        <p className="text-foreground/50 text-sm leading-[1.8] font-mono">
                                            {entry.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </TimelineNode>
                    ))}
                </div>
            </div>

            <ExperienceModal
                entry={selectedEntry}
                onClose={() => setSelectedEntry(null)}
            />
        </>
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
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            className="relative"
            initial={{ opacity: 0, x: -12 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.21, 0.47, 0.32, 0.98],
            }}
        >
            {children}
        </motion.div>
    );
}
