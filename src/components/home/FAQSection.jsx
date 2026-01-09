import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "Are your products cruelty-free?",
        answer: "Yes, absolutely. We never test on animals and are certified cruelty-free by Leaping Bunny."
    },
    {
        question: "Do you ship internationally?",
        answer: "We currently ship to over 50 countries worldwide. Shipping times and costs vary by location."
    },
    {
        question: "What is your return policy?",
        answer: "We offer a 30-day money-back guarantee on all our products. If you're not satisfied, simply return it for a full refund."
    },
    {
        question: "Are the ingredients natural?",
        answer: "We prioritize natural, organic ingredients whenever possible, ensuring both efficacy and safety."
    }
];

const FAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif text-lumareo-black">Common Questions</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-sm overflow-hidden shadow-sm">
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className={`w-full flex justify-between items-center p-6 text-left focus:outline-none transition-colors ${activeIndex === index ? 'bg-[#FFDAB3]/10' : 'hover:bg-gray-50'}`}
                            >
                                <span className="font-medium text-lg text-gray-900">{faq.question}</span>
                                <div className={`transition-colors ${activeIndex === index ? 'text-[#FFDAB3]' : 'text-gray-400'}`}>
                                    {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 mt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
