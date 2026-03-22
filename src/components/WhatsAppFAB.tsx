import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFAB() {
  const whatsappLink = "https://wa.me/919876543210?text=Hello%20Vibes%20Cafe!%20I%20would%20like%20to%20reserve%20a%20table%20or%20place%20an%20order.";

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 glass-panel-dark px-4 py-3 rounded-full hover:bg-green-500/20 transition-all duration-300 group shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] border-green-500/30 hover:-translate-y-1"
    >
      <div className="bg-green-500 p-2 rounded-full text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
        <MessageCircle className="w-6 h-6" />
      </div>
      <span className="text-white font-medium pr-2 hidden sm:block">
        Chat / Order on WhatsApp
      </span>
    </motion.a>
  );
}
