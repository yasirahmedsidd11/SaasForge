/**
 * StaggerContainer Animation Component
 * Container for staggered children animations
 */

import { motion } from 'framer-motion';

const StaggerContainer = ({
    children,
    staggerDelay = 0.1,
    delayChildren = 0,
    ...props
}) => {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                        delayChildren,
                    },
                },
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

// Item component for use within StaggerContainer
export const StaggerItem = ({ children, ...props }) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
            }}
            transition={{
                duration: 0.5,
                ease: 'easeOut',
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default StaggerContainer;

