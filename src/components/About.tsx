import { motion } from 'motion/react';
import { Heart, Music, Flame, Coffee } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column: Image */}
          <div className="relative group overflow-hidden rounded-2xl aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000"
              alt="Cozy Cafe Interior"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* Badge */}
            <div className="absolute bottom-6 left-6 glass-panel-dark px-6 py-3 rounded-full flex items-center gap-3">
              <Heart className="w-5 h-5 text-brand-orange fill-brand-orange" />
              <span className="font-semibold text-sm tracking-wide">Women-Owned Business</span>
            </div>
          </div>

          {/* Right Column: Text */}
          <div className="flex flex-col justify-center">
            <h2 className="text-sm font-bold tracking-[0.2em] text-brand-orange uppercase mb-4">
              Our Story
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              A Sanctuary of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                Calm & Freshness
              </span>
            </h3>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
              Welcome to Vibes Cafe, a space designed to elevate your spirit. We believe in the power of positive energy, great conversations, and exceptional food. Whether you're here to work, relax, or connect, our environment is crafted to make every moment special.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-brand-orange">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Live Music</h4>
                  <p className="text-sm text-gray-400">Acoustic sessions to soothe your soul.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-brand-orange">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Cozy Fireplaces</h4>
                  <p className="text-sm text-gray-400">Warmth and comfort in every corner.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-brand-orange">
                  <Coffee className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Great Desserts</h4>
                  <p className="text-sm text-gray-400">Sweet treats to brighten your day.</p>
                </div>
              </div>
            </div>

            <button className="self-start glass-panel px-8 py-4 rounded-full text-white font-semibold hover:bg-white/10 transition-all flex items-center gap-2 group">
              Read More
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
