"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Decorative magnifying-glass cursor. Only enabled on devices with a precise
// pointer that can hover (not phones/tablets) and when the user has not asked
// for reduced motion. The native cursor stays visible, so nothing depends on it.
const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function CustomCursor() {
    const [enabled, setEnabled] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const mq = window.matchMedia(QUERY);
        const update = () => setEnabled(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            setIsHovering(Boolean(target.closest("a, button")));
        };

        window.addEventListener("mousemove", moveCursor, { passive: true });
        window.addEventListener("mouseover", handleMouseOver, { passive: true });
        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [enabled, cursorX, cursorY]);

    if (!enabled) return null;

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
            style={{ x: cursorXSpring, y: cursorYSpring, translateX: "-50%", translateY: "-50%" }}
        >
            <motion.div animate={{ scale: isHovering ? 1.4 : 1, rotate: isHovering ? -15 : 0 }}>
                <svg width="44" height="44" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="30" stroke="white" strokeWidth="6" fill="rgba(255, 255, 255, 0.1)" />
                    <path d="M62 62L85 85" stroke="white" strokeWidth="8" strokeLinecap="round" />
                    <path d="M25 25C25 25 30 20 40 20" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
                </svg>
            </motion.div>
        </motion.div>
    );
}
