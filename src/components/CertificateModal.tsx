"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Certification } from "@/data/certificationData";

interface CertificateModalProps {
    cert: Certification | null;
    onClose: () => void;
}

export default function CertificateModal({ cert, onClose }: CertificateModalProps) {
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (cert) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [cert, handleKeyDown]);

    return (
        <AnimatePresence>
            {cert && (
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
                        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border-color/60 bg-surface overflow-x-hidden shadow-2xl"
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Info section */}
                        <div>
                            {/* Header: badge + title + verify */}
                            <div className="px-6 pt-5 pb-4 border-b border-border-color/15 bg-gradient-to-b from-terminal-green/[0.03] to-transparent">
                                <div className="flex items-center gap-4">
                                    {cert.badge && (
                                        <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-background/60 border border-border-color/30 flex items-center justify-center p-2">
                                            <img
                                                src={cert.badge}
                                                alt={cert.name}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <h3
                                            className="text-foreground font-bold text-lg leading-snug"
                                            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                                        >
                                            {cert.name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                                            <span className="text-foreground/50 text-[13px] font-mono">
                                                {cert.issuer}
                                            </span>
                                            <span className="text-foreground/15">·</span>
                                            {cert.issued && (
                                                <span className="text-foreground/35 text-xs font-mono">
                                                    {cert.issued}
                                                </span>
                                            )}
                                            {cert.expires && !cert.expired && (
                                                <span className="text-terminal-green/50 text-xs font-mono">
                                                    → {cert.expires}
                                                </span>
                                            )}
                                            {cert.expired && (
                                                <span className="text-red-400/70 text-xs font-mono uppercase tracking-wider font-semibold">
                                                    expired
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        {cert.credentialUrl && (
                                            <a
                                                href={cert.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-terminal-green text-xs font-mono px-4 py-2 rounded-lg border border-terminal-green/30 bg-terminal-green/[0.08] transition-all duration-200 hover:bg-terminal-green/[0.15] hover:border-terminal-green/50 hover:shadow-[0_0_12px_rgba(0,255,100,0.08)]"
                                            >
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
                                                >
                                                    <path d="M9 12l2 2 4-4" />
                                                    <circle cx="12" cy="12" r="10" />
                                                </svg>
                                                <span>Verify</span>
                                            </a>
                                        )}
                                        {/* Close button */}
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

                            {/* Description & Skills */}
                            <div className="px-6 py-4 space-y-4">
                                {/* Description */}
                                {cert.description && (
                                    <div>
                                        <span className="text-terminal-green/50 text-[10px] font-mono uppercase tracking-widest">
                                            {">"} About this certification
                                        </span>
                                        <p
                                            className="text-foreground/50 text-sm leading-[1.8] mt-1.5"
                                            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                                        >
                                            {cert.description}
                                        </p>
                                    </div>
                                )}

                                {/* Skills */}
                                {cert.skills && cert.skills.length > 0 && (
                                    <div>
                                        <span className="text-terminal-green/50 text-[10px] font-mono uppercase tracking-widest">
                                            {">"} Skills validated
                                        </span>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {cert.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="text-[11px] font-mono text-terminal-green/60 px-2.5 py-1 rounded-md border border-terminal-green/15 bg-terminal-green/[0.04] transition-colors duration-200 hover:border-terminal-green/30 hover:bg-terminal-green/[0.08]"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Certificate image */}
                        {cert.certificateImage && (
                            <div className="w-full bg-white/5 p-6 flex items-center justify-center border-t border-border-color/20">
                                <img
                                    src={cert.certificateImage}
                                    alt={`${cert.name} certificate`}
                                    className="max-h-[50vh] w-auto object-contain rounded-lg shadow-lg"
                                />
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
