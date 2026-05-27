import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

/** Subtle motion — never hides content with opacity: 0 */
const defaultVariants = {
  hidden: { y: 16 },
  visible: { y: 0 },
};

interface FadeInProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className, ...props }: FadeInProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      variants={defaultVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function FadeInHero({ children, className, ...props }: FadeInProps) {
  return (
    <motion.div
      initial={{ y: 20 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
