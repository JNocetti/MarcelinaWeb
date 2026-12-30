import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface FadeInSectionProps {
    children: ReactNode;
    delay?: number;
    duration?: number;
    y?: number;
    className?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FadeInSection = ({
    children,
    delay = 0,
    duration = 0.72,
    y = 20,
    className,
}: FadeInSectionProps) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration, delay, ease: EASE_OUT_EXPO }}
        >
            {children}
        </motion.div>
    );
};

export default FadeInSection;
