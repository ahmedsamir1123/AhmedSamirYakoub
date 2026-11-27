import { lazy, Suspense, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useCopy } from '../hooks/useCopy';
import LaptopFallback from './LaptopFallback';
const DeveloperScene = lazy(() => import('./DeveloperScene'));
export default function Hero({
  reduceMotion,
  entered,
}: {
  reduceMotion: boolean;
  entered: boolean;
}) {
  const { copy } = useCopy();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 35]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -8]);
  return (
    <section id="home" className="hero" ref={section}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-topline shell mono">
        <span>
          <i className="status-dot" />{' '}
          {copy('INDEPENDENT SOFTWARE DEVELOPER', 'مطور برمجيات مستقل')}
        </span>
        <span>
          {copy('CAIRO, EG', 'القاهرة، مصر')}{' '}
          <bdi dir="ltr" className="coordinate">
            30°02′ N / 31°14′ E
          </bdi>
        </span>
      </div>
      <div className="hero-stage shell">
        <motion.div className="hero-type" style={{ y: reduceMotion ? 0 : y }}>
          <motion.span
            className="hero-preface mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: entered ? 1 : 0 }}
            transition={{ delay: 0.2 }}
          >
            {copy(
              'AHMED SAMIR — CODE WITH CHARACTER.',
              'أحمد سمير — مطوّر برمجيات.',
            )}
          </motion.span>
          <h1>
            <span className="hero-line">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: entered ? 0 : '110%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {copy('I MAKE', 'أحوّل')}
              </motion.span>
            </span>
            <span className="hero-line hero-outline">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: entered ? 0 : '110%' }}
                transition={{
                  delay: 0.12,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {copy('SOFTWARE', 'أفكارك')}
              </motion.span>
            </span>
            <span className="hero-line hero-pulse">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: entered ? 0 : '110%' }}
                transition={{
                  delay: 0.25,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {copy('FEEL ALIVE', 'إلى واقع')}
                <span className="type-period">.</span>
              </motion.span>
            </span>
          </h1>
        </motion.div>
        <motion.div
          className="hero-sculpture"
          style={{ rotate: reduceMotion ? 0 : rotate }}
        >
          <div className="sculpture-glow" />
          <Suspense fallback={<LaptopFallback />}>
            <DeveloperScene paused={reduceMotion} />
          </Suspense>
          <span className="scene-coordinate mono">
            {copy('IDEA → WORKING SOFTWARE', 'من الفكرة إلى التطبيق')}
          </span>
          <span className="scene-label mono">
            {copy('MOVE YOUR CURSOR', 'حرّك الماوس')} ↗
          </span>
        </motion.div>
        <div className="hero-side-label mono" aria-hidden="true">
          {copy('IMAGINE. ENGINEER. REPEAT.', 'فكرة. تطوير. تحسين.')}
        </div>
        <motion.div
          className="hero-bottomline"
          initial={{ opacity: 0 }}
          animate={{ opacity: entered ? 1 : 0 }}
          transition={{ delay: 0.8 }}
        >
          <a className="work-orbit" href="#portfolio">
            <ArrowDown size={26} />
            <span className="mono">
              {copy('SELECTED WORK', 'أعمال مختارة')}
            </span>
          </a>
          <p>
            {copy(
              'Thoughtful on the surface. Powerful underneath. I build digital experiences from the interface to the engine.',
              'أطوّر مواقع وتطبيقات تجمع بين سهولة الاستخدام وقوة الأداء، من الواجهات إلى الخوادم وقواعد البيانات.',
            )}
          </p>
          <div className="hero-workflow mono" aria-hidden="true">
            <span>{copy('INTERFACE', 'واجهات الاستخدام')}</span>
            <span>↓</span>
            <span>{copy('API + DATABASE', 'الخوادم وقواعد البيانات')}</span>
          </div>
        </motion.div>
      </div>
      <div className="hero-index shell mono">
        <span>{copy('SCROLL TO ENTER', 'اكتشف المزيد')} ↓</span>
        <span dir="ltr">
          REACT / NODE.JS / {copy('CREATIVE DEVELOPMENT', 'تطوير البرمجيات')}
        </span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
