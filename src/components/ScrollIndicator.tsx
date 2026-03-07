"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
    return (
        <motion.div
            className="flex flex-col items-center gap-1.5 py-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
        >
            <span className="text-text-muted text-[10px] font-mono tracking-wider uppercase">
                Scroll down
            </span>
            <motion.svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                className="text-foreground/25"
                animate={{ y: [0, 3, 0] }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <path
                    d="M3 6L8 11L13 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </motion.svg>
        </motion.div>
    );
}

