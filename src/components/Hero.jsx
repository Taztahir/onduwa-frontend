import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import BakeryImage from '../assets/Bakery.jpg'
import BakeryBackground from '../assets/BakeryBackground.jpg'
import DrinkImage from '../assets/Drinks.jpg'
import DrinkBackground from '../assets/DrinksBackground.jpg'

// Fallback Slide Data (used if backend is offline)
const MOCK_SLIDES = [
  {
    id: 1,
    bgColor: "#fc4c00",
    textColor: "text-white",
    bgPattern: "radial-gradient(#1a1a1b 1px, transparent 1px)",
    titleLine1: "Premium",
    titleLine2: "fresh",
    titleLine3: "groceries",
    btnBg: "bg-[#1a1a1b]",
    btnText: "text-white",
    btnHoverBg: "hover:bg-white",
    btnHoverText: "hover:text-[#1a1a1b]",
    badgeText: "100%\nFresh",
    badgeColor: "text-[#fc4c00]",
    badgeBg: "bg-white",
    mainImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    bgImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 2,
    bgColor: "#1a1a1b",
    textColor: "text-[#ffffff]",
    bgPattern: "radial-gradient(#fc4c00 1px, transparent 1px)",
    titleLine1: "Ice cold",
    titleLine2: "refreshing",
    titleLine3: "beverages",
    btnBg: "bg-[#fc4c00]",
    btnText: "text-white",
    btnHoverBg: "hover:bg-white",
    btnHoverText: "hover:text-[#fc4c00]",
    badgeText: "Drinks\n",
    badgeColor: "text-[#1a1a1b]",
    badgeBg: "bg-[#fc4c00]",
    mainImage: DrinkImage,
    bgImage: DrinkBackground,
  },
  {
    id: 3,
    bgColor: "#f9943b",
    textColor: "text-[#1a1a1b]",
    bgPattern: "radial-gradient(#fc4c00 1px, transparent 1px)",
    titleLine1: "Wholesome",
    titleLine2: "bakery",
    titleLine3: "delights",
    btnBg: "bg-[#fc4c00]",
    btnText: "text-white",
    btnHoverBg: "hover:bg-[#1a1a1b]",
    btnHoverText: "hover:text-white",
    badgeText: "Oven\nHot",
    badgeColor: "text-white",
    badgeBg: "bg-[#1a1a1b]",
    mainImage: BakeryImage,
    bgImage: BakeryBackground,
  }
];

const Hero = () => {
  const [slides, setSlides] = useState(MOCK_SLIDES);
  const [promos, setPromos] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      try {
        // Fetch Slides
        const slidesRes = await fetch(`${apiUrl}/api/slides/`);
        if (slidesRes.ok) {
          const slidesData = await slidesRes.json();
          if (slidesData.length > 0) setSlides(slidesData);
        }

        // Fetch Promos
        const promosRes = await fetch(`${apiUrl}/api/promos/`);
        if (promosRes.ok) {
          const promosData = await promosRes.json();
          setPromos(promosData);
        }
      } catch (err) {
        console.warn("Hero CMS fetch failed, using fallback.", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const prefersReducedMotion = useReducedMotion();

  // Auto-play interval
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  // "Crazy" Animation Variants
  // Split background sliding
  const bgVariants = {
    initial: { scale: 1.2, filter: 'blur(10px)', opacity: 0 },
    animate: { scale: 1, filter: 'blur(0px)', opacity: 0.2, transition: { duration: 1.5, ease: "easeOut" } },
    exit: { scale: 1.1, filter: 'blur(5px)', opacity: 0, transition: { duration: 0.8 } }
  };

  // Text Spring physics
  const textVariants = {
    initial: { y: 150, opacity: 0, rotateX: 90 },
    animate: (i) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        delay: i * 0.15
      }
    }),
    exit: { y: -100, opacity: 0, transition: { duration: 0.4 } }
  };

  // Spinning badge
  const badgeVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
      scale: 1,
      rotate: 12,
      transition: { type: "spring", bounce: 0.6, duration: 1, delay: 0.8 }
    },
    exit: { scale: 0, rotate: 90, transition: { duration: 0.3 } }
  };

  // Flying Image entering from sharp angle
  const imageVariants = {
    initial: { x: 300, y: 100, opacity: 0, rotate: 45 },
    animate: {
      x: 0,
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { type: "spring", damping: 14, stiffness: 60, delay: 0.3 }
    },
    exit: { x: 300, y: -200, opacity: 0, rotate: -20, transition: { duration: 0.5 } }
  };

  const current = slides[currentSlide];

  if (!current) return null;

  return (
    <section className="w-full bg-[#fafafa]">

      {/* Main Full-Width Slider Banner */}
      <div className="relative w-full h-[500px] md:h-[650px] overflow-hidden group">

        <AnimatePresence initial={false}>
          {/* Background Layer with Image & Color overlay */}
          <motion.div
            key={`bg-${current.id}`}
            className="absolute inset-0"
            style={{ backgroundColor: current.bg_color || current.bgColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Dynamic background image with Ken Burns + tint */}
            <motion.img
              src={current.bg_image_url || current.bgImage}
              alt="Background"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
              variants={prefersReducedMotion ? {} : bgVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            />
            {/* Decorative Pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: current.bg_pattern || current.bgPattern, backgroundSize: '24px 24px' }} />
          </motion.div>
        </AnimatePresence>

        {/* Content Layer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative z-10 flex items-center">

          <div className={`w-full md:w-[55%] ${current.text_color_class || current.textColor} z-20`}>
            {/* The Text Block with Staggered Spring reveals */}
            <AnimatePresence mode="wait">
              <div key={`text-${current.id}`} className="perspective-1000">
                <div className="overflow-hidden pb-2">
                  <motion.h1
                    custom={1} variants={prefersReducedMotion ? {} : textVariants} initial="initial" animate="animate" exit="exit"
                    className="text-5xl md:text-7xl lg:text-8xl font-black font-sans tracking-tight leading-[0.9] uppercase"
                  >
                    {current.title_line1 || current.titleLine1}
                  </motion.h1>
                </div>
                <div className="overflow-hidden pb-2">
                  <motion.h1
                    custom={2} variants={prefersReducedMotion ? {} : textVariants} initial="initial" animate="animate" exit="exit"
                    className="text-5xl md:text-7xl lg:text-8xl font-black font-sans tracking-tight leading-[0.9] uppercase"
                  >
                    {current.title_line2 || current.titleLine2}
                  </motion.h1>
                </div>
                <div className="overflow-hidden pb-6">
                  <motion.h1
                    custom={3} variants={prefersReducedMotion ? {} : textVariants} initial="initial" animate="animate" exit="exit"
                    className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif italic tracking-tight leading-[0.9] opacity-90"
                  >
                    {current.title_line3 || current.titleLine3}
                  </motion.h1>
                </div>

                <motion.div
                  custom={4} variants={prefersReducedMotion ? {} : textVariants} initial="initial" animate="animate" exit="exit"
                >
                  <a
                    href="#shop"
                    className={`inline-flex items-center gap-4 ${current.btn_bg || current.btnBg || 'bg-[#fc4c00]'} ${current.btn_text || current.btnText || 'text-white'} px-10 py-4 mt-4 text-sm font-black tracking-widest uppercase ${current.btn_hover_bg || current.btnHoverBg || 'hover:bg-[#1a1a1b]'} ${current.btn_hover_text || current.btnHoverText || 'hover:text-white'} transition-colors outline-none shadow-2xl group/btn overflow-hidden relative`}
                  >
                    <span className="relative z-10">Discover now</span>
                    <ArrowRight className="h-5 w-5 relative z-10 group-hover/btn:translate-x-2 transition-transform" />
                    {/* Button interior sweep effect */}
                    <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 scale-0 group-hover/btn:scale-150 rounded-full transition-all duration-700 ease-out" />
                  </a>
                </motion.div>
              </div>
            </AnimatePresence>
          </div>

          <div className="hidden md:flex w-[45%] justify-end items-center relative h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${current.id}`}
                variants={prefersReducedMotion ? {} : imageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="relative z-10"
              >
                {/* Main visually striking circular product image */}
                <div className="relative w-[400px] h-[400px] lg:w-[480px] lg:h-[480px] rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-[12px] border-white border-opacity-10 backdrop-blur-sm">
                  <img
                    src={current.main_image_url || current.mainImage}
                    alt="Featured Product"
                    className="w-full h-full object-cover"
                  />
                  {/* Internal rotating highlight */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-4 border border-dashed border-white/30 rounded-full pointer-events-none"
                  />
                </div>

                {/* Highly animated Floating badge */}
                <motion.div
                  variants={prefersReducedMotion ? {} : badgeVariants}
                  className={`absolute -top-4 -left-8 ${current.badge_bg_color || current.badgeBg || 'bg-white'} ${current.badge_text_color || current.badgeColor || 'text-[#fc4c00]'} rounded-full w-32 h-32 flex items-center justify-center font-black text-center text-lg leading-tight uppercase tracking-wider shadow-2xl border-4 border-white/20`}
                >
                  {(current.badge_text || current.badgeText || "").split('\n').map((line, i) => <span key={i} className="block">{line}</span>)}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Carousel Progress Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 shadow-sm ${currentSlide === idx ? 'bg-white scale-150' : 'bg-white/40 hover:bg-white/60'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Carousel Arrows */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white border-2 border-white/20 text-white hover:text-[#1a1a1b] rounded flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm z-30" aria-label="Previous Slide">
          <ChevronLeft className="h-8 w-8" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white border-2 border-white/20 text-white hover:text-[#1a1a1b] rounded flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm z-30" aria-label="Next Slide">
          <ChevronRight className="h-8 w-8" />
        </button>

      </div>

      {/* Information Ribbon beneath hero */}
      <div className="w-full bg-[#1a1a1b] text-white py-4 border-b-4 border-[#fc4c00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-bold uppercase tracking-widest flex items-center gap-6 justify-center md:justify-start">
          <span className="flex items-center gap-2"><span className="text-[#fc4c00]">★</span> Over 5,000+ Products</span>
          <span className="opacity-40 hidden sm:block">|</span>
          <span className="hidden sm:flex items-center gap-2"><span className="text-[#fc4c00]">★</span> Express Delivery in 60 Mins</span>
          <span className="opacity-40 hidden md:block">|</span>
          <span className="hidden md:flex items-center gap-2"><span className="text-[#fc4c00]">★</span> 100% Secure Shopping</span>
        </div>
      </div>

      {/* Dynamic Promo Banners Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {(promos.length > 0 ? promos : [
            { id: 1, title: "Your daily\nessentials !", bg_color: "#1a1a1b", image_url: DrinkImage, button_text: "Shop Now" },
            { id: 2, title: "Fresh farm\nproduce !", bg_color: "#fc4c00", image_url: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400", button_text: "Shop Now" }
          ]).map((promo, idx) => (
            <article key={promo.id || idx} className="relative rounded-xl overflow-hidden h-48 md:h-64 flex items-center group" style={{ backgroundColor: promo.bg_color }}>
              <div className="z-10 px-8 md:px-12 text-white w-2/3">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 font-serif italic">
                  {promo.title.split('\n').map((line, i) => <React.Fragment key={i}>{line}<br /></React.Fragment>)}
                </h3>
                <a href="#shop" className={`inline-flex items-center gap-2 border-2 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer relative z-20 ${
                  promo.bg_color === '#fc4c00' ? 'bg-[#1a1a1b] border-[#1a1a1b] text-white hover:bg-white hover:text-[#1a1a1b] hover:border-white' : 'bg-transparent border-[#fc4c00] text-[#fc4c00] hover:bg-[#fc4c00] hover:text-white'
                }`}>
                  {promo.button_text} <ArrowRight className="h-3 w-3" />
                </a>
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-1/2">
                <img src={promo.image_url} alt="Promo" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${promo.bg_color}, transparent)` }} />
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Hero;