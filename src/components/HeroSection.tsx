import { motion } from 'framer-motion';

const CONTACT_NUMBERS = ['8900338045', '9531754617', '8900335834'];

export const HeroSection = () => {
  return (
    <section className="relative w-full pt-10 pb-6 px-5 sm:px-7 flex flex-col items-center bg-white text-center select-none">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[420px] flex flex-col items-center"
      >
        {/* Auspicious Invocation */}
        <p className="font-body italic font-bold text-sm sm:text-base text-[#7A0000] tracking-wide mb-3">
          :: Shree Shree Prajapataye Namah ::
        </p>

        {/* Groom's Parents */}
        <p className="font-body font-bold text-sm sm:text-base text-[#4A0000] leading-snug">
          Mr. Mongol Dey &amp; Mrs. Rubi Dey
        </p>

        {/* Formal Invitation Copy */}
        <p className="font-body italic text-[13px] sm:text-sm text-[#5A5652] leading-relaxed max-w-[340px] mt-1">
          Cordially request the pleasure of your gracious presence and blessings on the auspicious
          occasion of the Wedding Ceremony of their only son
        </p>

        {/* Couple Names with Traditional Sash Motif */}
        <div className="w-full flex flex-col items-center my-4">
          <h1 className="font-script text-6xl sm:text-7xl text-[#7A0000] leading-[0.9] tracking-wide">
            Rahul
          </h1>

          <span className="font-body font-semibold text-xs sm:text-sm text-[#5A5652] uppercase tracking-[0.2em] mt-1">
            With
          </span>

          <img
            src="./assets/motif-sash.png"
            alt=""
            aria-hidden="true"
            className="w-24 sm:w-28 h-auto object-contain my-1 opacity-90"
          />

          <h2 className="font-script text-6xl sm:text-7xl text-[#7A0000] leading-[0.95] tracking-wide mt-1">
            Riya
          </h2>
        </div>

        {/* Bride's Parents & Address */}
        <p className="font-body italic text-[13px] sm:text-sm text-[#5A5652] leading-relaxed max-w-[350px] mb-5">
          (Younger daughter of <span className="font-bold not-italic text-[#4A0000]">Late Debdas Dutta</span>
          <br />
          &amp; <span className="font-bold not-italic text-[#4A0000]">Smt. Ruma Dutta</span> of Anara, Old Colony, Purulia)
        </p>

        {/* Subtle Gold Divider */}
        <div className="w-24 h-[1px] bg-[#C5A059]/60 mb-5" />

        {/* Programme Header & Ceremonies Flanked by Shehnai Musicians */}
        <div className="w-full grid grid-cols-[64px_1fr_64px] sm:grid-cols-[78px_1fr_78px] items-center gap-1 sm:gap-2 mb-4">
          <img
            src="./assets/motif-shehnai-left.png"
            alt=""
            aria-hidden="true"
            className="w-16 sm:w-[76px] h-auto object-contain justify-self-center opacity-85"
          />

          <div className="flex flex-col items-center text-center">
            <span className="font-display text-sm sm:text-base font-bold text-[#7A0000] tracking-widest uppercase mb-1.5">
              : Programme :
            </span>

            <p className="font-body italic font-bold text-base sm:text-lg text-[#4A0000] leading-tight">
              :: Wedding Ceremony ::
            </p>
            <p className="font-body italic text-xs sm:text-sm text-[#5A5652] mt-0.5 mb-2.5">
              On 29th January, 2027 Friday
            </p>

            <p className="font-body italic font-bold text-base sm:text-lg text-[#4A0000] leading-tight">
              || Reception Ceremony ||
            </p>
          </div>

          <img
            src="./assets/motif-shehnai-right.png"
            alt=""
            aria-hidden="true"
            className="w-16 sm:w-[76px] h-auto object-contain justify-self-center opacity-85"
          />
        </div>

        {/* Classic Date Banner: SUNDAY | 31 2027 | JANUARY */}
        <div className="w-full max-w-[340px] flex items-center justify-center my-2">
          {/* Left: SUNDAY */}
          <div className="flex-1 border-y border-[#7A0000]/75 py-1.5">
            <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.26em] text-[#4A0000] uppercase">
              Sunday
            </span>
          </div>

          {/* Center: 31 / 2027 */}
          <div className="px-3.5 sm:px-4 border-x border-[#7A0000]/75 flex flex-col items-center leading-none">
            <span className="font-display text-4xl sm:text-5xl text-[#7A0000] font-normal tabular-nums leading-none">
              31
            </span>
            <span className="font-sans text-xs sm:text-sm font-bold tracking-[0.18em] text-[#4A0000] mt-1">
              2027
            </span>
          </div>

          {/* Right: JANUARY */}
          <div className="flex-1 border-y border-[#7A0000]/75 py-1.5">
            <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#4A0000] uppercase">
              January
            </span>
          </div>
        </div>

        {/* Reception Time, Venue & Contact */}
        <div className="mt-5 flex flex-col items-center space-y-1 text-center">
          <p className="font-body italic text-xs sm:text-sm text-[#5A5652]">
            <span className="font-semibold text-[#4A0000]">Time :</span> at 7.00 pm Onwards
          </p>

          <p className="font-body italic text-xs sm:text-sm text-[#5A5652] leading-snug max-w-[340px]">
            <span className="font-semibold text-[#4A0000]">Venue :</span> &ldquo;Goenka Guest House&rdquo;,
            <br />
            (below Over bridge) Keranibandh, Bankura
          </p>

          <p className="font-sans text-[11px] sm:text-xs font-semibold text-[#7A0000] pt-1 tracking-wide">
            Contact :{' '}
            {CONTACT_NUMBERS.map((num, idx) => (
              <span key={num}>
                <a
                  href={`tel:${num}`}
                  className="underline decoration-[#C5A059]/60 underline-offset-2 hover:text-[#4A0000] transition-colors"
                >
                  {num}
                </a>
                {idx < CONTACT_NUMBERS.length - 1 ? ' / ' : ''}
              </span>
            ))}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
