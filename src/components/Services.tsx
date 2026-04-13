const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: "Property Development",
    description: "We design and develop high-quality residential and commercial properties that stand as enduring symbols of architectural excellence.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
    title: "Property Sales & Marketing",
    description: "We connect buyers and sellers through strategic, data-driven marketing and efficient transactional solutions that maximize value.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "Property Management",
    description: "We handle day-to-day property operations — from maintenance to tenant relations — ensuring maximum value and peace of mind.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "Real Estate Investment",
    description: "We provide profitable investment opportunities with expert ROI analysis and portfolio guidance for both local and diaspora investors.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: "Property Leasing & Rentals",
    description: "We help clients find, lease, and manage rental properties with full transparency, speed, and institutional-grade professionalism.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    title: "Real Estate Consultancy",
    description: "We offer expert advisory services helping you navigate market dynamics, due diligence, and legal frameworks with full confidence.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#08080f] py-28 px-6 lg:px-10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#c9a84c]/3 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-[#c9a84c]/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">What We Offer</span>
            <div className="h-px w-12 bg-[#c9a84c]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Our Services
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto leading-relaxed">
            Full-spectrum real estate solutions engineered to deliver exceptional outcomes for every client, at every stage.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="group relative bg-[#0d0d1a] border border-white/5 hover:border-[#c9a84c]/25 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#c9a84c]/5"
            >
              {/* Gold accent corner */}
              <div className="absolute top-0 left-0 w-8 h-0.5 bg-[#c9a84c] transition-all duration-500 group-hover:w-full" />

              {/* Icon */}
              <div className="text-[#c9a84c] mb-6 w-14 h-14 flex items-center justify-center bg-[#c9a84c]/5 border border-[#c9a84c]/15 transition-colors duration-300 group-hover:bg-[#c9a84c]/10">
                {service.icon}
              </div>

              <h3 className="text-white font-semibold text-base mb-3 leading-snug tracking-wide">
                {service.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Bottom number */}
              <div className="mt-8 text-[#c9a84c]/15 text-5xl font-black absolute bottom-6 right-6 select-none">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
