import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CreditCard, Wallet, Building2, Check, MapPin, Phone, Mail, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const CheckoutPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    // Get items from either cart selection or direct buy
    const items = location.state?.selectedItems || location.state?.directBuy || [];

    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirmation
    const [loading, setLoading] = useState(false);

    // Form states
    const [shippingInfo, setShippingInfo] = useState({
        fullName: '',
        email: currentUser?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Indonesia'
    });

    const [paymentMethod, setPaymentMethod] = useState('credit-card');
    const [cardInfo, setCardInfo] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: ''
    });

    // Calculate totals
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 15;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    const handleShippingSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            console.log('Starting order submission...');
            console.log('Current user:', currentUser);

            // Save order to Firebase
            const orderData = {
                userId: currentUser?.uid || 'guest',
                userEmail: shippingInfo.email,
                items: items.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.image
                })),
                shippingInfo,
                paymentMethod,
                subtotal,
                shipping,
                tax,
                total,
                status: 'pending',
                createdAt: serverTimestamp()
            };

            console.log('Order data to be saved:', orderData);

            const docRef = await addDoc(collection(db, 'orders'), orderData);
            console.log('Order saved successfully with ID:', docRef.id);

            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));

            setStep(3);
        } catch (error) {
            console.error('Error processing order:', error);
            alert(`Failed to process order: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                    <h2 className="text-2xl font-serif mb-4">No items to checkout</h2>
                    <button onClick={() => navigate('/')} className="text-[#FFDAB3] hover:text-lumareo-black">
                        Return to shop
                    </button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Progress Steps */}
                <div className="mb-12">
                    <div className="flex items-center justify-center gap-4">
                        {[1, 2, 3].map((s) => (
                            <React.Fragment key={s}>
                                <div className={`flex items-center gap-2 ${step >= s ? 'text-lumareo-black' : 'text-gray-400'}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step > s ? 'bg-[#FFDAB3] text-lumareo-black' :
                                        step === s ? 'bg-lumareo-black text-white' :
                                            'bg-gray-200 text-gray-400'
                                        }`}>
                                        {step > s ? <Check size={20} /> : s}
                                    </div>
                                    <span className="hidden sm:inline font-medium">
                                        {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Confirmation'}
                                    </span>
                                </div>
                                {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-[#FFDAB3]' : 'bg-gray-200'}`} />}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Step 1: Shipping Information */}
                        {step === 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
                            >
                                <h2 className="text-2xl font-serif mb-6">Shipping Information</h2>
                                <form onSubmit={handleShippingSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <User size={16} className="inline mr-2" />
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingInfo.fullName}
                                                onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <Mail size={16} className="inline mr-2" />
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={shippingInfo.email}
                                                onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <Phone size={16} className="inline mr-2" />
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={shippingInfo.phone}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <MapPin size={16} className="inline mr-2" />
                                            Address *
                                        </label>
                                        <textarea
                                            required
                                            rows="3"
                                            value={shippingInfo.address}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none resize-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingInfo.city}
                                                onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingInfo.state}
                                                onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code *</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingInfo.zipCode}
                                                onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-lumareo-black text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg"
                                    >
                                        Continue to Payment
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {/* Step 2: Payment */}
                        {step === 2 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
                            >
                                <h2 className="text-2xl font-serif mb-6">Payment Method</h2>

                                {/* Payment Method Selection */}
                                <div className="grid grid-cols-3 gap-4 mb-8">
                                    {[
                                        { id: 'credit-card', label: 'Credit Card', icon: CreditCard },
                                        { id: 'e-wallet', label: 'E-Wallet', icon: Wallet },
                                        { id: 'bank-transfer', label: 'Bank Transfer', icon: Building2 }
                                    ].map((method) => (
                                        <button
                                            key={method.id}
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setPaymentMethod(method.id);
                                                console.log('Payment method selected:', method.id);
                                            }}
                                            className={`p-4 border-2 rounded-xl transition-all cursor-pointer ${paymentMethod === method.id
                                                ? 'border-[#FFDAB3] bg-[#FFDAB3]/10'
                                                : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <method.icon size={24} className="mx-auto mb-2" />
                                            <span className="text-sm font-medium">{method.label}</span>
                                        </button>
                                    ))}
                                </div>

                                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                                    {paymentMethod === 'credit-card' && (
                                        <>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Card Number *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="1234 5678 9012 3456"
                                                    value={cardInfo.cardNumber}
                                                    onChange={(e) => setCardInfo({ ...cardInfo, cardNumber: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={cardInfo.cardName}
                                                    onChange={(e) => setCardInfo({ ...cardInfo, cardName: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date *</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="MM/YY"
                                                        value={cardInfo.expiryDate}
                                                        onChange={(e) => setCardInfo({ ...cardInfo, expiryDate: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV *</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="123"
                                                        value={cardInfo.cvv}
                                                        onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none"
                                                    />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {paymentMethod === 'e-wallet' && (
                                        <div className="text-center py-8">
                                            <Wallet size={48} className="mx-auto mb-4 text-gray-400" />
                                            <p className="text-gray-600">Select your e-wallet provider</p>
                                            <div className="grid grid-cols-2 gap-4 mt-6">
                                                {['GoPay', 'OVO', 'DANA', 'ShopeePay'].map((wallet) => (
                                                    <button
                                                        key={wallet}
                                                        type="button"
                                                        className="p-4 border-2 border-gray-200 rounded-lg hover:border-[#FFDAB3] transition-all"
                                                    >
                                                        {wallet}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {paymentMethod === 'bank-transfer' && (
                                        <div className="text-center py-8">
                                            <Building2 size={48} className="mx-auto mb-4 text-gray-400" />
                                            <p className="text-gray-600 mb-4">Transfer to:</p>
                                            <div className="bg-gray-50 p-6 rounded-lg text-left">
                                                <p className="font-medium">Bank BCA</p>
                                                <p className="text-2xl font-bold my-2">1234567890</p>
                                                <p className="text-sm text-gray-600">a.n. LUMAREO STORE</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex gap-4">
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-200 transition-all"
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-1 bg-lumareo-black text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg disabled:opacity-50"
                                        >
                                            {loading ? 'Processing...' : 'Place Order'}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* Step 3: Confirmation */}
                        {step === 3 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100 text-center"
                            >
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check size={40} className="text-green-600" />
                                </div>
                                <h2 className="text-3xl font-serif mb-4">Order Confirmed!</h2>
                                <p className="text-gray-600 mb-8">Thank you for your purchase. We've sent a confirmation email to {shippingInfo.email}</p>
                                <div className="flex gap-4 justify-center">
                                    <button
                                        onClick={() => navigate('/')}
                                        className="px-8 py-3 bg-gray-100 text-gray-700 rounded-full font-medium hover:bg-gray-200 transition-all"
                                    >
                                        Continue Shopping
                                    </button>
                                    <button
                                        onClick={() => navigate('/orders')}
                                        className="px-8 py-3 bg-lumareo-black text-white rounded-full font-medium hover:bg-gray-800 transition-all"
                                    >
                                        View Orders
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 top-24">
                            <h3 className="text-lg font-serif mb-6">Order Summary</h3>

                            {/* Items */}
                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                                        <div className="flex-1">
                                            <h4 className="text-sm font-medium line-clamp-1">{item.name}</h4>
                                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                            <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="border-t border-gray-200 pt-4 space-y-3 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax (10%)</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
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

export default CheckoutPage;
