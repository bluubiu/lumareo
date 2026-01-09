import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-lumareo-beige pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link to="/" className="font-serif text-2xl font-semibold mb-6 block">LUMAREO</Link>
                        <p className="text-gray-600 font-light mb-6">
                            Elevating beauty through nature and science.
                        </p>
                        <div className="flex space-x-4 text-gray-600">
                            <Instagram size={20} className="hover:text-[#FFDAB3] cursor-pointer transition-colors" />
                            <Facebook size={20} className="hover:text-[#FFDAB3] cursor-pointer transition-colors" />
                            <Twitter size={20} className="hover:text-[#FFDAB3] cursor-pointer transition-colors" />
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-serif text-lg mb-6">Shop</h4>
                        <ul className="space-y-3 font-light text-gray-600">
                            <li><Link to="/category/skincare" className="hover:text-black hover:underline">Skincare</Link></li>
                            <li><Link to="/category/makeup" className="hover:text-black hover:underline">Makeup</Link></li>
                            <li><Link to="/category/sets" className="hover:text-black hover:underline">Sets</Link></li>
                            <li><Link to="/category/new" className="hover:text-black hover:underline">New Arrivals</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg mb-6">About</h4>
                        <ul className="space-y-3 font-light text-gray-600">
                            <li><Link to="/about" className="hover:text-black hover:underline">Our Story</Link></li>
                            <li><Link to="/sustainability" className="hover:text-black hover:underline">Sustainability</Link></li>
                            <li><Link to="/careers" className="hover:text-black hover:underline">Careers</Link></li>
                            <li><Link to="/#contact" className="hover:text-black hover:underline">Contact Us</Link></li>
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
                            <button className="text-lumareo-black font-medium hover:text-[#FFDAB3] transition-colors">JOIN</button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-light">
                    <p>&copy; 2024 Lumareo Beauty. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-black">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-black">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
