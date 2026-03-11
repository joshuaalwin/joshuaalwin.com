"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const phrases = [
    "Offensive Security Professional",
    "Application Security Engineer",
    "Red Team Operator",
    "Cloud Security Engineer",
    "AI Security Practioner",
];

const TYPING_SPEED = 55;
const DELETING_SPEED = 30;
const PAUSE_DURATION = 3000;

export default function TypingAnimation() {
    const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const currentPhrase = phrases[currentPhraseIndex];

    const handleTyping = useCallback(() => {
        if (isPaused) return;

        if (!isDeleting) {
            if (displayText.length < currentPhrase.length) {
                setDisplayText(currentPhrase.slice(0, displayText.length + 1));
            } else {
                setIsPaused(true);
                setTimeout(() => {
                    setIsPaused(false);
                    setIsDeleting(true);
                }, PAUSE_DURATION);
            }
        } else {
            if (displayText.length > 0) {
                setDisplayText(displayText.slice(0, -1));
            } else {
                setIsDeleting(false);
                setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
            }
        }
    }, [displayText, isDeleting, isPaused, currentPhrase]);

    useEffect(() => {
        if (isPaused) return;

        const speed = isDeleting ? DELETING_SPEED : TYPING_SPEED;
        const timer = setTimeout(handleTyping, speed);

        return () => clearTimeout(timer);
    }, [handleTyping, isDeleting, isPaused]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center min-h-[1.75rem] md:min-h-[2rem]"
        >
            <span
                className="text-terminal-green text-base md:text-xl tracking-tight"
                style={{ textShadow: "0 0 8px rgba(0, 255, 0, 0.3)" }}
            >
                {displayText}
            </span>
            <motion.span
                className="inline-block w-[2px] h-5 md:h-6 bg-terminal-green ml-[1px]"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, repeatType: "reverse" }}
            />
        </motion.div>
    );
}
