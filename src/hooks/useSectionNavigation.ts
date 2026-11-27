import { useEffect } from 'react';

export function useSectionNavigation() {
  useEffect(() => {
    const findSection = (hash: string) => {
      try {
        return hash.startsWith('#')
          ? document.getElementById(decodeURIComponent(hash.slice(1)))
          : null;
      } catch {
        return null;
      }
    };

    // Existing section links still land in the right place, with a clean URL.
    const cleanSectionUrl = () => {
      const section = findSection(window.location.hash);
      if (!section) return;
      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname + window.location.search,
      );
      section.scrollIntoView({ behavior: 'instant', block: 'start' });
    };

    const navigate = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
          : null;
      if (
        !link ||
        link.hasAttribute('download') ||
        (link.target && link.target !== '_self')
      )
        return;
      const section = findSection(link.getAttribute('href') ?? '');
      if (!section) return;
      event.preventDefault();

      // Preserve keyboard navigation, including the skip-to-content link.
      if (!section.hasAttribute('tabindex')) {
        section.setAttribute('tabindex', '-1');
        section.addEventListener(
          'blur',
          () => section.removeAttribute('tabindex'),
          { once: true },
        );
      }
      section.focus({ preventScroll: true });
      section.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
        block: 'start',
      });
    };

    cleanSectionUrl();
    document.addEventListener('click', navigate);
    window.addEventListener('hashchange', cleanSectionUrl);
    return () => {
      document.removeEventListener('click', navigate);
      window.removeEventListener('hashchange', cleanSectionUrl);
    };
  }, []);
}
