import {motion, useReducedMotion} from 'motion/react';
import type {ReactNode} from 'react';

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedLine({children, delay = 0, className = ''}: MaskedLineProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{y: '105%', opacity: 0}}
        whileInView={{y: '0%', opacity: 1}}
        viewport={{once: true, amount: 'some'}}
        transition={{duration: 0.72, delay, ease: [0.16, 1, 0.3, 1]}}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ClipRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ClipReveal({children, delay = 0, className = ''}: ClipRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.3}}
      whileInView={{clipPath: 'inset(0% 0% 0% 0%)', opacity: 1}}
      viewport={{once: true, amount: 'some'}}
      transition={{duration: 0.85, delay, ease: [0.16, 1, 0.3, 1]}}
    >
      {children}
    </motion.div>
  );
}

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeUp({children, delay = 0, className = ''}: FadeUpProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{y: 22, opacity: 0}}
      whileInView={{y: 0, opacity: 1}}
      viewport={{once: true, amount: 'some'}}
      transition={{duration: 0.65, delay, ease: [0.16, 1, 0.3, 1]}}
    >
      {children}
    </motion.div>
  );
}
