import { motion } from 'framer-motion';

export default function Meniu() {
  return (
    <main
      data-testid="meniu-page"
      className="min-h-screen bg-[#0a0a0a] pt-32 pb-24"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-[#c9ab81] text-sm uppercase tracking-[0.3em] mb-4 block">
            Descoperă
          </span>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white font-bold mb-8">
            Meniul Nostru
          </h1>
          <div className="w-24 h-[1px] bg-[#c9ab81] mx-auto mb-12" />
          <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
            În curând vei putea explora preparatele noastre tradiționale transilvănene.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
