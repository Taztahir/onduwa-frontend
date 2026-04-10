import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set the top scroll behavior
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className="fixed bottom-8 right-8 z-50 p-4 bg-[#fc4c00] text-white rounded-full shadow-2xl hover:bg-[#1a1a1b] transition-colors focus:outline-none focus:ring-2 focus:ring-[#fc4c00] focus:ring-offset-2"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <ArrowUp className="h-6 w-6" strokeWidth={3} />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
