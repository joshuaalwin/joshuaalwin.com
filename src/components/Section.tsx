"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    delay?: number;
    fullPage?: boolean;
}

export default function Section({
    children,
    className = "",
    id,
    delay = 0,
    fullPage = false,
}: SectionProps) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.section
            ref={ref}
            id={id}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
            className={`${fullPage ? "full-page-section" : "section-container"} ${className}`}
        >
            {fullPage ? (
                <div className="max-w-5xl mx-auto px-6 w-full">
                    {children}
                </div>
            ) : (
                children
            )}
        </motion.section>
    );
}

