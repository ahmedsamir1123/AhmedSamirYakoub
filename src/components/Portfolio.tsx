import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal';
import ProjectVideo from './ProjectVideo';
import { useCopy } from '../hooks/useCopy';
import { projects, type Project } from '../data/projects';
export default function Portfolio() {
  const { copy } = useCopy();
  const [active, setActive] = useState(0);
  const [videoProject, setVideoProject] = useState<Project | null>(null);
  const preview = (project: Project) => (
    <div className={`project-visual-wrap project-${project.theme}`}>
      <div className="project-browser-bar mono" dir="ltr">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span>{new URL(project.link).hostname}</span>
        <ArrowUpRight size={12} />
      </div>
      {project.video ? (
        <button
          className="project-media-button"
          onClick={() => setVideoProject(project)}
          aria-label={copy(
            `Watch ${project.title} video`,
            `شاهد فيديو ${project.title}`,
          )}
          aria-haspopup="dialog"
        >
          <img
            src={project.image}
            alt={copy(
              'Terraline software walkthrough preview',
              'معاينة جولة نظام Terraline',
            )}
            width={1280}
            height={800}
            loading="lazy"
          />
          <span className="video-play-circle">
            <Play size={28} fill="currentColor" />
          </span>
          <span className="video-caption mono">
            {copy('INSIDE THE SYSTEM', 'جولة داخل النظام')}
            <bdi dir="ltr">01:19 ↗</bdi>
          </span>
        </button>
      ) : (
        <a
          className="project-media-link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy(
            `Explore ${project.title}`,
            `استكشف ${project.title}`,
          )}
        >
          <img
            src={project.image}
            alt={copy(
              `${project.title} website screenshot`,
              `صورة من موقع ${project.title}`,
            )}
            width={1280}
            height={889}
            loading="lazy"
            decoding="async"
          />
          <span className="image-open">
            <ArrowUpRight size={24} />
          </span>
        </a>
      )}
    </div>
  );
  return (
    <section id="portfolio" className="work-section section shell">
      <Reveal>
        <div className="section-kicker">
          <span className="eyebrow">
            01 / {copy('PROOF OF WORK', 'من أعمالي')}
          </span>
          <span className="mono">
            {copy(
              'FIVE PROJECTS. ZERO FILLER.',
              'خمسة مشاريع في مجالات مختلفة.',
            )}
          </span>
        </div>
        <div className="section-heading">
          <h2>
            {copy('SELECTED', 'أعمال')}
            <br />
            <span className="outlined-heading">
              {copy('IMPACT', 'مختارة')}
              <span className="accent">.</span>
            </span>
          </h2>
          <div className="work-intro">
            <span className="work-total">
              05
              <ArrowUpRight size={27} />
            </span>
            <p>
              {copy(
                'Real products, different worlds. Scroll through the thinking, then step inside the experience.',
                'لكل مشروع احتياجاته وتفاصيله. هنا ستجد نبذة عن الفكرة، وأبرز المزايا، ورابطًا لتجربة الموقع بنفسك.',
              )}
            </p>
          </div>
        </div>
      </Reveal>
      <div className="work-stage">
        <div className="project-stories">
          {projects.map((project, index) => (
            <motion.article
              id={`work-${project.id}`}
              key={project.id}
              className={`project-card project-story ${active === index ? 'story-active' : ''}`}
              onViewportEnter={() => setActive(index)}
              viewport={{ amount: 0.3 }}
            >
              <div className="project-copy">
                <div className="project-label mono">
                  <bdi dir="ltr">/{String(index + 1).padStart(2, '0')}</bdi>
                  {copy(...project.label)}
                </div>
                <h3>
                  <bdi dir="ltr">
                    {project.title}
                    <span className="accent">.</span>
                  </bdi>
                </h3>
                <h4>{copy(...project.subtitle)}</h4>
                <p>{copy(...project.description)}</p>
                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature[0]}>{copy(...feature)}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.video && (
                    <button
                      className="button button-blue"
                      onClick={() => setVideoProject(project)}
                      aria-haspopup="dialog"
                    >
                      <Play size={16} fill="currentColor" />
                      {copy('Play walkthrough', 'شاهد شرح النظام')}
                    </button>
                  )}
                  {
                    !project.video && (
                        <a
                    className="inline-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy(
                      project.video ? 'Open app' : 'Visit website',
                      project.video ? 'فتح النظام' : 'زيارة الموقع',
                    )}
                    <ArrowUpRight size={18} />
                  </a>
                    )
                  }
                  {/* <a
                    className="inline-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy(
                      project.video ? 'Open app' : 'Visit website',
                      project.video ? 'فتح النظام' : 'زيارة الموقع',
                    )}
                    <ArrowUpRight size={18} />
                  </a> */}
                </div>
                {project.video && (
                  <span className="project-note">
                    {copy(
                      '01:19 interactive walkthrough · Live app requires sign-in.',
                      'فيديو توضيحي: دقيقة و19 ثانية · استخدام النظام يتطلب تسجيل الدخول.',
                    )}
                  </span>
                )}
              </div>
              <div className="mobile-project-preview">{preview(project)}</div>
            </motion.article>
          ))}
        </div>
        <div className="work-screen">
          <div className="screen-top mono">
            <span>
              <i className="status-dot" />{' '}
              {copy('PROJECT PREVIEW', 'معاينة المشروع')}
            </span>
            <bdi dir="ltr">0{active + 1} — 05</bdi>
          </div>
          <div className="screen-viewport">
            <AnimatePresence mode="wait">
              <motion.div
                key={projects[active].id}
                initial={{ opacity: 0, y: 25, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.35 }}
              >
                {preview(projects[active])}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="screen-bottom">
            <span className="mono">
              {copy('SCROLL TO EXPLORE', 'تصفّح بقية المشاريع')} ↓
            </span>
            <nav
              className="project-dots"
              aria-label={copy('Jump to project', 'انتقل إلى مشروع')}
            >
              {projects.map((project, index) => (
                <a
                  key={project.id}
                  href={`#work-${project.id}`}
                  className={index === active ? 'selected' : ''}
                  aria-label={project.title}
                  aria-current={index === active ? 'true' : undefined}
                >
                  <span>0{index + 1}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
      {videoProject && (
        <ProjectVideo
          project={videoProject}
          onClose={() => setVideoProject(null)}
        />
      )}
    </section>
  );
}
