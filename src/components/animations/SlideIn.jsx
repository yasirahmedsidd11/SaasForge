/**
 * SlideIn Animation Component
 * Slide-in animation using Framer Motion
 */

import { motion } from 'framer-motion';

const SlideIn = ({
    children,
    direction = 'left',
    duration = 0.5,
    delay = 0,
    distance = 100,
    ...props
}) => {
    const directionOffset = {
        left: { x: -distance },
        right: { x: distance },
        up: { y: -distance },
        down: { y: distance },
    };

    return (
        <motion.div
            initial={{
                ...directionOffset[direction],
                opacity: 0,
            }}
            animate={{
                x: 0,
                y: 0,
                opacity: 1,
            }}
            exit={{
                ...directionOffset[direction],
                opacity: 0,
            }}
            transition={{
                duration,
                delay,
                ease: 'easeInOut',
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default SlideIn;

