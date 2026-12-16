import { useEffect, useRef, useState } from 'react';
import { batches, genders, locations } from './batches';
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

const EXIT_MS = 480;

export default function DatesSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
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

  const ready = loc !== null && gender !== null && batch !== null;
  const goBack = () => (step === 2 ? setStep(1) : onClose());

  return (
    <div className={'sheet' + (shown ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label="Choose your seva dates">
      <div className="sheet__scrim" onClick={onClose} />

      <div className="sheet__panel">
        <header className="sheet__top">
          <div className="sheet__controls">
            <button className={'sheet__icon sheet__back' + (step === 2 ? ' is-on' : '')} onClick={goBack} aria-label={step === 2 ? 'Back to step 1' : 'Close'}>
              <Back />
            </button>
            <button className="sheet__icon" onClick={onClose} aria-label="Close" ref={closeBtn}>
              <Close />
            </button>
          </div>
          <div className="sheet__progress">
            <span className="sheet__step">Step {step}/2</span>
            <div className="sheet__bar" aria-hidden="true">
              <i className="sheet__bar-done" />
              <i className="sheet__bar-dot" />
              <i className="sheet__bar-rest" />
              <i className="sheet__bar-end" />
            </div>
          </div>
        </header>

        <div className="sheet__body" key={step}>
          {step === 1 ? (
            <>
              <section className="sheet__card">
                <h3 className="sheet__label">Select Location</h3>
                <div className="sheet__pills">
                  {locations.map((l, i) => (
                    <button key={l} className={'pill' + (loc === i ? ' is-on' : '')} aria-pressed={loc === i} onClick={() => setLoc(i)}>
                      {l}
                    </button>
                  ))}
                </div>
              </section>

              <section className="sheet__card">
                <h3 className="sheet__label">Select your gender</h3>
                <div className="sheet__pills">
                  {genders.map((g, i) => (
                    <button key={g} className={'pill pill--g' + (gender === i ? ' is-on' : '')} aria-pressed={gender === i} onClick={() => setGender(i)}>
                      {g}
                    </button>
                  ))}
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
          ) : (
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

        <footer className={'sheet__foot' + (step === 2 ? ' is-final' : '')}>
          {step === 1 ? (
            <button className="sheet__cta" disabled={!ready} onClick={() => ready && setStep(2)}>
              <span>Continue</span>
              <Arrow />
            </button>
          ) : (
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
