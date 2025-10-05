import { Target, Rocket, TrendingUp, ArrowRight } from 'lucide-react';

const transformationSteps = [
  {
    icon: Target,
    title: "Diagnose",
    description: "We identify exactly where your sales process is breaking down"
  },
  {
    icon: Rocket,
    title: "Design",
    description: "Build a custom AI sales system tailored to your market"
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description: "Implement and optimize for consistent, repeatable results"
  }
];

const results = [
  "Clarity on your exact positioning and messaging",
  "A proven sales process you can replicate",
  "Direct feedback on your pitch, demos, and proposals",
  "Accountability to execute and close deals faster"
];

export default function Coaching() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Private Coaching <span className="gradient-text">with Liam</span>
          </h2>
          <p className="text-xl text-[#A0A0A0] max-w-2xl mx-auto">
            Stop guessing. Start selling smarter.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 md:p-12">
          <p className="text-lg text-[#EDEDED] leading-relaxed mb-12 text-center max-w-3xl mx-auto">
            Work directly with me to transform your sales approach. Whether you're launching a new AI product,
            struggling to close enterprise deals, or need to scale your revenue — I'll help you get there.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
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
                  <p className="text-[#A0A0A0]">{step.description}</p>
                </div>
                {index < transformationSteps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent"></div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-12 mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center">What You Get:</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {results.map((result, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FF005C] to-[#D000FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <p className="text-[#EDEDED]">{result}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <a
              href="#"
              data-cal-link="liam-shandro-cqujen/1-on-1-coaching"
              data-cal-namespace="1-on-1-coaching"
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              className="group gradient-border inline-flex items-center gap-2 px-10 py-5 bg-transparent font-bold rounded-xl text-lg transition-all duration-300 hover:scale-105 hover:bg-white/5"
            >
              Book a Session
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-sm text-[#A0A0A0] mt-4">Limited spots available each month</p>
          </div>
        </div>
      </div>
    </section>
  );
}
