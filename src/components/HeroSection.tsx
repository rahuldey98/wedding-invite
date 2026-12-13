import { motion } from 'framer-motion';
import { weddingData } from '../config/weddingData';

export const HeroSection = () => {
  const { couple } = weddingData;

  return (
    <section className="relative w-full pt-6 pb-2 px-3 sm:px-5 flex flex-col items-center bg-transparent">
      {/* Transparent-background Invitation Card for Rahul & Riya */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <img
          src={couple.cardImage}
          alt={`${couple.displayNames} Wedding Invitation`}
          className="w-full h-auto object-contain block"
          loading="eager"
        />
      </motion.div>
    </section>
  );
};
