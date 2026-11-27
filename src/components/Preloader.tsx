import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Code2, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCopy } from '../hooks/useCopy';
import '../preloader.css';

interface PreloaderProps {
  reduceMotion: boolean;
  onComplete: () => void;
}
type Token = { text: string; kind?: string };
const code: Token[][] = [
  [
    { text: 'const ', kind: 'keyword' },
    { text: 'developer', kind: 'variable' },
    { text: ' = {' },
  ],
  [
    { text: '  name: ' },
    { text: '"Ahmed Samir"', kind: 'string' },
    { text: ',' },
  ],
  [
    { text: '  role: ' },
    { text: '"Software Developer"', kind: 'string' },
    { text: ',' },
  ],
  [{ text: '  stack: [' }],
  [{ text: '    "React", "Node.js", "MongoDB"', kind: 'string' }],
  [{ text: '  ],' }],
  [{ text: '  ready: ' }, { text: 'true', kind: 'keyword' }],
  [{ text: '};' }],
  [{ text: '' }],
  [
    { text: 'export default ', kind: 'keyword' },
    { text: 'developer', kind: 'variable' },
    { text: ';' },
  ],
];
const characterCount = code
  .flat()
  .reduce((sum, token) => sum + token.text.length, 0);

export default function Preloader({
  reduceMotion,
  onComplete,
}: PreloaderProps) {
  const { copy } = useCopy();
  const [frame, setFrame] = useState(0);
  const overlay = useRef<HTMLDivElement>(null);
  useEffect(() => {
    overlay.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  useEffect(() => {
    let raf = 0;
    let fontsReady = false;
    const started = performance.now();
    void document.fonts.ready.then(() => {
      fontsReady = true;
    });
    const tick = (now: number) => {
      const elapsed = now - started;
      setFrame(Math.floor((Math.min(elapsed, 3800) * 30) / 1000));
      if (
        elapsed >= (reduceMotion ? 180 : 2700) &&
        (fontsReady || elapsed >= (reduceMotion ? 700 : 3800))
      ) {
        onComplete();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const fallback = window.setTimeout(onComplete, reduceMotion ? 1000 : 4100);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
    };
  }, [onComplete, reduceMotion]);

  const elapsed = (frame / 30) * 1000;
  const typed = reduceMotion
    ? characterCount
    : Math.floor(Math.min(1, elapsed / 1900) * characterCount);
  const stage = reduceMotion || elapsed >= 2200 ? 2 : elapsed >= 1000 ? 1 : 0;
  const captions = [
    copy('It starts with an idea.', 'كل مشروع يبدأ بفكرة.'),
    copy('A little code. A lot of possibility.', 'سطور كود، وإمكانيات كثيرة.'),
    copy('Ready to build something great.', 'جاهز لتحويل فكرتك إلى واقع.'),
  ];
  let offset = 0;

  return (
    <motion.div
      ref={overlay}
      className="preloader code-loader"
      role="dialog"
      aria-modal="true"
      aria-label={copy(
        'Opening Ahmed Samir’s portfolio',
        'جاري فتح أعمال أحمد سمير',
      )}
      tabIndex={-1}
      initial="visible"
      animate="visible"
      exit="exit"
      variants={{
        visible: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
        exit: {
          opacity: reduceMotion ? 0 : 1,
          clipPath: reduceMotion
            ? 'inset(0% 0% 0% 0%)'
            : 'inset(0% 0% 100% 0%)',
          transition: {
            duration: reduceMotion ? 0.16 : 0.8,
            ease: [0.76, 0, 0.24, 1],
          },
        },
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onComplete();
        if (event.key === 'Tab') {
          event.preventDefault();
          overlay.current?.querySelector<HTMLButtonElement>('button')?.focus();
        }
      }}
    >
      <div className="boot-grid" aria-hidden="true" />
      <motion.div
        className="boot-layout"
        variants={{
          visible: { opacity: 1, y: 0 },
          exit: {
            opacity: 0,
            y: reduceMotion ? 0 : -35,
            transition: { duration: 0.35 },
          },
        }}
      >
        <header className="boot-header">
          <span className="boot-brand" dir="ltr">
            <Code2 size={25} strokeWidth={1.5} />
            ahmed samir<span>.</span>
          </span>
          <button className="preloader-skip" onClick={onComplete}>
            {copy('Skip intro', 'تخطّي المقدمة')}
            <ArrowUpRight size={15} />
          </button>
        </header>
        <div className="boot-center">
          <div className="boot-intro">
            <span className="boot-eyebrow">
              {copy('FROM THE FIRST LINE', 'من أول سطر كود')}
            </span>
            <h2>
              {copy('Ideas,', 'أفكار')}{' '}
              <span>{copy('made real.', 'تصبح واقعًا.')}</span>
            </h2>
          </div>
          <div
            className={`boot-workbench boot-stage-${stage}`}
            dir="ltr"
            aria-hidden="true"
          >
            <div className="boot-editor">
              <div className="boot-toolbar">
                <span className="boot-window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="boot-file">
                  <b>TS</b> developer.ts
                </span>
                <span className="boot-editor-mark">{'{ }'}</span>
              </div>
              <div className="boot-code">
                {code.map((line, lineIndex) => {
                  const start = offset;
                  const length = line.reduce(
                    (sum, token) => sum + token.text.length,
                    0,
                  );
                  const active =
                    typed >= start &&
                    (typed < start + length ||
                      (lineIndex === code.length - 1 &&
                        typed === characterCount));
                  return (
                    <div
                      className={`boot-code-line ${active ? 'boot-line-active' : ''}`}
                      key={lineIndex}
                    >
                      <span className="boot-line-number">
                        {String(lineIndex + 1).padStart(2, '0')}
                      </span>
                      <code>
                        {line.map((token, tokenIndex) => {
                          const visible = token.text.slice(
                            0,
                            Math.max(0, typed - offset),
                          );
                          offset += token.text.length;
                          return (
                            <span
                              className={`boot-token-${token.kind || 'plain'}`}
                              key={tokenIndex}
                            >
                              {visible}
                            </span>
                          );
                        })}
                        {active && <i className="boot-caret" />}
                      </code>
                    </div>
                  );
                })}
              </div>
              <div className="boot-terminal">
                <Terminal size={13} />
                <span>
                  {stage === 2
                    ? 'Ready to create.'
                    : stage === 1
                      ? 'Turning ideas into interfaces…'
                      : 'Writing the first lines…'}
                </span>
                {stage === 2 && <Check size={14} />}
              </div>
            </div>
            <div className="boot-connection">
              <span />
              <ArrowUpRight size={16} />
            </div>
            <div className="boot-output">
              <div className="boot-output-label">
                <span className="boot-live-dot" />
                LIVE PREVIEW
                <span className="boot-output-state">
                  {stage === 2 ? 'READY' : 'RENDERING'}
                </span>
              </div>
              <div className="boot-preview">
                <div className="boot-preview-grid" />
                <motion.div
                  className="boot-preview-logo"
                  initial={{ opacity: 0.2, scale: reduceMotion ? 1 : 0.85 }}
                  animate={{
                    opacity: stage >= 1 ? 1 : 0.2,
                    scale: stage >= 1 || reduceMotion ? 1 : 0.85,
                  }}
                  transition={{ duration: 0.55 }}
                >
                  <span>{'{'}</span>
                  <strong>
                    a<span>.</span>
                  </strong>
                  <span>{'}'}</span>
                </motion.div>
                <div
                  className={`boot-preview-content ${stage >= 1 ? 'is-rendered' : ''}`}
                >
                  <strong>
                    Ahmed Samir<span>.</span>
                  </strong>
                  <p>Software Developer</p>
                  <div className="boot-preview-tags">
                    <span>React</span>
                    <span>Node.js</span>
                    <span>MongoDB</span>
                  </div>
                </div>
                <div
                  className={`boot-preview-link ${stage === 2 ? 'is-rendered' : ''}`}
                >
                  <span>Let’s build something.</span>
                  <ArrowUpRight size={16} />
                </div>
                {stage < 1 && (
                  <div className="boot-skeleton">
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </div>
              <div className="boot-output-footer">
                <span>{'<idea />'}</span>
                <span className="boot-output-arrow">→</span>
                <span>{'<experience />'}</span>
              </div>
            </div>
          </div>
        </div>
        <footer className="boot-footer">
          <div className="boot-caption">
            <span className="boot-status-light" />
            {captions[stage]}
          </div>
          <div className="boot-steps" dir="ltr" aria-hidden="true">
            {['WRITE', 'RENDER', 'READY'].map((step, index) => (
              <span className={stage >= index ? 'is-active' : ''} key={step}>
                <i>{stage > index ? <Check size={10} /> : `0${index + 1}`}</i>
                {step}
              </span>
            ))}
          </div>
        </footer>
        <span className="sr-only" role="status">
          {copy(
            'Opening portfolio. Skip the introduction with the button or Escape.',
            'جاري فتح معرض الأعمال. يمكنك تخطّي المقدمة بالزر أو بمفتاح Escape.',
          )}
        </span>
      </motion.div>
    </motion.div>
  );
}
