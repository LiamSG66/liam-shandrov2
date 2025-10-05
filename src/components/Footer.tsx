import { Linkedin, Send, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card rounded-3xl p-12 mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to <span className="gradient-text">Master AI Sales?</span>
          </h2>
          <p className="text-lg text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
            Turn conversations into conversions. Join the academy and learn the art of closing AI.
          </p>
          <a
            href="https://www.skool.com/ai-sales-academy"
            target="_blank"
            rel="noopener noreferrer"
            className="group glow-button inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold rounded-xl text-lg transition-all duration-300 hover:scale-105"
          >
            Join the Academy
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-bold mb-2">Liam Shandro</div>
            <p className="text-[#A0A0A0]">AI Sales Expert & Business Mentor</p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/liamshandro"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://www.tiktok.com/@liamshandro"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-all duration-300 hover:scale-110"
              aria-label="TikTok"
            >
              <Send className="w-5 h-5" />
            </a>
            <a
              href="mailto:hello@liamshandro.com"
              className="px-6 py-3 rounded-lg glass-card hover:bg-white/10 transition-all duration-300 text-sm font-medium"
            >
              hello@liamshandro.com
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-[#A0A0A0]">
          <p>&copy; {new Date().getFullYear()} Liam Shandro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
