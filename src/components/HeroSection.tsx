import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <section className="relative w-full pt-12 pb-6 px-6 flex flex-col items-center bg-white text-center select-none">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[380px] flex flex-col items-center"
      >
        {/* Minimal Auspicious Invocation */}
        <p className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase text-[#7A0000]/80 mb-5">
          Shree Shree Prajapataye Namah
        </p>

        {/* Groom's Parents & Invitation Copy */}
        <p className="font-body text-base sm:text-lg text-[#4A0000] leading-snug">
          Mr. Mongol Dey &amp; Mrs. Rubi Dey
        </p>

        <p className="font-body text-xs sm:text-sm text-[#7A7570] leading-relaxed max-w-[320px] mt-2">
          Cordially request the pleasure of your gracious presence and blessings on the auspicious
          occasion of the wedding ceremony of their only son
        </p>

        {/* Couple Names in Italianno Calligraphy matching Footer & Headings */}
        <div className="w-full flex flex-col items-center my-7">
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
        <p className="font-body text-xs sm:text-sm text-[#7A7570] leading-relaxed max-w-[330px]">
          Younger daughter of{' '}
          <span className="text-[#4A0000]">Late Debdas Dutta</span> &amp;{' '}
          <span className="text-[#4A0000]">Smt. Ruma Dutta</span>
          <br />
          of Anara, Old Colony, Purulia
        </p>

        {/* Delicate Hairline Divider */}
        <div className="w-16 h-[1px] bg-[#C5A059]/50 my-7" />

        {/* Two-Column Date Split echoing CountdownTimer style */}
        <div className="w-full max-w-[330px] grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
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
    </section>
  );
};
