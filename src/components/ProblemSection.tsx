import {motion, type MotionValue, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {useRef} from 'react';
import {SITE} from '../data/site';
import {FilmGrain} from './FilmGrain';

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduced: boolean;
}

function ScrollWord({word, progress, start, end, reduced}: WordProps) {
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (reduced) {
    return <span className="mr-[0.26em] inline-block text-[#F6F1E7]">{word}</span>;
  }

  return (
    <motion.span
      style={{opacity}}
      className="mr-[0.26em] inline-block text-[#F6F1E7] will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

export function ProblemSection() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start 0.78', 'end 0.45'],
  });

  const words = SITE.problemSentence.split(' ');

  return (
    <section
      ref={ref}
      data-surface="ink"
      className="film-grain-surface relative bg-[#1C2B3A] py-20 text-[#F6F1E7] sm:py-28 lg:py-[160px]"
    >
      <FilmGrain id="problem-ink-grain" opacity={0.055} />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12">
        <p className="mb-8 text-[15px] font-medium text-[#F6F1E7]/65 sm:mb-10">
          What happens today
        </p>

        <h2 className="font-serif text-[38px] leading-[1.08] tracking-[-0.015em] sm:text-[56px] lg:text-[74px] xl:text-[80px] [text-wrap:balance]">
          {words.map((word, index) => {
            const start = index / words.length;
            const end = start + 1 / words.length;
            return (
              <ScrollWord
                key={`${word}-${index}`}
                word={word}
                progress={scrollYProgress}
                start={start}
                end={end}
                reduced={shouldReduceMotion}
              />
            );
          })}
        </h2>
      </div>
    </section>
  );
}
