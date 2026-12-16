import { useState, type CSSProperties } from 'react';
import Lightbox from '../../components/Lightbox';
import { useInView } from '../../hooks/useInView';
import g1 from '../../assets/years/g1.jpg';
import g2 from '../../assets/years/g2.jpg';
import g3 from '../../assets/years/g3.jpg';
import g4 from '../../assets/years/g4.jpg';
import g5 from '../../assets/years/g5.jpg';
import g6 from '../../assets/years/g6.jpg';
import g7 from '../../assets/years/g7.jpg';
import g8 from '../../assets/years/g8.jpg';
import g9 from '../../assets/years/g9.jpg';
import playD from '../../assets/years/play.svg';
import playM from '../../assets/years/play-m.svg';
import './Years.css';

type Crop = { l: number; t: number; w: number; h: number };
type Tile = { img: string; play?: boolean; crop?: Crop };
const cs = (c?: Crop): CSSProperties | undefined => (c ? { inset: 'auto', objectFit: 'fill', left: `${c.l}%`, top: `${c.t}%`, width: `${c.w}%`, height: `${c.h}%` } : undefined);

const T = {
  a: { img: g1 }, b: { img: g2, play: true, crop: { l: -4.84, t: 0, w: 220.54, h: 100 } }, c: { img: g3, crop: { l: -3.03, t: -2.67, w: 139.39, h: 105.34 } },
  d: { img: g4, play: true, crop: { l: -31.12, t: 0, w: 134.69, h: 100 } }, e: { img: g5, play: true }, f: { img: g6 }, g: { img: g7, play: true }, h: { img: g8 }, i: { img: g9 },
} satisfies Record<string, Tile>;
// Desktop Figma 3878:11222: 4 x 2. Mobile 3896:20385: 3 x 3 (one extra photo).
const desktop: Tile[] = [T.a, T.b, T.c, T.d, T.e, T.f, T.g, T.h];
const mobile: Tile[] = [T.a, T.b, T.c, T.d, T.i, T.e, T.f, T.g, T.h];

const Grid = ({ tiles, cls, icon, onOpen }: { tiles: Tile[]; cls: string; icon: string; onOpen: (t: Tile) => void }) => (
  <div className={'years__grid ' + cls}>
    {tiles.map((t, i) => (
      <button key={i} className="years__tile" aria-label={t.play ? 'Play video' : 'View photo'} onClick={() => onOpen(t)}>
        <img className="years__img" src={t.img} alt="" style={cs(t.crop)} loading="lazy" draggable={false} />
        {t.play && <span className="years__play"><img src={icon} alt="" /></span>}
      </button>
    ))}
  </div>
);

export default function Years() {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.2 });
  const [open, setOpen] = useState<Tile | null>(null);
  return (
    <section ref={ref} className={'years' + (seen ? ' is-in' : '')} aria-label="Devi Seva through the years">
      <div className="years__tex" aria-hidden="true" />
      <header className="years__head">
        <p className="years__eyebrow">devi seva</p>
        <h2 className="years__title">through the years</h2>
      </header>
      <Grid tiles={desktop} cls="years__grid--d" icon={playD} onOpen={setOpen} />
      <Grid tiles={mobile} cls="years__grid--m" icon={playM} onOpen={setOpen} />
      {open && <Lightbox img={open.img} imgStyle={cs(open.crop)} title="Devi Seva through the years" portrait={false} onClose={() => setOpen(null)} />}
    </section>
  );
}
