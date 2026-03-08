"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { experiences, ExperienceEntry } from "@/data/experienceData";
import ExperienceModal from "@/components/ExperienceModal";

const professionalExperiences = experiences.filter(
    (e) => e.category === "professional"
);
const academicExperiences = experiences.filter(
    (e) => e.category === "academic"
);

function ColumnHeader({
    label,
    delay,
    isInView,
}: {
    label: string;
    delay: number;
    isInView: boolean;
}) {
    return (
        <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.5, delay }}
        >
            <span className="text-terminal-green/50 text-[10px] font-mono uppercase tracking-[0.2em]">
                {">"} {label}
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-terminal-green/20 to-transparent" />
        </motion.div>
    );
}

function ExperienceCard({
    entry,
    index,
    onClick,
}: {
    entry: ExperienceEntry;
    index: number;
    onClick: () => void;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            className="relative"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.21, 0.47, 0.32, 0.98],
            }}
        >
            <motion.div
                className="group relative rounded-xl border border-border-color/80 bg-surface/80 backdrop-blur-sm p-5 sm:p-6 transition-all duration-300 hover:bg-surface-light/80 hover:border-terminal-green/50 cursor-pointer flex flex-col h-full overflow-hidden"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                onClick={onClick}
            >
                <div className="flex gap-4 sm:gap-5 items-start">
                    {/* Logo */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white overflow-hidden border border-border-color/80 group-hover:border-terminal-green/40 flex items-center justify-center transition-colors duration-300">
                        {entry.logo ? (
                            <img
                                src={entry.logo}
                                alt={entry.company}
                                className="w-10 h-10 object-contain"
                            />
                        ) : (
                            <span
                                className="text-xl font-bold text-text-muted group-hover:text-terminal-green/50 transition-colors duration-300"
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
                        <div className="flex flex-col gap-1 mb-3">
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
                            <span className="text-text-muted text-xs whitespace-nowrap font-mono mt-0.5 px-2 py-0.5 rounded bg-surface-light/60 border border-border-color/40 w-fit">
                                {entry.dateRange}
                            </span>
                        </div>

                        {/* Description */}
                        <p
                            className="text-foreground/70 text-sm leading-[1.6] max-w-[90%]"
                            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                        >
                            {entry.description}
                        </p>
                    </div>
                </div>

                <div className="flex-grow" />

                {/* Terminal-style "view details" prompt — always visible */}
                <div className="mt-5 pt-4 border-t border-border-color/40 flex items-center justify-between">
                    <span className="text-terminal-green/70 text-xs font-mono flex items-center gap-1.5 group-hover:text-terminal-green transition-colors duration-300 font-medium">
                        <span className="text-terminal-green/40 group-hover:text-terminal-green/60 transition-colors duration-300">{">"}</span>
                        {" "}cat README.md
                        <span className="inline-block w-1.5 h-3.5 bg-terminal-green/60 group-hover:bg-terminal-green animate-pulse ml-0.5 transition-colors duration-300" />
                    </span>
                    <svg
                        className="w-4 h-4 text-terminal-green/40 group-hover:text-terminal-green group-hover:translate-x-1 transition-all duration-300 transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function ExperienceTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });
    const [selectedEntry, setSelectedEntry] = useState<ExperienceEntry | null>(
        null
    );

    return (
        <>
            <div ref={containerRef}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">
                    {/* Professional Experience Column */}
                    <div>
                        <ColumnHeader
                            label="Professional Experience"
                            delay={0}
                            isInView={isInView}
                        />
                        <div className="flex flex-col gap-8 h-full">
                            {professionalExperiences.map((entry, index) => (
                                <div key={entry.id} className="flex-1">
                                    <ExperienceCard
                                        entry={entry}
                                        index={index}
                                        onClick={() => setSelectedEntry(entry)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Teaching & Academic Column */}
                    <div>
                        <ColumnHeader
                            label="Teaching & Academic"
                            delay={0.2}
                            isInView={isInView}
                        />
                        <div className="flex flex-col gap-8 h-full">
                            {academicExperiences.map((entry, index) => (
                                <div key={entry.id} className="flex-1">
                                    <ExperienceCard
                                        entry={entry}
                                        index={index + professionalExperiences.length}
                                        onClick={() => setSelectedEntry(entry)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <ExperienceModal
                entry={selectedEntry}
                onClose={() => setSelectedEntry(null)}
            />
        </>
    );
}
