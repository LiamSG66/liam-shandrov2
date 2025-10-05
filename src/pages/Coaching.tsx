import { useEffect } from 'react';
import { Target, Rocket, TrendingUp, ArrowRight, CheckCircle, Calendar, User, Lightbulb, BarChart } from 'lucide-react';
import Footer from '../components/Footer';

const transformationSteps = [
  {
    icon: Target,
    title: "Diagnose",
    description: "We identify exactly where your sales process is breaking down and what's preventing you from closing more deals"
  },
  {
    icon: Rocket,
    title: "Design",
    description: "Build a custom AI sales system tailored to your market, product, and ideal customer profile"
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description: "Implement and optimize for consistent, repeatable results that compound over time"
  }
];

const whatYouGet = [
  {
    icon: User,
    title: "Direct Access to Liam",
    description: "Work 1:1 with me on your specific challenges, deals, and strategy. No generic advice — everything is tailored to you."
  },
  {
    icon: Lightbulb,
    title: "Custom Strategy",
    description: "Get a personalized sales playbook designed around your unique situation, market, and goals."
  },
  {
    icon: BarChart,
    title: "Real-Time Feedback",
    description: "Review your pitches, demos, and proposals together. I'll show you exactly what to improve and how."
  },
  {
    icon: Calendar,
    title: "Ongoing Support",
    description: "Accountability and guidance between sessions to keep you moving forward and closing deals."
  }
];

const perfectFor = [
  {
    title: "Founders selling their AI product",
    description: "You've built something amazing but struggle to communicate its value or close enterprise deals"
  },
  {
    title: "Sales professionals entering AI",
    description: "You're great at sales but need to master how to position and sell AI solutions specifically"
  },
  {
    title: "Consultants and agencies",
    description: "You want to add AI services to your offering and need a proven framework to sell them"
  },
  {
    title: "Teams looking to scale",
    description: "You're closing deals but need systems and processes to make it repeatable across your team"
  }
];

const results = [
  {
    metric: "3-5x",
    label: "Average Close Rate Improvement"
  },
  {
    metric: "$250k+",
    label: "Average Client Revenue Impact"
  },
  {
    metric: "30 Days",
    label: "To First Major Breakthrough"
  }
];

const testimonials = [
  {
    quote: "Working with Liam transformed my entire approach. I went from closing one deal every few months to having a predictable pipeline. The ROI was immediate.",
    author: "Rachel Kim",
    role: "Founder, AI Automation Co",
    result: "From $10k/mo to $85k/mo in 90 days"
  },
  {
    quote: "Liam helped me understand exactly where I was losing deals. His feedback on my demos and pitch was game-changing. I closed $200k in the next 60 days.",
    author: "Marcus Johnson",
    role: "Enterprise Sales, AI Tools",
    result: "$200k closed in 60 days"
  }
];

const faq = [
  {
    question: "How does coaching work?",
    answer: "We'll start with a deep-dive session to understand your situation, then create a custom plan. Sessions are typically bi-weekly with async support in between."
  },
  {
    question: "What if I'm just starting out?",
    answer: "Perfect. I work with people at all stages — from launching their first AI product to scaling existing revenue. We'll meet you where you are."
  },
  {
    question: "Is this different from the Academy?",
    answer: "Yes. The Academy is community learning with frameworks anyone can use. Coaching is 1:1, fully customized, and focused on your specific deals and challenges."
  },
  {
    question: "How quickly will I see results?",
    answer: "Most clients see measurable improvements within the first 30 days — whether that's higher close rates, better pipeline, or their first major deal."
  }
];

export default function CoachingPage() {
  useEffect(() => {
    document.title = '1:1 Coaching with Liam Shandro | AI Sales Expert';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#050505] to-[#0A0A0A]"></div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF005C] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#007BFF] rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          <div className="fade-in mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
            <User className="w-4 h-4 text-[#FF005C]" />
            <span className="text-sm text-[#A0A0A0]">Limited Spots Available</span>
          </div>

          <h1 className="fade-in-delay-1 text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Private Coaching
          </h1>

          <p className="fade-in-delay-2 text-xl md:text-2xl mb-4 max-w-3xl mx-auto">
            Work 1:1 with <span className="gradient-text font-bold">Liam Shandro</span>
          </p>

          <p className="fade-in-delay-2 text-lg text-[#A0A0A0] mb-12 max-w-2xl mx-auto leading-relaxed">
            Stop guessing. Get personalized guidance to transform your sales approach, close bigger deals, and build a system that scales.
          </p>

          <div className="fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#"
              data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
              data-cal-namespace="1-on-1-coaching"
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              className="group glow-button w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-lg text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              Book a Call
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {results.map((result, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{result.metric}</div>
                <div className="text-sm text-[#A0A0A0]">{result.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-[#A0A0A0] text-center mb-16 max-w-2xl mx-auto">
            A proven framework for transforming your sales results
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {transformationSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#007BFF] to-[#D000FF] flex items-center justify-center mb-6 relative">
                    <step.icon className="w-10 h-10 text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#FF005C] flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-[#A0A0A0] leading-relaxed">{step.description}</p>
                </div>
                {index < transformationSteps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
            What You Get
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {whatYouGet.map((item, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:bg-white/5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF005C] to-[#D000FF] flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-[#A0A0A0] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6">
            Perfect For
          </h2>
          <p className="text-lg text-[#A0A0A0] text-center mb-16">
            Coaching is ideal if you're in one of these situations
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {perfectFor.map((item, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 hover:bg-white/5 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#00FF88] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-[#A0A0A0]">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
            Real <span className="gradient-text">Results</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:bg-white/5 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-[#FF005C] to-[#D000FF] text-sm font-bold mb-6">
                    {testimonial.result}
                  </div>
                  <p className="text-[#EDEDED] text-lg leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="font-semibold text-white text-lg">{testimonial.author}</p>
                  <p className="text-[#A0A0A0]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
            Common Questions
          </h2>

          <div className="space-y-6">
            {faq.map((item, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 md:p-8 hover:bg-white/5 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3">{item.question}</h3>
                <p className="text-[#A0A0A0] leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">Transform Your Sales?</span>
            </h2>
            <p className="text-lg text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
              Book a call to discuss your situation. We'll explore if coaching is the right fit and create a plan to get you results.
            </p>
            <a
              href="#"
              data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
              data-cal-namespace="1-on-1-coaching"
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              className="group glow-button inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold rounded-xl text-lg transition-all duration-300 hover:scale-105"
            >
              Book Your Call
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-sm text-[#A0A0A0] mt-6">Limited spots available each month</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
