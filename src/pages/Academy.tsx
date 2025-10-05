import { useEffect } from 'react';
import { BookOpen, Users, Video, CheckCircle, ArrowRight, Target, Zap, Trophy, MessageSquare } from 'lucide-react';
import Footer from '../components/Footer';

const features = [
  {
    icon: Video,
    title: "Live Training Sessions",
    description: "Weekly live calls where we break down the latest AI sales tactics, demo winning pitches, and answer your questions in real-time"
  },
  {
    icon: BookOpen,
    title: "Proven Frameworks",
    description: "Battle-tested scripts, email templates, and pitch decks that have closed millions in AI deals"
  },
  {
    icon: Users,
    title: "Community Access",
    description: "Network with founders, closers, and AI entrepreneurs. Get feedback on your approach and celebrate wins together"
  },
  {
    icon: MessageSquare,
    title: "Direct Support",
    description: "Get your questions answered by me and the community. No question is too basic or too complex"
  }
];

const curriculum = [
  {
    icon: Target,
    title: "Foundations",
    topics: [
      "Understanding the AI sales landscape",
      "Identifying your ideal customer profile",
      "Positioning yourself as an AI expert",
      "Building credibility fast"
    ]
  },
  {
    icon: Zap,
    title: "Conversion",
    topics: [
      "The Perfect AI Sales Call framework",
      "Handling objections and skepticism",
      "Demo strategies that close deals",
      "Pricing and packaging AI solutions"
    ]
  },
  {
    icon: Trophy,
    title: "Scale",
    topics: [
      "Building a predictable pipeline",
      "Outbound strategies that work",
      "Referral systems and retention",
      "Creating case studies that sell"
    ]
  }
];

const testimonials = [
  {
    quote: "ASA gave me everything I needed to start closing AI deals confidently. The frameworks are gold.",
    author: "Alex Thompson",
    role: "AI Solutions Consultant",
    result: "$75k in first 60 days"
  },
  {
    quote: "I was struggling to explain AI to prospects. Now I have scripts that work every single time.",
    author: "Maria Santos",
    role: "Founder, AIConnect",
    result: "3x close rate"
  },
  {
    quote: "The community alone is worth 10x the price. Everyone is crushing it and sharing what works.",
    author: "James Park",
    role: "Sales Director",
    result: "Promoted in 4 months"
  }
];

export default function Academy() {
  useEffect(() => {
    document.title = 'AI Sales Academy | Master AI Sales with Liam Shandro';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#050505] to-[#0A0A0A]"></div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D000FF] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#007BFF] rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          <div className="fade-in mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
            <BookOpen className="w-4 h-4 text-[#D000FF]" />
            <span className="text-sm text-[#A0A0A0]">Community-Based Learning</span>
          </div>

          <h1 className="fade-in-delay-1 text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            AI Sales Academy
          </h1>

          <p className="fade-in-delay-2 text-xl md:text-2xl mb-4 max-w-3xl mx-auto">
            Learn How to <span className="gradient-text font-bold">Sell AI</span>
          </p>

          <p className="fade-in-delay-2 text-lg text-[#A0A0A0] mb-12 max-w-2xl mx-auto leading-relaxed">
            The #1 community for mastering AI sales. Get tactical frameworks, live training, and a network of sellers who are winning in the AI space.
          </p>

          <div className="fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.skool.com/ai-sales-academy-9910/about"
              target="_blank"
              rel="noopener noreferrer"
              className="group glow-button w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-lg text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              Join Now
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <p className="text-sm text-[#A0A0A0] mt-6">500+ members already inside</p>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
            What's Inside <span className="gradient-text">ASA</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:bg-white/5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#D000FF] to-[#007BFF] flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-[#A0A0A0] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6">
            The Curriculum
          </h2>
          <p className="text-lg text-[#A0A0A0] text-center mb-16 max-w-2xl mx-auto">
            A proven path from beginner to confident AI sales professional
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {curriculum.map((module, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF005C] to-[#D000FF] flex items-center justify-center mb-6 mx-auto">
                  <module.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-6 text-center">{module.title}</h3>
                <ul className="space-y-3">
                  {module.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#00FF88] flex-shrink-0 mt-0.5" />
                      <span className="text-[#EDEDED]">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6">
            Real Results from <span className="gradient-text">Real Members</span>
          </h2>
          <p className="text-lg text-[#A0A0A0] text-center mb-16">
            See what happens when you learn to sell AI the right way
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:bg-white/5 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-[#FF005C] to-[#D000FF] text-sm font-bold mb-4">
                    {testimonial.result}
                  </div>
                  <p className="text-[#EDEDED] leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-[#A0A0A0]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">Master AI Sales?</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
              Join 500+ professionals who are learning to sell AI with confidence. Get instant access to all frameworks, training, and community support.
            </p>
            <a
              href="https://www.skool.com/ai-sales-academy-9910/about"
              target="_blank"
              rel="noopener noreferrer"
              className="group glow-button inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold rounded-xl text-lg transition-all duration-300 hover:scale-105"
            >
              Join AI Sales Academy
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
