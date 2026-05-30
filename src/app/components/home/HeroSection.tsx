import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import portraitImg from "../../../imports/image.png";

export function HeroSection() {
  const highlights = [
    "Professional Communication",
    "Creative Strategy",
    "Media Planning",
    "Digital Execution"
  ];

  return (
    <section id="home" className="pt-32 px-6 md:px-12 container mx-auto relative min-h-[90vh] flex flex-col justify-center">
      {/* Background oversized text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center -z-10 overflow-hidden opacity-20 pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="font-display text-[15vw] leading-none text-pink-accent whitespace-nowrap"
        >
          SERENIE
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-hand text-2xl text-text-muted mb-4 rotate-[-2deg]">
              Hello, welcome to my creative playground!
            </h2>
            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6">
              Creative communication <br/> through <span className="text-pink-accent italic">Serenie’s Lens</span>
            </h1>
            <p className="text-lg text-text-muted max-w-lg mb-8 leading-relaxed">
              The journey of a Professional Communication student exploring media strategy and digital execution.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/#projects" 
                className="px-8 py-3 bg-text-dark text-cream-bg rounded-full font-medium hover:bg-pink-accent hover:text-white transition-colors duration-300"
              >
                View Projects
              </Link>
              <Link 
                to="/#contact" 
                className="px-8 py-3 bg-soft-frame border border-soft-border text-text-dark rounded-full font-medium hover:border-pink-accent hover:text-pink-accent transition-colors duration-300"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 flex flex-wrap gap-3"
          >
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-white/60 backdrop-blur-sm border border-soft-border px-4 py-2 rounded-lg text-sm font-medium text-text-dark shadow-sm">
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Collage */}
        <div className="relative z-10 h-[500px] md:h-[600px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-[400px] aspect-[3/4] bg-soft-frame p-4 rounded-xl shadow-xl border border-soft-border/50 rotate-2"
          >
            {/* Scrapbook elements */}
            <div className="absolute -top-6 -left-6 w-12 h-4 bg-pink-accent/40 rotate-[-10deg] z-20"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-6 bg-pink-accent/30 rotate-[5deg] z-20"></div>

            <ImageWithFallback 
              src={portraitImg} 
              alt="Serenie portrait" 
              className="w-full h-full object-cover rounded filter grayscale contrast-125"
            />

            {/* Handwritten notes */}
            <motion.div 
              whileHover={{ scale: 1.1, rotate: -15 }}
              className="absolute -left-12 top-20 font-hand text-xl text-pink-accent rotate-[-12deg] bg-white/80 px-3 py-1 rounded shadow-sm"
            >
              Hi, since you're new here.
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 8 }}
              className="absolute -right-8 bottom-32 font-hand text-xl text-text-dark rotate-[6deg] bg-white/80 px-3 py-1 rounded shadow-sm"
            >
              Let me be your creative guide.
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.1, rotate: -6 }}
              className="absolute left-4 -bottom-6 font-hand text-2xl text-pink-accent rotate-[-4deg]"
            >
              This is Serenie's lens.
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
