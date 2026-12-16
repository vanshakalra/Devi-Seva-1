import { useEffect, useRef, useState } from 'react';
import type { HeroSlide } from './heroSlides';

const IMAGE_MS = 7000;

type Props = { slides: HeroSlide[] };

export default function HeroBackground({ slides }: Props) {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const reduced = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const next = () => setActive((i) => (i + 1) % slides.length);

  useEffect(() => {
    if (slides.length < 2 || reduced.current) return;
    const slide = slides[active];
    if (slide.type === 'image') {
      const t = window.setTimeout(next, IMAGE_MS);
      return () => window.clearTimeout(t);
    }
    const v = videoRefs.current[active];
    if (v) {
      v.currentTime = 0;
      void v.play().catch(() => {});
    }
  }, [active, slides]);

  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches;

  return (
    <div className="hero-bg" aria-hidden="true">
      {slides.map((s, i) => (
        <div key={i} className={`hero-bg__slide${i === active ? ' is-active' : ''}`}>
          {s.type === 'image' ? (
            <img
              className="hero-bg__media"
              src={s.src}
              alt=""
              style={{ objectPosition: s.position ?? '50% 50%' }}
            />
          ) : (
            <video
              ref={(el) => { videoRefs.current[i] = el; }}
              className="hero-bg__media"
              src={isMobile && s.srcMobile ? s.srcMobile : s.src}
              poster={s.poster}
              muted
              playsInline
              preload={i === 0 ? 'auto' : 'metadata'}
              autoPlay={i === 0}
              onEnded={next}
            />
          )}
        </div>
      ))}
    </div>
  );
}
