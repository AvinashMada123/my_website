import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {useRef} from 'react';
import {SITE, STEPS} from '../data/site';
import {FadeUp, MaskedLine} from './Reveal';

export function HowWeStartSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: timelineRef,
    offset: ['start 0.72', 'end 0.55'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      data-surface="cream"
      className="border-b border-[#1C2B3A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[128px]"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 sm:mb-16">
          <p className="mb-4 text-[15px] font-medium text-[#22262B]/75">How it works</p>
          <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#1C2B3A] sm:text-[62px] lg:text-[72px] [text-wrap:balance]">
            <MaskedLine>How we start</MaskedLine>
          </h2>
        </div>

        <div ref={timelineRef} className="relative pl-10 sm:pl-14">
          {/* Base hairline vertical track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-[2px] bg-[#1C2B3A]/12 sm:left-[15px]"
          />

          {/* Scroll-filled marigold accent line */}
          <motion.div
            aria-hidden="true"
            style={
              shouldReduceMotion
                ? {scaleY: 1, originY: 0}
                : {scaleY: lineScale, originY: 0}
            }
            className="absolute top-3 bottom-3 left-[11px] w-[2px] bg-[#D9A441] sm:left-[15px]"
          />

          <ol className="space-y-12 sm:space-y-16">
            {STEPS.map((step, idx) => (
              <li key={step.number} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-10 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#1C2B3A]/20 bg-[#F6F1E7] sm:-left-14 sm:h-8 sm:w-8"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D9A441]" />
                </span>

                <FadeUp delay={idx * 0.06}>
                  <span className="font-serif text-[28px] leading-none text-[#0F6B6B] tabular-nums sm:text-[32px]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-serif text-[32px] leading-[1.08] tracking-[-0.01em] text-[#1C2B3A] sm:text-[42px]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[56ch] text-[17px] leading-[1.6] text-[#22262B]/85 sm:text-[18px]">
                    {step.description}
                  </p>

                  {idx === STEPS.length - 1 && (
                    <div className="mt-6 inline-block rounded-[20px] border border-[#1C2B3A]/14 bg-[#F6F1E7] px-6 py-4">
                      <p className="font-serif text-[28px] leading-[1.15] text-[#1C2B3A] tabular-nums sm:text-[34px]">
                        {SITE.price}
                      </p>
                    </div>
                  )}
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
