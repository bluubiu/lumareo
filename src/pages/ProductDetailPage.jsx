import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingBag, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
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

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found.</div>;

    const isWishlisted = wishlist.some(item => item.id === product.id);

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <a href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-black mb-8">
                    <ArrowLeft size={16} className="mr-1" /> Back to Shop
                </a>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Section */}
                    <div className="bg-gray-50 aspect-[4/5] overflow-hidden rounded-sm relative">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                        {product.isNew && (
                            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-wider font-medium">
                                New
                            </span>
                        )}
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col justify-center">
                        <span className="text-gray-500 uppercase tracking-widest text-sm mb-2">{product.category}</span>
                        <h1 className="text-4xl font-serif text-lumareo-black mb-4">{product.name}</h1>
                        <p className="text-2xl font-light text-gray-900 mb-6">${product.price.toFixed(2)}</p>

                        <p className="text-gray-600 leading-relaxed mb-8 font-light">
                            {product.description}
                        </p>

                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-lumareo-black text-white py-4 font-medium uppercase tracking-widest hover:bg-gray-800 transition flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={18} /> Add to Cart
                            </button>
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`p-4 border border-gray-200 rounded-sm transition ${isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'hover:bg-gray-50'}`}
                            >
                                <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                            </button>
                        </div>

                        {/* Assurance Badges */}
                        <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                            <div className="flex items-start gap-3">
                                <Truck size={20} className="text-gray-400 mt-1" />
                                <div>
                                    <h4 className="text-sm font-medium">Free Shipping</h4>
                                    <p className="text-xs text-gray-500 mt-1">On all orders over $100</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <ShieldCheck size={20} className="text-gray-400 mt-1" />
                                <div>
                                    <h4 className="text-sm font-medium">Authentic Quality</h4>
                                    <p className="text-xs text-gray-500 mt-1">Ethically sourced ingredients</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetailPage;
