"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "@/data/projectData";

export default function ProjectsSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <div ref={ref}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        className="group relative rounded-xl border border-border-color/40 bg-surface/40 p-5 transition-all duration-300 hover:border-terminal-green/30 hover:bg-terminal-green/[0.03] hover:shadow-[0_0_20px_rgba(0,255,0,0.05)] flex flex-col"
                        initial={{ opacity: 0, y: 20 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 20 }
                        }
                        transition={{
                            duration: 0.5,
                            delay: index * 0.12,
                            ease: "easeOut",
                        }}
                    >
                        {/* Header row: icon + badges */}
                        <div className="flex items-center justify-between mb-2">
                            {/* Folder icon */}
                            <div className="w-9 h-9 rounded-lg bg-terminal-green/10 border border-terminal-green/20 flex items-center justify-center text-terminal-green/70 group-hover:bg-terminal-green/15 group-hover:border-terminal-green/35 transition-colors duration-300">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                </svg>
                            </div>

                            {/* Link icons */}
                            <div className="flex items-center gap-2">
                                {project.internal && (
                                    <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-yellow-500/70 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded-full">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="10"
                                            height="10"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect
                                                width="18"
                                                height="11"
                                                x="3"
                                                y="11"
                                                rx="2"
                                                ry="2"
                                            />
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                        </svg>
                                        Internal
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Title & Organization */}
                        <div className="mb-2 flex items-center flex-wrap gap-x-3 gap-y-1">
                            <h3 className="text-foreground text-[15px] font-semibold group-hover:text-terminal-green/90 transition-colors duration-300">
                                {project.title}
                            </h3>
                            {project.org && (
                                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface border border-border-color/30">
                                    <span className="text-foreground/30 text-[10px] font-mono">[</span>
                                    <span className="text-terminal-green/70 text-[10px] font-mono tracking-wider">
                                        Built @ {project.org}
                                    </span>
                                    <span className="text-foreground/30 text-[10px] font-mono">]</span>
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-foreground/45 text-[13px] leading-relaxed font-mono mb-3 flex-1">
                            {project.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-[11px] font-mono uppercase tracking-wider text-terminal-green/50 bg-terminal-green/[0.06] border border-terminal-green/15 px-2 py-0.5 rounded"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* View Source link */}
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-xs font-mono text-foreground/40 transition-all duration-300 hover:text-terminal-green group/link mt-auto pt-3 border-t border-border-color/20"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                View Source
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-auto transition-transform duration-300 group-hover/link:translate-x-1">
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </a>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
