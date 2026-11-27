import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import MouseEffects from './components/MouseEffects';
import Header from './components/Header';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useCopy } from './hooks/useCopy';
import { useSectionNavigation } from './hooks/useSectionNavigation';

function App() {
  useSectionNavigation();
  const [intro, setIntro] = useState<'loading' | 'revealing' | 'ready'>(
    'loading',
  );
  const content = useRef<HTMLDivElement>(null);
  const finishIntro = useCallback(
    () => setIntro((phase) => (phase === 'loading' ? 'revealing' : phase)),
    [],
  );
  useEffect(() => {
    if (content.current) content.current.inert = intro !== 'ready';
    if (intro === 'ready')
      document.getElementById('main')?.focus({ preventScroll: true });
  }, [intro]);
  const { copy, isArabic } = useCopy();
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  useEffect(() => {
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.dataset.motion = reduceMotion ? 'off' : 'on';
  }, [isArabic, reduceMotion]);
  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}>
      <AnimatePresence
        onExitComplete={() => {
          setIntro('ready');
        }}
      >
        {intro === 'loading' && (
          <Preloader
            key="intro"
            reduceMotion={reduceMotion}
            onComplete={finishIntro}
          />
        )}
      </AnimatePresence>
      <div
        ref={content}
        className="portfolio-content"
        aria-hidden={intro !== 'ready' ? true : undefined}
      >
        <a className="skip-link" href="#main">
          {copy('Skip to content', 'انتقل للمحتوى')}
        </a>
        <motion.div
          className="scroll-progress"
          style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
        />
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero reduceMotion={reduceMotion} entered={intro !== 'loading'} />
          <Stats />
          <Portfolio />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
      <MouseEffects disabled={reduceMotion || intro !== 'ready'} />
    </MotionConfig>
  );
}
export default App;
