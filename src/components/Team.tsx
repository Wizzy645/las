import { assetPath } from "@/utils/assetPath";

const WHATSAPP_NUMBER = "2348081632266";

const team = [
  {
    name: "Chief David Iriogbe Eikomun",
    role: "Chief Executive Officer",
    bio: "A visionary real estate executive with decades of leadership in Nigeria's premium property sector. Chief David Eikomun has championed the firm's mission of delivering world-class residential estates across Abuja and the FCT.",
    image: assetPath("ceo.jpg"),
    expertise: ["Strategic Leadership", "Investment Advisory", "Property Development"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20would%20like%20to%20speak%20with%20the%20leadership%20team%20at%20Las%20Vegas%20Estate%20regarding%20a%20business%20enquiry.`,
  },
  {
    name: "Head of Sales & Marketing",
    role: "Sales Director",
    bio: "Our Sales Director leads a high-performance team responsible for property acquisition, deal structuring, and client relationship management across all active listings and development projects.",
    image: null,
    initial: "SD",
    expertise: ["Sales Strategy", "Client Relations", "Market Analysis"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20would%20like%20to%20speak%20with%20the%20Sales%20team%20about%20a%20property.`,
  },
  {
    name: "Property Management Lead",
    role: "Operations Manager",
    bio: "Overseeing day-to-day property operations, tenant management, and estate maintenance protocols to ensure every Las Vegas Estate property is managed to the highest international standard.",
    image: null,
    initial: "OM",
    expertise: ["Property Operations", "Tenant Management", "Estate Maintenance"],
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20would%20like%20to%20inquire%20about%20property%20management%20services.`,
  },
];

export default function Team() {
  return (
    <section className="bg-[#0a0a0f] py-28 px-6 lg:px-10 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/15 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">Leadership</span>
            <div className="h-px w-12 bg-[#c9a84c]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Meet Our Team
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            The dedicated professionals behind Las Vegas Estate bring local insight, collaborative expertise, and a shared commitment to delivering transformative real estate experiences.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div
              key={i}
              className="group bg-[#0d0d1a] border border-white/5 hover:border-[#c9a84c]/25 overflow-hidden transition-all duration-500 hover:-translate-y-1"
            >
              {/* Image / Placeholder */}
              <div className="relative h-64 overflow-hidden bg-[#12121c]">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#c9a84c]/30 to-[#c9a84c]/10 border border-[#c9a84c]/25 flex items-center justify-center text-[#c9a84c] text-3xl font-bold">
                      {member.initial}
                    </div>
                  </div>
                )}
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-transparent to-transparent" />

                {/* Gold accent line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c9a84c] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-[#c9a84c] text-[9px] tracking-[0.25em] uppercase mb-1 font-medium">{member.role}</div>
                <h3 className="text-white font-semibold text-base mb-3 leading-snug">{member.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-5">{member.bio}</p>

                {/* Expertise tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {member.expertise.map((e) => (
                    <span key={e} className="text-white/40 bg-white/3 border border-white/8 text-[9px] tracking-[0.1em] uppercase px-2.5 py-1">
                      {e}
                    </span>
                  ))}
                </div>

                {/* WhatsApp button */}
                <a
                  href={member.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#c9a84c] hover:text-[#0a0a0f] border border-[#c9a84c]/30 hover:bg-[#c9a84c] text-[10px] tracking-[0.15em] uppercase font-bold px-4 py-2.5 transition-all duration-300 w-full justify-center"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Connect on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
