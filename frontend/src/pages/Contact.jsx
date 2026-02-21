import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nume: '',
    email: '',
    mesaj: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ nume: '', email: '', mesaj: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main data-testid="contact-page" className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative h-[35vh] sm:h-[40vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://customer-assets.emergentagent.com/job_094896eb-7cc3-4550-9456-926a1b2c3fc6/artifacts/x0gry6yt_zama_2_49.jpg.jpeg)`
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
              Contactează-ne
            </span>
            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-4">
              Scrieți-ne
            </h1>
            <div className="w-20 h-[2px] bg-[#c9ab81] mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white font-semibold mb-2">
                Formular de contact
              </h2>
              <p className="text-white/50 text-sm mb-8">
                Completează formularul și te vom contacta în cel mai scurt timp.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#c9ab81]/10 border border-[#c9ab81]/30 rounded-xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-[#c9ab81]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-[#c9ab81]" />
                  </div>
                  <h3 className="font-['Playfair_Display'] text-xl text-white mb-2">
                    Mesaj trimis cu succes!
                  </h3>
                  <p className="text-white/60 text-sm">
                    Îți mulțumim pentru mesaj. Te vom contacta în curând.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nume */}
                  <div>
                    <label 
                      htmlFor="nume" 
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Nume *
                    </label>
                    <input
                      type="text"
                      id="nume"
                      name="nume"
                      value={formData.nume}
                      onChange={handleChange}
                      required
                      placeholder="Introdu numele tău"
                      data-testid="input-nume"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#c9ab81]/50 focus:bg-white/10 transition-all duration-300"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label 
                      htmlFor="email" 
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="exemplu@email.com"
                      data-testid="input-email"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#c9ab81]/50 focus:bg-white/10 transition-all duration-300"
                    />
                  </div>

                  {/* Mesaj */}
                  <div>
                    <label 
                      htmlFor="mesaj" 
                      className="block text-white/80 text-sm font-medium mb-2"
                    >
                      Mesaj *
                    </label>
                    <textarea
                      id="mesaj"
                      name="mesaj"
                      value={formData.mesaj}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Scrie mesajul tău aici..."
                      data-testid="input-mesaj"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#c9ab81]/50 focus:bg-white/10 transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="submit-button"
                    className="w-full py-4 bg-[#c9ab81] text-[#0a0a0a] font-semibold uppercase tracking-wider rounded-lg hover:bg-[#b0956e] transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] rounded-full animate-spin" />
                        Se trimite...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Trimite Mesajul
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white font-semibold mb-2">
                  Informații
                </h2>
                <p className="text-white/50 text-sm mb-8">
                  Ne poți găsi și la următoarele coordonate.
                </p>
              </div>

              {/* Info Cards */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9ab81]/20 transition-colors duration-300">
                  <div className="w-12 h-12 bg-[#c9ab81]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#c9ab81]" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">Adresă</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Strada Exemplu Nr. 123<br />
                      Cluj-Napoca, România
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9ab81]/20 transition-colors duration-300">
                  <div className="w-12 h-12 bg-[#c9ab81]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#c9ab81]" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">Telefon</h3>
                    <p className="text-white/50 text-sm">
                      +40 123 456 789
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9ab81]/20 transition-colors duration-300">
                  <div className="w-12 h-12 bg-[#c9ab81]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#c9ab81]" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">Program</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Luni - Vineri: 12:00 - 23:00<br />
                      Sâmbătă - Duminică: 11:00 - 24:00
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-48 bg-white/5 rounded-xl overflow-hidden border border-white/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-[#c9ab81]/50 mx-auto mb-2" />
                    <p className="text-white/30 text-sm">Hartă disponibilă în curând</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
