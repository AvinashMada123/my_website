import {SITE} from '../data/site';
import {FilmGrain} from './FilmGrain';
import {MagneticLink} from './MagneticButton';
import {FadeUp, MaskedLine} from './Reveal';

export function FinalInviteSection() {
  return (
    <section
      data-surface="ink"
      className="film-grain-surface relative bg-[#1C2B3A] py-20 text-[#F6F1E7] sm:py-28 lg:py-[144px]"
    >
      <FilmGrain id="invite-ink-grain" opacity={0.055} />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 text-center sm:px-8 lg:px-12">
        <h2 className="font-serif text-[48px] leading-[1.0] tracking-[-0.02em] text-[#F6F1E7] sm:text-[72px] lg:text-[92px] [text-wrap:balance]">
          <MaskedLine>
            Let's give your{' '}
            <em className="italic text-[#D9A441]">evenings</em> back
          </MaskedLine>
        </h2>

        <FadeUp delay={0.12}>
          <p className="mx-auto mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-[#F6F1E7]/78 sm:mt-8 sm:text-[19px]">
            Know what sells before the season ends. Start with a short conversation about your fashion store.
          </p>

          <div className="mt-10 flex justify-center sm:mt-12">
            <MagneticLink
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] w-full max-w-[320px] items-center justify-center whitespace-nowrap rounded-full bg-[#D9A441] px-9 py-4 text-[16px] font-semibold text-[#1C2B3A] transition-colors duration-200 hover:bg-[#e1b156] sm:w-auto sm:max-w-none"
            >
              {SITE.bookingLabel}
            </MagneticLink>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 text-[16px] sm:flex-row sm:gap-8">
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[#F6F1E7]/90 underline decoration-[#F6F1E7]/35 underline-offset-[6px] transition-colors hover:text-[#F6F1E7] hover:decoration-[#F6F1E7]"
            >
              {SITE.whatsappLabel}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="whitespace-nowrap text-[#F6F1E7]/90 underline decoration-[#F6F1E7]/35 underline-offset-[6px] transition-colors hover:text-[#F6F1E7] hover:decoration-[#F6F1E7]"
            >
              {SITE.email}
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
