import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ArrowDown, MessageCircle} from 'lucide-react';
import {useRef} from 'react';
import {SITE} from '../data/site';
import {FilmGrain} from './FilmGrain';
import {MagneticLink} from './MagneticButton';
import {MediaPanel} from './MediaPanel';

function StockmarkBars({className = ''}: {className?: string}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 24"
      fill="none"
      className={className}
    >
      <rect x="2" y="13" width="6" height="9" fill="#0F6B6B" />
      <rect x="11" y="7" width="6" height="15" fill="#0F6B6B" />
      <path d="M20 22V12L26 6V22H20Z" fill="#0F6B6B" />
      <path d="M20 9.5V2H26V3.5L20 9.5Z" fill="#D9A441" />
    </svg>
  );
}

const SYSTEM_PIECES = [
  {label: 'Counter form', bars: [45, 70, 55, 88]},
  {label: 'Status board', bars: [38, 62, 84, 96]},
  {label: 'Monday digest', bars: [52, 76, 68, 100]},
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const archY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const backdropArchY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-surface="cream"
      className="relative overflow-x-clip bg-[#F6F1E7] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:flex lg:min-h-[94svh] lg:items-center lg:pt-28 lg:pb-20"
    >
      {/* Subtle cotton-paper architectural glow & vertical margin guide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 right-[4%] h-[620px] w-[620px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(217,164,65,0.16) 0%, rgba(15,107,107,0.08) 42%, transparent 72%)',
          }}
        />
        <div className="hidden lg:block absolute top-0 bottom-0 left-[58%] w-px bg-[#1C2B3A]/[0.06]" />
        <div className="hidden lg:block absolute right-0 bottom-16 left-0 h-px bg-[#1C2B3A]/[0.06]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col-reverse gap-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7 lg:pr-6">
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="mb-6 inline-flex items-center gap-2.5 sm:mb-8"
            >
              <StockmarkBars className="h-[18px] w-[21px] shrink-0" />
              <span className="text-[14px] font-medium text-[#22262B]/80 sm:text-[15px]">
                {SITE.eyebrow}
              </span>
            </motion.div>

            <h1 className="font-serif text-[50px] leading-[0.97] tracking-[-0.024em] text-[#1C2B3A] sm:text-[72px] lg:text-[86px] xl:text-[98px] [text-wrap:balance]">
              <motion.span
                initial={shouldReduceMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 22}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
                className="block"
              >
                Know what{' '}
                <span className="relative inline-block">
                  <em className="relative z-10 italic text-[#0F6B6B]">
                    {SITE.headlineAccent}
                  </em>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 22"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1 left-0 w-full sm:-bottom-1.5"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M3 16.5C46 6.5 118 4.5 177 14"
                      stroke="#D9A441"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? {pathLength: 1} : {pathLength: 0}}
                      animate={{pathLength: 1}}
                      transition={{duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1]}}
                    />
                  </svg>
                </span>
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 22}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.58, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                className="mt-1 block"
              >
                before the season ends.
              </motion.span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 max-w-[52ch] text-[17px] leading-[1.6] text-[#22262B]/85 sm:mt-8 sm:text-[19px]"
            >
              {SITE.heroSubline}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-7"
            >
              <MagneticLink
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[56px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#D9A441] px-8 py-3.5 text-[16px] font-semibold text-[#1C2B3A] transition-colors duration-200 hover:bg-[#e1b156] sm:w-auto"
              >
                {SITE.bookingLabel}
              </MagneticLink>

              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap text-[16px] font-medium text-[#1C2B3A] underline decoration-[#1C2B3A]/30 underline-offset-[6px] transition-colors duration-200 hover:decoration-[#1C2B3A] sm:justify-start"
              >
                <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>{SITE.whatsappLabel}</span>
              </a>
            </motion.div>

            {/* Quiet editorial index cue along bottom baseline */}
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.6, delay: 0.5}}
              className="mt-10 hidden items-center justify-between border-t border-[#1C2B3A]/12 pt-5 text-[14px] text-[#22262B]/65 sm:mt-14 lg:flex"
            >
              <div className="flex items-center gap-5">
                <span>Counter form</span>
                <span aria-hidden="true" className="text-[#1C2B3A]/25">/</span>
                <span>Status board</span>
                <span aria-hidden="true" className="text-[#1C2B3A]/25">/</span>
                <span>Monday digest from Claude</span>
              </div>
              <a
                href="#what-i-do"
                className="inline-flex items-center gap-1.5 font-medium text-[#1C2B3A]/80 transition-colors hover:text-[#0F6B6B]"
              >
                <span>See how</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right layered portrait & Stockmark card column */}
          <div className="relative mx-auto w-full max-w-[330px] pt-2 sm:max-w-[390px] lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-[440px]">
            {/* Offset architectural arch silhouette behind the portrait */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : {y: backdropArchY}}
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="pointer-events-none absolute -top-2 -right-3 bottom-10 left-5 rounded-t-[999px] rounded-b-none border border-[#D9A441]/60 sm:-top-3 sm:-right-4 sm:left-7"
            />

            {/* Main arch frame with Animesh's real portrait */}
            <motion.div
              style={shouldReduceMotion ? undefined : {y: archY}}
              initial={shouldReduceMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="relative z-10"
            >
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[12px] border border-[#1C2B3A]/15 bg-[#1C2B3A]">
                <MediaPanel
                  src={SITE.images.me}
                  alt={`${SITE.fullName}, founder of ${SITE.businessName}`}
                  fallbackText="AM"
                  grainId="hero-arch-grain"
                  variant="portrait"
                  className="aspect-[4/5] w-full"
                  imgClassName="object-[50%_20%]"
                />
                {/* Soft bottom editorial fade to anchor the floating nameplate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1C2B3A]/55 via-[#1C2B3A]/15 to-transparent"
                />
              </div>

              {/* Floating founder card on bottom-left corner */}
              <motion.div
                initial={shouldReduceMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className="relative z-20 -mt-9 ml-2 mr-8 flex items-center gap-3.5 rounded-[20px] border border-[#1C2B3A]/12 bg-[#F6F1E7] px-4 py-3.5 sm:-ml-8 sm:mr-14 sm:px-5 sm:py-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1C2B3A]">
                  <StockmarkBars className="h-4 w-[19px]" />
                </span>
                <p className="text-[14px] font-medium leading-[1.38] text-[#1C2B3A] sm:text-[15px]">
                  {SITE.fullName}, founder of {SITE.businessName}
                </p>
              </motion.div>

              {/* Floating dark Stockmark visual card peeking on upper-right (desktop) */}
              <motion.div
                style={shouldReduceMotion ? undefined : {y: badgeY}}
                initial={shouldReduceMotion ? {opacity: 1, x: 0} : {opacity: 0, x: 18}}
                animate={{opacity: 1, x: 0}}
                transition={{duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1]}}
                className="film-grain-surface absolute top-14 -right-5 z-20 hidden w-[184px] rounded-[20px] border border-[#F6F1E7]/15 bg-[#1C2B3A] p-4 text-[#F6F1E7] sm:block lg:-right-8 xl:-right-10"
              >
                <FilmGrain id="hero-card-grain" opacity={0.07} />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#F6F1E7]/12 pb-2">
                    <span className="font-serif text-[18px] leading-none text-[#F6F1E7]">
                      {SITE.businessName}
                    </span>
                    <StockmarkBars className="h-3.5 w-4" />
                  </div>

                  {SYSTEM_PIECES.map((piece, idx) => (
                    <div key={piece.label} className="space-y-1.5">
                      <span className="block text-[12px] font-medium leading-none text-[#F6F1E7]/85">
                        {piece.label}
                      </span>
                      <div className="flex h-2.5 items-end gap-1">
                        {piece.bars.map((heightPct, barIdx) => (
                          <span
                            key={barIdx}
                            className={`flex-1 rounded-[1px] ${
                              barIdx === piece.bars.length - 1
                                ? idx === 2
                                  ? 'bg-[#D9A441]'
                                  : 'bg-[#0F6B6B]'
                                : 'bg-[#F6F1E7]/22'
                            }`}
                            style={{height: `${heightPct}%`}}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
