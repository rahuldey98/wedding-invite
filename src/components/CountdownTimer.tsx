import { useState, useEffect, useCallback } from 'react';
import { weddingData } from '../config/weddingData';

interface CountdownState {
  eyebrow: string;
  subtitle: string;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const splitDiff = (diff: number) => ({
  days: Math.floor(diff / (1000 * 60 * 60 * 24)),
  hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
  minutes: Math.floor((diff / 1000 / 60) % 60),
  seconds: Math.floor((diff / 1000) % 60),
});

export const CountdownTimer = () => {
  const { weddingDateISO, receptionDateISO } = weddingData.couple;

  const getCountdownState = useCallback((): CountdownState => {
    const now = Date.now();
    const weddingTarget = new Date(weddingDateISO).getTime();
    const receptionTarget = new Date(receptionDateISO).getTime();

    if (now < weddingTarget) {
      return {
        eyebrow: 'Forever Begins In',
        subtitle: 'Wedding · 29th January 2027 · 7:00 PM',
        ...splitDiff(weddingTarget - now),
      };
    }

    if (now < receptionTarget) {
      return {
        eyebrow: 'Reception Begins In',
        subtitle: 'Reception · 31st January 2027 · 7:00 PM',
        ...splitDiff(receptionTarget - now),
      };
    }

    return {
      eyebrow: 'Happily Ever After',
      subtitle: 'Celebrations · January 2027',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }, [weddingDateISO, receptionDateISO]);

  const [countdown, setCountdown] = useState<CountdownState>(getCountdownState);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdownState());
    }, 1000);

    return () => clearInterval(timer);
  }, [getCountdownState]);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section className="w-full pt-2 pb-12 px-4 bg-white flex flex-col items-center text-center">
      {/* Ornamental Divider separating Hero Blend from Countdown */}
      <div className="w-full max-w-[260px] flex items-center justify-center gap-3 mb-7">
        <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#C5A059]/60" />
        <span className="w-1.5 h-1.5 rotate-45 bg-[#C5A059]/80" />
        <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#C5A059]/60" />
      </div>

      {/* Stage-aware Countdown Label */}
      <p className="font-display text-xs sm:text-sm tracking-[0.24em] uppercase text-[#7A0000]/80">
        {countdown.eyebrow}
      </p>
      <p className="font-body text-xs text-[#7A7570] mt-1 mb-7 tracking-wide">
        {countdown.subtitle}
      </p>

      <div className="w-full max-w-md flex items-center justify-center">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex items-center">
            {/* Unit Column */}
            <div className="flex flex-col items-center justify-center px-3 sm:px-5">
              <span className="font-display text-4xl sm:text-5xl md:text-6xl text-[#4A0000] font-normal leading-none tabular-nums">
                {unit.value}
              </span>
              <span className="font-body text-xs sm:text-sm text-[#7A7570] capitalize mt-2">
                {unit.label}
              </span>
            </div>

            {/* Vertical Divider Line */}
            {index < units.length - 1 && (
              <div className="h-10 sm:h-12 w-[1.5px] bg-[#6E0000]/60 self-center mx-1 sm:mx-2" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
