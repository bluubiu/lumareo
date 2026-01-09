import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingBag, Truck, ShieldCheck, ArrowLeft, Star, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart, toggleWishlist, wishlist } = useShop();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const docRef = doc(db, "products", id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProduct({ id: docSnap.id, ...docSnap.data() });
                } else {
                    console.log("No such document!");
                }
            } catch (error) {
                console.error("Error fetching product:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-[#FFDAB3] rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading product...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-serif mb-4">Product not found</h2>
                    <button onClick={() => navigate('/')} className="text-[#FFDAB3] hover:text-lumareo-black">
                        Return to shop
                    </button>
                </div>
            </div>
        );
    }

    const isWishlisted = wishlist.some(item => item.id === product.id);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Back Button */}
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate('/')}
                    className="inline-flex items-center text-sm text-gray-600 hover:text-lumareo-black mb-8 transition-colors group"
                >
                    <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Shop
                </motion.button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="sticky top-24">
                            <div className="bg-gradient-to-br from-gray-50 to-white aspect-square overflow-hidden rounded-3xl relative shadow-xl border border-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                                {product.isNew && (
                                    <span className="absolute top-8 left-8 bg-[#FFDAB3] px-4 py-2 text-xs uppercase tracking-wider font-bold text-lumareo-black rounded-full shadow-lg">
                                        New Arrival
                                    </span>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col"
                    >
                        {/* Category & Rating */}
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm uppercase tracking-widest text-gray-400 font-medium">{product.category}</span>
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="text-[#FFDAB3] fill-[#FFDAB3]" />
                                ))}
                                <span className="text-sm text-gray-500 ml-2">(128 reviews)</span>
                            </div>
                        </div>

                        {/* Product Name */}
                        <h1 className="text-4xl lg:text-5xl font-serif text-lumareo-black mb-4 leading-tight">
                            {product.name}
                        </h1>

                        {/* Price */}
                        <div className="flex items-baseline gap-4 mb-6">
                            <span className="text-4xl font-bold text-lumareo-black">${product.price.toFixed(2)}</span>
                            <span className="text-lg text-gray-400 line-through">$99.99</span>
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">Save 20%</span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                            {product.description}
                        </p>

                        {/* Key Benefits */}
                        <div className="bg-gradient-to-br from-[#FFDAB3]/10 to-transparent rounded-2xl p-6 mb-8 border border-[#FFDAB3]/20">
                            <h3 className="text-sm uppercase tracking-widest font-bold text-gray-700 mb-4">Key Benefits</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <Check size={20} className="text-[#FFDAB3] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">100% natural and organic ingredients</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={20} className="text-[#FFDAB3] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Dermatologically tested and approved</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={20} className="text-[#FFDAB3] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Cruelty-free and vegan formula</span>
                                </li>
                            </ul>
                        </div>

                        {/* Quantity Selector */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-3">Quantity</label>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border-2 border-gray-200 rounded-full overflow-hidden">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-6 py-3 hover:bg-gray-100 transition-colors font-medium"
                                    >
                                        −
                                    </button>
                                    <span className="px-6 py-3 font-medium min-w-[60px] text-center">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-6 py-3 hover:bg-gray-100 transition-colors font-medium"
                                    >
                                        +
                                    </button>
                                </div>
                                <span className="text-sm text-gray-500">In stock</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-white border-2 border-lumareo-black text-lumareo-black py-5 px-8 font-bold uppercase tracking-widest hover:bg-gray-50 transition-all rounded-full flex items-center justify-center gap-3 shadow-md"
                            >
                                <ShoppingBag size={20} />
                                Add to Cart
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/checkout', { state: { directBuy: [{ ...product, quantity }] } });
                                }}
                                className="flex-1 bg-lumareo-black text-white py-5 px-8 font-bold uppercase tracking-widest hover:bg-gray-800 transition-all rounded-full flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                            >
                                Buy Now
                            </button>
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`p-5 border-2 rounded-full transition-all shadow-md hover:shadow-lg ${isWishlisted
                                        ? 'bg-red-500 border-red-500 text-white'
                                        : 'border-gray-200 hover:border-[#FFDAB3] hover:bg-[#FFDAB3]/10'
                                    }`}
                            >
                                <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={2} />
                            </button>
                        </div>

                        {/* Assurance Badges */}
                        <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200">
                            <div className="flex items-start gap-3">
                                <div className="p-3 bg-[#FFDAB3]/20 rounded-full">
                                    <Truck size={24} className="text-lumareo-black" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900">Free Shipping</h4>
                                    <p className="text-xs text-gray-500 mt-1">On all orders over $100</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="p-3 bg-[#FFDAB3]/20 rounded-full">
                                    <ShieldCheck size={24} className="text-lumareo-black" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900">Authentic Quality</h4>
                                    <p className="text-xs text-gray-500 mt-1">Ethically sourced ingredients</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetailPage;
