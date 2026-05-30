import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export interface SlideData {
  title: string;
  caption: string;
  image?: string;
  pageNumber: number;
  isDesignedCard?: boolean;
  cardText?: string;
  type?: string;
}

interface ImageCarouselProps {
  slides: SlideData[];
}

export function ImageCarousel({ slides }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  // Reset loading/error states when slide changes
  useEffect(() => {
    setIsLoading(true);
    setImgError(false);
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setModalOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[currentIndex];

  return (
    <div className="w-full">
      <div className="relative bg-[#FBF4EB] border border-[#E8D8D2] rounded-xl p-4 md:p-8 shadow-sm">
        
        {/* Header/Title */}
        <div className="mb-4">
          <h3 className="font-serif text-xl md:text-2xl text-[#1E1E1E]">
            {currentSlide.title}
          </h3>
        </div>

        {/* Carousel View */}
        <div 
          className="relative aspect-[16/9] flex items-center justify-center bg-white rounded-lg overflow-hidden border border-[#E8D8D2] shadow-inner group"
        >
          {/* Swipeable container */}
          <motion.div
            key={currentIndex}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = offset.x;
              if (swipe < -50 || velocity.x < -500) {
                handleNext();
              } else if (swipe > 50 || velocity.x > 500) {
                handlePrev();
              }
            }}
            className="w-full h-full flex items-center justify-center touch-pan-y"
          >
            {/* Loading Skeleton */}
            {isLoading && !imgError && !currentSlide.isDesignedCard && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50/50 animate-pulse">
                <div className="w-12 h-12 border-4 border-pink-accent/30 border-t-pink-accent rounded-full animate-spin"></div>
              </div>
            )}
            
            {/* Custom fallback handling without using ImageWithFallback, to ensure we can show text "Slide image unavailable" */}
            {currentSlide.isDesignedCard ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-cream-bg p-8 md:p-16 border border-soft-border select-none">
                <div className="max-w-xl text-center space-y-6">
                  <span className="text-pink-accent font-bold tracking-widest uppercase text-sm border-b border-pink-accent pb-1 inline-block">
                    {currentSlide.type || "Preview"}
                  </span>
                  <h4 className="font-serif text-3xl md:text-5xl text-text-dark leading-tight px-4 py-8 bg-white border border-soft-border shadow-sm rounded-xl">
                    {currentSlide.cardText}
                  </h4>
                  <p className="text-text-muted mt-6 text-sm uppercase tracking-wide">Earth Day 2026 Project Preview</p>
                </div>
              </div>
            ) : !imgError ? (
              <img 
                src={currentSlide.image} 
                alt={currentSlide.title}
                className="w-full h-full object-contain select-none pointer-events-none"
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setImgError(true);
                  setIsLoading(false);
                }}
                draggable="false"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-text-muted opacity-60">
                <ImageIcon size={48} className="mb-4 text-soft-border" />
                <p className="font-medium text-lg">Slide image unavailable</p>
                <p className="text-sm mt-2 max-w-xs text-center">
                  Image slot: {currentSlide.image.split('/').pop()}
                </p>
              </div>
            )}
          </motion.div>
          
          {/* Controls Overlay */}
          <button 
            onClick={() => setModalOpen(true)}
            className="absolute top-4 right-4 p-2 bg-[#1E1E1E]/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#FF8FAB]"
            aria-label="Open full view"
          >
            <Maximize2 size={20} />
          </button>
        </div>

        {/* Carousel Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
          <button 
            onClick={handlePrev}
            className="p-3 md:p-2 bg-white border border-[#E8D8D2] rounded-full hover:border-[#FF8FAB] hover:text-[#FF8FAB] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF8FAB]"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm text-text-muted font-medium">
              {currentSlide.caption}
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-[200px] md:max-w-md">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8FAB] focus:ring-offset-1 ${
                    idx === currentIndex ? "bg-[#FF8FAB]" : "bg-[#E8D8D2] hover:bg-[#E8D8D2]/80"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <p className="text-xs text-text-muted/70 font-medium">
              Slide {currentIndex + 1} of {slides.length}
            </p>
          </div>

          <button 
            onClick={handleNext}
            className="p-3 md:p-2 bg-white border border-[#E8D8D2] rounded-full hover:border-[#FF8FAB] hover:text-[#FF8FAB] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF8FAB]"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#1E1E1E]/95 flex items-center justify-center p-4 md:p-10"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <button 
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors z-[110]"
              aria-label="Close modal"
            >
              <X size={32} />
            </button>

            <div className="relative w-full h-full max-w-7xl max-h-screen flex flex-col items-center justify-center">
              
              <div className="absolute top-4 left-0 right-0 text-center z-10 pointer-events-none">
                <h3 className="text-white text-xl font-serif drop-shadow-md">{currentSlide.title}</h3>
                <p className="text-white/70 text-sm mt-1">{currentIndex + 1} / {slides.length}</p>
              </div>

              {currentSlide.isDesignedCard ? (
                <div className="w-full max-w-4xl aspect-[16/9] flex flex-col items-center justify-center bg-cream-bg p-8 md:p-16 border border-soft-border select-none rounded-xl relative">
                  <div className="max-w-2xl text-center space-y-8">
                    <span className="text-pink-accent font-bold tracking-widest uppercase text-lg border-b border-pink-accent pb-2 inline-block">
                      {currentSlide.type || "Preview"}
                    </span>
                    <h4 className="font-serif text-4xl md:text-6xl text-text-dark leading-tight px-8 py-12 bg-white border border-soft-border shadow-md rounded-2xl">
                      {currentSlide.cardText}
                    </h4>
                    <p className="text-text-muted mt-8 text-base uppercase tracking-widest">Earth Day 2026 Project Preview</p>
                  </div>
                </div>
              ) : !imgError ? (
                <img 
                  src={currentSlide.image} 
                  alt={currentSlide.title}
                  className="w-full h-full object-contain max-h-[85vh]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-white opacity-60">
                  <ImageIcon size={64} className="mb-4" />
                  <p className="font-medium text-2xl">Slide image unavailable</p>
                </div>
              )}

              <div className="absolute inset-y-0 left-0 flex items-center">
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="p-3 m-2 md:m-4 bg-white/10 backdrop-blur text-white rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={32} />
                </button>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center">
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="p-3 m-2 md:m-4 bg-white/10 backdrop-blur text-white rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Next slide"
                >
                  <ChevronRight size={32} />
                </button>
              </div>
              
              <div className="absolute bottom-4 left-0 right-0 text-center z-10 pointer-events-none">
                <p className="text-white/90 text-md max-w-2xl mx-auto px-4 bg-black/30 py-2 rounded-full backdrop-blur">
                  {currentSlide.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
