import { useEffect, useRef, useState } from 'react';
import { batches, genders, locationPills, locations, locationsDisplay } from './batches';
import './DatesSheet.css';

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M10.2188 3.75L15.4688 9L10.2188 14.25M2.53125 9H15" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
const Back = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M7.78 3.75L2.53 9l5.25 5.25M15 9H2.8" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
const Close = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M3.5 3.5l11 11M14.5 3.5l-11 11" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const Edit = () => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden="true">
    <path d="M9.84375 3.28125H3.28125V17.7188H17.7188V11.1562M11.1562 7.21875V9.84375H13.7812L19.0312 4.59375L16.4062 1.96875L11.1562 7.21875Z" stroke="#CF4520" strokeWidth="1.3125" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Done = () => (
  <svg className="prog__node" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" fill="#329E0E" d="M8 14.6667C11.6819 14.6667 14.6667 11.6819 14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C4.3181 1.33333 1.33333 4.3181 1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667ZM7.0496 10.9923L10.9382 6.2395L9.90629 5.39519L6.95061 9.00768L5.66677 7.72384L4.72396 8.66665L7.0496 10.9923Z" />
  </svg>
);
const Current = () => (
  <svg className="prog__node" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="7.5" fill="#329E0E" stroke="#329E0E" />
  </svg>
);
// Figma draws the upcoming-step circle differently in step 1 and step 2
const Todo = ({ heavy }: { heavy?: boolean }) => (
  <svg className="prog__node" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    {heavy ? <circle cx="8" cy="8" r="5" stroke="#1D1A16" strokeOpacity="0.2" strokeWidth="2" /> : <circle cx="8" cy="8" r="5.5" stroke="#1D1A16" strokeOpacity="0.5" />}
  </svg>
);

function Progress({ step }: { step: 1 | 2 | 3 }) {
  const on = (n: number) => step > n;
  const node = (n: 1 | 2 | 3) => (on(n) ? <Done /> : step === n ? <Current /> : <Todo heavy={step === 2} />);
  return (
    <div className="sheet__progress">
      <span className="sheet__step">Step {step}/3</span>
      <div className="prog" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step} aria-label={`Step ${step} of 3`}>
        <i className="prog__line prog__line--l is-done" />
        {node(1)}
        <i className={'prog__line' + (step > 1 ? ' is-done' : '')} />
        {node(2)}
        <i className={'prog__line prog__line--r' + (step > 2 ? ' is-done' : '')} />
        {node(3)}
      </div>
    </div>
  );
}

const EXIT_MS = 480;

export default function DatesSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loc, setLoc] = useState<number | null>(null);
  const [gender, setGender] = useState<number | null>(null);
  const [batch, setBatch] = useState<number | null>(null);
  const [registering, setRegistering] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // open / close with an exit animation
  useEffect(() => {
    if (open) {
      opener.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(r);
    }
    setShown(false);
    const t = window.setTimeout(() => {
      setMounted(false);
      setStep(1);
      setLoc(null);
      setGender(null);
      setBatch(null);
      setRegistering(false);
      opener.current?.focus?.();
    }, EXIT_MS);
    return () => window.clearTimeout(t);
  }, [open]);

  // lock page scroll while open, Esc closes
  useEffect(() => {
    if (!mounted) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', key);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', key);
    };
  }, [mounted, onClose]);

  useEffect(() => {
    if (shown) closeBtn.current?.focus({ preventScroll: true });
  }, [shown]);

  if (!mounted) return null;

  const step1Ready = loc !== null && gender !== null;
  const goBack = () => (step === 3 ? setStep(2) : step === 2 ? setStep(1) : onClose());

  return (
    <div className={'sheet' + (shown ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label="Choose your seva dates">
      <div className="sheet__scrim" onClick={onClose} />

      <div className="sheet__panel">
        <header className="sheet__top">
          <div className="sheet__controls">
            <button className={'sheet__icon sheet__back' + (step > 1 ? ' is-on' : '')} onClick={goBack} aria-label={step > 1 ? `Back to step ${step - 1}` : 'Close'}>
              <Back />
            </button>
            <button className="sheet__icon" onClick={onClose} aria-label="Close" ref={closeBtn}>
              <Close />
            </button>
          </div>
          <Progress step={step} />
        </header>

        <div className="sheet__body" key={step}>
          {step === 1 && (
            <>
              <section className="sheet__card">
                <h3 className="sheet__label">Select Location</h3>
                <div className="sheet__pills">
                  {locationPills.map((l, i) => (
                    <button key={l} className={'pill' + (loc === i ? ' is-on' : '')} aria-pressed={loc === i} onClick={() => setLoc(i)}>
                      {l}
                    </button>
                  ))}
                </div>
              </section>

              <section className="sheet__card">
                <h3 className="sheet__label">Select Gender</h3>
                <div className="sheet__pills">
                  {genders.map((g, i) => (
                    <button key={g} className={'pill pill--g' + (gender === i ? ' is-on' : '')} aria-pressed={gender === i} onClick={() => setGender(i)}>
                      {g}
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {step === 2 && (
            <>
              <section className="sheet__card">
                <h3 className="sheet__label">My Selections</h3>
                <div className="mysel">
                  <div className="mysel__rows">
                    <p className="mysel__row">
                      Location: <b>{loc !== null && locationsDisplay[loc]}</b>
                    </p>
                    <p className="mysel__row">
                      Gender: <b>{gender !== null && genders[gender]}</b>
                    </p>
                  </div>
                  <button className="mysel__edit" onClick={() => setStep(1)} aria-label="Edit location and gender">
                    <Edit />
                  </button>
                </div>
              </section>

              <section className="sheet__card">
                <h3 className="sheet__label">Select Batch</h3>
                <div className="sheet__batches">
                  {batches.map((b, i) => (
                    <button
                      key={b.dates}
                      className={'batch' + (batch === i ? ' is-on' : '') + (b.tag === 'full' ? ' is-full' : '')}
                      disabled={b.tag === 'full'}
                      aria-pressed={batch === i}
                      onClick={() => setBatch(i)}
                    >
                      <span>{b.dates}</span>
                      {b.tag === 'fast' && <em className="tag tag--fast">Filling fast</em>}
                      {b.tag === 'full' && <em className="tag tag--full">Fully booked</em>}
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {step === 3 && (
            <section className="sheet__card sheet__summary">
              <h3 className="sheet__stitle">Selection summary</h3>
              <p className="sheet__reg">Devi Seva registration</p>
              <dl className="sheet__facts">
                <div>
                  <dt>Location</dt>
                  <dd>{loc !== null && locations[loc]}</dd>
                </div>
                <div>
                  <dt>Gender</dt>
                  <dd>{gender !== null && genders[gender]}</dd>
                </div>
                <div>
                  <dt>Preferred date</dt>
                  <dd>{batch !== null && batches[batch].dates}</dd>
                </div>
              </dl>
            </section>
          )}
        </div>

        <footer className={'sheet__foot' + (step === 3 ? ' is-final' : '')}>
          {step === 1 && (
            <button className="sheet__cta" disabled={!step1Ready} onClick={() => step1Ready && setStep(2)}>
              <span>Continue</span>
              <Arrow />
            </button>
          )}
          {step === 2 && (
            <button className="sheet__cta" disabled={batch === null} onClick={() => batch !== null && setStep(3)}>
              <span>Continue</span>
              <Arrow />
            </button>
          )}
          {step === 3 && (
            <button className="sheet__cta" onClick={() => setRegistering(true)}>
              <span>Continue to register</span>
              <Arrow />
            </button>
          )}
        </footer>
      </div>

      {registering && (
        <div className="reg" role="dialog" aria-label="Registration form">
          <button className="reg__close" onClick={onClose} aria-label="Close registration form">
            <Close />
          </button>
          <div className="reg__box">
            <p className="reg__eyebrow">Registration form</p>
            <h2>opens here</h2>
            <p>In the live site this opens the Isha registration form. Close it to return to the page.</p>
          </div>
        </div>
      )}
    </div>
  );
}
