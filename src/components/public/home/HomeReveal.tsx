"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface HomeRevealProps {
    children: ReactNode;
    className?: string;
}

export default function HomeReveal({ children, className }: HomeRevealProps) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: reduceMotion ? 0 : 0.45 }}>
            {children}
        </motion.div>
    );
}