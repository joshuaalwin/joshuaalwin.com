"use client";

import { motion } from "framer-motion";

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/joshuaalwin",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com/in/joshuaalwin",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        ),
    },
    {
        label: "X / Twitter",
        href: "https://x.com/t3rminux",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        label: "Medium",
        href: "https://t3rminux.medium.com",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
            </svg>
        ),
    },
    {
        label: "Hack The Box",
        href: "https://profile.hackthebox.com/profile/019c44fb-518d-7330-967e-ebfe73aa4aa2",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.996 0a.842.842 0 0 0-.418.111L1.972 5.864a.842.842 0 0 0-.424.73v11.51a.842.842 0 0 0 .424.73l9.606 5.745a.842.842 0 0 0 .848 0l9.606-5.745a.842.842 0 0 0 .424-.73V6.594a.842.842 0 0 0-.424-.73L12.426.111A.842.842 0 0 0 11.996 0zm0 2.222 7.762 4.642v2.391l-3.834-2.293a.842.842 0 0 0-.849 0l-3.903 2.334a.842.842 0 0 0-.424.731v4.707a.842.842 0 0 0 .424.73l3.903 2.335a.842.842 0 0 0 .849 0l3.834-2.293v2.391l-7.762 4.642-7.762-4.642V6.864zm4.924 5.478 3.006 1.798v3.602l-3.006 1.798-3.006-1.798v-3.602z" />
            </svg>
        ),
    },
    {
        label: "TryHackMe",
        href: "https://tryhackme.com/p/T3rminux",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.705 0C7.54 0 4.902 2.285 4.349 5.291a4.525 4.525 0 0 0-4.33 4.513c0 2.498 2.022 4.524 4.52 4.524h.95v-1.322h-.95a3.2 3.2 0 0 1-3.198-3.202 3.2 3.2 0 0 1 3.198-3.201h.66l.073-.66C5.62 3.26 7.906 1.322 10.706 1.322c2.638 0 4.829 1.718 5.494 4.085l.193.66.66-.072a2.89 2.89 0 0 1 3.16 2.878 2.89 2.89 0 0 1-2.885 2.886h-.876v1.322h.876a4.213 4.213 0 0 0 4.207-4.208 4.213 4.213 0 0 0-4.207-4.208 4.213 4.213 0 0 0-.537.036C16.252 1.834 13.704 0 10.705 0zM8.39 10.627v7.13l-2.276-2.276-.934.934 3.872 3.872 3.872-3.872-.934-.934-2.278 2.276v-7.13zm5.024 1.384v7.13l-2.276-2.277-.935.935L14.075 21.67l3.872-3.87-.934-.935-2.278 2.276v-7.13z" />
            </svg>
        ),
    },
];

export default function SocialSidebar() {
    return (
        <aside className="fixed left-6 top-0 bottom-0 z-40 hidden md:flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col items-center gap-5"
            >
                {socialLinks.map((link, index) => (
                    <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-muted hover:text-terminal-green transition-colors duration-300"
                        aria-label={link.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 + index * 0.06 }}
                        whileHover={{ scale: 1.15 }}
                    >
                        {link.icon}
                    </motion.a>
                ))}

            </motion.div>
        </aside>
    );
}
