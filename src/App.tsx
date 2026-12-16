import Hero from './sections/Hero/Hero';
import QuoteVideo from './sections/QuoteVideo/QuoteVideo';
import Experience from './sections/Experience/Experience';
import AllYouNeed from './sections/AllYouNeed/AllYouNeed';
import ChooseDates from './sections/ChooseDates/ChooseDates';
import AppProcess from './sections/AppProcess/AppProcess';
import Sevakas from './sections/Sevakas/Sevakas';
import Stories from './sections/Stories/Stories';
import Years from './sections/Years/Years';
import Life from './sections/Life/Life';
import Offer from './sections/Offer/Offer';
import Faq from './sections/Faq/Faq';
import Path from './sections/Path/Path';
import Support from './sections/Support/Support';
import Footer from './sections/Footer/Footer';
import { SheetProvider } from './sections/ChooseDates/sheetContext';

export default function App() {
  return (
    <SheetProvider>
      <main>
        <Hero />
        <QuoteVideo />
        <Experience />
        <AllYouNeed />
        <ChooseDates />
        <AppProcess />
        <Sevakas />
        <Stories />
        <Years />
        <Life />
        <Offer />
        <Faq />
        <Path />
        <Support />
      </main>
      <Footer />
    </SheetProvider>
  );
}
