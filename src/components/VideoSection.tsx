import { motion } from 'motion/react';

const sections = [
  {
    id: 1,
    subtitle: "PRECISION",
    title: "The Perfect\nGrind",
    description: "Consistency is key. Our beans are ground moments before\npackaging to lock in the volatile oils that create that\nsignature aroma.",
    // Replace this with your own YouTube Video ID for the Grind section
    youtubeId: "rMKrP6yBTPE", 
  },
  {
    id: 2,
    subtitle: "LIQUID GOLD",
    title: "The\nExtraction",
    description: "A precise extraction process ensures every drop is rich, bold, and perfectly balanced, capturing the true essence of our beans.",
    // Replace this with your own YouTube Video ID for the Extraction section
    youtubeId: "rQRwpDqHYf0", 
  }
];

export default function VideoSection() {
  return (
    <section className="w-full relative z-10 flex flex-col">
      {sections.map((section) => (
        <div key={section.id} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden group">
          {/* YouTube Video Background */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <iframe
              src={`https://www.youtube.com/embed/${section.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${section.youtubeId}&playsinline=1&rel=0&showinfo=0&modestbranding=1`}
              className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[60vh] min-w-[106.67vh] md:min-h-[80vh] md:min-w-[142.22vh] -translate-x-1/2 -translate-y-1/2 scale-[1.05] md:scale-[1.1] pointer-events-none opacity-80 group-hover:scale-[1.1] md:group-hover:scale-[1.15] transition-transform duration-[10s]"
              allow="autoplay; encrypted-media"
              frameBorder="0"
            />
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
              >
                <span className="text-gray-300 text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
                  {section.subtitle}
                </span>
                <h2 className="text-5xl md:text-7xl lg:text-[80px] font-serif text-white leading-[1.1] mb-6 whitespace-pre-line">
                  {section.title.split('\n').map((line, i, arr) => (
                    <span key={i} className={i === arr.length - 1 ? "italic font-light block" : "font-bold block"}>
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="text-sm md:text-base text-gray-200 font-light leading-relaxed whitespace-pre-line max-w-md">
                  {section.description}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
