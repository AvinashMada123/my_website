import {SITE} from '../data/site';
import {MagneticLink} from './MagneticButton';
import {MediaPanel} from './MediaPanel';
import {FadeUp, MaskedLine} from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      data-surface="cream"
      className="border-b border-[#1C2B3A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[128px]"
    >
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-7">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border border-[#1C2B3A]/14 sm:h-28 sm:w-28">
              <MediaPanel
                src={SITE.images.me}
                alt={SITE.fullName}
                fallbackText="AM"
                grainId="about-avatar-grain"
                variant="avatar"
                className="h-full w-full"
                imgClassName="object-top"
              />
            </div>

            <div>
              <p className="mb-2 text-[15px] font-medium text-[#22262B]/75">About</p>
              <h2 className="font-serif text-[40px] leading-[1.02] tracking-[-0.02em] text-[#1C2B3A] sm:text-[54px] lg:text-[62px]">
                <MaskedLine>{SITE.aboutHeading}</MaskedLine>
              </h2>
            </div>
          </div>

          <div className="mt-8 border-t border-[#1C2B3A]/12 pt-8 sm:mt-10 sm:pt-10">
            <p className="max-w-[58ch] text-[20px] leading-[1.68] text-[#22262B] sm:text-[23px] sm:leading-[1.65]">
              {SITE.aboutBody}
            </p>

            <p className="mt-8 font-script text-[46px] font-medium leading-none text-[#1C2B3A] sm:mt-10 sm:text-[54px]">
              {SITE.firstName}
            </p>

            <div className="mt-8 sm:mt-10">
              <MagneticLink
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#D9A441] px-8 py-3.5 text-[16px] font-semibold text-[#1C2B3A] transition-colors duration-200 hover:bg-[#e1b156] sm:w-auto"
              >
                {SITE.bookingLabel} with {SITE.firstName}
              </MagneticLink>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
