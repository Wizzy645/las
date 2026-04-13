import { useState } from "react";

const testimonials = [
  {
    name: "Oguche Favour",
    role: "Happy Buyer · Kurudu Phase 2",
    quote: "What I love about Las Vegas Estate is their unwavering commitment to customer satisfaction. From the moment I contacted them to the day I got my keys, every step was handled with care and professionalism. I could not have asked for a better experience.",
    rating: 5,
    initial: "OF",
  },
  {
    name: "Chinedu Okafor",
    role: "Property Buyer · Abuja",
    quote: "Las Vegas Estate made the process of finding a home incredibly smooth. Their team was professional, transparent, and always ready to answer my questions. They genuinely understand the needs of buyers and go above and beyond every single time.",
    rating: 5,
    initial: "CO",
  },
  {
    name: "Musa Ibrahim",
    role: "Happy Buyer · FCT",
    quote: "Las Vegas Estate handled everything with excellence. Their customer service is outstanding, and they genuinely care about their clients. The property I acquired has exceeded all my expectations both in quality and in value.",
    rating: 5,
    initial: "MI",
  },
  {
    name: "Adaeze Nwosu",
    role: "Real Estate Investor",
    quote: "I was skeptical at first, but Las Vegas Estate's team walked me through every detail of my investment. Their market knowledge is unmatched in Abuja. I've now acquired two properties through them and I keep coming back.",
    rating: 5,
    initial: "AN",
  },
  {
    name: "Emeka Eze",
    role: "First-Time Homeowner",
    quote: "As a first-time buyer, I was nervous. But the team at Las Vegas Estate guided me through the entire process patiently. The documentation was clean, the property was exactly as described, and the after-sale support was exceptional.",
    rating: 5,
    initial: "EE",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="bg-[#06060c] py-28 px-6 lg:px-10 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#c9a84c]/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">Client Voices</span>
            <div className="h-px w-12 bg-[#c9a84c]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            Verified experiences from homeowners, investors, and partners who have trusted Las Vegas Estate with their most significant financial decisions.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="bg-[#0d0d1a] border border-white/5 p-8 sm:p-12 relative overflow-hidden">
            {/* Quote mark */}
            <div className="absolute top-6 right-8 text-[#c9a84c]/10 text-[120px] font-serif leading-none select-none">"</div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(testimonials[active].rating)].map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#c9a84c">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
            </div>

            <blockquote className="text-white/75 text-lg sm:text-xl leading-relaxed mb-8 italic relative z-10 transition-all duration-500">
              "{testimonials[active].quote}"
            </blockquote>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#8a6a20] flex items-center justify-center text-[#0a0a0f] font-bold text-sm flex-shrink-0">
                {testimonials[active].initial}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{testimonials[active].name}</div>
                <div className="text-[#c9a84c]/70 text-xs tracking-wide mt-0.5">{testimonials[active].role}</div>
              </div>
            </div>

            {/* Gold line accent */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#c9a84c]/50 via-[#c9a84c] to-[#c9a84c]/50" />
          </div>
        </div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 ${
                active === i
                  ? "w-8 h-1.5 bg-[#c9a84c]"
                  : "w-1.5 h-1.5 rounded-full bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Thumbnail nav */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2.5 px-4 py-2.5 border transition-all duration-300 ${
                active === i
                  ? "border-[#c9a84c]/50 bg-[#c9a84c]/10"
                  : "border-white/5 hover:border-white/15 bg-[#0d0d1a]"
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 transition-colors ${
                active === i ? "bg-[#c9a84c] text-[#0a0a0f]" : "bg-white/10 text-white/50"
              }`}>
                {t.initial}
              </div>
              <span className={`text-xs font-medium transition-colors hidden sm:block ${active === i ? "text-white" : "text-white/40"}`}>
                {t.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
