import React from 'react';
import { Instagram, Facebook, Twitter, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-lumareo-beige pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h3 className="font-serif text-2xl font-semibold mb-6">LUMAREO</h3>
                        <p className="text-gray-600 font-light mb-6">
                            Elevating beauty through nature and science.
                        </p>
                        <div className="flex space-x-4 text-gray-600">
                            <Instagram size={20} className="hover:text-black cursor-pointer" />
                            <Facebook size={20} className="hover:text-black cursor-pointer" />
                            <Twitter size={20} className="hover:text-black cursor-pointer" />
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-serif text-lg mb-6">Shop</h4>
                        <ul className="space-y-3 font-light text-gray-600">
                            <li><a href="#" className="hover:text-black hover:underline">Skincare</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Makeup</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Sets</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">New Arrivals</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg mb-6">About</h4>
                        <ul className="space-y-3 font-light text-gray-600">
                            <li><a href="#" className="hover:text-black hover:underline">Our Story</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Sustainability</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Careers</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-lg mb-6">Stay Connected</h4>
                        <p className="text-gray-600 font-light mb-4">Subscribe for exclusive offers and beauty tips.</p>
                        <div className="flex border-b border-gray-300 pb-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-transparent w-full outline-none placeholder-gray-400 font-light"
                            />
                            <button className="text-lumareo-black font-medium hover:text-gray-600">JOIN</button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-light">
                    <p>&copy; 2024 Lumareo Beauty. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-black">Privacy Policy</a>
                        <a href="#" className="hover:text-black">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
