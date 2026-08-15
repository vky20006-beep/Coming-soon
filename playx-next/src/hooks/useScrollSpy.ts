import { useState, useEffect, useRef } from 'react';

export function useScrollSpy(sectionIds: string[], rootMargin = '-40% 0px -55% 0px') {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isSolid, setIsSolid] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Solid nav check based on intro section
    const onScroll = () => {
      const introSection = document.getElementById('intro');
      if (introSection) {
        const introBottom = introSection.getBoundingClientRect().bottom;
        setIsSolid(introBottom <= 60);
      } else {
        // Fallback if no intro section
        setIsSolid(window.scrollY > 60);
      }
    };
    
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial check

    // Scroll spy logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin });

    observerRef.current = observer;

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [sectionIds, rootMargin]);

  return { activeSection, isSolid };
}
