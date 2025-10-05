import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function MobileStickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="glass-card border-t border-white/10 px-4 py-3">
        <a
          href="https://www.skool.com/ai-sales-academy"
          target="_blank"
          rel="noopener noreferrer"
          className="group glow-button flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-black font-bold rounded-lg transition-all duration-300"
        >
          Join AI Sales Academy
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}
