import { useEffect, useRef, useState } from 'react';
import { cards } from './data';
import { useInView } from '../../hooks/useInView';
import './Sevakas.css';

const crop = (c: { w: number; h: number; l: number; t: number } | null) =>
  c ? { width: `${c.w}%`, height: `${c.h}%`, left: `${c.l}%`, top: `${c.t}%` } : undefined;

export default function Sevakas() {
  const track = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [inRef, seen] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [idx, setIdx] = useState(0);

  // Desktop: vertical scroll drives the card row sideways while the stage stays pinned (same idea as the IE retreat page).
  useEffect(() => {
    const mq = matchMedia('(min-width: 900px)');
    let raf = 0, cur = 0, target = 0, travel = 0;
    const measure = () => {
      const t = track.current, r = row.current, f = frame.current;
      if (!t || !r || !f) return;
      if (!mq.matches) { t.style.height = ''; r.style.transform = ''; return; }
      const last = r.lastElementChild as HTMLElement;
      travel = Math.max(0, last.offsetLeft + last.offsetWidth - f.clientWidth);
      t.style.height = `${innerHeight + travel * 2.2}px`;
      update();
    };
    const update = () => {
      const t = track.current;
      if (!t || !mq.matches) return;
      const span = t.offsetHeight - innerHeight;
      const top = t.getBoundingClientRect().top;
      target = span > 0 ? Math.min(1, Math.max(0, -top / span)) : 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      raf = 0;
      cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0004) cur = target;
      if (row.current) row.current.style.transform = `translate3d(${-cur * travel}px,0,0)`;
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    measure();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', measure);
    mq.addEventListener('change', measure);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', update);
      removeEventListener('resize', measure);
      mq.removeEventListener('change', measure);
    };
  }, []);

  const next = () => setIdx((i) => (i + 1) % cards.length);

  return (
    <section className={'svk' + (seen ? ' is-in' : '')} aria-label="What devi sevakas do">
      <div className="svk__tex" aria-hidden="true" />
      <div className="svk__track" ref={track}>
        <div className="svk__stage" ref={inRef}>
          <div className="svk__wrap" ref={frame}>
            <header className="svk__head">
              <p className="svk__eyebrow">What</p>
              <h2 className="svk__title">devi sevakas do</h2>
            </header>

            {/* Desktop: card row */}
            <div className="svk__row" ref={row}>
              {cards.map((c, i) => (
                <article className="svk__card" key={c.title} style={{ ['--i' as string]: i }}>
                  <div className="svk__img">
                    <img src={c.img} alt="" style={crop(c.crop)} className={c.crop ? 'is-crop' : ''} />
                    <span />
                  </div>
                  <div className="svk__txt">
                    <h3>{c.title}</h3>
                    <p>
                      {c.lines.map((l, k) => (
                        <span key={k}>{l}</span>
                      ))}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Mobile: one card, tap to go to the next (Figma prototype: click → change, 0.6s ease-out) */}
            <button className="svk__m" onClick={next} aria-label={`${cards[idx].title}. Tap for the next one`}>
              <span className="svk__m-img">
                {cards.map((c, i) => (
                  <img
                    key={c.title}
                    src={c.img}
                    alt=""
                    className={(i === idx ? 'is-on ' : '') + (c.mCrop ? 'is-crop' : '')}
                    style={c.mCrop ? crop(c.mCrop) : { objectPosition: c.mPos }}
                  />
                ))}
                <span />
              </span>
              <span className="svk__m-h">
                <span className="svk__m-roll" style={{ transform: `translateY(${-idx * 72}px)` }}>
                  {cards.map((c) => (
                    <span key={c.title}>{c.title}</span>
                  ))}
                </span>
              </span>
              <span className="svk__m-p">
                <span className="svk__m-roll" style={{ transform: `translateY(${-idx * 72}px)` }}>
                  {cards.map((c) => (
                    <span key={c.title}>{c.lines.join(' ')}</span>
                  ))}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
