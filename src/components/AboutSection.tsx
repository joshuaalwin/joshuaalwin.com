"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const education = [
    {
        degree: "M.S. in Cybersecurity Engineering",
        university: "University of Maryland, College Park",
        years: "2024 – Present",
        logo: "/logos/UMD.png",
    },
    {
        degree: "B.E. in Electronics & Communication Engineering",
        university: "VIT, Vellore",
        years: "2018 – 2022",
        logo: "/logos/Vellore_Institute_of_Technology_seal_2017.svg.png",
    },
];

const extras = [
    {
        title: "Bugcrowd x HTB CTF Winner",
        subtitle: "Student CTF champion as T3rminux",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="m9 15 2 2 4-4" />
            </svg>
        ),
    },
    {
        title: "UMD MAGE Feature",
        subtitle: "News story highlighting my journey",
        href: "https://mage.umd.edu/news/story/securing-the-future-joshua-alwinrsquos-cybersecurity-journey-at-mage",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                <path d="M18 14h-8" />
                <path d="M15 18h-5" />
                <path d="M10 6h8v4h-8V6Z" />
            </svg>
        ),
    },
    {
        title: "2× KPMG Awards",
        subtitle: "Applause & Encore Award recipient",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
        ),
    },
    {
        title: "TryHackMe Top 1500",
        subtitle: "Global ranking out of 3M+ users",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 6l4-4 4 4" />
                <path d="M12 2v10.3" />
                <path d="M4 13.5C4 18 8 22 12 22s8-4 8-8.5" />
            </svg>
        ),
    },
];

export default function AboutSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <div ref={ref}>
            {/* Two-column layout: Headline+Bio left, Education+Highlights right */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.7fr] gap-10 lg:gap-10">
                {/* Left — Headline + Bio */}
                <div>
                    <motion.div
                        className="mb-8"
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h3
                            className="text-2xl sm:text-3xl font-extrabold text-foreground leading-[1.2] tracking-tight"
                            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                        >
                            Security is a mindset,{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-terminal-green to-terminal-green-dim">
                                not a checklist.
                            </span>
                        </h3>
                    </motion.div>
                    {/* Left — Bio */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                    >
                        <p className="text-foreground/55 text-sm leading-[2.1]">
                            I&apos;m a security engineer who{" "}
                            <span className="text-foreground/80 font-semibold">thinks like an attacker</span>.
                            At{" "}
                            <span className="font-bold"><span style={{ color: '#4285F4' }}>G</span><span style={{ color: '#EA4335' }}>o</span><span style={{ color: '#FBBC05' }}>o</span><span style={{ color: '#4285F4' }}>g</span><span style={{ color: '#34A853' }}>l</span><span style={{ color: '#EA4335' }}>e</span></span> and{" "}
                            <span className="font-bold" style={{ color: '#1A73E8' }}>KPMG</span>,
                            I broke into web apps, APIs, cloud environments, and Active
                            Directory networks, uncovering critical vulnerabilities across
                            systems serving millions of users. Now, I&apos;m channeling
                            that same offensive mindset into a Master&apos;s in{" "}
                            <span className="text-foreground/80 font-semibold">Cybersecurity Engineering</span>{" "}
                            at the University of Maryland, going deeper into{" "}
                            <span className="text-terminal-green/70 font-semibold">AI security</span> and the
                            evolving threat landscape around machine learning.
                        </p>

                        <p className="text-foreground/55 text-sm leading-[2.1]">
                            I compete in CTFs under the alias{" "}
                            <span className="text-terminal-green/70 font-semibold">T3rminux</span>{" "}
                            and recently won the{" "}
                            <span className="text-foreground/80 font-semibold">Bugcrowd Student CTF</span>.
                            That same adversarial energy carries into my
                            role as a graduate teaching assistant, where I design CTF challenges
                            and hands-on labs for courses in penetration testing and cloud
                            security.
                        </p>

                        <p className="text-foreground/55 text-sm leading-[2.1]">
                            Right now, I&apos;m sharpening my offensive tradecraft across cloud,
                            web, and AI attack surfaces. If your team needs someone who breaks
                            things with purpose and builds things that last &mdash;{" "}
                            <span className="text-terminal-green/70 font-semibold">let&apos;s make it happen.</span>
                        </p>
                    </motion.div>
                </div>

                {/* Right — Education + Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                >
                    {/* Education label */}
                    <div className="flex items-center gap-3 mb-5">
                        <span className="text-terminal-green text-xs font-mono uppercase tracking-widest">
                            Education
                        </span>
                        <span className="flex-1 h-px bg-terminal-green/25" />
                    </div>

                    {/* Education cards */}
                    <div className="flex flex-col gap-3">
                        {education.map((item, index) => (
                            <motion.div
                                key={item.degree}
                                className="group relative rounded-lg border-l-2 border-terminal-green/50 bg-foreground/[0.03] pl-4 pr-5 py-4 transition-all duration-300 hover:border-terminal-green hover:bg-terminal-green/[0.04]"
                                initial={{ opacity: 0, x: 12 }}
                                animate={
                                    isInView
                                        ? { opacity: 1, x: 0 }
                                        : { opacity: 0, x: 12 }
                                }
                                transition={{
                                    duration: 0.4,
                                    delay: 0.35 + index * 0.12,
                                    ease: "easeOut",
                                }}
                            >
                                <div className="flex items-center gap-3.5">
                                    {/* University logo */}
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden bg-white p-1 flex items-center justify-center border border-white/20">
                                        <img
                                            src={item.logo}
                                            alt={item.university}
                                            className="object-contain w-full h-full"
                                        />
                                    </div>

                                    {/* Text */}
                                    <div className="min-w-0">
                                        <h4 className="text-foreground text-[13px] font-semibold leading-snug">
                                            {item.degree}
                                        </h4>
                                        <p className="text-foreground/45 text-xs mt-0.5 font-mono">
                                            {item.university}
                                        </p>
                                        <span className="text-foreground/30 text-[11px] font-mono mt-1 inline-block">
                                            {item.years}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Highlights label */}
                    <div className="flex items-center gap-3 mt-6 mb-4">
                        <span className="text-terminal-green text-xs font-mono uppercase tracking-widest">
                            Highlights
                        </span>
                        <span className="flex-1 h-px bg-terminal-green/25" />
                    </div>

                    {/* Extra cards */}
                    <div className="flex flex-col gap-3">
                        {extras.map((item, index) => {
                            const CardContent = (
                                <motion.div
                                    key={item.title}
                                    className="group relative rounded-lg border-l-2 border-terminal-green/30 bg-foreground/[0.03] pl-4 pr-5 py-3.5 transition-all duration-300 hover:border-terminal-green/60 hover:bg-terminal-green/[0.04]"
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={
                                        isInView
                                            ? { opacity: 1, x: 0 }
                                            : { opacity: 0, x: 12 }
                                    }
                                    transition={{
                                        duration: 0.4,
                                        delay: 0.55 + index * 0.12,
                                        ease: "easeOut",
                                    }}
                                >
                                    <div className="flex items-center gap-3.5">
                                        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-terminal-green/10 border border-terminal-green/20 flex items-center justify-center text-terminal-green transition-colors duration-300 group-hover:bg-terminal-green/15 group-hover:border-terminal-green/35">
                                            {item.icon}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h4 className="text-foreground text-[13px] font-semibold leading-snug">
                                                {item.title}
                                            </h4>
                                            <p className="text-foreground/40 text-xs mt-0.5 font-mono">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                        {item.href && (
                                            <div className="flex-shrink-0 text-terminal-green/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M7 17l9.2-9.2M17 17V7H7"/>
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );

                            return item.href ? (
                                <a
                                    key={item.title}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block"
                                >
                                    {CardContent}
                                </a>
                            ) : (
                                <div key={item.title}>{CardContent}</div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

