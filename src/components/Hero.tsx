import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#050505] to-[#0A0A0A]"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF005C] rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#007BFF] rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="fade-in mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
          <Sparkles className="w-4 h-4 text-[#FF005C]" />
          <span className="text-sm text-[#A0A0A0]">AI Sales Expert & Business Mentor</span>
        </div>

        <h1 className="fade-in-delay-1 text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight">
          Master AI Sales.<br />
          <span className="gradient-text">Close Bigger Deals.</span><br />
          Build Real Leverage.
        </h1>

        <p className="fade-in-delay-2 text-lg md:text-xl text-[#A0A0A0] mb-12 max-w-3xl mx-auto leading-relaxed">
          Join the #1 community for learning how to sell AI — or work 1:1 with me to scale your pipeline.
        </p>

        <div className="fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/academy"
            className="group glow-button w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
          >
            Join AI Sales Academy
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="#"
            data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
            data-cal-namespace="1-on-1-coaching"
            data-cal-config='{"layout":"month_view","theme":"dark"}'
            className="group gradient-border w-full sm:w-auto px-8 py-4 bg-transparent font-semibold rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
          >
            Book 1:1 Coaching
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="mt-20 flex items-center justify-center gap-12 flex-wrap opacity-40">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-sm text-[#A0A0A0]">Students Trained</div>
          </div>
          <div className="w-px h-12 bg-white/10"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">$10M+</div>
            <div className="text-sm text-[#A0A0A0]">In Client Revenue</div>
          </div>
          <div className="w-px h-12 bg-white/10"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">4.9/5</div>
            <div className="text-sm text-[#A0A0A0]">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
