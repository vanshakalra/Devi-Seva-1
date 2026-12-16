import { useCallback, useEffect, useRef, useState } from 'react';
import { expSlides, intro_slide } from './slides';
import { useInView } from '../../hooks/useInView';
import angleRight from '../../assets/icons/angle-right.svg';
import './Experience.css';

const TOTAL = expSlides.length + 1; // intro slide + content slides
const SLIDE_MS = 6000;

export default function Experience() {
  const [ref, inView] = useInView<HTMLElement>({ once: false, threshold: 0.5 });
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const touchX = useRef<number | null>(null);
  const reduced = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const go = useCallback((i: number) => setIndex(((i % TOTAL) + TOTAL) % TOTAL), []);
  const prev = () => go(index - 1);
  const next = () => go(index + 1);

  const running = inView && !hover && !reduced.current;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); if (index < TOTAL - 1) next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); if (index > 0) prev(); }
  };

  useEffect(() => { /* restart nothing: the fill animation is keyed on index */ }, [index]);

  return (
    <section
      ref={ref}
      className="exp"
      aria-roledescription="carousel"
      aria-label="What you will experience"
      tabIndex={0}
      onKeyDown={onKey}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? Math.min(index + 1, TOTAL - 1) : Math.max(index - 1, 0));
      }}
    >
      <div className="exp__slides">
        {/* Slide 0: heading */}
        <div className={`exp__slide exp__slide--intro${index === 0 ? ' is-active' : ''}`} aria-hidden={index !== 0}>
          <img className="exp__img" src={intro_slide.img} alt="" style={{ ['--pd' as string]: intro_slide.posD, ['--pm' as string]: intro_slide.posM }} />
          <div className="exp__shade" />
          <div className="exp__copy exp__copy--intro">
            <p className="exp__eyebrow">what you will</p>
            <h2 className="exp__heading">experience</h2>
          </div>
        </div>

        {expSlides.map((s, i) => {
          const n = i + 1;
          return (
            <div key={s.id} className={`exp__slide${index === n ? ' is-active' : ''}`} aria-hidden={index !== n}>
              <picture>
                {s.imgMobile && <source media="(max-width: 899px)" srcSet={s.imgMobile} />}
                <img className="exp__img" src={s.img} alt="" style={{ ['--pd' as string]: s.posD, ['--pm' as string]: s.posM }} />
              </picture>
              <div className="exp__shade" />
              <div className="exp__copy">
                <h3 className="exp__title">
                  <span className="exp__title-d">{s.title}</span>
                  <span className="exp__title-m">{(s.titleM ?? [s.title]).map((l, k) => (<span key={k}>{l}</span>))}</span>
                </h3>
                <p className="exp__body exp__body-d">{s.body}</p>
                <p className="exp__body exp__body-m">{(s.bodyM ?? [s.body]).map((l, k) => (<span key={k}>{l}</span>))}</p>
              </div>
            </div>
          );
        })}
      </div>

      {index > 0 && (
        <button type="button" className="exp__arrow exp__arrow--prev" onClick={prev} aria-label="Previous slide">
          <img src={angleRight} alt="" />
        </button>
      )}
      {index < TOTAL - 1 && (
        <button type="button" className="exp__arrow exp__arrow--next" onClick={next} aria-label="Next slide">
          <img src={angleRight} alt="" />
        </button>
      )}

      <div className="exp__nav" role="tablist" aria-label="Slides">
        {Array.from({ length: TOTAL }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1} of ${TOTAL}`}
            className={`exp__seg${i < index ? ' is-done' : ''}${i === index ? ' is-current' : ''}`}
            onClick={() => go(i)}
          >
            <span className="exp__bar">
              {i === index && (
                <span
                  key={index}
                  className="exp__fill"
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                  onAnimationEnd={() => go(index + 1)}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
