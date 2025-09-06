import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState({ 0: false, 1: false });
  
  const carouselImages = [
    {
      src: '/houses.jpg',
      alt: 'Modern luxury real estate with city skyline'
    },
    {
      src: '/building.jpg', 
      alt: 'Premium office building architecture'
    }
  ];

  useEffect(() => {
    // Preload all carousel images
    carouselImages.forEach((image, index) => {
      const img = new Image();
      img.onload = () => {
        setImagesLoaded(prev => ({ ...prev, [index]: true }));
      };
      img.src = image.src;
    });
  }, []);

  useEffect(() => {
    // Auto-advance carousel every 10 seconds
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Carousel Background Images */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            className="absolute inset-0 w-full h-full"
            initial={{ 
              opacity: 0
            }}
            animate={{ 
              opacity: imagesLoaded[currentSlide] ? 1 : 0
            }}
            exit={{ 
              opacity: 0,
              transition: {
                duration: 0.6,
                ease: [0.76, 0, 0.24, 1]
              }
            }}
            transition={{ 
              duration: 0.7,
              ease: [0.76, 0, 0.24, 1],
              opacity: { 
                duration: 0.7,
                ease: [0.76, 0, 0.24, 1]
              }
            }}
          >
            <img
              src={carouselImages[currentSlide].src}
              alt={carouselImages[currentSlide].alt}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Gradient Overlay with Dark Mode Support */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/50 to-black/70 dark:from-black/40 dark:via-black/60 dark:to-black/80" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-400/30 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, -20, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Hero Content */}
      <div className="relative container text-center text-white space-y-8 z-10">
        <motion.h1 
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          <span className="block">Invest and Trade in</span>
          <span className="block bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">
            Real Estate with Cryptocurrency
          </span>
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto text-gray-200 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8,
            delay: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          Own fractional shares of premium properties through NFTs. 
          Start investing with as little as <span className="text-primary-300 font-semibold">$10</span>.
        </motion.p>
        
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8,
            delay: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          <motion.button
            className="btn text-lg px-8 py-3 bg-primary-600 hover:bg-primary-700 transform hover:scale-105 transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Investing Now
          </motion.button>
          
          <motion.button
            className="btn-outline text-lg px-8 py-3 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border-white/20 hover:border-white/30 focus:ring-white/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Properties
          </motion.button>
        </motion.div>
        
        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8,
            delay: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          {[
            { label: 'Total Invested', value: '$2.4M+' },
            { label: 'Properties', value: '150+' },
            { label: 'Investors', value: '3.2K+' },
            { label: 'Avg. ROI', value: '7.2%' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.5,
                delay: 1.4 + index * 0.1
              }}
            >
              <div className="text-2xl md:text-3xl font-bold text-primary-300">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-300 mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Carousel Navigation Controls */}
      <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none z-20">
        {/* Previous Arrow */}
        <motion.button
          className="pointer-events-auto p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 opacity-70 hover:opacity-100"
          onClick={prevSlide}
          whileHover={{ 
            scale: 1.1,
            backgroundColor: "rgba(255, 255, 255, 0.35)"
          }}
          whileTap={{ 
            scale: 0.9,
            transition: { duration: 0.1 }
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25
          }}
          aria-label="Previous image"
        >
          <FiChevronLeft size={24} />
        </motion.button>

        {/* Next Arrow */}
        <motion.button
          className="pointer-events-auto p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all duration-300 opacity-70 hover:opacity-100"
          onClick={nextSlide}
          whileHover={{ 
            scale: 1.1,
            backgroundColor: "rgba(255, 255, 255, 0.35)"
          }}
          whileTap={{ 
            scale: 0.9,
            transition: { duration: 0.1 }
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25
          }}
          aria-label="Next image"
        >
          <FiChevronRight size={24} />
        </motion.button>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {carouselImages.map((_, index) => (
          <motion.button
            key={index}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index 
                ? 'bg-white' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            onClick={() => goToSlide(index)}
            animate={{
              scale: currentSlide === index ? 1.2 : 1,
              opacity: currentSlide === index ? 1 : 0.7
            }}
            whileHover={{ 
              scale: currentSlide === index ? 1.3 : 1.1,
              opacity: 1
            }}
            whileTap={{ 
              scale: 0.85,
              transition: { duration: 0.1 }
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.3
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
};

export default HeroSection;
