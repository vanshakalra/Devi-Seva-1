import photo from '../../assets/dates/seva-dates.jpg';
import bg from '../../assets/dates/seva-dates-bg.jpg';
import { useSheet } from './sheetContext';
import './ChooseDates.css';

export default function ChooseDates() {
  const { openSheet } = useSheet();
  return (
    <section className="dates" id="dates" aria-label="Choose your seva dates">
      <div className="dates__media" aria-hidden="true">
        <img className="dates__bg" src={bg} alt="" />
        <div className="dates__photo">
          <img src={photo} alt="" />
          <span />
        </div>
      </div>
      <div className="dates__panel">
        <div className="dates__inner">
          <div className="dates__text">
            <p className="dates__eyebrow">choose your</p>
            <h2 className="dates__title">seva dates</h2>
            <p className="dates__desc">
              Lorem ipsum is the standard placeholder or dummy text used widely in graphic design, publishing, and web development. It serves as a visual filler to show how a layout, font, or typeface will look before the final content is ready.
            </p>
          </div>
          <button className="btn btn--white" onClick={openSheet}>
            <span>explore dates</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M10.2188 3.75L15.4688 9L10.2188 14.25M2.53125 9H15" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
