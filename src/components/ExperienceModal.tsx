"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExperienceEntry } from "@/data/experienceData";

interface ExperienceModalProps {
    entry: ExperienceEntry | null;
    onClose: () => void;
}

export default function ExperienceModal({ entry, onClose }: ExperienceModalProps) {
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (entry) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [entry, handleKeyDown]);

    return (
        <AnimatePresence>
            {entry && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    {/* Modal content */}
                    <motion.div
                        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-border-color/60 bg-surface shadow-2xl"
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className={`px-6 pt-5 pb-4 border-b bg-gradient-to-b from-terminal-green/[0.03] to-transparent ${entry.featured
                            ? "border-b-terminal-green/20"
                            : "border-b-border-color/15"
                            }`}>
                            <div className="flex items-center gap-4">
                                {/* Logo */}
                                <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-white overflow-hidden border flex items-center justify-center p-2 ${entry.featured
                                    ? "border-terminal-green/30"
                                    : "border-border-color/40"
                                    }`}>
                                    {entry.logo ? (
                                        <img
                                            src={entry.logo}
                                            alt={entry.company}
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <span
                                            className="text-2xl font-bold text-text-muted"
                                            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                                        >
                                            {entry.initial}
                                        </span>
                                    )}
                                </div>

                                {/* Title block */}
                                <div className="min-w-0 flex-1">
                                    <h3
                                        className="text-foreground font-bold text-lg leading-snug"
                                        style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                                    >
                                        {entry.role}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                                        <span className="text-terminal-green/60 text-[13px] font-mono">
                                            @ {entry.company}
                                        </span>
                                        <span className="text-foreground/15">·</span>
                                        <span className="text-foreground/35 text-xs font-mono">
                                            {entry.dateRange}
                                        </span>
                                    </div>
                                </div>

                                {/* Featured badge + Close */}
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <button
                                        onClick={onClose}
                                        className="w-9 h-9 rounded-lg bg-background/60 border border-border-color/30 flex items-center justify-center text-foreground/40 hover:text-foreground hover:border-terminal-green/40 transition-all duration-200 cursor-pointer"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M18 6L6 18" />
                                            <path d="M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="px-6 py-5 space-y-5">
                            {/* Description */}
                            {entry.expandedDescription && (
                                <div>
                                    <span className="text-terminal-green/50 text-[10px] font-mono uppercase tracking-widest">
                                        {">"} Overview
                                    </span>
                                    <p
                                        className="text-foreground/50 text-sm leading-[1.8] mt-1.5"
                                        style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                                    >
                                        {entry.expandedDescription}
                                    </p>
                                </div>
                            )}

                            {/* Highlights */}
                            {entry.highlights && entry.highlights.length > 0 && (
                                <div>
                                    <span className="text-terminal-green/50 text-[10px] font-mono uppercase tracking-widest">
                                        {">"} Key contributions
                                    </span>
                                    <ul className="mt-2.5 space-y-3">
                                        {entry.highlights.map((highlight, i) => (
                                            <li key={i} className="flex gap-3 items-start">
                                                <span className="text-terminal-green/40 font-mono text-xs mt-1 flex-shrink-0">▸</span>
                                                <span
                                                    className="text-foreground/45 text-[13px] leading-[1.7]"
                                                    style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                                                >
                                                    {highlight}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Tools */}
                            {entry.tools && entry.tools.length > 0 && (
                                <div>
                                    <span className="text-terminal-green/50 text-[10px] font-mono uppercase tracking-widest">
                                        {">"} Tools & technologies
                                    </span>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {entry.tools.map((tool) => (
                                            <span
                                                key={tool}
                                                className="text-[11px] font-mono text-terminal-green/60 px-2.5 py-1 rounded-md border border-terminal-green/15 bg-terminal-green/[0.04] transition-colors duration-200 hover:border-terminal-green/30 hover:bg-terminal-green/[0.08]"
                                            >
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
