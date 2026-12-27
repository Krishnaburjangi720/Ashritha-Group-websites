import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
  as?: 'section' | 'div' | 'article';
}

export function RevealSection({
  children,
  className = '',
  id,
  style,
  as: Tag = 'section',
}: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<'pending' | 'visible'>('visible');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatus('visible');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setStatus('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setStatus('visible');
      return;
    }

    setStatus('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStatus('visible');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      style={style}
      className={className}
      data-animate={status}
    >
      {children}
    </Tag>
  );
}
