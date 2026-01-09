import React from 'react';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    const { addToCart, toggleWishlist, wishlist } = useShop();
    const isWishlisted = wishlist.some(item => item.id === product.id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
        >
            <Link to={`/product/${product.id}`} className="block">
                {/* Image Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badges */}
                    {product.isNew && (
                        <span className="absolute top-6 left-6 bg-[#FFDAB3] px-3 py-1.5 text-xs uppercase tracking-wider font-bold text-lumareo-black rounded-full shadow-md">
                            New
                        </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
                        className={`absolute top-6 right-6 p-2.5 rounded-full z-10 transition-all duration-300 ${isWishlisted
                            ? 'bg-red-500 text-white scale-110'
                            : 'bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-white hover:scale-110'
                            }`}
                    >
                        <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={2} />
                    </button>
                </div>
            </Link>

            {/* Content */}
            <div className="p-6">
                <Link to={`/product/${product.id}`}>
                    <div className="mb-4">
                        <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">{product.category}</p>
                        <h3 className="text-lg font-serif font-semibold text-gray-900 mb-2 line-clamp-2">
                            {product.name}
                        </h3>
                        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                    </div>
                </Link>

                {/* Price and Actions */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <Link to={`/product/${product.id}`} className="text-xs text-gray-500 hover:text-lumareo-black transition-colors flex items-center gap-1 group/link">
                            Buy now
                            <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                        <button
                            onClick={(e) => { e.preventDefault(); addToCart(product); }}
                            className="p-2.5 bg-lumareo-black text-white rounded-full hover:bg-[#FFDAB3] hover:text-lumareo-black transition-all duration-300 hover:scale-110 shadow-md"
                            title="Add to cart"
                        >
                            <ShoppingBag size={18} strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
