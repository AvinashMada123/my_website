import {MotionConfig} from 'motion/react';
import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BeforeAfterSection} from './components/BeforeAfterSection';
import {FinalInviteSection} from './components/FinalInviteSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {HowWeStartSection} from './components/HowWeStartSection';
import {MobileStickyBar} from './components/MobileStickyBar';
import {ProblemSection} from './components/ProblemSection';
import {QuestionsSection} from './components/QuestionsSection';
import {type HeaderSurface, TopBar} from './components/TopBar';
import {WhatIDoSection} from './components/WhatIDoSection';

export default function App() {
  const [headerSurface, setHeaderSurface] = useState<HeaderSurface>('transparent');
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const updateChrome = () => {
      const scrollY = window.scrollY;
      const probeY = 44;

      const heroEl = document.getElementById('top');
      if (heroEl) {
        const heroBottom = heroEl.getBoundingClientRect().bottom;
        setShowMobileBar(heroBottom < 64);
      }

      if (scrollY < 24) {
        setHeaderSurface('transparent');
        return;
      }

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-surface]'),
      );

      let matched: 'cream' | 'ink' = 'cream';
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = section.dataset.surface === 'ink' ? 'ink' : 'cream';
          break;
        }
      }

      setHeaderSurface(matched);
    };

    updateChrome();
    window.addEventListener('scroll', updateChrome, {passive: true});
    window.addEventListener('resize', updateChrome);
    return () => {
      window.removeEventListener('scroll', updateChrome);
      window.removeEventListener('resize', updateChrome);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F1E7] text-[#1C2B3A]">
        <TopBar surface={headerSurface} />
        <main>
          <HeroSection />
          <ProblemSection />
          <WhatIDoSection />
          <BeforeAfterSection />
          <HowWeStartSection />
          <AboutSection />
          <QuestionsSection />
          <FinalInviteSection />
        </main>
        <Footer />
        <MobileStickyBar visible={showMobileBar} />
      </div>
    </MotionConfig>
  );
}
