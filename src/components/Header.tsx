import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto glass-panel flex items-center justify-between px-6 py-4 rounded-full">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Coffee className="text-brand-orange w-6 h-6" />
          <span className="text-xl font-bold tracking-wide">
            Vibes <span className="text-brand-orange">Cafe</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['Home', 'Menu', 'About', 'Reviews', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-300 hover:text-white transition-colors relative group text-sm font-medium"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#menu" className="bg-brand-orange hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(255,107,53,0.4)] hover:shadow-[0_0_25px_rgba(255,107,53,0.6)] inline-block">
          Order Now
        </a>
      </div>
    </motion.header>
  );
}
