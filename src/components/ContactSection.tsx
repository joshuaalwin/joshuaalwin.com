"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const contactMethods = [
    {
        label: "Email",
        value: "jalwin327@gmail.com",
        href: "mailto:jalwin327@gmail.com",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/joshuaalwin",
        href: "https://www.linkedin.com/in/joshuaalwin",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        ),
    },
    {
        label: "GitHub",
        value: "github.com/joshuaalwin",
        href: "https://github.com/joshuaalwin",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
        ),
    },
];

const platforms = [
    {
        label: "Medium",
        href: "https://t3rminux.medium.com/",
        logo: (
            <img src="/logos/medium.png" alt="Medium" className="w-10 h-10 object-contain" />
        ),
    },
    {
        label: "Hack The Box",
        href: "https://profile.hackthebox.com/profile/019c44fb-518d-7330-967e-ebfe73aa4aa2",
        logo: (
            <img src="/logos/hackthebox.png" alt="Hack The Box" className="w-12 h-12 object-contain" />
        ),
    },
    {
        label: "TryHackMe",
        href: "https://tryhackme.com/p/T3rminux",
        logo: (
            <img src="/logos/tryhackme.png" alt="TryHackMe" className="w-10 h-10 object-contain" />
        ),
    },
];

export default function ContactSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <div ref={ref}>
            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                {/* Left — Headline + Contact methods */}
                <div>
                    {/* Headline */}
                    <motion.div
                        className="mb-8"
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h3
                            className="text-2xl sm:text-3xl font-extrabold text-foreground leading-[1.2] tracking-tight mb-4"
                            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                        >
                            Let&apos;s connect and{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-terminal-green to-terminal-green-dim">
                                build something together.
                            </span>
                        </h3>
                        <p className="text-foreground/45 text-sm leading-[2] max-w-xl font-mono">
                            Whether it&apos;s a security engagement, research collaboration, or
                            just a conversation about offensive security, I&apos;m always open to
                            connect.
                        </p>
                    </motion.div>

                    {/* Contact methods */}
                    <div className="flex flex-col gap-3">
                        {contactMethods.map((method, index) => (
                            <motion.a
                                key={method.label}
                                href={method.href}
                                target={method.href.startsWith("mailto") ? undefined : "_blank"}
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 rounded-lg border border-border-color/30 bg-surface/40 px-5 py-4 transition-all duration-300 hover:border-terminal-green/40 hover:bg-terminal-green/[0.05] hover:shadow-[0_0_20px_rgba(0,255,0,0.06)]"
                                initial={{ opacity: 0, x: -12 }}
                                animate={
                                    isInView
                                        ? { opacity: 1, x: 0 }
                                        : { opacity: 0, x: -12 }
                                }
                                transition={{
                                    duration: 0.4,
                                    delay: 0.2 + index * 0.1,
                                    ease: "easeOut",
                                }}
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-terminal-green/10 border border-terminal-green/20 flex items-center justify-center text-terminal-green transition-all duration-300 group-hover:bg-terminal-green/20 group-hover:border-terminal-green/40 group-hover:shadow-[0_0_12px_rgba(0,255,0,0.15)]">
                                    {method.icon}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className="text-foreground/40 text-[11px] font-mono uppercase tracking-wider">
                                        {method.label}
                                    </span>
                                    <p className="text-foreground text-sm font-mono mt-0.5 group-hover:text-terminal-green transition-colors duration-300 truncate">
                                        {method.value}
                                    </p>
                                </div>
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
                                    className="text-foreground/15 group-hover:text-terminal-green/60 transition-all duration-300 group-hover:translate-x-1"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Right — Terminal + Platforms */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
                    className="flex flex-col gap-6"
                >
                    {/* Terminal card */}
                    <div className="rounded-xl border border-terminal-green/20 bg-background overflow-hidden">
                        {/* Terminal header */}
                        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-terminal-green/15 bg-terminal-green/[0.03]">
                            <div className="flex gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                            </div>
                            <span className="text-foreground/30 text-[10px] font-mono ml-2">
                                ~/contact
                            </span>
                        </div>
                        {/* Terminal body */}
                        <div className="p-5 font-mono text-xs leading-[2.2]">
                            <p className="text-terminal-green/60">
                                <span className="text-terminal-green">$</span> cat status.txt
                            </p>
                            <p className="text-foreground/50 mt-1 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                Open to Offensive Security &amp; Security Engineering roles
                            </p>
                            <p className="text-foreground/50 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                Available for offensive security projects &amp; collaborations
                            </p>
                            <p className="text-foreground/50 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                Open to speaking & workshop opportunities

                            </p>
                            <p className="text-terminal-green/60 mt-4">
                                <span className="text-terminal-green">$</span> echo $LOCATION
                            </p>
                            <p className="text-foreground/50 mt-1">
                                Based in DC | Open to relocation &amp; remote
                            </p>
                            <p className="text-terminal-green/60 mt-4">
                                <span className="text-terminal-green">$</span> echo $RESPONSE_TIME
                            </p>
                            <p className="text-foreground/50 mt-1">
                                Faster than a reverse shell callback ⚡
                            </p>
                            <p className="text-terminal-green/60 mt-4">
                                <span className="text-terminal-green">$</span>{" "}
                                <motion.span
                                    className="inline-block w-2 h-3.5 bg-terminal-green/70 align-middle"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                        repeatType: "reverse",
                                    }}
                                />
                            </p>
                        </div>
                    </div>

                    {/* Platform links */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-terminal-green text-xs font-mono uppercase tracking-widest">
                                Also find me on
                            </span>
                            <span className="flex-1 h-px bg-terminal-green/25" />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {platforms.map((platform, index) => (
                                <motion.a
                                    key={platform.label}
                                    href={platform.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col items-center gap-3 rounded-xl border border-border-color/30 bg-surface/40 px-5 py-6 transition-all duration-300 hover:border-terminal-green/40 hover:bg-terminal-green/[0.05] hover:shadow-[0_0_20px_rgba(0,255,0,0.06)]"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={
                                        isInView
                                            ? { opacity: 1, y: 0 }
                                            : { opacity: 0, y: 10 }
                                    }
                                    transition={{
                                        duration: 0.3,
                                        delay: 0.5 + index * 0.08,
                                        ease: "easeOut",
                                    }}
                                >
                                    <span className="h-12 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                                        {platform.logo}
                                    </span>
                                    <span className="text-foreground/50 text-[11px] font-mono group-hover:text-terminal-green transition-colors duration-300">
                                        {platform.label}
                                    </span>
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
