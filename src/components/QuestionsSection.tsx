import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Plus} from 'lucide-react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/site';
import {MaskedLine} from './Reveal';

export function QuestionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      data-surface="cream"
      className="bg-[#F6F1E7] py-16 sm:py-24 lg:py-[128px]"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-14">
          <p className="mb-4 text-[15px] font-medium text-[#22262B]/75">Questions</p>
          <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#1C2B3A] sm:text-[62px] lg:text-[72px]">
            <MaskedLine>Before we speak</MaskedLine>
          </h2>
        </div>

        <div className="divide-y divide-[#1C2B3A]/12 border-t border-b border-[#1C2B3A]/12">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                >
                  <span className="font-serif text-[26px] leading-[1.15] tracking-[-0.01em] text-[#1C2B3A] sm:text-[30px]">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{rotate: isOpen ? 45 : 0}}
                    transition={
                      shouldReduceMotion
                        ? {duration: 0}
                        : {duration: 0.25, ease: [0.16, 1, 0.3, 1]}
                    }
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#1C2B3A]"
                  >
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      role="region"
                      initial={
                        shouldReduceMotion
                          ? {opacity: 1}
                          : {opacity: 0, height: 0}
                      }
                      animate={{opacity: 1, height: 'auto'}}
                      exit={
                        shouldReduceMotion
                          ? {opacity: 0}
                          : {opacity: 0, height: 0}
                      }
                      transition={
                        shouldReduceMotion
                          ? {duration: 0}
                          : {duration: 0.32, ease: [0.16, 1, 0.3, 1]}
                      }
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-7 text-[17px] leading-[1.6] text-[#22262B]/85 sm:text-[18px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
