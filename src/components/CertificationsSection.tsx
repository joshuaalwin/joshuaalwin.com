"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications, Certification } from "@/data/certificationData";
import CertificateModal from "./CertificateModal";

export default function CertificationsSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

    return (
        <div ref={ref}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {certifications.map((cert, index) => (
                    <motion.div
                        key={cert.id}
                        className={`group relative rounded-xl border bg-surface/50 p-5 lg:p-7 transition-all duration-300 hover:bg-surface-light/40 hover:-translate-y-1 flex flex-col ${cert.certificateImage ? "cursor-pointer" : ""} ${cert.expired
                            ? "border-border-color/30 opacity-60 hover:opacity-80"
                            : "border-border-color/60 hover:border-terminal-green/20"
                            }`}
                        initial={{ opacity: 0, y: 14 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 14 }
                        }
                        transition={{
                            duration: 0.45,
                            delay: 0.1 + index * 0.06,
                            ease: "easeOut",
                        }}
                        onClick={() => cert.certificateImage && setSelectedCert(cert)}
                    >
                        {/* Badge image */}
                        {cert.badge && (
                            <div className="flex justify-center mb-4">
                                <img
                                    src={cert.badge}
                                    alt={cert.name}
                                    className="w-20 h-20 lg:w-28 lg:h-28 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                        )}

                        {/* Issuer initial fallback when no badge */}
                        {!cert.badge && (
                            <div className="flex justify-center mb-4">
                                <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-lg bg-background border border-border-color/50 flex items-center justify-center">
                                    <span
                                        className="text-3xl font-bold text-text-muted/60"
                                        style={{
                                            fontFamily:
                                                "system-ui, -apple-system, sans-serif",
                                        }}
                                    >
                                        {cert.issuer
                                            .split(" ")[0]
                                            .charAt(0)
                                            .toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Header */}
                        <div className="mb-3 text-center">
                            <h3
                                className="text-foreground font-semibold text-[15px] leading-snug transition-colors duration-300 group-hover:text-terminal-green/90"
                                style={{
                                    fontFamily:
                                        "system-ui, -apple-system, sans-serif",
                                }}
                            >
                                {cert.name}
                            </h3>
                            <p className="text-foreground/40 text-[13px] mt-1 font-mono">
                                {cert.issuer}
                            </p>
                        </div>

                        {/* Date & Status */}
                        <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
                            {cert.issued && (
                                <span className="text-text-muted text-xs font-mono px-2.5 py-1 rounded bg-surface-light/60 border border-border-color/40">
                                    {cert.issued}
                                </span>
                            )}
                            {cert.expires && !cert.expired && (
                                <span className="text-terminal-green/50 text-xs font-mono">
                                    → {cert.expires}
                                </span>
                            )}
                            {cert.expired && (
                                <span className="text-red-400/60 text-xs font-mono uppercase tracking-wider">
                                    expired
                                </span>
                            )}
                        </div>

                        {/* Skills */}
                        {cert.skills && cert.skills.length > 0 && (
                            <div className="flex flex-wrap gap-1 justify-center mb-3 mt-auto">
                                {cert.skills.slice(0, 3).map((skill) => (
                                    <span
                                        key={skill}
                                        className="text-[11px] font-mono text-foreground/30 px-2 py-0.5 rounded border border-border-color/25 bg-background/50"
                                    >
                                        {skill}
                                    </span>
                                ))}
                                {cert.skills.length > 3 && (
                                    <span className="text-[11px] font-mono text-foreground/20 px-1 py-0.5">
                                        +{cert.skills.length - 3}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Verify link */}
                        {cert.credentialUrl && (
                            <div className="text-center mt-auto pt-2">
                                <a
                                    href={cert.credentialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-terminal-green/50 text-[12px] font-mono px-3 py-1 rounded-full border border-terminal-green/20 bg-terminal-green/[0.04] transition-all duration-300 hover:text-terminal-green hover:border-terminal-green/40 hover:bg-terminal-green/[0.08]"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <span>Verify</span>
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
                                        <path d="M7 17l9.2-9.2M17 17V7.8H7.8" />
                                    </svg>
                                </a>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Certificate preview modal */}
            <CertificateModal
                cert={selectedCert}
                onClose={() => setSelectedCert(null)}
            />
        </div>
    );
}
