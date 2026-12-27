import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {SITE} from '../data/site';
import {MagneticLink} from './MagneticButton';
import {BrandLogo} from './MediaPanel';

export type HeaderSurface = 'transparent' | 'cream' | 'ink';

interface TopBarProps {
  surface: HeaderSurface;
}

const NAV_LINKS = [
  {label: 'What I do', href: '#what-i-do'},
  {label: 'How it works', href: '#how-it-works'},
  {label: 'About', href: '#about'},
];

export function TopBar({surface}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const onInk = surface === 'ink';

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  const headerBgClass =
    surface === 'ink'
      ? 'bg-[#1C2B3A] text-[#F6F1E7] border-b border-[#F6F1E7]/15'
      : surface === 'cream'
        ? 'bg-[#F6F1E7] text-[#1C2B3A] border-b border-[#1C2B3A]/12'
        : 'bg-transparent text-[#1C2B3A] border-b border-transparent';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${headerBgClass}`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-5 sm:h-[76px] sm:gap-8 sm:px-8 lg:px-12">
        <a
          href="#top"
          aria-label={SITE.businessName}
          className="inline-flex shrink-0 items-center whitespace-nowrap"
        >
          <BrandLogo onInk={onInk} businessName={SITE.businessName} />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 text-[15px] font-medium transition-opacity duration-200 hover:opacity-70 ${
                onInk ? 'text-[#F6F1E7]' : 'text-[#1C2B3A]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <MagneticLink
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#D9A441] px-4 py-2 text-[14px] font-semibold text-[#1C2B3A] transition-colors duration-200 hover:bg-[#e1b156] sm:min-h-[42px] sm:px-5 sm:text-[15px]"
          >
            {SITE.bookingPillLabel}
          </MagneticLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors md:hidden ${
              onInk
                ? 'border-[#F6F1E7]/25 text-[#F6F1E7]'
                : 'border-[#1C2B3A]/20 text-[#1C2B3A]'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className={`border-t px-5 py-4 md:hidden ${
              onInk
                ? 'border-[#F6F1E7]/15 bg-[#1C2B3A] text-[#F6F1E7]'
                : 'border-[#1C2B3A]/12 bg-[#F6F1E7] text-[#1C2B3A]'
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-[17px] font-medium"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
