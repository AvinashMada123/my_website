import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {WORK_ITEMS, type WorkItem} from '../data/site';
import {MediaPanel} from './MediaPanel';
import {MaskedLine} from './Reveal';

function WorkCard({item, index}: {item: WorkItem; index: number}) {
  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-[#1C2B3A]/12 bg-[#F6F1E7]">
      <div className="relative w-full shrink-0 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[58%]">
        <MediaPanel
          src={item.image}
          alt={item.imageAlt}
          fallbackText={item.number}
          grainId={`work-grain-${index}`}
          variant="work"
          className="h-full w-full"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div>
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-[32px] leading-none text-[#0F6B6B] tabular-nums sm:text-[38px]">
              {item.number}
            </span>
            <h3 className="font-serif text-[30px] leading-[1.08] tracking-[-0.01em] text-[#1C2B3A] sm:text-[38px] lg:text-[42px]">
              {item.title}
            </h3>
          </div>

          <div className="mt-5 space-y-3 max-w-[60ch] text-[16px] leading-[1.6] text-[#22262B]/85 sm:mt-6 sm:text-[18px]">
            <p>
              <span className="font-semibold text-[#1C2B3A]">Today: </span>
              {item.today}
            </p>
            <p>
              <span className="font-semibold text-[#0F6B6B]">With Stockmark: </span>
              {item.withStockmark}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WhatIDoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [scrollDistance, setScrollDistance] = useState(0);

  useEffect(() => {
    const updateDistance = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      setScrollDistance(Math.max(0, trackWidth - viewportWidth + 64));
    };

    updateDistance();
    window.addEventListener('resize', updateDistance);

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateDistance) : null;
    if (observer && trackRef.current) {
      observer.observe(trackRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateDistance);
      observer?.disconnect();
    };
  }, []);

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  if (shouldReduceMotion) {
    return (
      <section
        id="what-i-do"
        data-surface="cream"
        className="border-b border-[#1C2B3A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[120px]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-[680px]">
            <p className="mb-4 text-[15px] font-medium text-[#22262B]/75">What I do</p>
            <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#1C2B3A] sm:text-[62px] lg:text-[72px]">
              What I set up for your store
            </h2>
          </div>

          <div className="flex flex-col gap-8">
            {WORK_ITEMS.map((item, idx) => (
              <div key={item.number} className="max-w-[920px]">
                <WorkCard item={item} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="what-i-do"
      data-surface="cream"
      className="border-b border-[#1C2B3A]/12 bg-[#F6F1E7]"
    >
      {/* Mobile / tablet swipeable horizontal carousel */}
      <div className="py-16 sm:py-24 lg:hidden">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <p className="mb-3 text-[15px] font-medium text-[#22262B]/75">What I do</p>
          <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#1C2B3A] sm:text-[60px] [text-wrap:balance]">
            <MaskedLine>What I set up for your store</MaskedLine>
          </h2>
          <p className="mt-4 text-[15px] text-[#22262B]/65">
            Swipe sideways to see each part.
          </p>
        </div>

        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:gap-6 sm:px-8">
          {WORK_ITEMS.map((item, idx) => (
            <div key={item.number} className="w-[85vw] max-w-[540px] shrink-0 snap-start">
              <WorkCard item={item} index={idx} />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop pinned horizontal scroll section */}
      <div ref={containerRef} className="relative hidden lg:block lg:h-[300vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20 pb-10">
          <div className="mx-auto mb-8 w-full max-w-[1360px] px-12">
            <p className="mb-3 text-[15px] font-medium text-[#22262B]/75">What I do</p>
            <div className="flex items-end justify-between gap-8">
              <h2 className="font-serif text-[64px] leading-[1.0] tracking-[-0.02em] text-[#1C2B3A] xl:text-[76px]">
                <MaskedLine>What I set up for your store</MaskedLine>
              </h2>
              <p className="max-w-[34ch] text-right text-[16px] leading-[1.5] text-[#22262B]/70">
                It replaces guesswork, not a habit.
              </p>
            </div>
          </div>

          <motion.div
            ref={trackRef}
            style={{x}}
            className="flex gap-8 pl-[max(3rem,calc((100vw-1360px)/2+3rem))] pr-16 will-change-transform"
          >
            {WORK_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className="h-[min(60vh,560px)] w-[68vw] max-w-[960px] shrink-0"
              >
                <WorkCard item={item} index={idx} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
