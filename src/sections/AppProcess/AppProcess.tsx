import { useState } from 'react';
import formIcon from '../../assets/process/form.svg';
import formIconM from '../../assets/process/form-m.svg';
import callIcon from '../../assets/process/call.svg';
import profileIcon from '../../assets/process/profile.svg';
import confirmIcon from '../../assets/process/confirm.svg';
import './AppProcess.css';

type Step = { n: string; title: string; text: string; textM?: string; icon?: string; iconM?: string; iconTop?: number };

// Copy from the Figma frames. Icons 1 and 3 are from Figma; 2 and 4 reuse the matching Karma Sadhana illustrations, recoloured.
const steps: Step[] = [
  { n: '01', title: 'Interest Form', text: 'Express your interest here.', textM: 'Fill a short form to express your interest here.', icon: formIcon, iconM: formIconM, iconTop: 10 },
  { n: '02', title: 'Profile Form', text: 'Tell us more about yourself.', icon: profileIcon, iconTop: 10 },
  { n: '03', title: 'Video Call', text: 'Get in touch with a volunteer (applicable when stay duration is more than 14 days)', icon: callIcon, iconTop: 25 },
  { n: '04', title: 'Confirmation', text: 'Receive a confirmation email.', icon: confirmIcon, iconTop: 10 },
];

// "here" in the interest-form copy is shown as a link (not wired up yet)
const withLink = (t: string) => {
  const m = t.match(/^(.*)\b(here)(\.?)$/);
  return m ? (
    <>
      {m[1]}
      <span className="proc__link">{m[2]}</span>
      {m[3]}
    </>
  ) : (
    t
  );
};

export default function AppProcess() {
  const [active, setActive] = useState(0);
  return (
    <section className="proc" aria-label="Application process">
      <div className="proc__inner">
        <h2 className="proc__title">application process</h2>
        <div className="proc__body">
          <ol className="proc__row">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className={'proc__card' + (active === i ? ' is-on' : '')}
                onMouseEnter={() => matchMedia('(min-width: 900px)').matches && setActive(i)}
              >
                <button className="proc__btn" aria-expanded={active === i} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="proc__n">{s.n}</span>
                  <span className="proc__content">
                    <span className="proc__h">{s.title}</span>
                    <span className="proc__p">
                      {s.textM ? (
                        <>
                          <span className="proc__d">{withLink(s.text)}</span>
                          <span className="proc__m">{withLink(s.textM)}</span>
                        </>
                      ) : (
                        withLink(s.text)
                      )}
                    </span>
                  </span>
                </button>
                {s.icon && (
                  <picture className="proc__ico" style={{ ["--top" as string]: s.iconTop }} aria-hidden="true">
                    <source media="(max-width: 899px)" srcSet={s.iconM ?? s.icon} />
                    <img src={s.icon} alt="" className={i === 2 ? 'proc__ico--call' : undefined} />
                  </picture>
                )}
              </li>
            ))}
          </ol>
          <p className="proc__note">
            <b>Note:</b> <i>Completing Inner Engineering is a mandatory prerequisite for Devi Seva.</i>
          </p>
        </div>
      </div>
    </section>
  );
}
