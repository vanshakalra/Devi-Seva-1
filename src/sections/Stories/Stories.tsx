import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LOREM, PAGES, stories, type Story } from './data';
import { useInView } from '../../hooks/useInView';
import playD from '../../assets/stories/play-d.svg';
import Lightbox from '../../components/Lightbox';
import './Stories.css';

// Card geometry from Figma 3878:11215: [prev group | present group | next group]. Cards are 370x600 design px;
// x is measured from the 375px left margin, y from the top of the 685px stage.
const GEO = {
  pres: { x: [0, 402, 804], y: [85.5, 41.4, -1], s: [1, 1, 1] },
  prev: { x: [-1087.8, -728.2, -363.2], y: [295.2, 247.4, 209.2], s: [0.8854, 0.9, 0.8951] },
  next: { x: [1206, 1565.6, 1930.6], y: [-56.5, -104.3, -142.5], s: [0.8854, 0.9, 0.8951] },
};
const GROUPS = 5; // five slots so two pages can cycle forever
const GROUP_W = 1087.8;
const PAD = 375;
const mobileOrder = PAGES.flat().map((i) => stories[i]); // Rashmika, Priya, Ram, Mouni, Kangana, Tamannah
const mod = (n: number, m: number) => ((n % m) + m) % m;
const slotOf = (gi: number, cur: number) => mod(gi - cur + 2, GROUPS) - 2;

const crop = (c?: Story['crop']) =>
  c ? { inset: 'auto', objectFit: 'fill' as const, left: `${c.l}%`, top: `${c.t}%`, width: `${c.w}%`, height: `${c.h}%` } : undefined;

const Chevron = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={dir === 'l' ? 'M15 20L7 12L15 4' : 'M9 4L17 12L9 20'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Stories() {
  const [inRef, seen] = useInView<HTMLElement>({ threshold: 0.2 });
  const [cur, setCur] = useState(0);
  const [moved, setMoved] = useState(false);
  const [k, setK] = useState(1);
  const [mi, setMi] = useState(1); // Figma mobile frame opens on the second card (Priya)
  const [lb, setLb] = useState<Story | null>(null);
  const lock = useRef(false);
  const prevSlots = useRef<number[]>([]);
  const x0 = useRef<number | null>(null);

  useLayoutEffect(() => {
    const f = () => setK(Math.min(innerWidth, 1920) / 1920);
    f();
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);

  const go = useCallback((d: number) => {
    if (lock.current) return;
    lock.current = true;
    setMoved(true);
    setCur((c) => c + d);
    setTimeout(() => (lock.current = false), 520);
  }, []);
  const mGo = useCallback((d: number) => setMi((i) => Math.max(0, Math.min(mobileOrder.length - 1, i + d))), []);

  const slots = Array.from({ length: GROUPS }, (_, gi) => slotOf(gi, cur));
  useEffect(() => {
    prevSlots.current = slots;
  });

  const onTouchStart = (e: React.TouchEvent) => (x0.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent, fn: (d: number) => void) => {
    if (x0.current === null) return;
    const dx = e.changedTouches[0].clientX - x0.current;
    if (Math.abs(dx) > 40) fn(dx < 0 ? 1 : -1);
    x0.current = null;
  };

  const page = mod(cur, 2);
  const leftMuted = !moved && cur === 0;

  return (
    <section ref={inRef} className={'stories' + (seen ? ' is-in' : '')} aria-label="Stories from the sevakas">
      <header className="stories__head">
        <p className="stories__eyebrow">stories from</p>
        <h2 className="stories__title">the sevakas</h2>
      </header>

      {/* ---------- Desktop: staircase carousel ---------- */}
      <div
        className="stories__stage"
        style={{ ['--k' as string]: k }}
        onTouchStart={onTouchStart}
        onTouchEnd={(e) => onTouchEnd(e, go)}
      >
        {slots.map((slot, gi) => {
          const jump = prevSlots.current[gi] !== undefined && Math.abs(slot - prevSlots.current[gi]) > 2;
          const pg = mod(cur + slot, 2);
          const g = slot === 0 ? GEO.pres : slot < 0 ? GEO.prev : GEO.next;
          const far = Math.abs(slot) > 1;
          const shift = slot < -1 ? -GROUP_W * (-slot - 1) : slot > 1 ? GROUP_W * (slot - 1) : 0;
          return PAGES[pg].map((si, ci) => {
            const s = stories[si];
            const x = g.x[ci] + shift;
            return (
              <article
                key={`${gi}-${ci}`}
                className={'stories__card' + (slot === 0 ? ' is-on' : '')}
                style={{
                  transform: `translate3d(${(PAD + x) * k}px, ${g.y[ci] * k}px, 0) scale(${g.s[ci] * k})`,
                  opacity: far ? 0 : slot === 0 ? 1 : 0.6,
                  pointerEvents: far ? 'none' : 'auto',
                  transition: jump ? 'none' : undefined,
                }}
                role={slot === 0 ? 'button' : undefined}
                tabIndex={slot === 0 ? 0 : -1}
                aria-hidden={slot !== 0}
                aria-label={slot === 0 ? `Play ${s.name}'s story` : undefined}
                onClick={() => (slot === 0 ? setLb(s) : Math.abs(slot) === 1 && go(slot))}
                onKeyDown={(e) => slot === 0 && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setLb(s))}
              >
                <img className="stories__bg" src={s.img} alt="" style={crop(s.crop)} draggable={false} />
                <img className="stories__play" src={playD} alt="" draggable={false} />
                <div className="stories__tx">
                  <div className="stories__who">
                    <h3>{s.name}</h3>
                    <p className="stories__role">{s.role}</p>
                  </div>
                  <p className="stories__p">{LOREM}</p>
                </div>
              </article>
            );
          });
        })}
      </div>

      <div className="stories__nav stories__nav--d">
        <div className="stories__bar"><i style={{ left: `${page * 50}%`, width: '50%' }} /></div>
        <div className="stories__arrows">
          <button className={'stories__btn' + (leftMuted ? ' is-muted' : '')} aria-label="Previous stories" onClick={() => go(-1)}><Chevron dir="l" /></button>
          <button className="stories__btn" aria-label="Next stories" onClick={() => go(1)}><Chevron dir="r" /></button>
        </div>
      </div>

      {/* ---------- Mobile: swipeable staircase ---------- */}
      <div className="stories__m" onTouchStart={onTouchStart} onTouchEnd={(e) => onTouchEnd(e, mGo)}>
        {mobileOrder.map((s, i) => {
          const r = i - mi;
          return (
            <article
              key={s.name}
              className="stories__mc"
              style={{
                transform: `translate3d(${38 + r * 300}px, ${r < 0 ? 80 : r === 0 ? 40 : 0}px, 0)`,
                pointerEvents: Math.abs(r) > 1 ? 'none' : 'auto',
              }}
              onClick={() => (r === 0 ? setLb(s) : mGo(r))}
              aria-label={r === 0 ? `Play ${s.name}'s story` : undefined}
            >
              <img className="stories__bg" src={s.img} alt="" style={crop(s.crop)} draggable={false} />
              <div className="stories__mc-in">
                <span className="stories__mplay" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="#fff"><path d="M5.755 2.07A.5.5 0 005 2.5v19a.5.5 0 00.755.43l16-9.5a.5.5 0 000-.86z" /></svg>
                </span>
                <div className="stories__mtx">
                  <div className="stories__who">
                    <h3>{s.name}</h3>
                    <p className="stories__role">{s.role}</p>
                  </div>
                  <p className="stories__p">{LOREM}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="stories__nav stories__nav--m">
        <div className="stories__bar"><i style={{ left: `${(mi * 100) / mobileOrder.length}%`, width: `${100 / mobileOrder.length}%` }} /></div>
        <div className="stories__arrows">
          <button className="stories__btn" disabled={mi === 0} aria-label="Previous story" onClick={() => mGo(-1)}><Chevron dir="l" /></button>
          <button className="stories__btn" disabled={mi === mobileOrder.length - 1} aria-label="Next story" onClick={() => mGo(1)}><Chevron dir="r" /></button>
        </div>
      </div>

      {lb && <Lightbox img={lb.img} imgStyle={crop(lb.crop)} title={`${lb.name} · ${lb.role}`} onClose={() => setLb(null)} />}
    </section>
  );
}
