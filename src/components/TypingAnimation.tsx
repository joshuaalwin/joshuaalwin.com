"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const phrases = [
    "Offensive Security Professional",
    "Red Team Operator",
    "Cloud & AppSec Specialist",
    "AI Security Researcher",
];

const TYPING_SPEED = 60;
const DELETING_SPEED = 35;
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
            // Typing forward
            if (displayText.length < currentPhrase.length) {
                setDisplayText(currentPhrase.slice(0, displayText.length + 1));
            } else {
                // Finished typing - pause
                setIsPaused(true);
                setTimeout(() => {
                    setIsPaused(false);
                    setIsDeleting(true);
                }, PAUSE_DURATION);
            }
        } else {
            // Deleting
            if (displayText.length > 0) {
                setDisplayText(displayText.slice(0, -1));
            } else {
                // Finished deleting - move to next phrase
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
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center min-h-[2rem] md:min-h-[2.5rem]"
        >
            <span className="text-terminal-green font-mono text-lg md:text-2xl tracking-tight">
                {displayText}
            </span>
            <motion.span
                className="inline-block w-[2px] h-6 md:h-8 bg-terminal-green ml-[2px]"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            />
        </motion.div>
    );
}
