import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Truck, ShieldCheck, HeartHandshake } from 'lucide-react';

const features = [
    {
        icon: <Leaf size={28} />,
        title: "Clean & Organic",
        description: "Source from sustainable farms with 100% organic ingredients."
    },
    {
        icon: <ShieldCheck size={28} />,
        title: "Dermatologist Tested",
        description: "Clinically proven safe for sensitive skin types."
    },
    {
        icon: <Truck size={28} />,
        title: "Fast Delivery",
        description: "Free express shipping on all orders over $100."
    },
    {
        icon: <HeartHandshake size={28} />,
        title: "Ethical Sourcing",
        description: "Fair trade practices supporting local communities."
    }
];

const FeaturesSection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-lumareo-black/60 uppercase tracking-[0.2em] text-xs font-bold">Why Choose Us</span>
                    <h2 className="text-4xl font-serif text-lumareo-black mt-3">The Lumareo Standard</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-50 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300 group"
                        >
                            <div className="bg-white w-14 h-14 flex items-center justify-center rounded-full mb-6 shadow-sm group-hover:bg-[#FFDAB3] group-hover:text-lumareo-black transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-serif mb-3">{feature.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
