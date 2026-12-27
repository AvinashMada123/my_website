import {motion, useReducedMotion} from 'motion/react';
import {useState} from 'react';
import {AFTER_ITEMS, BEFORE_ITEMS, SITE} from '../data/site';
import {MaskedLine} from './Reveal';

type Mode = 'without' | 'with';

export function BeforeAfterSection() {
  const [mode, setMode] = useState<Mode>('without');
  const shouldReduceMotion = useReducedMotion();

  const renderList = (items: string[], active: boolean, keyPrefix: string) => (
    <motion.ul
      aria-hidden={!active}
      initial={false}
      animate={{
        opacity: active ? 1 : 0,
        y: shouldReduceMotion ? 0 : active ? 0 : 8,
      }}
      transition={
        shouldReduceMotion
          ? {duration: 0}
          : {duration: 0.36, ease: [0.16, 1, 0.3, 1]}
      }
      className={`col-start-1 row-start-1 divide-y divide-[#1C2B3A]/12 border-t border-b border-[#1C2B3A]/12 ${
        active ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {items.map((line, idx) => (
        <li
          key={`${keyPrefix}-${idx}`}
          className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8 sm:py-7"
        >
          <span className="shrink-0 font-serif text-[26px] leading-none text-[#0F6B6B] tabular-nums sm:w-12 sm:text-[30px]">
            0{idx + 1}
          </span>
          <p className="max-w-[60ch] text-[17px] leading-[1.6] text-[#1C2B3A] sm:text-[19px]">
            {line}
          </p>
        </li>
      ))}
    </motion.ul>
  );

  return (
    <section
      data-surface="cream"
      className="border-b border-[#1C2B3A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[128px]"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[15px] font-medium text-[#22262B]/75">
              Your evening, side by side
            </p>
            <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#1C2B3A] sm:text-[62px] lg:text-[72px] [text-wrap:balance]">
              <MaskedLine>Before and after</MaskedLine>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={`Compare evenings without and with ${SITE.businessName}`}
            className="inline-flex w-full self-start rounded-full border border-[#1C2B3A]/15 bg-[#F6F1E7] p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'without'}
              onClick={() => setMode('without')}
              className={`relative flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors duration-200 sm:flex-initial sm:px-5 sm:text-[15px] ${
                mode === 'without'
                  ? 'text-[#F6F1E7]'
                  : 'text-[#1C2B3A]/75 hover:text-[#1C2B3A]'
              }`}
            >
              {mode === 'without' && (
                <motion.span
                  layoutId="before-after-pill"
                  transition={
                    shouldReduceMotion
                      ? {duration: 0}
                      : {type: 'spring', stiffness: 360, damping: 30}
                  }
                  className="absolute inset-0 rounded-full bg-[#1C2B3A]"
                />
              )}
              <span className="relative z-10">Without {SITE.businessName}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'with'}
              onClick={() => setMode('with')}
              className={`relative flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors duration-200 sm:flex-initial sm:px-5 sm:text-[15px] ${
                mode === 'with'
                  ? 'text-[#1C2B3A]'
                  : 'text-[#1C2B3A]/75 hover:text-[#1C2B3A]'
              }`}
            >
              {mode === 'with' && (
                <motion.span
                  layoutId="before-after-pill"
                  transition={
                    shouldReduceMotion
                      ? {duration: 0}
                      : {type: 'spring', stiffness: 360, damping: 30}
                  }
                  className="absolute inset-0 rounded-full bg-[#D9A441]"
                />
              )}
              <span className="relative z-10">With {SITE.businessName}</span>
            </button>
          </div>
        </div>

        {/* Stacked crossfade container: zero layout shift, zero empty moment */}
        <div className="mt-10 grid sm:mt-14">
          {renderList(BEFORE_ITEMS, mode === 'without', 'without')}
          {renderList(AFTER_ITEMS, mode === 'with', 'with')}
        </div>
      </div>
    </section>
  );
}
