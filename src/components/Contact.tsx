const WHATSAPP_NUMBER = "2348081632266";

const contactChannels = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    label: "WhatsApp",
    value: "+234 808 163 2266",
    sublabel: "Preferred · Fastest Response",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20would%20like%20to%20inquire%20about%20your%20properties.`,
    color: "#25D366",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 11.86 19.79 19.79 0 011.61 3.2 2 2 0 013.6 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.6a16 16 0 006.29 6.29l.96-.96a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: "Phone",
    value: "+234 915 5555 711",
    sublabel: "Mon–Fri · 9AM – 5PM WAT",
    href: "tel:+2349155555711",
    color: "#c9a84c",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Office",
    value: "30 Anthony Enahoro St",
    sublabel: "Utako, Abuja 900108, FCT",
    href: "https://maps.google.com/?q=30+Anthony+Enahoro+St,+Utako,+Abuja",
    color: "#c9a84c",
  },
];

const quickEnquiries = [
  { label: "I want to buy a property", msg: "Hello%20Las%20Vegas%20Estate%2C%20I%20am%20looking%20to%20buy%20a%20property.%20Can%20you%20guide%20me%3F" },
  { label: "I want to invest in real estate", msg: "Hello%20Las%20Vegas%20Estate%2C%20I%20am%20interested%20in%20real%20estate%20investment%20opportunities.%20Please%20advise%20me." },
  { label: "I need property management", msg: "Hello%20Las%20Vegas%20Estate%2C%20I%20need%20professional%20property%20management%20services.%20Can%20you%20help%3F" },
  { label: "I want to lease / rent", msg: "Hello%20Las%20Vegas%20Estate%2C%20I%20am%20looking%20for%20a%20property%20to%20lease%20or%20rent.%20What%20options%20do%20you%20have%3F" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#08080f] py-28 px-6 lg:px-10 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/15 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium">Get in Touch</span>
            <div className="h-px w-12 bg-[#c9a84c]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Contact Us
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            We believe in direct, frictionless communication. Reach us via your preferred channel and we'll respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left — Contact Channels */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactChannels.map((ch, i) => (
              <a
                key={i}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 bg-[#0d0d1a] border border-white/5 hover:border-[#c9a84c]/25 p-6 transition-all duration-300 hover:-translate-x-1"
              >
                <div
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                  style={{ color: ch.color, background: `${ch.color}15`, border: `1px solid ${ch.color}30` }}
                >
                  {ch.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[#c9a84c]/60 text-[9px] tracking-[0.2em] uppercase mb-0.5">{ch.label}</div>
                  <div className="text-white font-medium text-sm truncate">{ch.value}</div>
                  <div className="text-white/35 text-[10px] mt-0.5">{ch.sublabel}</div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/20 group-hover:text-[#c9a84c] ml-auto flex-shrink-0 transition-colors duration-300">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            ))}

            {/* Opening hours */}
            <div className="bg-[#0d0d1a] border border-[#c9a84c]/10 p-6">
              <div className="flex items-center gap-2 mb-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span className="text-[#c9a84c] text-[9px] tracking-[0.25em] uppercase font-medium">Business Hours</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Monday — Friday</span>
                  <span className="text-white/80">9:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Saturday</span>
                  <span className="text-white/80">10:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/50">Sunday</span>
                  <span className="text-white/40">By Appointment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Quick Enquiry Panel */}
          <div className="lg:col-span-3 bg-[#0d0d1a] border border-white/5 p-8 sm:p-10">
            <h3 className="text-white font-semibold text-xl mb-2">Quick Enquiry</h3>
            <p className="text-white/40 text-sm mb-8">Select your enquiry type and connect instantly via WhatsApp — no forms, no waiting.</p>

            <div className="space-y-3 mb-8">
              {quickEnquiries.map((q, i) => (
                <a
                  key={i}
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${q.msg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between bg-[#12121c] border border-white/5 hover:border-[#c9a84c]/30 px-5 py-4 transition-all duration-300 hover:bg-[#c9a84c]/5 w-full text-left"
                >
                  <span className="text-white/60 group-hover:text-white text-sm transition-colors">{q.label}</span>
                  <div className="flex items-center gap-2 text-[#c9a84c]/40 group-hover:text-[#c9a84c] transition-colors flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <span className="text-[10px] tracking-[0.1em] uppercase font-bold whitespace-nowrap">Chat Now</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Main CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Las%20Vegas%20Estate%2C%20I%20would%20like%20a%20general%20consultation.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#c9a84c] hover:bg-[#d4b86a] text-[#0a0a0f] font-bold text-xs tracking-[0.2em] uppercase py-4 transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/30"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Open General WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
