import { useEffect } from 'react';
import Hero from '../components/Hero';
import Authority from '../components/Authority';
import ASASection from '../components/ASASection';
import Coaching from '../components/Coaching';
import Footer from '../components/Footer';
import MobileStickyCTA from '../components/MobileStickyCTA';

export default function Home() {
  useEffect(() => {
    document.title = 'Liam Shandro | AI Sales Expert & Business Mentor';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <Authority />
      <ASASection />
      <Coaching />
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
