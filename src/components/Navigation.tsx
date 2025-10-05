import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/academy', label: 'AI Sales Academy' },
    { to: '/coaching', label: '1:1 Coaching' }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-card border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <Sparkles className="w-6 h-6 text-[#FF005C] group-hover:rotate-12 transition-transform" />
              <span className="text-xl font-bold">Liam Shandro</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-all duration-300 hover:text-white relative ${
                    location.pathname === link.to ? 'text-white' : 'text-[#A0A0A0]'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF005C] to-[#D000FF]"></div>
                  )}
                </Link>
              ))}
              <a
                href="https://www.skool.com/ai-sales-academy-9910/about"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-white text-black font-semibold rounded-lg text-sm hover:scale-105 transition-transform"
              >
                Join Academy
              </a>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg glass-card hover:bg-white/10 transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-40 md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {navLinks.map((link, index) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-2xl font-bold transition-all duration-300 hover:text-white ${
                location.pathname === link.to ? 'gradient-text' : 'text-[#A0A0A0]'
              }`}
              style={{
                animation: isOpen ? `fade-in 0.5s ease ${index * 0.1}s forwards` : 'none',
                opacity: isOpen ? 1 : 0
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.skool.com/ai-sales-academy-9910/about"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-button mt-4 px-8 py-4 bg-white text-black font-bold rounded-lg text-lg hover:scale-105 transition-transform"
            style={{
              animation: isOpen ? `fade-in 0.5s ease 0.3s forwards` : 'none',
              opacity: isOpen ? 1 : 0
            }}
          >
            Join Academy
          </a>
        </div>
      </div>
    </>
  );
}
