import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <section className="relative w-full pt-8 pb-6 px-4 sm:px-6 flex flex-col items-center bg-gradient-to-b from-[#FDF7F0] via-[#FAF3EA]/70 to-white text-center select-none overflow-hidden">
      {/* Soft Radial Highlight Behind Content */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.88),transparent_72%)]"
      />

      {/* Delicate Mughal/Heritage Arch Frame + Subtle Corner Florals & Lotus Mandala */}
      <div className="relative w-full max-w-[400px] pt-8 pb-6 px-5 sm:px-7 flex flex-col items-center">
        {/* Outer & Inner Arch Hairline Borders fading toward bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-x-1 top-1 bottom-2 rounded-t-[190px] border border-[#C5A059]/35 pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-2.5 top-2.5 bottom-4 rounded-t-[180px] border border-[#7A0000]/15 pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
          }}
        />

        {/* Subtle Botanical Corner Accents (echoing EnvelopeGate aesthetic) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute top-0 left-0 w-20 sm:w-24 h-20 sm:h-24 text-[#C5A059] opacity-30 pointer-events-none"
          fill="none"
        >
          <path
            d="M12 72 C18 42, 38 22, 74 14"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M20 56 C14 48, 12 38, 18 30 C24 38, 25 48, 20 56 Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <path
            d="M34 38 C28 28, 30 18, 38 14 C42 24, 40 32, 34 38 Z"
            fill="#7A0000"
            fillOpacity="0.25"
          />
          <path
            d="M52 24 C48 15, 52 8, 60 6 C62 14, 58 21, 52 24 Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <circle cx="76" cy="14" r="2" fill="currentColor" />
          <circle cx="12" cy="74" r="2" fill="currentColor" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute top-0 right-0 w-20 sm:w-24 h-20 sm:h-24 text-[#C5A059] opacity-30 pointer-events-none -scale-x-100"
          fill="none"
        >
          <path
            d="M12 72 C18 42, 38 22, 74 14"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M20 56 C14 48, 12 38, 18 30 C24 38, 25 48, 20 56 Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <path
            d="M34 38 C28 28, 30 18, 38 14 C42 24, 40 32, 34 38 Z"
            fill="#7A0000"
            fillOpacity="0.25"
          />
          <path
            d="M52 24 C48 15, 52 8, 60 6 C62 14, 58 21, 52 24 Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <circle cx="76" cy="14" r="2" fill="currentColor" />
          <circle cx="12" cy="74" r="2" fill="currentColor" />
        </svg>

        {/* Faint Concentric Mandala Watermark behind Couple Names */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute top-[22%] left-1/2 -translate-x-1/2 w-64 sm:w-72 h-64 sm:h-72 text-[#C5A059] opacity-[0.09] pointer-events-none"
          fill="none"
        >
          <circle cx="120" cy="120" r="105" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="88" stroke="#7A0000" strokeWidth="0.9" />
          <circle cx="120" cy="120" r="64" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="120" cy="120" r="40" stroke="#7A0000" strokeWidth="0.8" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 30} 120 120)`}>
              <path
                d="M120 32 Q132 58 120 76 Q108 58 120 32 Z"
                stroke="currentColor"
                strokeWidth="0.9"
              />
            </g>
          ))}
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full flex flex-col items-center pt-4"
        >
          {/* Minimal Auspicious Invocation */}
          <p className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase text-[#7A0000]/80 mb-4">
            Shree Shree Prajapataye Namah
          </p>

          {/* Groom's Parents & Invitation Copy */}
          <p className="font-body text-base sm:text-lg text-[#4A0000] leading-snug">
            Mr. Mongol Dey &amp; Mrs. Rubi Dey
          </p>

          <p className="font-body text-xs sm:text-sm text-[#7A7570] leading-relaxed max-w-[310px] mt-2">
            Cordially request the pleasure of your gracious presence and blessings on the auspicious
            occasion of the wedding ceremony of their only son
          </p>

          {/* Couple Names in Italianno Calligraphy matching Footer & Headings */}
          <div className="w-full flex flex-col items-center my-6">
            <h1 className="font-script text-7xl sm:text-[5.25rem] text-[#7A0000] leading-[0.8] tracking-wide">
              Rahul
            </h1>

            <div className="flex items-center justify-center gap-3 w-36 my-2.5">
              <span className="flex-1 h-[1px] bg-[#C5A059]/60" />
              <span className="font-display italic text-base sm:text-lg text-[#C5A059] leading-none">
                with
              </span>
              <span className="flex-1 h-[1px] bg-[#C5A059]/60" />
            </div>

            <h2 className="font-script text-7xl sm:text-[5.25rem] text-[#7A0000] leading-[0.85] tracking-wide">
              Riya
            </h2>
          </div>

          {/* Bride's Parents & Address */}
          <p className="font-body text-xs sm:text-sm text-[#7A7570] leading-relaxed max-w-[320px]">
            Younger daughter of{' '}
            <span className="text-[#4A0000]">Late Debdas Dutta</span> &amp;{' '}
            <span className="text-[#4A0000]">Smt. Ruma Dutta</span>
            <br />
            of Anara, Old Colony, Purulia
          </p>

          {/* Delicate Hairline Divider */}
          <div className="w-16 h-[1px] bg-[#C5A059]/50 my-6" />

          {/* Two-Column Date Split echoing CountdownTimer style */}
          <div className="w-full max-w-[320px] grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            {/* Wedding Date */}
            <div className="flex flex-col items-center">
              <span className="font-display text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#7A7570]">
                Wedding
              </span>
              <span className="font-display text-4xl sm:text-5xl text-[#4A0000] font-normal leading-none tabular-nums mt-1.5">
                29
              </span>
              <span className="font-body text-xs text-[#7A7570] mt-1.5">
                Jan 2027 · Friday
              </span>
            </div>

            {/* Vertical Crimson Divider */}
            <div className="h-14 w-[1.5px] bg-[#6E0000]/45 self-center" />

            {/* Reception Date */}
            <div className="flex flex-col items-center">
              <span className="font-display text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#7A7570]">
                Reception
              </span>
              <span className="font-display text-4xl sm:text-5xl text-[#4A0000] font-normal leading-none tabular-nums mt-1.5">
                31
              </span>
              <span className="font-body text-xs text-[#7A7570] mt-1.5">
                Jan 2027 · Sun · 7 PM
              </span>
            </div>
          </div>

          {/* Subtle Venue Link to Map Section */}
          <a
            href="#venue"
            className="mt-6 font-body text-xs text-[#7A7570] hover:text-[#7A0000] transition-colors tracking-wide"
          >
            Goenka Guest House · Keranibandh, Bankura
          </a>
        </motion.div>
      </div>
    </section>
  );
};
