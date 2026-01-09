import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/images/Hero.jpg';

const Hero = () => {
    return (
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-[#F5F5F0]">
            {/* Background Image with Parallax-like fix position or just absolute */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/20 z-10" />
                <img
                    src={heroBg}
                    alt="Luxury Beauty"
                    className="w-full h-full object-cover object-center"
                />
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto text-white">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="block text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-light"
                >
                    Redefining Radiance
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-7xl lg:text-9xl font-serif font-medium mb-8 leading-tight"
                >
                    Timeless Beauty <br /> for Modern You
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg md:text-xl font-light text-white/90 mb-10 max-w-2xl mx-auto"
                >
                    Discover a curated collection of premium skincare and makeup essentials designed to unveil your natural glow.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <a href="#new-arrivals" className="inline-block bg-[#FFDAB3] text-black px-10 py-4 uppercase tracking-widest font-medium text-sm hover:bg-lumareo-black hover:text-white transition duration-500 rounded-sm shadow-lg shadow-[#FFDAB3]/30">
                        Explore Collection
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/70"
            >
                <div className="w-[1px] h-12 bg-white/50 animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            </motion.div>
        </section>
    );
};

export default Hero;
