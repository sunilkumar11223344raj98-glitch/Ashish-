import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import YouTube, { YouTubeEvent } from 'react-youtube';

type Position = 'left' | 'center' | 'right';

export default function Hero() {
  // Replace 'rMKrP6yBTPE' with the actual second video ID the user wants to provide
  const videoIds = ['RCkvtKkt1N0', 'PfKkYcXniY4']; 
  
  const [videoStates, setVideoStates] = useState<[Position, Position]>(['center', 'right']);
  const playerRefs = useRef<any[]>([]);

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      mute: 1,
      controls: 0,
      showinfo: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      vq: 'hd1080',
      // We don't loop the individual video anymore, we handle the loop manually
      loop: 0, 
    },
  };

  const handleReady = (event: YouTubeEvent, index: number) => {
    playerRefs.current[index] = event.target;
    event.target.mute();
    if (videoStates[index] === 'center') {
      event.target.playVideo();
    } else {
      event.target.pauseVideo();
    }
  };

  const handleEnd = (event: YouTubeEvent, index: number) => {
    const nextIndex = (index + 1) % 2;
    
    // Start transition: current goes left, next goes center
    setVideoStates(prev => {
      const newStates = [...prev];
      newStates[index] = 'left';
      newStates[nextIndex] = 'center';
      return newStates as [Position, Position];
    });

    // Play the next video
    if (playerRefs.current[nextIndex]) {
      playerRefs.current[nextIndex].seekTo(0);
      playerRefs.current[nextIndex].playVideo();
    }

    // After 1 second (duration of the slide animation), move the ended video to the right instantly
    setTimeout(() => {
      setVideoStates(prev => {
        const resetStates = [...prev];
        // Only reset to right if it's currently left (prevents race conditions)
        if (resetStates[index] === 'left') {
          resetStates[index] = 'right';
        }
        return resetStates as [Position, Position];
      });
      // Pause the ended video
      if (playerRefs.current[index]) {
        playerRefs.current[index].pauseVideo();
      }
    }, 1000);
  };

  const variants = {
    center: { x: "0%", transition: { duration: 1, ease: "easeInOut" } },
    left: { x: "-100%", transition: { duration: 1, ease: "easeInOut" } },
    right: { x: "100%", transition: { duration: 0 } } // Instant move
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* YouTube Video Backgrounds */}
      <div className="absolute inset-0 z-0 overflow-hidden w-full h-full">
        {videoIds.map((id, index) => (
          <motion.div
            key={id}
            variants={variants}
            initial={videoStates[index]}
            animate={videoStates[index]}
            className="absolute inset-0 w-full h-full"
          >
            <YouTube
              videoId={id}
              opts={opts}
              onReady={(e) => handleReady(e, index)}
              onEnd={(e) => handleEnd(e, index)}
              className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 scale-110 pointer-events-none opacity-95"
              iframeClassName="w-full h-full"
            />
          </motion.div>
        ))}
        {/* Very light gradient overlays to ensure text readability while keeping video highly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/10 to-black/70 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10 pointer-events-none"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 h-full w-full max-w-[1600px] mx-auto px-6 md:px-16 pt-32 pb-12 flex flex-col justify-between pointer-events-none">
        
        {/* Main Flex Container for Left and Right */}
        <div className="flex-1 flex flex-col md:flex-row justify-between items-start md:items-end w-full pb-20 md:pb-12 pt-12 md:pt-24 pointer-events-auto">
          
          {/* Left Side - Title */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col justify-center max-w-2xl w-full mb-12 md:mb-0"
          >
            <span className="text-[#D4AF37] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-6">
              SIGNATURE SPECIAL
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[90px] font-serif text-white leading-[0.9] mb-6 tracking-tight">
              Classic<br/>Coffee
            </h1>
            <p className="text-2xl md:text-3xl font-serif italic text-white/90 font-light">
              Refreshing, bold.
            </p>
          </motion.div>

          {/* Right Side - Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col items-start md:items-end text-left md:text-right max-w-sm w-full"
          >
            <p className="text-sm md:text-base text-white/90 leading-relaxed mb-6 font-light">
              Our signature blend meets perfectly chilled milk for a cozy, aromatic experience perfect for any time of day.
            </p>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl md:text-5xl font-serif text-[#D4AF37]">₹120</span>
              <span className="text-sm text-white/70">per glass</span>
            </div>
            <a 
              href="#menu" 
              className="group flex items-center gap-4 border border-white/30 px-8 py-4 text-xs tracking-[0.2em] uppercase text-white hover:bg-white hover:text-black transition-all duration-500"
            >
              Explore Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
