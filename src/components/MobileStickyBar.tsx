import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {SITE} from '../data/site';

interface MobileStickyBarProps {
  visible: boolean;
}

export function MobileStickyBar({visible}: MobileStickyBarProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={shouldReduceMotion ? {opacity: 1} : {y: '100%', opacity: 0}}
          animate={{y: 0, opacity: 1}}
          exit={shouldReduceMotion ? {opacity: 0} : {y: '100%', opacity: 0}}
          transition={
            shouldReduceMotion
              ? {duration: 0}
              : {duration: 0.28, ease: [0.16, 1, 0.3, 1]}
          }
          className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#1C2B3A]/12 bg-[#F6F1E7]/95 px-4 py-2.5 md:hidden"
        >
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#D9A441] px-5 py-2.5 text-[15px] font-semibold text-[#1C2B3A]"
          >
            {SITE.bookingLabel}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
