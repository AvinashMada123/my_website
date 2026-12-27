import {motion, useMotionValue, useReducedMotion, useSpring} from 'motion/react';
import type {MouseEvent, ReactNode} from 'react';
import {useRef} from 'react';

interface MagneticLinkProps {
  href: string;
  target?: string;
  rel?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  strength?: number;
}

export function MagneticLink({
  href,
  target,
  rel,
  className = '',
  children,
  ariaLabel,
  strength = 0.22,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {stiffness: 260, damping: 20, mass: 0.4});
  const springY = useSpring(y, {stiffness: 260, damping: 20, mass: 0.4});

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, offsetX * strength)));
    y.set(Math.max(-8, Math.min(8, offsetY * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : {x: springX, y: springY}}
      whileTap={shouldReduceMotion ? undefined : {scale: 0.96}}
      transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
      className={className}
    >
      {children}
    </motion.a>
  );
}
