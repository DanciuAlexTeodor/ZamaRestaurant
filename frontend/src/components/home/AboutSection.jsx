import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const text = "La Zama Restaurant din Cluj-Napoca bucătăria tradițională transilvăneană este adusă în secolul XXI. O combinație irezistibilă de vechi și nou, de culoare, savoare și multe bunătățuri. Zama e locul în care Transilvania are gust.";

  return (
    <section
      ref={ref}
      data-testid="about-section"
      className="relative py-32 md:py-48 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-transparent via-[#c9ab81] to-transparent opacity-50" />
      
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center"
        >
          {/* Gold Accent Line */}
          <div className="flex items-center justify-center mb-12">
            <div className="w-12 h-[1px] bg-[#c9ab81]/50" />
            <div className="mx-4">
              <svg
                className="w-6 h-6 text-[#c9ab81]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" />
              </svg>
            </div>
            <div className="w-12 h-[1px] bg-[#c9ab81]/50" />
          </div>

          {/* Main Text */}
          <blockquote
            data-testid="about-text"
            className="font-['Playfair_Display'] text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed md:leading-relaxed lg:leading-relaxed font-normal italic"
          >
            "{text}"
          </blockquote>

          {/* Bottom Accent */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="mt-12 mx-auto w-32 h-[2px] bg-gradient-to-r from-transparent via-[#c9ab81] to-transparent"
          />

          {/* Signature Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 text-[#c9ab81] text-sm uppercase tracking-[0.3em] font-light"
          >
            Transylvania's Finest
          </motion.p>
        </motion.div>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-12 left-12 w-24 h-24 border-l border-t border-[#c9ab81]/20 hidden lg:block" />
      <div className="absolute bottom-12 right-12 w-24 h-24 border-r border-b border-[#c9ab81]/20 hidden lg:block" />
    </section>
  );
};

export default AboutSection;
