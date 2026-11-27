import { ArrowUp } from 'lucide-react';
import { useCopy } from '../hooks/useCopy';
export default function Footer() {
  const { copy } = useCopy();
  return (
    <footer className="site-footer">
      <div className="footer-wordmark" dir="ltr" aria-hidden="true">
        AHMED SAMIR<span>↗</span>
      </div>
      <div className="footer-bottom shell">
        <span>
          © {new Date().getFullYear()} {copy('Ahmed Samir', 'أحمد سمير')}
        </span>
        <span className="mono">
          {copy(
            'BUILT WITH LOGIC. FINISHED WITH FEELING.',
            'اهتمام بالتفاصيل، من الفكرة إلى التنفيذ.',
          )}
        </span>
        <a className="back-top" href="#home">
          {copy('Back to top', 'العودة للأعلى')}
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
