"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { blogPosts } from "@/data/blogData";

export default function BlogSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <div ref={ref}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {blogPosts.map((post, index) => (
                    <motion.a
                        key={post.id}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-lg border border-border-color/60 bg-surface/50 overflow-hidden transition-all duration-300 hover:border-terminal-green/25 hover:bg-surface-light/40 block"
                        initial={{ opacity: 0, y: 16 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 16 }
                        }
                        transition={{
                            duration: 0.5,
                            delay: 0.15 + index * 0.1,
                            ease: "easeOut",
                        }}
                        whileHover={{ y: -3 }}
                    >
                        {/* Thumbnail */}
                        <div className="relative aspect-[16/9] overflow-hidden">
                            <img
                                src={post.thumbnail}
                                alt={post.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Subtle overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />

                            {/* Date badge */}
                            <span className="absolute top-2 right-2 text-[9px] font-mono text-foreground/50 bg-background/70 backdrop-blur-sm px-1.5 py-0.5 rounded border border-border-color/30">
                                {post.date}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="p-3">
                            <h3
                                className="text-foreground font-semibold text-xs leading-snug mb-1 transition-colors duration-300 group-hover:text-terminal-green/90 line-clamp-2"
                                style={{
                                    fontFamily:
                                        "system-ui, -apple-system, sans-serif",
                                }}
                            >
                                {post.title}
                            </h3>
                            <p className="text-foreground/40 text-[11px] leading-relaxed font-mono line-clamp-2">
                                {post.description}
                            </p>

                            {/* Read more */}
                            <div className="mt-2 flex items-center gap-1.5 text-terminal-green/50 text-[10px] font-mono transition-colors duration-300 group-hover:text-terminal-green/80">
                                <span>Read on Medium</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="12"
                                    height="12"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                                >
                                    <path d="M7 17l9.2-9.2M17 17V7.8H7.8" />
                                </svg>
                            </div>
                        </div>
                    </motion.a>
                ))}
            </div>
        </div>
    );
}
