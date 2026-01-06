import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
    const { wishlist, toggleWishlist, addToCart } = useShop();

    if (wishlist.length === 0) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar />
                <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                    <Heart size={48} className="text-gray-200 mb-4" />
                    <h2 className="text-3xl font-serif mb-4">Your Wishlist is Empty</h2>
                    <p className="text-gray-500 mb-8">Save items you love to revisit later.</p>
                    <Link to="/" className="bg-lumareo-black text-white px-8 py-3 uppercase tracking-widest hover:bg-gray-800 transition">
                        Discover Beauty
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-serif mb-12 text-center sm:text-left">Your Wishlist ({wishlist.length})</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {wishlist.map((product) => (
                        <div key={product.id} className="group relative">
                            <Link to={`/product/${product.id}`} className="block">
                                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <button
                                        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
                                        className="absolute top-4 right-4 p-2 rounded-full z-10 bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white transition-colors"
                                        title="Remove from Wishlist"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                    <button
                                        onClick={(e) => { e.preventDefault(); addToCart(product); }}
                                        className="absolute bottom-0 left-0 right-0 bg-white/95 text-lumareo-black py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium text-sm flex items-center justify-center gap-2 hover:bg-lumareo-black hover:text-white uppercase tracking-widest z-10"
                                    >
                                        Add to Bag
                                    </button>
                                </div>
                            </Link>

                            <div className="text-center">
                                <h3 className="text-lg font-serif mb-1">{product.name}</h3>
                                <p className="text-sm font-medium text-gray-500">${product.price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default WishlistPage;
