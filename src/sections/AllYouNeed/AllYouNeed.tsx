import { useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { cards } from './cards';
import deviM from '../../assets/allyouneed/devi-m.jpg';
import mEligibility from '../../assets/allyouneed/m-eligibility.svg';
import mJourney from '../../assets/allyouneed/m-journey.svg';
import mWomenTint from '../../assets/allyouneed/m-women-tint.svg';
import mWomenLine from '../../assets/allyouneed/m-women-line.svg';
import mMen from '../../assets/allyouneed/m-men.svg';
import './AllYouNeed.css';

/** Mobile icons are separate Figma exports (node 3891:18864), 86 x 106, cropped by the right edge. */
function MobileIcon({ i }: { i: number }) {
  if (i === 0) return <span className="aynm__e"><img src={mEligibility} alt="" /></span>;
  if (i === 1) return <img src={mJourney} alt="" />;
  if (i === 3) return <img src={mMen} alt="" />;
  return (
    <>
      <img className="aynm__w1" src={mWomenTint} alt="" />
      <img className="aynm__w2" src={mWomenLine} alt="" />
    </>
  );
}

/** Mobile copy keeps Figma's own line breaks. */
const mobileText = [
  <>Completion of Inner Engineering, including Shambhavi Mahamudra&nbsp;Kriya</>,
  <>3 days of silence followed by 15&nbsp;days&nbsp;of&nbsp;Karma&nbsp;Sadhana</>,
  <>Runs monthly from Purnima (Full&nbsp;Moon) to Amavasya (New&nbsp;Moon)</>,
  <>Runs monthly from Amavasya (New&nbsp;Moon) to Purnima (Full&nbsp;Moon)</>,
];

/** Desktop: overlapping cards, hovered card comes to the front. */
function Cards() {
  const [active, setActive] = useState(0);
  // The row re-centres while a card grows, which can slide a different card under a still pointer.
  // Only switch on real pointer movement so the cards never flicker back and forth at their edges.
  const lastPt = useRef<{ x: number; y: number } | null>(null);
  const hover = (i: number, e: React.MouseEvent) => {
    if (i === active) return;
    const l = lastPt.current;
    if (l && Math.hypot(e.clientX - l.x, e.clientY - l.y) < 14) return;
    lastPt.current = { x: e.clientX, y: e.clientY };
    setActive(i);
  };
  return (
    <ul className="ayn__cards" role="list">
      {cards.map((c, i) => (
        <li
          key={c.title}
          className={'ayn__card' + (i === active ? ' is-active' : '')}
          data-d={Math.abs(i - active)}
          style={{ ['--bw' as string]: c.box[0], ['--bh' as string]: c.box[1], ['--i' as string]: i }}
          tabIndex={0}
          onMouseMove={(e) => hover(i, e)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
        >
          <div className="ayn__icon">
            <c.Icon />
          </div>
          <h3 className="ayn__ctitle">{c.title}</h3>
          <p className="ayn__ctext">{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Mobile: a pinned panel. Scrolling through the section fades a tinted panel over the photo
 * and brings the four points in one after another.
 */
function MobilePanel() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const stage = el.firstElementChild as HTMLElement;
      const range = r.height - stage.offsetHeight;
      el.style.setProperty('--stage-h', stage.offsetHeight + 'px');
      const v = range > 0 ? -r.top / range : 0;
      setP(Math.min(1, Math.max(0, v)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const tint = clamp((p - 0.08) / 0.3);
  return (
    <div className="aynm" ref={wrap}>
      <div className="aynm__stage">
        <h2 className="ayn__heading aynm__heading">all you need to know</h2>
        <div className="aynm__photo">
          <img src={deviM} alt="" />
          <div className="aynm__tint" style={{ opacity: tint }} />
          <ol className="aynm__items">
            {cards.map((c, i) => {
              const t = clamp((p - (0.22 + i * 0.16)) / 0.14);
              return (
                <li key={c.title} className="aynm__item" style={{ ['--t' as string]: t }}>
                  <div className={'aynm__text' + (i === 0 ? ' aynm__text--wide' : '')}>
                    <h3>{c.title}</h3>
                    <p>{mobileText[i]}</p>
                  </div>
                  <div className="aynm__icon">
                    <div className={'aynm__ico aynm__ico--' + i}>
                      <MobileIcon i={i} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <div className="aynm__spacer" aria-hidden="true" />
    </div>
  );
}

export default function AllYouNeed() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.2 });
  return (
    <section className={'ayn' + (inView ? ' is-in' : '')} ref={ref} aria-labelledby="ayn-h">
      <div className="ayn__desk">
        <h2 className="ayn__heading" id="ayn-h">
          all you need to know
        </h2>
        <Cards />
      </div>
      <MobilePanel />
    </section>
  );
}
