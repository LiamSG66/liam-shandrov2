import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Liam's frameworks helped me close my first $50k AI deal. His approach to selling AI is unlike anything else out there.",
    author: "Marcus Chen",
    role: "Sales Director"
  },
  {
    quote: "The AI Sales Academy gave me the confidence and scripts I needed. I went from confused to closing in 30 days.",
    author: "Sarah Mitchell",
    role: "Founder, TechStart"
  },
  {
    quote: "Working with Liam 1:1 transformed my entire sales process. My pipeline tripled in two months.",
    author: "David Rodriguez",
    role: "AI Consultant"
  }
];

export default function Authority() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#A0A0A0] text-sm uppercase tracking-widest mb-4">Trusted By</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Founders, Closers, and <span className="gradient-text">AI Entrepreneurs</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 hover:bg-white/5 transition-all duration-300 group"
              style={{
                animation: `fade-in 0.8s ease ${index * 0.2}s forwards`,
                opacity: 0
              }}
            >
              <Quote className="w-8 h-8 text-[#FF005C] mb-6 group-hover:scale-110 transition-transform" />
              <p className="text-[#EDEDED] mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-sm text-[#A0A0A0]">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
