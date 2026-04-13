const WHATSAPP_NUMBER = "2348081632266";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#04040a] border-t border-white/5 px-6 lg:px-10">
      {/* Top section */}
      <div className="max-w-7xl mx-auto py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/5">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-[#c9a84c] flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#0a0a0f]">
                <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-widest uppercase">Las Vegas Estate</div>
              <div className="text-[#c9a84c] text-[9px] tracking-[0.25em] uppercase font-light">Ltd.</div>
            </div>
          </div>
          <p className="text-white/35 text-xs leading-relaxed mb-5">
            Abuja's premier luxury real estate firm — delivering premium residential and commercial properties since inception.
          </p>
          {/* Social */}
          <div className="flex gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-[#25D366] border border-white/10 transition-all duration-300 text-white/40 hover:text-white hover:border-transparent"
              aria-label="WhatsApp"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/lasvegasestatehq/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-gradient-to-br hover:from-[#f09433] hover:to-[#c22bcf] border border-white/10 transition-all duration-300 text-white/40 hover:text-white hover:border-transparent"
              aria-label="Instagram"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://facebook.com/lasvegasestate"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-[#1877F2] border border-white/10 transition-all duration-300 text-white/40 hover:text-white hover:border-transparent"
              aria-label="Facebook"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5 pb-3 border-b border-white/5">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {[
              { label: "Home", href: "#home" },
              { label: "Properties", href: "#properties" },
              { label: "Our Services", href: "#services" },
              { label: "About Us", href: "#about" },
              { label: "Testimonials", href: "#testimonials" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-white/40 hover:text-[#c9a84c] text-xs transition-colors duration-200 flex items-center gap-2">
                  <span className="w-3 h-px bg-[#c9a84c]/30" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5 pb-3 border-b border-white/5">
            Our Services
          </h4>
          <ul className="space-y-2.5">
            {[
              "Property Development",
              "Sales & Marketing",
              "Property Management",
              "Real Estate Investment",
              "Leasing & Rentals",
              "Real Estate Consultancy",
            ].map((s) => (
              <li key={s}>
                <span className="text-white/40 text-xs flex items-center gap-2">
                  <span className="w-3 h-px bg-[#c9a84c]/30" />
                  {s}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase mb-5 pb-3 border-b border-white/5">
            Contact
          </h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                <path d="M12 21s-8-6.5-8-12a8 8 0 0116 0c0 5.5-8 12-8 12z"/><circle cx="12" cy="9" r="2.5"/>
              </svg>
              <span className="text-white/40 text-xs leading-relaxed">30 Anthony Enahoro St, Utako, Abuja 900108, FCT</span>
            </div>
            <div className="flex items-center gap-3">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" className="flex-shrink-0">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 11.86 19.79 19.79 0 011.61 3.2 2 2 0 013.6 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.6a16 16 0 006.29 6.29l.96-.96a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <a href="tel:+2349155555711" className="text-white/40 hover:text-[#c9a84c] text-xs transition-colors">+234 915 5555 711</a>
            </div>
            <div className="flex items-center gap-3">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#c9a84c" className="flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#c9a84c] text-xs transition-colors">+234 808 163 2266</a>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#c9a84c]/5 border border-[#c9a84c]/15">
            <div className="text-[#c9a84c] text-[9px] tracking-[0.2em] uppercase mb-1">Website</div>
            <a href="https://lasvegasestate.org" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-[#c9a84c] text-xs transition-colors">lasvegasestate.org</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/20 text-[11px] tracking-wide">
          © {year} Las Vegas Estate Ltd. All rights reserved.
        </p>
        <div className="flex items-center gap-1 text-white/20 text-[11px]">
          <span>Built with</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#c9a84c">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span>for Abuja's finest homeowners</span>
        </div>
      </div>
    </footer>
  );
}
