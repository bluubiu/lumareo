import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactSection = () => {
    return (
        <section className="py-24 bg-gradient-to-br from-white via-[#fff5eb] to-[#FFDAB3]/20 relative overflow-hidden">
            {/* Animated Background Blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#FFDAB3]/30 blur-[100px] pointer-events-none"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, -50, 0],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-pink-100/40 blur-[80px] pointer-events-none"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-serif text-lumareo-black mb-6"
                        >
                            Let's Start a Conversation
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-gray-600 mb-10 font-light"
                        >
                            Have questions about our products or need personalized skincare advice? We're here to help you uncover your radiance.
                        </motion.p>

                        <div className="space-y-6">
                            <motion.div
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-4 text-gray-700 p-4 rounded-xl hover:bg-white/60 hover:shadow-sm transition-all cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-full bg-[#FFDAB3] flex items-center justify-center text-lumareo-black">
                                    <Mail size={20} />
                                </div>
                                <span className="font-medium">hello@lumareo.com</span>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-4 text-gray-700 p-4 rounded-xl hover:bg-white/60 hover:shadow-sm transition-all cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-full bg-[#FFDAB3] flex items-center justify-center text-lumareo-black">
                                    <Phone size={20} />
                                </div>
                                <span className="font-medium">+1 (555) 123-4567</span>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-4 text-gray-700 p-4 rounded-xl hover:bg-white/60 hover:shadow-sm transition-all cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-full bg-[#FFDAB3] flex items-center justify-center text-lumareo-black">
                                    <MapPin size={20} />
                                </div>
                                <span className="font-medium">123 Radiance Ave, Beverly Hills, CA</span>
                            </motion.div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-[#FFDAB3]/20 border border-gray-100"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Name</label>
                                    <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] focus:bg-white transition-all" placeholder="Jane Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                                    <input type="email" className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] focus:bg-white transition-all" placeholder="jane@example.com" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Subject</label>
                                <select className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] focus:bg-white transition-all">
                                    <option>General Inquiry</option>
                                    <option>Order Support</option>
                                    <option>Product Consultation</option>
                                    <option>Wholesale</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
                                <textarea className="w-full h-32 bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] focus:bg-white transition-all resize-none" placeholder="How can we help you glowing?"></textarea>
                            </div>

                            <button type="button" className="w-full bg-lumareo-black text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 group">
                                Send Message
                                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;
