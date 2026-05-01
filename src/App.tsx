/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  TrendingUp, 
  Star, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter 
} from 'lucide-react';
import { useState } from 'react';

const PERFUMES = [
  {
    id: 1,
    name: "Golden Oudh",
    collection: "Imperial Series",
    price: "$240",
    description: "A deep, resinous blend of exotic woods and liquid gold.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Midnight Rose",
    collection: "Flora Nocturna",
    price: "$185",
    description: "Velvety petals bathed in moonlight, with a hint of dark vanilla.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Ivory Coast",
    collection: "Continental",
    price: "$210",
    description: "Crisp white linen, sea salt, and aged sandalwood.",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    name: "Amber Solstice",
    collection: "Celestial",
    price: "$275",
    description: "Warm glowing resin with top notes of bergamot and spice.",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800",
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-gold selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-charcoal/5 px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-serif tracking-widest uppercase font-semibold">
          L'Essence <span className="text-brand-gold">&</span> Aura
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          <a href="#collections" className="luxury-underline py-1">Collections</a>
          <a href="#investment" className="luxury-underline py-1">Investment</a>
          <a href="#about" className="luxury-underline py-1">Our Story</a>
          <a href="#contact" className="luxury-underline py-1">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:text-brand-gold transition-colors">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-cream pt-24 px-8 flex flex-col gap-6 text-2xl font-serif"
          >
            <a href="#collections" onClick={() => setIsMenuOpen(false)}>Collections</a>
            <a href="#investment" onClick={() => setIsMenuOpen(false)}>Investment</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>Our Story</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=2000" 
              alt="Luxury Perfume Atmosphere"
              className="w-full h-full object-cover opacity-30 scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/20 via-transparent to-brand-cream" />
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-[12px] uppercase tracking-[0.4em] mb-6 text-brand-gold font-semibold">
                Rare • Timeless • Masterful
              </h2>
              <h1 className="text-6xl md:text-8xl font-serif leading-[1.1] mb-8">
                The Architecture <br /> of <span className="italic">Fragrance</span>
              </h1>
              <p className="max-w-xl mx-auto text-sm md:text-base text-brand-charcoal/70 leading-relaxed mb-10">
                Crafting olfactory legacies through rare botanicals and ancient artistry. 
                Experience a world where every scent tells a story of elegance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-brand-charcoal text-white px-10 py-4 rounded-full text-[11px] uppercase tracking-widest hover:bg-brand-gold transition-colors duration-500 w-full sm:w-auto">
                  Shop Collections
                </button>
                <button className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-semibold hover:gap-4 transition-all duration-300">
                  Investor Portal <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
          >
            <div className="w-[1px] h-12 bg-brand-charcoal" />
          </motion.div>
        </section>

        {/* Investment Section */}
        <section id="investment" className="py-24 px-6 bg-brand-charcoal text-brand-cream overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-3 px-4 py-1 rounded-full border border-brand-cream/20 mb-8">
                  <TrendingUp size={16} className="text-brand-gold" />
                  <span className="text-[10px] uppercase tracking-[0.2em]">Investment Opportunity</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                  Join the Future of <br /><span className="italic text-brand-gold">Artisanal Luxury</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-3">
                    <div className="text-2xl font-serif text-brand-gold">18% YoY</div>
                    <div className="text-[11px] uppercase tracking-wider opacity-60">Global Market Growth</div>
                    <p className="text-xs leading-relaxed opacity-70">
                      The high-end niche perfume sector is witnessing unprecedented demand across emerging markets.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="text-2xl font-serif text-brand-gold">Ethical Sourcing</div>
                    <div className="text-[11px] uppercase tracking-wider opacity-60">Sustainable Legacy</div>
                    <p className="text-xs leading-relaxed opacity-70">
                      Our direct-to-farm approach ensures rare ingredients while supporting local biodiversity.
                    </p>
                  </div>
                </div>
                <button className="border border-brand-cream/30 px-10 py-4 rounded-full text-[11px] uppercase tracking-widest hover:bg-brand-cream hover:text-brand-charcoal transition-all duration-500">
                  View Business Proposal
                </button>
              </motion.div>
            </div>
            
            <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-t-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1595428774751-24896e382894?auto=format&fit=crop&q=80&w=1000" 
                alt="Business Partnership"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Collections Section */}
        <section id="collections" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-10px uppercase tracking-[0.5em] text-brand-gold mb-4 font-semibold">Our Collection</h2>
            <h3 className="text-4xl md:text-5xl font-serif">Curated Masterpieces</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {PERFUMES.map((perfume, index) => (
              <motion.div 
                key={perfume.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-white">
                  <img 
                    src={perfume.image} 
                    alt={perfume.name}
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%]">
                    <button className="w-full bg-brand-charcoal/90 text-white py-4 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 backdrop-blur-sm">
                      Select Essence
                    </button>
                  </div>
                </div>
                <div className="text-center px-2">
                  <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gold mb-2 font-semibold">{perfume.collection}</p>
                  <h4 className="text-xl font-serif mb-2 group-hover:text-brand-gold transition-colors">{perfume.name}</h4>
                  <p className="text-xs text-brand-charcoal/60 mb-4 leading-relaxed line-clamp-2 min-h-[32px]">
                    {perfume.description}
                  </p>
                  <p className="text-sm font-medium tracking-widest">{perfume.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Founder Quote */}
        <section className="py-32 px-6 bg-white border-y border-brand-charcoal/5">
          <div className="max-w-3xl mx-auto text-center italic-serif">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="flex justify-center mb-8">
                <Star size={24} className="text-brand-gold" />
              </div>
              <p className="text-2xl md:text-3xl font-serif leading-relaxed mb-10 text-brand-charcoal/80">
                "We don't just sell perfumes; we encapsulate temporal echoes. 
                Our business is built on the alchemy of shared memory and 
                the pursuit of an invisible, yet unforgettable aesthetic."
              </p>
              <div className="text-[11px] uppercase tracking-[0.3em] font-semibold">— THE FOUNDER —</div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="py-20 px-6 border-t border-brand-charcoal/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-serif uppercase tracking-widest mb-6">L'Essence & Aura</h2>
            <p className="max-w-xs text-sm text-brand-charcoal/60 leading-relaxed mb-8">
              Redefining global prestige through olfactory innovation and ethical luxury stewardship.
            </p>
            <div className="flex gap-4">
              <Facebook size={18} strokeWidth={1.5} className="hover:text-brand-gold cursor-pointer" />
              <Instagram size={18} strokeWidth={1.5} className="hover:text-brand-gold cursor-pointer" />
              <Twitter size={18} strokeWidth={1.5} className="hover:text-brand-gold cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h5 className="text-[11px] uppercase tracking-widest font-bold mb-6">Concierge</h5>
            <ul className="text-sm space-y-4 text-brand-charcoal/60">
              <li className="hover:text-brand-gold transition-colors cursor-pointer">Bespoke Experience</li>
              <li className="hover:text-brand-gold transition-colors cursor-pointer">Shipping & Logistics</li>
              <li className="hover:text-brand-gold transition-colors cursor-pointer">Fragrance Profiling</li>
              <li className="hover:text-brand-gold transition-colors cursor-pointer">Gifting Services</li>
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] uppercase tracking-widest font-bold mb-6">Atelier</h5>
            <div className="space-y-4 text-sm text-brand-charcoal/60">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Rue de la Paix, Paris <br /> Knightsbridge, London</span>
              </p>
              <p className=" luxury-underline">concierge@lessenceaura.com</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-charcoal/5 text-[10px] uppercase tracking-widest text-brand-charcoal/40 gap-4">
          <p>© 2026 L'Essence & Aura. All Rights Reserved.</p>
          <div className="flex gap-8">
            <span className="cursor-pointer hover:text-brand-gold transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-brand-gold transition-colors">Terms of Investment</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
