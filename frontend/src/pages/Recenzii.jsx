import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';

// Mock review data
const reviews = [
  {
    id: 1,
    name: 'Maria Ionescu',
    rating: 5,
    text: 'Mâncare excepțională! Am redescoperit gustul autentic transilvănean. Varza à la Cluj e cea mai bună din oraș!',
    date: '15 Dec 2024'
  },
  {
    id: 2,
    name: 'Andrei Popescu',
    rating: 5,
    text: 'Atmosferă caldă și personal foarte amabil. Recomand cu căldură gulaşul transilvănean!',
    date: '10 Dec 2024'
  },
  {
    id: 3,
    name: 'Elena Dumitrescu',
    rating: 4,
    text: 'Am sărbătorit aniversarea aici. Totul a fost perfect, de la aperitiv până la desert.',
    date: '5 Dec 2024'
  },
  {
    id: 4,
    name: 'Mihai Constantinescu',
    rating: 5,
    text: 'Cel mai bun restaurant tradițional din Cluj! Zama de vacuță m-a dus cu gândul la copilărie.',
    date: '1 Dec 2024'
  },
  {
    id: 5,
    name: 'Ana Georgescu',
    rating: 4,
    text: 'Porții generoase și prețuri corecte. Balmoșul cu paca este de neratat!',
    date: '28 Nov 2024'
  },
  {
    id: 6,
    name: 'Dan Moldovan',
    rating: 5,
    text: 'Experiență culinară autentică. Fiecare preparat spune o poveste.',
    date: '25 Nov 2024'
  },
  {
    id: 7,
    name: 'Cristina Rus',
    rating: 5,
    text: 'Deserturile sunt divine! Papanașii fierți sunt cei mai buni pe care i-am gustat.',
    date: '20 Nov 2024'
  },
  {
    id: 8,
    name: 'Victor Mureșan',
    rating: 4,
    text: 'Loc perfect pentru o cină romantică. Ambianța e foarte plăcută.',
    date: '15 Nov 2024'
  },
  {
    id: 9,
    name: 'Ioana Stanciu',
    rating: 5,
    text: 'Revenim mereu aici cu familia. Bucătăria tradițională la cel mai înalt nivel!',
    date: '10 Nov 2024'
  },
];

// Mock rating distribution data
const ratingDistribution = [
  { stars: 5, count: 156, percentage: 72 },
  { stars: 4, count: 45, percentage: 21 },
  { stars: 3, count: 10, percentage: 5 },
  { stars: 2, count: 3, percentage: 1 },
  { stars: 1, count: 2, percentage: 1 },
];

const averageRating = 4.7;
const totalReviews = 216;

// Floating Review Card Component
const FloatingReviewCard = ({ review, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Create parallax effect - different speeds for different cards
  const y = useTransform(
    scrollYProgress, 
    [0, 1], 
    [50 + (index % 3) * 20, -50 - (index % 3) * 20]
  );
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);

  // Position cards in a staggered layout
  const isLeft = index % 2 === 0;
  const topOffset = index % 3 === 0 ? 'mt-0' : index % 3 === 1 ? 'mt-12' : 'mt-6';

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className={`${topOffset}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ scale: 1.02, y: -5 }}
        className={`relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#c9ab81]/30 transition-all duration-500 ${
          isLeft ? 'mr-auto' : 'ml-auto'
        }`}
        style={{ maxWidth: '380px' }}
      >
        {/* Quote mark */}
        <div className="absolute -top-3 -left-2 text-[#c9ab81]/20 text-6xl font-serif">"</div>
        
        {/* Stars */}
        <div className="flex gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < review.rating ? 'fill-[#c9ab81] text-[#c9ab81]' : 'text-white/20'}
            />
          ))}
        </div>

        {/* Review Text */}
        <p className="text-white/80 text-sm leading-relaxed mb-4 italic">
          "{review.text}"
        </p>

        {/* Author */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium text-sm">{review.name}</p>
            <p className="text-white/40 text-xs">{review.date}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#c9ab81]/20 flex items-center justify-center">
            <span className="text-[#c9ab81] font-semibold text-sm">
              {review.name.charAt(0)}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Rating Distribution Bar
const RatingBar = ({ stars, count, percentage, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="flex items-center gap-3"
    >
      <div className="flex items-center gap-1 w-16">
        <span className="text-white/80 text-sm">{stars}</span>
        <Star size={12} className="fill-[#c9ab81] text-[#c9ab81]" />
      </div>
      <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: delay + 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-full bg-gradient-to-r from-[#c9ab81] to-[#b0956e] rounded-full"
        />
      </div>
      <span className="text-white/50 text-sm w-12 text-right">{count}</span>
    </motion.div>
  );
};

export default function Recenzii() {
  return (
    <main data-testid="recenzii-page" className="min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[35vh] sm:h-[40vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/dontn35t_Zama13.jpg.jpeg)`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="text-[#c9ab81] text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 block">
              Ce spun clienții
            </span>
            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-4">
              Recenzii
            </h1>
            <div className="w-20 h-[2px] bg-[#c9ab81] mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Rating Overview Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Average Rating */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <div className="inline-block">
                <div className="flex items-end gap-2 mb-4">
                  <span className="font-['Playfair_Display'] text-7xl md:text-8xl text-white font-bold">
                    {averageRating}
                  </span>
                  <span className="text-white/40 text-2xl mb-3">/5</span>
                </div>
                <div className="flex gap-2 mb-3 justify-center md:justify-start">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className={i < Math.round(averageRating) ? 'fill-[#c9ab81] text-[#c9ab81]' : 'text-white/20'}
                    />
                  ))}
                </div>
                <p className="text-white/50 text-sm">
                  Bazat pe <span className="text-[#c9ab81]">{totalReviews}</span> recenzii
                </p>
              </div>
            </motion.div>

            {/* Rating Distribution */}
            <div className="space-y-3">
              <h3 className="font-['Playfair_Display'] text-xl text-white mb-4">
                Distribuția notelor
              </h3>
              {ratingDistribution.map((item, index) => (
                <RatingBar
                  key={item.stars}
                  stars={item.stars}
                  count={item.count}
                  percentage={item.percentage}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Floating Reviews Section */}
      <section className="py-16 md:py-24 relative">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#c9ab81]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#c9ab81]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-white font-semibold mb-4">
              Experiențe autentice
            </h2>
            <p className="text-white/50 max-w-lg mx-auto">
              Descoperă ce spun clienții noștri despre experiența culinară la Zama Restaurant
            </p>
          </motion.div>

          {/* Floating Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {reviews.map((review, index) => (
              <FloatingReviewCard
                key={review.id}
                review={review}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-gradient-to-t from-[#050505] to-transparent">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white font-semibold mb-4">
              Ai vizitat restaurantul nostru?
            </h3>
            <p className="text-white/50 mb-8 max-w-md mx-auto">
              Ne-ar face plăcere să aflăm părerea ta despre experiența avută la Zama.
            </p>
            <a
              href="https://g.page/r/review"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="leave-review-btn"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9ab81] text-[#0a0a0a] font-semibold uppercase tracking-wider rounded-lg hover:bg-[#b0956e] transition-colors duration-300"
            >
              <Star size={18} />
              Lasă o recenzie
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer decoration */}
      <div className="py-12 flex justify-center bg-[#050505]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-[#c9ab81]/30" />
          <img
            src="https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/2rsytl8w_Logo-Zama-footer.png"
            alt="Zama"
            loading="lazy"
            className="h-10 opacity-30"
          />
          <div className="w-12 h-[1px] bg-[#c9ab81]/30" />
        </div>
      </div>
    </main>
  );
}
