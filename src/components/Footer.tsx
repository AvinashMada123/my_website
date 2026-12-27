import {SITE} from '../data/site';
import {FilmGrain} from './FilmGrain';
import {BrandLogo} from './MediaPanel';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="ink"
      className="film-grain-surface relative border-t border-[#F6F1E7]/15 bg-[#1C2B3A] pt-12 pb-28 text-[#F6F1E7] sm:pt-14 sm:pb-16"
    >
      <FilmGrain id="footer-ink-grain" opacity={0.055} />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <a href="#top" aria-label={SITE.businessName} className="inline-flex shrink-0">
              <BrandLogo onInk={true} businessName={SITE.businessName} />
            </a>
            <span className="text-[15px] text-[#F6F1E7]/70">{SITE.city}</span>
          </div>

          <div className="flex flex-col gap-3 text-[15px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[#F6F1E7]/88 transition-colors hover:text-[#D9A441]"
            >
              {SITE.bookingLabel}
            </a>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[#F6F1E7]/88 transition-colors hover:text-[#D9A441]"
            >
              {SITE.whatsappLabel}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="whitespace-nowrap text-[#F6F1E7]/88 transition-colors hover:text-[#D9A441]"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F6F1E7]/12 pt-6 text-[14px] text-[#F6F1E7]/60">
          <p>
            © {year} {SITE.businessName}
          </p>
        </div>
      </div>
    </footer>
  );
}
