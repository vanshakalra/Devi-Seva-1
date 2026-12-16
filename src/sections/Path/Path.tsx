import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { programs, type Program } from './data';
import CarouselNav from '../../components/CarouselNav';
import { useInView } from '../../hooks/useInView';
import cal from '../../assets/path/cal.svg';
import shield from '../../assets/path/shield.svg';
import mCal from '../../assets/path/m-cal.svg';
import mLoc from '../../assets/path/m-loc.svg';
import mShield from '../../assets/path/m-shield.svg';
import './Path.css';

const Pair = ({ v }: { v: [string, string] }) => (<><span className="d">{v[0]}</span><span className="m">{v[1]}</span></>);
const cs = (c: Program['dCrop']): CSSProperties | undefined => (c ? { left: `${c.l}%`, top: `${c.t}%`, width: `${c.w}%`, height: `${c.h}%`, objectFit: 'fill' } : undefined);

function Card({ p }: { p: Program }) {
  return (
    <article className="path__card">
      <div className="path__top">
        <div className="path__h">
          <div className="path__thumb">
            <img className="d" src={p.dImg} alt="" style={cs(p.dCrop)} />
            <img className="m" src={p.mImg} alt="" style={cs(p.mCrop)} />
          </div>
          <div className="path__ht">
            <p className="path__tag"><Pair v={p.tag} /></p>
            <h3 className="path__name">{p.name}</h3>
          </div>
        </div>
        <p className="path__desc"><Pair v={p.desc} /></p>
        <hr className="path__rule" />
      </div>
      <div className="path__det">
        <ul className="path__info">
          <li><img className="d" src={cal} alt="" /><img className="m" src={mCal} alt="" /><span><Pair v={p.dur} /></span></li>
          <li className="m-only"><img src={mLoc} alt="" /><span>{p.loc.split('|').map((l, i) => <span key={i} className="path__ln">{l}</span>)}</span></li>
          <li><img className="d" src={shield} alt="" /><img className="m" src={mShield} alt="" /><span><Pair v={p.elig} /></span></li>
        </ul>
        <div className="path__tags"><span>In-Person</span><span><Pair v={p.tag2} /></span><span className="d">Lorem ipsum</span></div>
      </div>
      <div className="path__act">
        <hr className="path__rule" />
        {/* static: not linked anywhere yet */}
        <button type="button" className="path__more">Know More</button>
      </div>
    </article>
  );
}

export default function Path() {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.15 });
  const sc = useRef<HTMLDivElement>(null);
  const [nav, setNav] = useState({ pos: 0, span: 100, prevOff: true, nextOff: true });
  const measure = useCallback(() => {
    const c = sc.current;
    if (!c) return;
    const max = c.scrollWidth - c.clientWidth;
    setNav({ pos: max > 0 ? c.scrollLeft / max : 0, span: Math.min(100, (c.clientWidth / Math.max(c.scrollWidth, 1)) * 100), prevOff: c.scrollLeft < 4, nextOff: max <= 4 || c.scrollLeft >= max - 4 });
  }, []);
  useEffect(() => {
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [measure]);
  const step = (d: number) => {
    const c = sc.current;
    const card = c?.querySelector('article') as HTMLElement | null;
    if (c && card) c.scrollBy({ left: d * (card.offsetWidth + parseFloat(getComputedStyle(c.firstElementChild as Element).columnGap || '0')), behavior: 'smooth' });
  };

  return (
    <section ref={ref} className={'path' + (seen ? ' is-in' : '')} aria-label="Other ways towards Karma Sadhana">
      <header className="path__head">
        <p className="path__eyebrow">other ways towards</p>
        <h2 className="path__title">karma sadhana</h2>
      </header>
      <div className="path__scroller" ref={sc} onScroll={measure}>
        <div className="path__row">{programs.map((p, i) => <Card key={i} p={p} />)}</div>
      </div>
      <CarouselNav className="path__nav" tone="dark" {...nav} onPrev={() => step(-1)} onNext={() => step(1)} />
      <button type="button" className="btn btn--red btn--lg path__all">explore ALL sevas</button>
    </section>
  );
}
