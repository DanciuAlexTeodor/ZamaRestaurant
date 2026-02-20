import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  'https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/x0gry6yt_zama_2_49.jpg.jpeg',
  'https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/olbquorw_Zama03.jpg.jpeg',
  'https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/dontn35t_Zama13.jpg.jpeg',
];

export const HeroSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      data-testid="hero-slideshow"
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Slideshow Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${images[currentIndex]})`,
            }}
          >
            {/* Ken Burns Effect */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${images[currentIndex]})`,
              }}
              initial={{ scale: 1 }}
              animate={{ scale: 1.1 }}
              transition={{ duration: 6, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center max-w-4xl"
        >
          <span
            data-testid="hero-tagline"
            className="inline-block text-[#c9ab81] text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-light"
          >
            Gust de Transilvania
          </span>
          <h1
            data-testid="hero-title"
            className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-8 tracking-tight"
          >
            ZAMA
          </h1>
          <div className="w-24 h-[1px] bg-[#c9ab81] mx-auto mb-8" />
          <p
            data-testid="hero-subtitle"
            className="text-white/80 text-lg md:text-xl font-light tracking-wide"
          >
            Restaurant din Cluj-Napoca
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-white/60"
          >
            <span className="text-xs uppercase tracking-[0.2em] mb-3">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-[#c9ab81] to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 right-12 hidden md:flex space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            data-testid={`slide-indicator-${index}`}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? 'bg-[#c9ab81] w-8'
                : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlideshow;
