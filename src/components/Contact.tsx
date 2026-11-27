import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import Reveal from './Reveal';
import { useCopy } from '../hooks/useCopy';
const email = 'ahmed38251@outlook.com';
export default function Contact() {
  const { copy } = useCopy();
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState('');
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setFeedback(copy('Email copied.', 'تم نسخ البريد الإلكتروني.'));
    } catch {
      setFeedback(
        copy(
          'Select the email address to copy it.',
          'يمكنك تحديد عنوان البريد ونسخه مباشرة.',
        ),
      );
    }
  };
  return (
    <section id="contact" className="contact-section shell section">
      <Reveal>
        <div className="section-kicker">
          <span className="eyebrow">
            03 / {copy('YOUR NEXT IDEA', 'مشروعك القادم')}
          </span>
          <span className="mono">
            {copy('STARTS WITH A HELLO', 'البداية برسالة')}
          </span>
        </div>
        <a className="contact-title" href={`mailto:${email}`}>
          <h2>
            {copy('Let’s make', 'عندك فكرة؟')}
            <br />
            <em>{copy('something click.', 'خلّينا نبدأ.')}</em>
          </h2>
          <span className="contact-arrow">
            <ArrowUpRight />
          </span>
        </a>
        <div className="contact-bottom">
          <div>
            <p>
              {copy(
                'A new project. A good challenge. A simple hello.',
                'تبحث عن مطوّر لمشروعك، أو لديك فرصة للتعاون؟',
              )}
              <br />
              {copy('I’d love to hear from you.', 'يسعدني أن أسمع منك.')}
            </p>
            <div className="email-row">
              <a href={`mailto:${email}`} dir="ltr">
                {email}
              </a>
              <button
                className="icon-button"
                onClick={() => void copyEmail()}
                aria-label={copy('Copy email address', 'نسخ البريد الإلكتروني')}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
              </button>
            </div>
            <span className="copy-feedback" role="status">
              {feedback}
            </span>
          </div>
          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/ahmed-samir-4b3600214/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <bdi dir="ltr">LinkedIn</bdi> <ArrowUpRight size={18} />
            </a>
            <a href="tel:+201122711182">
              {copy('Give me a call', 'اتصل بي')}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
