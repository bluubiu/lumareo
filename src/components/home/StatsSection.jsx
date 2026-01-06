import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { label: "Happy Clients", value: "12k+" },
    { label: "Products Sold", value: "35k+" },
    { label: "Expert Awards", value: "15" },
    { label: "Years of Purity", value: "8" },
];

const StatsSection = () => {
    return (
        <section className="py-20 bg-lumareo-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <h3 className="text-4xl md:text-5xl font-serif mb-2">{stat.value}</h3>
                            <p className="text-white/60 uppercase tracking-widest text-xs">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
