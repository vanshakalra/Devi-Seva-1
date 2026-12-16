import logo from '../../assets/footer/logo.svg';
import yt from '../../assets/footer/yt.svg';
import ig from '../../assets/footer/ig.svg';
import fb from '../../assets/footer/fb.svg';
import x from '../../assets/footer/x.svg';
import inn from '../../assets/footer/in.svg';
import tw from '../../assets/footer/tw.svg';
import pin from '../../assets/footer/pin.svg';
import call from '../../assets/footer/call.svg';
import head from '../../assets/footer/head.svg';
import headM from '../../assets/footer/head-m.svg';
import './Footer.css';

const social = [['YouTube', yt], ['Instagram', ig], ['Facebook', fb], ['X', x], ['LinkedIn', inn]] as const;
const socialM = [['YouTube', yt], ['Instagram', ig], ['Facebook', fb], ['Twitter', tw], ['LinkedIn', inn]] as const;

const Block = () => (
  <div className="ft__col">
    <p className="ft__row"><img src={pin} alt="" /><span>India<br />Isha Yoga Centre,<br />Velliangiri Foothills,<br />Ishana Vihar Post,<br />Coimbatore, Tamil Nadu - 641114</span></p>
    <p className="ft__row"><img src={call} alt="" /><span>+91 8300083111,<br />04224283111,<br />04223583111</span></p>
    <p className="ft__row"><img className="d" src={head} alt="" /><img className="m" src={headM} alt="" /><a href="#">support.ishafoundation.org</a></p>
  </div>
);

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft__bg" aria-hidden="true" />
      <div className="ft__top" aria-hidden="true" />
      <div className="ft__in">
        <div className="ft__bar">
          <a href="#" aria-label="Isha Foundation"><img className="ft__logo" src={logo} alt="" /></a>
          <ul className="ft__soc d">{social.map(([n, s]) => <li key={n}><a href="#" aria-label={n}><img src={s} alt="" /></a></li>)}</ul>
        </div>
        <h2 className="ft__title">connect with us</h2>
        <ul className="ft__soc m">{socialM.map(([n, s]) => <li key={n}><a href="#" aria-label={n}><img src={s} alt="" /></a></li>)}</ul>
        <div className="ft__cols"><Block /><Block /><Block /></div>
        <div className="ft__legal">
          <p>© 1999 - 2024 Isha Foundation. All Rights Reserved.</p>
          <nav>{['support', 'contact us', 'terms', 'rules', 'privacy'].map((l, i) => <span key={l}>{i > 0 && <i>|</i>}<a href="#">{l}</a></span>)}</nav>
        </div>
      </div>
    </footer>
  );
}
