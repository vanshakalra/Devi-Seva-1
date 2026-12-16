import { useInView } from '../../hooks/useInView';
// Desktop photos are the exact 643x1080 / 640x1080 renders from Figma (crop + 20% #65000f tint already applied).
import d1 from '../../assets/offer/dd1.jpg';
import d2 from '../../assets/offer/dd2.jpg';
import d3 from '../../assets/offer/dd3.jpg';
import m1 from '../../assets/offer/m1.jpg';
import m2 from '../../assets/offer/m2.jpg';
import m3 from '../../assets/offer/m3.jpg';
import './Offer.css';

// Desktop: three photos side by side. Mobile: the same three stacked (top, middle, bottom) with different crops.
const desk = [d1, d2, d3];
const mob = [m3, m2, m1];

export default function Offer() {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.25 });
  return (
    <section ref={ref} className={'offer' + (seen ? ' is-in' : '')} aria-label="Ready to offer yourself?">
      <div className="offer__photos">
        {desk.map((s, i) => <div key={i} className="offer__ph offer__ph--d"><img src={s} alt="" loading="lazy" /></div>)}
        {mob.map((s, i) => <div key={i} className="offer__ph offer__ph--m"><img src={s} alt="" loading="lazy" /></div>)}
      </div>
      <div className="offer__bar">
        <div className="offer__in">
          <h2 className="offer__title">ready to<br />offer yourself?</h2>
          <div className="offer__side">
            <p className="offer__p">Lorem ipsum is a dummy text. Lorem ipsum is a dummy text. Lorem ipsum is a dummy text.</p>
            {/* static for now: not linked anywhere */}
            <button type="button" className="btn btn--white">I am interested</button>
          </div>
        </div>
      </div>
    </section>
  );
}
