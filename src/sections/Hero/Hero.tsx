import HeroBackground from './HeroBackground';
import { heroSlides } from './heroSlides';
import giftIcon from '../../assets/icons/gift.svg';
import calendarIcon from '../../assets/icons/calendar-clock.svg';
import homeIcon from '../../assets/icons/home.svg';
import arrowIcon from '../../assets/icons/arrow-right.svg';
import { useSheet } from '../ChooseDates/sheetContext';
import './Hero.css';

export default function Hero() {
  const { openSheet } = useSheet();
  return (
    <section className="hero" aria-label="Devi Seva">
      <HeroBackground slides={heroSlides} />
      <div className="hero__tint" />

      <div className="hero__content">
        <div className="hero__text">
          <h1 className="hero__title reveal" style={{ ['--d' as string]: '400ms' }}>Devi Seva</h1>
          <p className="hero__desc reveal" style={{ ['--d' as string]: '700ms' }}>
            Karma Sadhana at the Linga Bhairavi’s abode to experience her unbounded grace.
          </p>
        </div>

        <div className="hero__bottom">
          <div className="hero__info reveal" style={{ ['--d' as string]: '1000ms' }}>
            <div className="hero__info-item">
              <img className="hero__icon" src={giftIcon} alt="" />
              <p>
                Completion of Inner<br className="hero__br" /> Engineering required
              </p>
            </div>
            <span className="hero__divider" aria-hidden="true" />
            <div className="hero__info-item">
              <img className="hero__icon" src={calendarIcon} alt="" />
              <p>
                Fixed duration<br />
                18 days
              </p>
            </div>
            <span className="hero__divider" aria-hidden="true" />
            <div className="hero__info-item">
              <img className="hero__icon" src={homeIcon} alt="" />
              <p>
                Includes food &amp;<br className="hero__br" /> accommodation
              </p>
            </div>
          </div>

          <button className="btn btn--red hero__cta reveal" style={{ ['--d' as string]: '1250ms' }} onClick={openSheet}>
            <span>Register Now</span>
            <img src={arrowIcon} alt="" />
          </button>
        </div>
      </div>
    </section>
  );
}
