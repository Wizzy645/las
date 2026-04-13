import { useEffect, useRef } from "react";
import { assetPath } from "@/utils/assetPath";

const WHATSAPP_NUMBER = "2348081632266";
const WHATSAPP_HERO_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20your%20flagship%204-Bedroom%20Duplex%20property.%20Please%20provide%20details.`;

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        bgRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-[130%] -top-[15%] bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url('${assetPath("hero-bg.jpg")}')` }}
      />

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/80 via-[#0a0a0f]/50 to-[#0a0a0f]/90 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/60 via-transparent to-[#0a0a0f]/30 z-10" />

      {/* Gold accent line top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent z-20" />

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-10 text-center">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-[#c9a84c]" />
          <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">
            Premium Real Estate · Abuja, Nigeria
          </span>
          <div className="h-px w-16 bg-[#c9a84c]" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6">
          Where Luxury
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] via-[#e8d08a] to-[#c9a84c]">
            Meets Legacy
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-white/65 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-12 font-light tracking-wide">
          Discover Abuja's most coveted residential estates — curated for the discerning investor and homeowner who demands nothing but the finest.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_HERO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-[#c9a84c] hover:bg-[#d4b86a] text-[#0a0a0f] font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 hover:shadow-2xl hover:shadow-[#c9a84c]/40 hover:-translate-y-0.5"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Enquire on WhatsApp
          </a>
          <a
            href="#properties"
            className="flex items-center gap-3 border border-white/30 hover:border-[#c9a84c] text-white hover:text-[#c9a84c] font-medium text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
          >
            View Portfolio
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        {/* Stats Row */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-lg mx-auto border-t border-white/10 pt-8">
          {[
            { value: "500+", label: "Properties Sold" },
            { value: "15+", label: "Years Experience" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[#c9a84c] text-2xl sm:text-3xl font-bold">{stat.value}</div>
              <div className="text-white/45 text-[10px] tracking-[0.2em] uppercase mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/30 text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#c9a84c] to-transparent" />
      </div>
    </section>
  );
}
