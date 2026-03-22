import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Vishwa Thakar",
    rating: 5,
    text: "The decoration was amazing, the service was also perfect, the atmosphere is very calm and fresh, Location is best...",
    avatar: "https://ui-avatars.com/api/?name=Vishwa+Thakar&background=FF6B35&color=fff"
  },
  {
    name: "Karan Amin",
    rating: 5,
    text: "When I came at the cafe I felt just like a peace and vibes at the cafe that give me a positive energy and environment for making my day special and happy.",
    avatar: "https://ui-avatars.com/api/?name=Karan+Amin&background=FF6B35&color=fff"
  },
  {
    name: "Local Guide",
    rating: 5,
    text: "Great coffee, fantastic live music, and the best momos in town!",
    avatar: "https://ui-avatars.com/api/?name=Local+Guide&background=FF6B35&color=fff"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] text-brand-orange uppercase mb-4"
          >
            Testimonials
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            What Our Guests Say
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-panel p-8 relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/10 group-hover:text-brand-orange/20 transition-colors duration-300" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              
              <p className="text-gray-300 text-lg italic mb-8 relative z-10 leading-relaxed">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full border-2 border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-semibold text-white">{review.name}</h4>
                  <p className="text-sm text-gray-400">Verified Guest</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
