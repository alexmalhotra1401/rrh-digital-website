import Hero from '../sections/Hero.jsx';
import Introduction from '../sections/Introduction.jsx';
import Expertise from '../sections/Expertise.jsx';
import WhyUs from '../sections/WhyUs.jsx';
import Approach from '../sections/Approach.jsx';
import Industries from '../sections/Industries.jsx';
import Innovation from '../sections/Innovation.jsx';
import Contact from '../sections/Contact.jsx';

// Approved homepage composition (unchanged apart from links to the new pages).
export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Expertise />
      <WhyUs />
      <Approach />
      <Industries />
      <Innovation />
      <Contact />
    </>
  );
}
