import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { type Project } from '../data/projects';
import { useCopy } from '../hooks/useCopy';

export default function ProjectVideo({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const { copy, isArabic } = useCopy();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef(
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null,
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const previousFocus = opener.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.current?.open) dialog.current?.showModal();
    return () => {
      document.body.style.overflow = overflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-video-title"
      aria-describedby="project-video-description"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          event.currentTarget.close();
      }}
    >
      <div className="project-dialog-header">
        <div>
          <span className="eyebrow">
            {copy('PROJECT WALKTHROUGH', 'جولة في المشروع')}
          </span>
          <h3 id="project-video-title">
            <bdi dir="ltr">{project.title}</bdi>
          </h3>
        </div>
        <button
          className="icon-button"
          onClick={() => dialog.current?.close()}
          aria-label={copy('Close video', 'إغلاق الفيديو')}
          autoFocus
        >
          <X size={21} />
        </button>
      </div>
      <video
        className="project-video"
        dir="ltr"
        controls
        autoPlay
        playsInline
        preload="metadata"
        poster={project.image}
        onError={() => setFailed(true)}
        aria-label={copy(
          'Terraline offers, payment plans, and investment walkthrough',
          'جولة في العروض وخطط السداد وحاسبة الاستثمار في Terraline',
        )}
      >
        <source src={project.video} type="video/webm" />
        {project.captions && (
          <>
            <track
              kind="captions"
              src={project.captions.ar}
              srcLang="ar"
              label="العربية"
              default={isArabic}
            />
            <track
              kind="captions"
              src={project.captions.en}
              srcLang="en"
              label="English"
              default={!isArabic}
            />
          </>
        )}
        {copy(
          'Your browser does not support this video.',
          'متصفحك لا يدعم تشغيل الفيديو.',
        )}
      </video>
      {failed && (
        <p className="video-error" role="alert">
          {copy(
            'The video could not load. You can download it using the link below.',
            'تعذّر تشغيل الفيديو. يمكنك تنزيله من الرابط أدناه.',
          )}
        </p>
      )}
      <div className="project-dialog-footer">
        <p id="project-video-description">
          {copy(
            'Explore an offer draft, payment schedules, project setup, and ROI calculations with illustrative demo data.',
            'شرح لإعداد عروض البيع وخطط السداد والمشاريع، وتجربة حاسبة العائد باستخدام بيانات توضيحية.',
          )}
        </p>
        <a href={project.video} download className="inline-link">
          {copy('Download video', 'تحميل الفيديو')}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </dialog>
  );
}
