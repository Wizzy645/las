import { useState } from "react";
import { assetPath } from "@/utils/assetPath";

const WHATSAPP_NUMBER = "2348081632266";

const properties = [
  {
    id: 1,
    title: "4-Bedroom Fully Detached Duplex",
    subtitle: "Kurudu Phase 2 — Flagship Listing",
    price: "₦85,000,000",
    status: "For Sale",
    badge: "Featured",
    beds: 4,
    baths: 4,
    sqft: "380 sqm",
    location: "Kurudu Phase 2, Abuja",
    image: assetPath("property-1.jpg"),
    features: ["Inbuilt BQ", "2-Car Garage", "Gated Estate", "Fully Serviced"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20the%204-Bedroom%20Fully%20Detached%20Duplex%20at%20Kurudu%20Phase%202.%20Please%20send%20me%20more%20details.`,
  },
  {
    id: 2,
    title: "4-Bedroom Fully Detached Duplex",
    subtitle: "Kurudu Phase 1 — Premium Offer",
    price: "₦78,000,000",
    status: "For Sale",
    badge: "Featured",
    beds: 4,
    baths: 3,
    sqft: "360 sqm",
    location: "Kurudu Phase 1, Abuja",
    image: assetPath("property-5.jpg"),
    features: ["Inbuilt BQ", "Ample Parking", "24/7 Security", "All Tiles Finished"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20the%204-Bedroom%20Duplex%20at%20Kurudu%20Phase%201.%20Please%20provide%20more%20information.`,
  },
  {
    id: 3,
    title: "2-Bedroom Fully Detached Bungalow",
    subtitle: "Kurudu Phase 1 — Smart Investment",
    price: "₦42,000,000",
    status: "For Sale",
    badge: null,
    beds: 2,
    baths: 2,
    sqft: "180 sqm",
    location: "Kurudu Phase 1, Abuja",
    image: assetPath("property-2.jpg"),
    features: ["Inbuilt BQ", "Private Compound", "Borehole & Solar", "Tiled Exterior"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20the%202-Bedroom%20Bungalow%20at%20Kurudu%20Phase%201.%20Please%20provide%20more%20details.`,
  },
  {
    id: 4,
    title: "4-Bedroom Fully Detached Duplex",
    subtitle: "Westwood Estate, Aco — Lugbe",
    price: "₦92,000,000",
    status: "For Sale",
    badge: null,
    beds: 4,
    baths: 4,
    sqft: "400 sqm",
    location: "Westwood Estate, Lugbe, Abuja",
    image: assetPath("hero-bg.jpg"),
    features: ["Inbuilt BQ", "Fitted Kitchen", "Smart Home Wiring", "Corner Plot"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20the%204-Bedroom%20Duplex%20at%20Westwood%20Estate%2C%20Lugbe.%20Please%20send%20more%20information.`,
  },
  {
    id: 5,
    title: "Luxury Apartments — Carcass",
    subtitle: "Las Vegas Sunrise Estate, Katampe Main",
    price: "₦205,000,000",
    status: "New Project",
    badge: "Prime",
    beds: 3,
    baths: 3,
    sqft: "280 sqm",
    location: "Katampe Main, Abuja",
    image: assetPath("property-4.jpg"),
    features: ["Prestige Address", "Penthouse Options", "Investment Grade", "Flexible Payment"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20the%20Luxury%20Apartments%20at%20Las%20Vegas%20Sunrise%20Estate%2C%20Katampe%20Main.%20Please%20provide%20full%20details.`,
  },
  {
    id: 6,
    title: "3-Bedroom Fully Detached Bungalow",
    subtitle: "Kurudu Phase 2 — Family Estate",
    price: "₦55,000,000",
    status: "For Sale",
    badge: null,
    beds: 3,
    baths: 3,
    sqft: "240 sqm",
    location: "Kurudu Phase 2, Abuja",
    image: assetPath("property-3.jpg"),
    features: ["Inbuilt BQ", "Wide Frontage", "Estate Road", "Power & Water"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20the%203-Bedroom%20Bungalow%20at%20Kurudu%20Phase%202.%20Please%20provide%20more%20details.`,
  },
];

const filters = ["All", "For Sale", "New Project"];

export default function Properties() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? properties : properties.filter(p => p.status === activeFilter);

  return (
    <section id="properties" className="bg-[#0d0d14] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">Curated Portfolio</span>
            <div className="h-px w-12 bg-[#c9a84c]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Prime Listings
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto leading-relaxed">
            Every property in our portfolio is personally vetted and presented to the highest standard of quality and value.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`text-xs tracking-[0.2em] uppercase font-medium px-6 py-2.5 border transition-all duration-300 ${
                activeFilter === f
                  ? "bg-[#c9a84c] border-[#c9a84c] text-[#0a0a0f]"
                  : "border-white/20 text-white/50 hover:border-[#c9a84c]/50 hover:text-white/80"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm mb-6">Don't see what you're looking for? We have off-market listings.</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20am%20looking%20for%20a%20property%20not%20listed%20on%20your%20website.%20Can%20you%20help%20me%20find%20the%20right%20one%3F`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#c9a84c]/50 hover:border-[#c9a84c] text-[#c9a84c] text-xs tracking-[0.2em] uppercase font-medium px-8 py-4 transition-all duration-300 hover:bg-[#c9a84c]/10"
          >
            Discuss Custom Requirements
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function PropertyCard({ property }: { property: typeof properties[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative bg-[#12121c] border border-white/5 hover:border-[#c9a84c]/30 transition-all duration-500 overflow-hidden flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? "scale-110" : "scale-100"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121c] via-transparent to-transparent" />

        {/* Badge */}
        {property.badge && (
          <div className="absolute top-4 left-4 bg-[#c9a84c] text-[#0a0a0f] text-[9px] tracking-[0.25em] uppercase font-bold px-3 py-1.5">
            {property.badge}
          </div>
        )}

        {/* Status */}
        <div className="absolute top-4 right-4 bg-[#0a0a0f]/80 backdrop-blur-sm border border-white/10 text-white/70 text-[9px] tracking-[0.2em] uppercase font-medium px-3 py-1.5">
          {property.status}
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-4 left-4">
          <span className="text-[#c9a84c] text-xl font-bold">{property.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-1">
          <span className="text-[#c9a84c]/60 text-[9px] tracking-[0.25em] uppercase">{property.subtitle}</span>
        </div>
        <h3 className="text-white font-semibold text-base leading-snug mb-3">{property.title}</h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 mb-4">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#c9a84c] flex-shrink-0">
            <path d="M12 21s-8-6.5-8-12a8 8 0 0116 0c0 5.5-8 12-8 12z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
          <span className="text-white/40 text-xs">{property.location}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 pb-4 mb-4 border-b border-white/5">
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/30">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <span className="text-white/60 text-xs">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/30">
              <path d="M4 12h16M4 12a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v4a2 2 0 01-2 2M4 12v6a2 2 0 002 2h12a2 2 0 002-2v-6"/>
            </svg>
            <span className="text-white/60 text-xs">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/30">
              <rect x="3" y="3" width="18" height="18" rx="1"/>
            </svg>
            <span className="text-white/60 text-xs">{property.sqft}</span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
          {property.features.map((f) => (
            <span key={f} className="text-[#c9a84c]/70 bg-[#c9a84c]/5 border border-[#c9a84c]/15 text-[9px] tracking-[0.15em] uppercase px-2.5 py-1">
              {f}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={property.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-transparent border border-[#c9a84c]/40 hover:bg-[#c9a84c] hover:border-[#c9a84c] text-[#c9a84c] hover:text-[#0a0a0f] text-[10px] tracking-[0.2em] uppercase font-bold py-3 transition-all duration-300 mt-auto"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Enquire via WhatsApp
        </a>
      </div>
    </div>
  );
}
