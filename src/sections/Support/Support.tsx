import mail from '../../assets/support/mail.svg';
import mailM from '../../assets/support/mail-m.svg';
import './Support.css';

export default function Support() {
  return (
    <section className="support" aria-label="Need support?">
      <div className="support__noise" aria-hidden="true" />
      <div className="support__in">
        <h2 className="support__title">need<br />support?</h2>
        <div className="support__card">
          <div className="support__mail">
            <img className="d" src={mail} alt="" /><img className="m" src={mailM} alt="" />
            <span>Email</span>
          </div>
          <a className="support__link" href="mailto:support@sadhguru.org">support@sadhguru.org</a>
        </div>
      </div>
    </section>
  );
}
