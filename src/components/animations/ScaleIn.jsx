/**
 * ScaleIn Animation Component
 * Scale-in animation using Framer Motion
 */

import { motion } from 'framer-motion';

const ScaleIn = ({
    children,
    duration = 0.4,
    delay = 0,
    scale = 0.8,
    ...props
}) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                scale,
            }}
            animate={{
                opacity: 1,
                scale: 1,
            }}
            transition={{
                duration,
                delay,
                ease: [0.4, 0, 0.2, 1],
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default ScaleIn;

