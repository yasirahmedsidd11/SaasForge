/**
 * FadeIn Animation Component
 * Smooth fade-in animation using Framer Motion
 */

import { motion } from 'framer-motion';

const FadeIn = ({
    children,
    duration = 0.5,
    delay = 0,
    direction = 'up',
    ...props
}) => {
    const directionOffset = {
        up: { y: 40 },
        down: { y: -40 },
        left: { x: 40 },
        right: { x: -40 },
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                ...directionOffset[direction],
            }}
            animate={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            transition={{
                duration,
                delay,
                ease: 'easeOut',
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default FadeIn;

