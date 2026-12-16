import { useCallback, useEffect, useRef, useState } from 'react';
import { photos, tabs } from './data';
import CarouselNav from '../../components/CarouselNav';
import { useInView } from '../../hooks/useInView';
import './Life.css';

type Img = (typeof photos)['a'];
const Cards = ({ imgs, anim = true }: { imgs: Img[]; anim?: boolean }) => (
  <>
    {imgs.map((p, j) => (
      <div className="life__card" key={j} style={anim ? { animationDelay: `${j * 80}ms` } : undefined}>
        <img src={p.src} alt="" style={{ ['--w' as string]: p.w, ['--h' as string]: p.h }} draggable={false} loading="lazy" />
      </div>
    ))}
  </>
);

export default function Life() {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.2 });
  const [cur, setCur] = useState(0);
  const [openM, setOpenM] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const [nav, setNav] = useState({ pos: 0, span: 1, prevOff: true, nextOff: true });

  const measure = useCallback(() => {
    const c = scroller.current;
    if (!c) return;
    const max = c.scrollWidth - c.clientWidth;
    const span = Math.min(1, c.clientWidth / Math.max(c.scrollWidth, 1));
    setNav({ pos: max > 0 ? c.scrollLeft / max : 0, span: span * 100 > 0 ? span * 100 : 100, prevOff: c.scrollLeft < 4, nextOff: max <= 4 || c.scrollLeft >= max - 4 });
  }, []);
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = 0;
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [cur, measure]);

  const step = (d: number) => scroller.current?.scrollBy({ left: d * 324, behavior: 'smooth' });
  const tab = tabs[cur];

  return (
    <section ref={ref} className={'life' + (seen ? ' is-in' : '')} aria-label="Life during Devi Seva">
      <header className="life__head">
        <p className="life__eyebrow">life during</p>
        <h2 className="life__title">devi seva</h2>
      </header>

      {/* Desktop: side menu + scrolling cards */}
      <div className="life__body">
        <div className="life__menu" role="tablist" aria-orientation="vertical">
          {tabs.map((t, i) => (
            <button key={t.key} role="tab" aria-selected={i === cur} className={'life__tab' + (i === cur ? ' is-on' : '')} onClick={() => setCur(i)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="life__right" role="tabpanel">
          <p className="life__lead" key={'l' + cur}>{tab.desc}</p>
          <div className="life__scroller" ref={scroller} onScroll={measure}>
            <div className="life__row" key={tab.key}><Cards imgs={tab.imgs} /></div>
          </div>
          <CarouselNav {...nav} onPrev={() => step(-1)} onNext={() => step(1)} />
        </div>
      </div>

      {/* Mobile: accordion */}
      <div className="life__acc">
        {tabs.map((t, i) => {
          const on = openM === i;
          return (
            <div key={t.key} className={'life__item' + (on ? ' is-on' : '')}>
              <button className="life__ih" aria-expanded={on} onClick={() => setOpenM(on ? -1 : i)}>
                <span className="life__ico"><img src={t.icon} alt="" style={t.iconStyle as React.CSSProperties} /></span>
                <span className="life__itx"><b>{t.label}</b><em>{t.desc}</em></span>
                <span className="life__pm" aria-hidden="true" />
              </button>
              <div className="life__panel"><div className="life__pin"><div className="life__mrow"><Cards imgs={t.imgs} anim={false} /></div></div></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
