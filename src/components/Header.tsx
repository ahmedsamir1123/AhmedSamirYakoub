import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';
import { useCopy } from '../hooks/useCopy';

export default function Header() {
  const { copy } = useCopy();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = [
    { id: 'home', label: copy('Home', 'الرئيسية') },
    { id: 'portfolio', label: copy('Work', 'أعمالي') },
    { id: 'process', label: copy('About', 'نبذة عني') },
    { id: 'contact', label: copy('Contact', 'تواصل معي') },
  ];
  useEffect(() => {
    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        {
          rootMargin: `-${Math.round(window.innerHeight * 0.15)}px 0px -${Math.round(window.innerHeight * 0.55)}px 0px`,
        },
      );
      document
        .querySelectorAll('main > section[id]')
        .forEach((section) => observer.observe(section));
    };
    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, []);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const media = window.matchMedia('(min-width: 901px)');
    const closeOnDesktop = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    media.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      media.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a
          className="brand"
          href="#home"
          dir="ltr"
          aria-label={copy('Ahmed Samir — home', 'أحمد سمير — الرئيسية')}
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            a<span>.</span>
          </span>
          <span>
            ahmed samir<span className="brand-dot">.</span>
          </span>
        </a>
        <nav
          className="desktop-nav"
          aria-label={copy('Main navigation', 'التنقل الرئيسي')}
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'active' : ''}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          <a className="header-cta" href="#contact">
            {copy('Let’s talk', 'تواصل معي')} <ArrowUpRight size={16} />
          </a>
          <button
            ref={menuButton}
            className="menu-toggle icon-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={copy(
              open ? 'Close menu' : 'Open menu',
              open ? 'إغلاق القائمة' : 'فتح القائمة',
            )}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label={copy('Mobile navigation', 'قائمة التنقل')}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {links.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
              >
                <span className="mono">0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={20} />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
