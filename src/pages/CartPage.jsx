import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
    const { cartItems, setCartItems } = useShop();
    const navigate = useNavigate();
    const [selectedItems, setSelectedItems] = useState(cartItems.map(item => item.id));

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
        setSelectedItems(prev => prev.filter(itemId => itemId !== id));
    };

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity < 1) return;
        setCartItems(prev => prev.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
        ));
    };

    const toggleSelectItem = (id) => {
        setSelectedItems(prev =>
            prev.includes(id)
                ? prev.filter(itemId => itemId !== id)
                : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedItems.length === cartItems.length) {
            setSelectedItems([]);
        } else {
            setSelectedItems(cartItems.map(item => item.id));
        }
    };

    const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.id));
    const subtotal = selectedCartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 15;
    const total = subtotal + shipping;

    const handleCheckout = () => {
        if (selectedCartItems.length === 0) {
            alert('Please select at least one item to checkout');
            return;
        }
        navigate('/checkout', { state: { selectedItems: selectedCartItems } });
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
                <Navbar />
                <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                    <div className="mb-8">
                        <ShoppingBag size={80} className="mx-auto text-gray-300 mb-4" />
                    </div>
                    <h2 className="text-3xl font-serif mb-4">Your Bag is Empty</h2>
                    <p className="text-gray-500 mb-8">Looks like you haven't found your perfect match yet.</p>
                    <Link to="/" className="bg-lumareo-black text-white px-8 py-3 rounded-full uppercase tracking-widest hover:bg-gray-800 transition shadow-lg">
                        Start Shopping
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-serif mb-8 text-center sm:text-left">Shopping Bag ({cartItems.length})</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Select All */}
                        <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                            <input
                                type="checkbox"
                                checked={selectedItems.length === cartItems.length}
                                onChange={toggleSelectAll}
                                className="w-5 h-5 text-[#FFDAB3] border-gray-300 rounded focus:ring-[#FFDAB3]"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Select All ({selectedItems.length}/{cartItems.length})
                            </span>
                        </div>

                        {cartItems.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex gap-6">
                                    {/* Checkbox */}
                                    <div className="flex items-start pt-2">
                                        <input
                                            type="checkbox"
                                            checked={selectedItems.includes(item.id)}
                                            onChange={() => toggleSelectItem(item.id)}
                                            className="w-5 h-5 text-[#FFDAB3] border-gray-300 rounded focus:ring-[#FFDAB3]"
                                        />
                                    </div>

                                    {/* Image */}
                                    <div className="w-24 h-32 bg-gray-50 flex-shrink-0 rounded-lg overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                                                    <p className="text-gray-500 text-sm mt-1">{item.category}</p>
                                                </div>
                                                <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-end mt-4">
                                            <div className="flex items-center border-2 border-gray-200 rounded-full overflow-hidden">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-medium"
                                                >
                                                    −
                                                </button>
                                                <span className="px-4 py-2 font-medium text-sm min-w-[50px] text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-medium"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors p-2"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="bg-white rounded-2xl p-8 h-fit shadow-lg border border-gray-100 sticky top-24">
                        <h2 className="text-xl font-serif mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Selected Items</span>
                                <span>{selectedItems.length} items</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            {subtotal > 0 && subtotal < 100 && (
                                <div className="text-xs text-[#FFDAB3] bg-[#FFDAB3]/10 p-3 rounded-lg">
                                    Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                                </div>
                            )}
                        </div>

                        <div className="border-t border-gray-200 pt-4 mb-8">
                            <div className="flex justify-between font-bold text-xl">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Taxes calculated at checkout</p>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={selectedItems.length === 0}
                            className="w-full bg-lumareo-black text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Checkout <ArrowRight size={18} />
                        </button>

                        <Link to="/" className="block text-center text-sm text-gray-600 hover:text-lumareo-black mt-4 transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CartPage;
