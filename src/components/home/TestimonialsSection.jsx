import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import avatarImg from '../../assets/images/hero.png';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Fashion Editor",
        quote: "Lumareo has completely transformed my skincare routine. The texture and scent are simply divine.",
        image: avatarImg
    },
    {
        name: "Emily Clark",
        role: "Makeup Artist",
        quote: "As a professional, I only use products that deliver real results. This is a staple in my kit now.",
        image: avatarImg
    },
    {
        name: "Jessica Lee",
        role: "Verified Buyer",
        quote: "The packaging is luxurious, but what's inside is pure magic. My skin has never looked more radiant.",
        image: avatarImg
    }
];

const TestimonialsSection = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-lumareo-black/60 uppercase tracking-[0.2em] text-xs font-bold">Testimonials</span>
                    <h2 className="text-4xl font-serif text-lumareo-black mt-3">Loved by Thousands</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-gray-50 p-10 rounded-sm text-center relative hover:shadow-lg transition-shadow duration-300"
                        >
                            <div className="flex justify-center mb-6 text-[#FFDAB3] gap-1">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-700 italic mb-8 relative z-10">"{t.quote}"</p>

                            <div className="flex flex-col items-center">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="w-16 h-16 rounded-full object-cover mb-3 ring-4 ring-[#FFDAB3]/50"
                                />
                                <h4 className="font-serif text-lg">{t.name}</h4>
                                <span className="text-xs text-gray-500 uppercase tracking-widest">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
