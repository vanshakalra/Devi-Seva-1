import { useEffect, type CSSProperties } from 'react';
import play from '../assets/stories/play-d.svg';
import './Lightbox.css';

/** Placeholder video viewer. Closes on Esc, the X, or a click outside the frame. */
export default function Lightbox({ img, title, imgStyle, portrait = true, onClose }: { img: string; title: string; imgStyle?: CSSProperties; portrait?: boolean; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <button className="lb__x" aria-label="Close" onClick={onClose}>
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      <div className={'lb__box' + (portrait ? '' : ' lb__box--land')} onClick={(e) => e.stopPropagation()}>
        <img className="lb__img" src={img} alt="" style={imgStyle} />
        <img className="lb__play" src={play} alt="" />
        <p>{title} <em>(video placeholder)</em></p>
      </div>
    </div>
  );
}
