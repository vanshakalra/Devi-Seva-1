import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import icGeneral from '../../assets/faq/ic-general.svg';
import icReg from '../../assets/faq/ic-reg.svg';
import icUpg from '../../assets/faq/ic-upg.svg';
import icAcc from '../../assets/faq/ic-acc.svg';
import icFood from '../../assets/faq/ic-food.svg';
import icMed from '../../assets/faq/ic-med.svg';
import icMisc from '../../assets/faq/ic-misc.svg';
import searchD from '../../assets/faq/search.svg';
import searchM from '../../assets/faq/search-m.svg';
import chevDown from '../../assets/faq/chev-down.svg';
import './Faq.css';

const Q = 'Lorem Ipsum is dummy text of the printing and typesetting industry.';
const A = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.';
// Icon boxes are 58x80 clipped; the position of each drawing inside comes from Figma 3882:12649 onward.
const cats = [
  { name: 'General Queries', icon: icGeneral, st: { left: -7.2, top: 17, width: 63.2, height: 46 } },
  { name: 'Registration & Payments', icon: icReg, st: { inset: '7.5% 5.17% 3.75% -12.07%' } },
  { name: 'Upgradation & Cancellation', icon: icUpg, st: { left: -5, top: 11, width: 55, height: 58 } },
  { name: 'Accommodation & Travel', icon: icAcc, st: { left: -39, top: 9, width: 101, height: 62 } },
  { name: 'Food', icon: icFood, st: { left: -18, top: 9, width: 80, height: 62 } },
  { name: 'Medical Facilities', icon: icMed, st: { left: -5, top: 12, width: 59, height: 56 } },
  { name: 'Miscellaneous', icon: icMisc, st: { left: 0, top: 9, width: 57, height: 67 } },
];

export default function Faq() {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.15 });
  const [cat, setCat] = useState(0);
  const [q, setQ] = useState(0);
  return (
    <section ref={ref} className={'faq' + (seen ? ' is-in' : '')} aria-label="Frequently asked questions">
      <div className="faq__tex" aria-hidden="true" />
      <div className="faq__wrap">
        <header className="faq__head">
          <div className="faq__ht">
            <p className="faq__eyebrow"><span className="d">Quick answers</span><span className="m">Common</span></p>
            <h2 className="faq__title"><span className="d">before booking</span><span className="m">questions</span></h2>
          </div>
          {/* Search is a visual placeholder for now (not wired up) */}
          <button type="button" className="faq__search faq__search--d"><img src={searchD} alt="" />Search</button>
        </header>
        <label className="faq__search faq__search--m"><input type="text" placeholder="Search Question" aria-label="Search question" /><img src={searchM} alt="" /></label>

        <div className="faq__list">
          {cats.map((c, i) => {
            const on = cat === i;
            return (
              <div key={c.name} className={'faq__cat' + (on ? ' is-on' : '')}>
                <button className="faq__ch" aria-expanded={on} onClick={() => { setCat(on ? -1 : i); setQ(0); }}>
                  <span className="faq__ci"><img src={c.icon} alt="" style={c.st as React.CSSProperties} /></span>
                  <span className="faq__cn">{c.name}</span>
                  <span className="faq__pm" aria-hidden="true" />
                </button>
                <div className="faq__panel"><div className="faq__pin"><div className="faq__subs">
                  {[0, 1, 2, 3, 4].map((k) => {
                    const o = q === k;
                    return (
                      <div key={k} className={'faq__sub' + (o ? ' is-on' : '')}>
                        <button className="faq__sq" aria-expanded={o} onClick={() => setQ(o ? -1 : k)}>
                          <span>{Q}</span><img src={chevDown} alt="" />
                        </button>
                        <div className="faq__ans"><div><p>{A}</p></div></div>
                      </div>
                    );
                  })}
                </div></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
