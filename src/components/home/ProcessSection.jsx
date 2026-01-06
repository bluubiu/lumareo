import React from 'react';
import { motion } from 'framer-motion';
import processImg from '../../assets/images/skincare.png';

const steps = [
    { number: "01", title: "Discovery", desc: "We explore rare botanicals from around the globe." },
    { number: "02", title: "Formulation", desc: "Crafting potent blends in our Paris laboratories." },
    { number: "03", title: "Testing", desc: "Rigorous clinical trials to ensure safety and efficacy." },
    { number: "04", title: "Delivery", desc: "Sustainably packaged and sent directly to your door." }
];

const ProcessSection = () => {
    return (
        <section className="py-24 bg-lumareo-beige">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-lumareo-black/60 uppercase tracking-[0.2em] text-xs font-bold">How It Works</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-lumareo-black mt-3 mb-6">Science Meets Nature</h2>
                        <p className="text-gray-600 leading-relaxed text-lg mb-8">
                            Every product begins with a question: how can we bottle the essence of nature? Our process is a meticulous journey from earth to bottle, ensuring that every drop serves a purpose for your skin.
                        </p>
                        <img
                            src={processImg}
                            alt="Laboratory"
                            className="w-full rounded-sm shadow-xl"
                        />
                    </div>

                    <div className="space-y-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="flex gap-6 border-b border-gray-300 pb-8 last:border-0"
                            >
                                <span className="text-4xl font-serif text-gray-300">{step.number}</span>
                                <div>
                                    <h3 className="text-xl font-serif mb-2">{step.title}</h3>
                                    <p className="text-gray-600 text-sm">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
