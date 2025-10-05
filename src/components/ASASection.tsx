import { BookOpen, Users, Video, ArrowRight, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: "Live Training",
    description: "Weekly sessions covering the latest AI sales tactics"
  },
  {
    icon: BookOpen,
    title: "Proven Frameworks",
    description: "Battle-tested scripts and methodologies that close deals"
  },
  {
    icon: Users,
    title: "Community Access",
    description: "Network with other AI sellers and get real-time feedback"
  }
];

const benefits = [
  "Learn how to position AI solutions with confidence",
  "Master objection handling for AI-skeptical prospects",
  "Build a repeatable sales process that scales",
  "Access templates, scripts, and playbooks"
];

export default function ASASection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 gradient-border opacity-20"></div>

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            AI Sales Academy
          </h2>
          <p className="text-xl text-[#A0A0A0] max-w-2xl mx-auto">
            Learn How to <span className="text-white font-semibold">Sell AI</span>
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 md:p-12 mb-8">
          <p className="text-lg text-[#EDEDED] leading-relaxed mb-8">
            Inside ASA, you'll get tactical frameworks, scripts, and live training to sell AI solutions with confidence.
            Whether you're a founder, sales professional, or consultant — this is where you master the art of closing AI deals.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF005C] to-[#D000FF] flex items-center justify-center mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-[#A0A0A0] text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-8 mb-8">
            <h3 className="text-xl font-bold mb-6">What You'll Master:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#00FF88] flex-shrink-0 mt-1" />
                  <p className="text-[#EDEDED]">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://www.skool.com/ai-sales-academy"
              target="_blank"
              rel="noopener noreferrer"
              className="group glow-button inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold rounded-xl text-lg transition-all duration-300 hover:scale-105"
            >
              Join the Academy
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-sm text-[#A0A0A0] mt-4">Join 500+ AI sellers inside</p>
          </div>
        </div>
      </div>
    </section>
  );
}
