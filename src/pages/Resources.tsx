import { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Send } from 'lucide-react';
import Footer from '../components/Footer';

const scriptResource = {
  icon: BookOpen,
  title: 'Situation Questions AI Sales Script',
  description: 'A concise playbook to position, pitch, and close AI solutions effectively.',
  type: 'email-form'
};

export default function Resources() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    document.title = 'Free Resources | AI Sales with Liam Shandro';
    window.scrollTo(0, 0);
  }, []);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://hook.us2.make.com/reqpa85tzesv16897m4jfbv1bkd6kqtp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          resource: 'Situation Questions AI Sales Script',
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setEmail('');
        setTimeout(() => {
          setExpandedCard(null);
          setSubmitStatus('idle');
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative flex items-start justify-center overflow-hidden pt-32 pb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#050505] to-[#0A0A0A]"></div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00E5FF] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D000FF] rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 text-center">
          <div className="fade-in mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
            <BookOpen className="w-4 h-4 text-[#00E5FF]" />
            <span className="text-sm text-[#A0A0A0]">Free Resources</span>
          </div>
          <h1 className="fade-in-delay-1 text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Level Up Your <span className="gradient-text">AI Sales</span>
          </h1>
          <p className="fade-in-delay-2 text-lg text-[#A0A0A0] mb-8 max-w-2xl mx-auto leading-relaxed">
            Grab playbooks, templates, and tools to accelerate your results—100% free.
          </p>
        </div>
      </section>

      {/* Script Resource */}
      <section className="relative pt-0 pb-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card rounded-2xl p-6 sm:p-8 hover:bg-white/5 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#D000FF] flex items-center justify-center mb-6">
              <scriptResource.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3">{scriptResource.title}</h3>
            <p className="text-[#A0A0A0] leading-relaxed mb-6 text-sm sm:text-base">{scriptResource.description}</p>
            
            <div>
              <button
                onClick={() => setExpandedCard(expandedCard === 0 ? null : 0)}
                className="group glow-button inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 mb-4 w-full sm:w-auto justify-center sm:justify-start"
              >
                Send Script
                {expandedCard === 0 ? (
                  <ChevronUp className="w-5 h-5 transition-transform" />
                ) : (
                  <ChevronDown className="w-5 h-5 transition-transform" />
                )}
              </button>
              
              {expandedCard === 0 && (
                <div className="mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
                  <form onSubmit={handleEmailSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                        Enter your email to receive the script:
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00E5FF] focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting || !email}
                      className="group glow-button inline-flex items-center gap-2 px-6 py-2 bg-[#00E5FF] text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center sm:justify-start"
                    >
                      {isSubmitting ? 'Sending...' : 'Send'}
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    {submitStatus === 'success' && (
                      <p className="text-green-400 text-sm">Script sent successfully! Check your email.</p>
                    )}
                    {submitStatus === 'error' && (
                      <p className="text-red-400 text-sm">Failed to send. Please try again.</p>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
