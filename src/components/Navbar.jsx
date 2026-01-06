import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, LogOut, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth, ADMIN_EMAILS } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartItems, wishlist, searchQuery, setSearchQuery } = useShop();
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="font-serif text-2xl font-semibold tracking-wider text-lumareo-black">
                            LUMAREO
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8">
                        <Link to="/category/skincare" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">SKINCARE</Link>
                        <Link to="/category/makeup" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">MAKEUP</Link>
                        <Link to="/category/sets" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">SETS</Link>
                        <Link to="/category/accessories" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">ACCESSORIES</Link>
                        {currentUser && ADMIN_EMAILS.includes(currentUser.email) && (
                            <Link to="/admin" className="text-sm font-bold text-red-600 hover:text-red-800 transition-colors">
                                ADMIN
                            </Link>
                        )}
                    </div>

                    {/* Icons / Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-6">

                        {/* Search Bar */}
                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-3 pr-8 py-1 text-sm border-b border-gray-300 focus:border-black outline-none bg-transparent w-24 focus:w-48 transition-all duration-300 placeholder-gray-400"
                            />
                            <Search size={18} strokeWidth={1.5} className="absolute right-0 top-1.5 text-gray-500 pointer-events-none" />
                        </div>

                        {!currentUser ? (
                            <>
                                <Link to="/login" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">
                                    LOGIN
                                </Link>
                                <Link to="/register" className="text-sm font-medium px-4 py-2 bg-lumareo-black text-white rounded-sm hover:bg-gray-800 transition-colors">
                                    REGISTER
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/wishlist" className="relative text-gray-900 hover:text-gray-600 transition-colors group">
                                    <Heart size={20} strokeWidth={1.5} />
                                    {wishlist.length > 0 && (
                                        <span className="absolute -top-1.5 -right-1.5 bg-red-400 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce-short">
                                            {wishlist.length}
                                        </span>
                                    )}
                                </Link>

                                <Link to="/cart" className="relative text-gray-900 hover:text-gray-600 transition-colors group">
                                    <ShoppingBag size={20} strokeWidth={1.5} />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1.5 -right-1.5 bg-lumareo-black text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce-short">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>

                                <button onClick={handleLogout} className="text-gray-900 hover:text-gray-600 transition-colors" title="Logout">
                                    <LogOut size={20} strokeWidth={1.5} />
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-900 hover:text-gray-600 focus:outline-none p-2"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {!currentUser ? (
                            <div className="flex flex-col space-y-2 px-3 mb-4">
                                <Link to="/login" className="text-center w-full py-2 border border-gray-300 rounded-sm text-sm font-medium">LOGIN</Link>
                                <Link to="/register" className="text-center w-full py-2 bg-lumareo-black text-white rounded-sm text-sm font-medium">REGISTER</Link>
                            </div>
                        ) : (
                            <div className="flex justify-between items-center px-3 mb-4">
                                <span className="text-xs font-bold text-gray-500">{currentUser.email}</span>
                                <button onClick={handleLogout} className="text-xs text-red-500 font-medium">LOG OUT</button>
                            </div>
                        )}

                        <div className="px-3 py-2">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-sm text-sm outline-none focus:border-black"
                            />
                        </div>
                        <Link to="/category/skincare" className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">SKINCARE</Link>
                        <Link to="/category/makeup" className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">MAKEUP</Link>
                        <Link to="/category/sets" className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">SETS</Link>
                        {currentUser && ADMIN_EMAILS.includes(currentUser.email) && (
                            <Link to="/admin" className="block px-3 py-2 text-base font-bold text-red-600 hover:bg-red-50">Admin Dashboard</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
