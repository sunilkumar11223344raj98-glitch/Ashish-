import { motion } from 'motion/react';
import { MapPin, Clock, CheckCircle2, Instagram, Facebook, Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="py-12 px-6 md:px-12 relative z-10 mt-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 md:p-12 rounded-[2rem]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <Coffee className="text-brand-orange w-8 h-8" />
                <span className="text-2xl font-bold tracking-wide text-white">
                  Vibes <span className="text-brand-orange">Cafe</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Experience peace, positive energy, and great vibes. A sanctuary of calm and freshness.
              </p>
              <div className="flex items-center gap-4 mt-2">
                <a href="#" className="w-10 h-10 rounded-full glass-panel-dark flex items-center justify-center text-white hover:text-brand-orange hover:-translate-y-1 transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass-panel-dark flex items-center justify-center text-white hover:text-brand-orange hover:-translate-y-1 transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-4">
              <h4 className="text-lg font-semibold text-white mb-2">Location</h4>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                <p className="text-gray-400 text-sm leading-relaxed">
                  129, 130, 131, Apollo Business Centre, Road, opp. Dudhsagar Dairy, Hansapur, Patan, Gujarat 384266
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex flex-col gap-4">
              <h4 className="text-lg font-semibold text-white mb-2">Hours</h4>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                <p className="text-gray-400 text-sm leading-relaxed">
                  Open daily<br />
                  Until 11:00 PM
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-col gap-4">
              <h4 className="text-lg font-semibold text-white mb-2">Features</h4>
              <ul className="flex flex-col gap-3">
                {['Dine-in', 'Takeaway', 'No-contact delivery'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Vibes Cafe. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
