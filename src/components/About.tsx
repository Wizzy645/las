import { assetPath } from "@/utils/assetPath";

const WHATSAPP_NUMBER = "2348081632266";

const values = [
  { label: "Transparency", desc: "Every transaction is handled with full disclosure and integrity." },
  { label: "Excellence", desc: "We deliver only the highest standard in every property and interaction." },
  { label: "Innovation", desc: "Modern marketing and tech-driven approaches to real estate." },
  { label: "Trust", desc: "Building lasting relationships grounded in reliability and respect." },
];

export default function About() {
  return (
    <section id="about" className="bg-[#0a0a0f] py-28 px-6 lg:px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image Block */}
          <div className="relative">
            {/* Main image */}
            <div className="relative z-10 overflow-hidden">
              <img
                src={assetPath("about-bg.jpg")}
                alt="Las Vegas Estate premium interior"
                className="w-full h-[480px] object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/70 via-transparent to-transparent" />
            </div>

            {/* Gold border accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#c9a84c]/25 z-0" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#c9a84c] z-20" />

            {/* Floating stat card */}
            <div className="absolute bottom-8 left-8 z-20 bg-[#0a0a0f]/90 backdrop-blur-sm border border-[#c9a84c]/20 px-6 py-5">
              <div className="text-[#c9a84c] text-3xl font-bold">15+</div>
              <div className="text-white/50 text-xs tracking-[0.2em] uppercase mt-1">Years of Excellence</div>
              <div className="mt-3 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#c9a84c">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">Our Story</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Abuja's Premier
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#e8d08a]">
                Real Estate Authority
              </span>
            </h2>

            <p className="text-white/55 text-base leading-relaxed mb-5">
              Las Vegas Estate Ltd. is a distinguished real estate firm headquartered in Abuja, Nigeria, with a mandate to deliver premium residential and commercial property solutions that exceed the expectations of the most discerning clientele.
            </p>
            <p className="text-white/55 text-base leading-relaxed mb-8">
              Founded by visionary leadership and backed by decades of combined expertise, we operate across property development, sales, management, and investment advisory — always placing client outcomes at the center of every decision.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {values.map((v) => (
                <div key={v.label} className="border-l-2 border-[#c9a84c]/30 pl-4">
                  <div className="text-white font-semibold text-sm mb-1">{v.label}</div>
                  <div className="text-white/40 text-xs leading-relaxed">{v.desc}</div>
                </div>
              ))}
            </div>

            {/* Address & Contact */}
            <div className="bg-[#0d0d1a] border border-white/5 p-6 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                    <path d="M12 21s-8-6.5-8-12a8 8 0 0116 0c0 5.5-8 12-8 12z"/><circle cx="12" cy="9" r="2.5"/>
                  </svg>
                  <div>
                    <div className="text-white/30 text-[9px] tracking-[0.2em] uppercase mb-1">Address</div>
                    <div className="text-white/70 text-xs leading-relaxed">30 Anthony Enahoro St, Utako, Abuja 900108, FCT</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 11.86 19.79 19.79 0 011.61 3.2 2 2 0 013.6 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.6a16 16 0 006.29 6.29l.96-.96a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  <div>
                    <div className="text-white/30 text-[9px] tracking-[0.2em] uppercase mb-1">Phone</div>
                    <div className="text-white/70 text-xs">+234 915 5555 711</div>
                    <div className="text-white/40 text-[10px] mt-0.5">Mon–Fri: 9AM – 5PM</div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20company%20and%20available%20properties.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b86a] text-[#0a0a0f] font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/30"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
