import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart, toggleWishlist, wishlist } = useShop();
    const isWishlisted = wishlist.some(item => item.id === product.id);

    return (
        <div className="group relative">
            <Link to={`/product/${product.id}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Badges */}
                    {product.isNew && (
                        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-wider font-medium">
                            New
                        </span>
                    )}

                    <button
                        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
                        className={`absolute top-4 right-4 p-2 rounded-full z-10 transition-colors ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-700 hover:bg-white'}`}
                    >
                        <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                    </button>

                    {/* Quick Add Button (Still keeps quick add functionality) */}
                    <button
                        onClick={(e) => { e.preventDefault(); addToCart(product); }}
                        className="absolute bottom-0 left-0 right-0 bg-white/95 text-lumareo-black py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium text-sm flex items-center justify-center gap-2 hover:bg-lumareo-black hover:text-white uppercase tracking-widest z-10"
                    >
                        Try / Add
                    </button>
                </div>
            </Link>

            <div className="text-center">
                <h3 className="text-lg font-serif mb-1">
                    <Link to={`/product/${product.id}`} className="hover:text-gray-600 transition-colors">
                        {product.name}
                    </Link>
                </h3>
                <p className="text-sm font-medium text-gray-500">${product.price.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default ProductCard;
