import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Info } from 'lucide-react';

type NutritionalInfo = {
  calories?: string;
  protein?: string;
  carbs?: string;
  fat?: string;
};

type MenuItem = {
  name: string;
  price: string;
  image?: string;
  imageClassName?: string;
  description?: string;
  nutritionalInfo?: NutritionalInfo;
};

type MenuCategory = {
  category: string;
  items: MenuItem[];
};

const menuItems: MenuCategory[] = [
  {
    category: "Signature Drinks",
    items: [
      { 
        name: "Classic Cold Coffee", 
        price: "₹120", 
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
        description: "A perfectly brewed cold coffee blended with creamy milk, a touch of vanilla, and served over ice for the ultimate refreshment.",
        nutritionalInfo: { calories: "250 kcal", protein: "8g", carbs: "30g", fat: "10g" }
      },
      { 
        name: "Rich Chocolate Shake", 
        price: "₹150", 
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
        description: "Indulgent thick chocolate shake made with premium cocoa, blended with vanilla ice cream and topped with chocolate shavings.",
        nutritionalInfo: { calories: "450 kcal", protein: "12g", carbs: "65g", fat: "18g" }
      },
      { 
        name: "Refreshing Mocktails", 
        price: "₹180", 
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800",
        description: "A vibrant, fizzy mix of fresh fruit juices, mint leaves, and sparkling water. Perfect for a hot summer day.",
        nutritionalInfo: { calories: "120 kcal", protein: "0g", carbs: "28g", fat: "0g" }
      },
    ]
  },
  {
    category: "Quick Bites",
    items: [
      { 
        name: "Aloo Tikki Burger", 
        price: "₹90", 
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
        description: "Crispy golden potato patty layered with fresh lettuce, tomatoes, onions, and our secret creamy sauce in a toasted sesame bun.",
        nutritionalInfo: { calories: "380 kcal", protein: "9g", carbs: "52g", fat: "15g" }
      },
      { 
        name: "Cheese Blast Sandwich", 
        price: "₹140", 
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
        description: "A grilled triple-decker sandwich loaded with mozzarella, cheddar, and processed cheese, seasoned with Italian herbs.",
        nutritionalInfo: { calories: "520 kcal", protein: "22g", carbs: "45g", fat: "28g" }
      },
    ]
  },
  {
    category: "Main Delights",
    items: [
      { 
        name: "Margherita Pizza", 
        price: "₹250", 
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800",
        description: "Classic Italian 10-inch pizza with a rich, tangy tomato sauce base, topped with fresh mozzarella cheese and basil leaves.",
        nutritionalInfo: { calories: "600 kcal", protein: "25g", carbs: "70g", fat: "22g" }
      },
      { 
        name: "Mexican Pizza", 
        price: "₹280", 
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
        description: "Spicy and flavorful pizza topped with jalapenos, golden sweet corn, bell peppers, onions, and zesty Mexican seasoning.",
        nutritionalInfo: { calories: "650 kcal", protein: "28g", carbs: "75g", fat: "25g" }
      },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Menu() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  return (
    <section id="menu" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] text-brand-orange uppercase mb-4"
          >
            Our Menu
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Taste the Good Vibes
          </motion.h3>
        </div>

        {menuItems.map((section, sectionIdx) => (
          <div key={section.category} className="mb-20 last:mb-0">
            <motion.h4
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-semibold mb-8 text-gray-200 border-l-4 border-brand-orange pl-4"
            >
              {section.category}
            </motion.h4>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-8"
            >
              {section.items.map((item) => (
                <motion.div
                  key={item.name}
                  variants={itemVariants}
                  onClick={() => setSelectedItem(item)}
                  className="glass-panel group relative overflow-hidden flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                >
                  {/* Image Container */}
                  {item.image ? (
                    <div className="relative h-32 sm:h-48 overflow-hidden rounded-t-2xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-110 ${item.imageClassName || 'object-cover'}`}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                      
                      {/* Price Tag */}
                      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 glass-panel-dark px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-semibold text-white backdrop-blur-md">
                        {item.price}
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-32 sm:h-48 overflow-hidden rounded-t-2xl bg-gradient-to-br from-brand-orange/20 to-black/40 flex items-center justify-center">
                      <span className="text-brand-orange/50 font-bold text-4xl sm:text-6xl">{item.name.charAt(0)}</span>
                      {/* Price Tag */}
                      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 glass-panel-dark px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-semibold text-white backdrop-blur-md">
                        {item.price}
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-3 sm:p-6 flex-grow flex flex-col justify-between">
                    <h5 className="text-sm sm:text-xl font-semibold text-white mb-1 sm:mb-2 line-clamp-1 sm:line-clamp-none">{item.name}</h5>
                    <p className="text-[10px] sm:text-sm text-gray-400 mb-3 sm:mb-4 line-clamp-2">
                      {item.description || "Freshly prepared with love and the finest ingredients."}
                    </p>
                    
                    {/* Add Button */}
                    <a 
                      href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hello Vibes Cafe! I would like to order: ${item.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="self-start mt-auto flex items-center gap-1.5 sm:gap-2 text-brand-orange font-medium group/btn text-xs sm:text-base"
                    >
                      <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-brand-orange/10 flex items-center justify-center group-hover/btn:bg-brand-orange group-hover/btn:text-white transition-colors shrink-0">
                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </span>
                      <span className="group-hover/btn:underline underline-offset-4">
                        Add to Order
                      </span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Item Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              {selectedItem.image ? (
                <div className="relative h-48 sm:h-72 shrink-0">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className={`w-full h-full ${selectedItem.imageClassName || 'object-cover'}`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                </div>
              ) : (
                <div className="h-16 sm:h-24 bg-gradient-to-b from-brand-orange/10 to-transparent shrink-0" />
              )}

              {/* Content (Scrollable) */}
              <div className="p-6 sm:p-8 overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{selectedItem.name}</h3>
                  <span className="text-xl font-semibold text-brand-orange">{selectedItem.price}</span>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {selectedItem.description || "Freshly prepared with love and the finest ingredients."}
                </p>

                {selectedItem.nutritionalInfo && (
                  <div className="mb-8 bg-white/5 rounded-xl p-4 border border-white/10">
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Info className="w-4 h-4 text-brand-orange" />
                      Nutritional Information
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {Object.entries(selectedItem.nutritionalInfo).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-xs text-gray-400 capitalize">{key}</div>
                          <div className="text-sm font-medium text-white">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add to Order Button */}
                <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hello Vibes Cafe! I would like to order: ${selectedItem.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 sm:py-4 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add to Order
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
