import InlineVideo from './InlineVideo';
import { useInView } from '../../hooks/useInView';
import poster from '../../assets/sadhguru-poster.jpg';
import signatureD from '../../assets/signature-d.svg';
import signatureM from '../../assets/signature-m.svg';
import quoteMark from '../../assets/icons/quote-mark.svg';
import './QuoteVideo.css';

// Replace with the real clip when it is ready, e.g. '/media/sadhguru-quote.mp4'
const VIDEO_SRC: string | undefined = undefined;
const SUBTITLE = ['I didn’t build these place for myself.', 'I build these places for people.'];

export default function QuoteVideo() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.3 });

  return (
    <section ref={ref} className={`qv${inView ? ' is-in' : ''}`} aria-label="Quote from Sadhguru">
      <figure className="qv__quote">
        <img className="qv__mark" src={quoteMark} alt="" />
        <blockquote>
          <p>Linga Bhairavi is feminine – you have to woo her. You must approach her with a sense of offering.</p>
        </blockquote>
        <figcaption>
          <img className="qv__sig qv__sig--d" src={signatureD} alt="Sadhguru" />
          <img className="qv__sig qv__sig--m" src={signatureM} alt="Sadhguru" />
        </figcaption>
      </figure>

      <div className="qv__video">
        <InlineVideo poster={poster} src={VIDEO_SRC} subtitle={SUBTITLE} focus="42% 50%" active={inView} />
      </div>
    </section>
  );
}
