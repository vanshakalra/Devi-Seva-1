import './CarouselNav.css';

const Chev = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={dir === 'l' ? 'M15 20L7 12L15 4' : 'M9 4L17 12L9 20'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Figma "Carousel-Nav": a 2px progress track plus two round arrow buttons.
 *  tone "light" = on cream (red fill), "dark" = on dark backgrounds (white fill). */
export default function CarouselNav({ pos, span, prevOff, nextOff, onPrev, onNext, tone = 'light', className = '' }: {
  pos: number; span: number; prevOff: boolean; nextOff: boolean; onPrev: () => void; onNext: () => void; tone?: 'light' | 'dark'; className?: string;
}) {
  return (
    <div className={`cnav cnav--${tone} ${className}`}>
      <div className="cnav__bar"><i style={{ left: `${pos * (100 - span)}%`, width: `${span}%` }} /></div>
      <div className="cnav__btns">
        <button className="cnav__btn" disabled={prevOff} aria-label="Previous" onClick={onPrev}><Chev dir="l" /></button>
        <button className="cnav__btn" disabled={nextOff} aria-label="Next" onClick={onNext}><Chev dir="r" /></button>
      </div>
    </div>
  );
}
