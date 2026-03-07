"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Each segment is either a "command" (typed char-by-char) or "output" (appears instantly/fast)
interface Segment {
    type: "command" | "output" | "pause";
    text: string;
    prompt?: boolean; // show prompt before this line
}

const segments: Segment[] = [
    { type: "command", text: "whoami --verbose", prompt: true },
    { type: "pause", text: "" },
    { type: "output", text: "[*] Joshua Alwin" },
    { type: "output", text: "[*] M.S. Cybersecurity — University of Maryland" },
    { type: "output", text: "[*] Teaching Assistant, Penetration Testing (Current)" },
    { type: "output", text: "[*] Focus: Offensive Security | Security Engineering | Cloud Security | AI Security" },
    { type: "output", text: "[*] CTF Player: T3rminux" },
    { type: "output", text: "" },
    { type: "command", text: "cat /etc/skills.conf", prompt: true },
    { type: "pause", text: "" },
    { type: "output", text: "[Offensive Security]" },
    { type: "output", text: "  Web/API/Mobile Pentesting, Red Teaming" },
    { type: "output", text: "  Active Directory Attacks, Cloud Pentesting (AWS/GCP/Azure)" },
    { type: "output", text: "  Vulnerability Research, Threat Modeling (STRIDE/DREAD)" },
    { type: "output", text: "" },
    { type: "output", text: "[Security Engineering]" },
    { type: "output", text: "  Python, React, CI/CD Security (SAST/SCA)" },
    { type: "output", text: "  Burp Suite, Cobalt Strike, Metasploit, BloodHound" },
    { type: "output", text: "  Nmap, Frida, ScoutSuite, Terraform" },
    { type: "output", text: "" },
    { type: "command", text: "hashcat --show credentials.db", prompt: true },
    { type: "pause", text: "" },
    { type: "output", text: "[+] OSCP+ ............... OffSec [CRACKED]" },
    { type: "output", text: "[+] OSWP ................ OffSec [CRACKED]" },
    { type: "output", text: "[+] CRTP ................ Altered Security [CRACKED]" },
    { type: "output", text: "[+] AWS SAA ............. Amazon Web Services [CRACKED]" },
    { type: "output", text: "[+] CEH Practical ....... EC-Council [CRACKED]" },
    { type: "output", text: "[+] CMPen iOS ........... The SecOps Group [CRACKED]" },
    { type: "output", text: "" },
];

const PROMPT = "t3rminux@kali:~$ ";
const COMMAND_CHAR_DELAY = 30; // fast typing for commands
const OUTPUT_LINE_DELAY = 60; // fast line-by-line for output
const PAUSE_DELAY = 200; // short pause after command before output

export default function TerminalCodeBlock() {
    const [lines, setLines] = useState<Array<{ text: string; isPrompt: boolean }>>([]);
    const [currentSegIndex, setCurrentSegIndex] = useState(0);
    const [currentCharIndex, setCurrentCharIndex] = useState(0);
    const [isTypingCommand, setIsTypingCommand] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (currentSegIndex >= segments.length) {
            setIsComplete(true);
            return;
        }

        const seg = segments[currentSegIndex];

        if (seg.type === "pause") {
            const timer = setTimeout(() => {
                setCurrentSegIndex((prev) => prev + 1);
                setCurrentCharIndex(0);
                setIsTypingCommand(false);
            }, PAUSE_DELAY);
            return () => clearTimeout(timer);
        }

        if (seg.type === "command") {
            const fullCommand = seg.text;

            if (!isTypingCommand && currentCharIndex === 0) {
                // Start a new command line with prompt
                setLines((prev) => [...prev, { text: "", isPrompt: true }]);
                setIsTypingCommand(true);
                return;
            }

            if (currentCharIndex < fullCommand.length) {
                const timer = setTimeout(() => {
                    setLines((prev) => {
                        const updated = [...prev];
                        updated[updated.length - 1] = {
                            text: fullCommand.slice(0, currentCharIndex + 1),
                            isPrompt: true,
                        };
                        return updated;
                    });
                    setCurrentCharIndex((prev) => prev + 1);
                }, COMMAND_CHAR_DELAY);
                return () => clearTimeout(timer);
            } else {
                // Command finished typing
                const timer = setTimeout(() => {
                    setCurrentSegIndex((prev) => prev + 1);
                    setCurrentCharIndex(0);
                    setIsTypingCommand(false);
                }, 100);
                return () => clearTimeout(timer);
            }
        }

        if (seg.type === "output") {
            const timer = setTimeout(() => {
                setLines((prev) => [...prev, { text: seg.text, isPrompt: false }]);
                setCurrentSegIndex((prev) => prev + 1);
                setCurrentCharIndex(0);
            }, OUTPUT_LINE_DELAY);
            return () => clearTimeout(timer);
        }
    }, [currentSegIndex, currentCharIndex, isTypingCommand]);

    return (
        <div className="relative rounded-xl border border-border-color/60 bg-[#0d0d0d] overflow-hidden shadow-2xl shadow-black/50">
            {/* Window chrome */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-color/40 bg-[#111111]">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="text-text-muted text-[10px] font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-terminal-green/60 animate-pulse" />
                    bash — 80×24
                </span>
            </div>

            {/* Terminal content */}
            <div className="p-4 font-mono text-[11px] leading-[1.6] overflow-hidden">
                {lines.map((line, i) => (
                    <div key={i} className="whitespace-pre">
                        {line.isPrompt ? (
                            <>
                                <span className="text-terminal-green">t3rminux@kali</span>
                                <span className="text-foreground/50">:</span>
                                <span className="text-blue-400">~</span>
                                <span className="text-foreground/50">$ </span>
                                <span className="text-foreground/80">{line.text}</span>
                            </>
                        ) : line.text === "" ? (
                            <span>&nbsp;</span>
                        ) : (
                            <span className={colorLine(line.text)}>{line.text}</span>
                        )}
                    </div>
                ))}

                {/* Blinking cursor */}
                {!isComplete ? (
                    <motion.span
                        className="inline-block w-[7px] h-[13px] bg-terminal-green/80 ml-0.5 align-middle"
                        animate={{ opacity: [1, 0] }}
                        transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            repeatType: "reverse",
                        }}
                    />
                ) : (
                    <div className="whitespace-pre">
                        <span className="text-terminal-green">t3rminux@kali</span>
                        <span className="text-foreground/50">:</span>
                        <span className="text-blue-400">~</span>
                        <span className="text-foreground/50">$ </span>
                        <motion.span
                            className="inline-block w-[7px] h-[13px] bg-terminal-green/80 align-middle"
                            animate={{ opacity: [1, 0] }}
                            transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

function colorLine(text: string): string {
    if (text.startsWith("[+]")) return "text-terminal-green/90";
    if (text.startsWith("[*]")) return "text-blue-400/80";
    if (text.startsWith("[Offensive Security]") || text.startsWith("[Security Engineering]"))
        return "text-terminal-green/90";
    if (text.startsWith("  ")) return "text-foreground/50";
    return "text-foreground/50";
}
