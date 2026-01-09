import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Package, MapPin, CreditCard, Truck, Clock, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderDetailPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [orderNumber, setOrderNumber] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            if (!currentUser) {
                navigate('/login');
                return;
            }

            try {
                // Fetch the specific order
                const docRef = doc(db, 'orders', orderId);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const orderData = { id: docSnap.id, ...docSnap.data() };

                    // Verify this order belongs to current user
                    if (orderData.userId !== currentUser.uid) {
                        alert('Access denied: This order does not belong to you');
                        navigate('/orders');
                        return;
                    }

                    setOrder(orderData);

                    // Fetch all user orders to calculate order number
                    const { collection: firestoreCollection, query: firestoreQuery, where, getDocs } = await import('firebase/firestore');
                    const q = firestoreQuery(
                        firestoreCollection(db, 'orders'),
                        where('userId', '==', currentUser.uid)
                    );
                    const querySnapshot = await getDocs(q);
                    const allOrders = [];
                    querySnapshot.forEach((doc) => {
                        allOrders.push({ id: doc.id, ...doc.data() });
                    });

                    // Sort by createdAt
                    allOrders.sort((a, b) => {
                        if (!a.createdAt || !b.createdAt) return 0;
                        return b.createdAt.toMillis() - a.createdAt.toMillis();
                    });

                    // Find position of current order
                    const position = allOrders.findIndex(o => o.id === orderId);
                    setOrderNumber(allOrders.length - position);
                } else {
                    alert('Order not found');
                    navigate('/orders');
                }
            } catch (error) {
                console.error('Error fetching order:', error);
                alert('Failed to load order details');
                navigate('/orders');
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [orderId, currentUser, navigate]);

    const getStatusInfo = (status) => {
        const statuses = {
            pending: { color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Order Pending', icon: Clock },
            processing: { color: 'text-blue-600', bg: 'bg-blue-100', label: 'Processing', icon: Package },
            shipped: { color: 'text-purple-600', bg: 'bg-purple-100', label: 'Shipped', icon: Truck },
            delivered: { color: 'text-green-600', bg: 'bg-green-100', label: 'Delivered', icon: CheckCircle },
            cancelled: { color: 'text-red-600', bg: 'bg-red-100', label: 'Cancelled', icon: Clock }
        };
        return statuses[status] || statuses.pending;
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-[#FFDAB3] rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading order details...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!order) return null;

    const statusInfo = getStatusInfo(order.status);
    const StatusIcon = statusInfo.icon;

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
            <Navbar />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/orders')}
                    className="flex items-center gap-2 text-gray-600 hover:text-lumareo-black mb-6 transition-colors"
                >
                    <ArrowLeft size={20} />
                    Back to Orders
                </button>

                {/* Header */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-serif font-semibold mb-2">
                                Order #{orderNumber || '...'}
                            </h1>
                            <p className="text-gray-500">
                                Placed on {order.createdAt?.toDate ?
                                    new Date(order.createdAt.toDate()).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    }) :
                                    'Date not available'}
                            </p>
                        </div>
                        <div className={`mt-4 md:mt-0 flex items-center gap-3 px-6 py-3 ${statusInfo.bg} rounded-full`}>
                            <StatusIcon size={24} className={statusInfo.color} />
                            <span className={`font-semibold ${statusInfo.color}`}>{statusInfo.label}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Items */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <h2 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2">
                                <Package size={24} />
                                Order Items
                            </h2>
                            <div className="space-y-4">
                                {order.items?.map((item, index) => (
                                    <div key={index} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-lg bg-gray-50"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                                            <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                            <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-lg text-gray-900">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Shipping Address */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <h2 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2">
                                <MapPin size={24} />
                                Shipping Address
                            </h2>
                            <div className="space-y-2 text-gray-700">
                                <p className="font-semibold text-gray-900">{order.shippingInfo?.fullName}</p>
                                <p>{order.shippingInfo?.address}</p>
                                <p>
                                    {order.shippingInfo?.city}, {order.shippingInfo?.state} {order.shippingInfo?.zipCode}
                                </p>
                                <p>{order.shippingInfo?.country}</p>
                                <p className="pt-2 border-t border-gray-100 mt-4">
                                    <span className="text-gray-500">Phone:</span> {order.shippingInfo?.phone}
                                </p>
                                <p>
                                    <span className="text-gray-500">Email:</span> {order.shippingInfo?.email}
                                </p>
                            </div>
                        </motion.div>

                        {/* Payment Method */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <h2 className="text-xl font-serif font-semibold mb-4 flex items-center gap-2">
                                <CreditCard size={24} />
                                Payment Method
                            </h2>
                            <p className="text-gray-700 capitalize">
                                {order.paymentMethod?.replace('-', ' ')}
                            </p>
                        </motion.div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                        >
                            <h2 className="text-xl font-serif font-semibold mb-6">Order Summary</h2>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${order.subtotal?.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span>{order.shipping === 0 ? 'Free' : `$${order.shipping?.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax (10%)</span>
                                    <span>${order.tax?.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-gray-200 pt-3 mt-3">
                                    <div className="flex justify-between font-bold text-xl">
                                        <span>Total</span>
                                        <span className="text-[#FFDAB3]">${order.total?.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Status Timeline */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h3 className="font-semibold mb-4">Order Status</h3>
                                <div className="space-y-4">
                                    {['pending', 'processing', 'shipped', 'delivered'].map((status, index) => {
                                        const isCompleted = ['pending', 'processing', 'shipped', 'delivered'].indexOf(order.status) >= index;
                                        const isCurrent = order.status === status;

                                        return (
                                            <div key={status} className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isCompleted ? 'bg-[#FFDAB3] text-lumareo-black' : 'bg-gray-200 text-gray-400'
                                                    }`}>
                                                    {isCompleted ? <CheckCircle size={16} /> : index + 1}
                                                </div>
                                                <span className={`text-sm capitalize ${isCurrent ? 'font-semibold text-lumareo-black' :
                                                    isCompleted ? 'text-gray-700' : 'text-gray-400'
                                                    }`}>
                                                    {status}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                                <button
                                    onClick={() => navigate('/')}
                                    className="w-full px-4 py-3 bg-lumareo-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
                                >
                                    Continue Shopping
                                </button>
                                {order.status === 'delivered' && (
                                    <button className="w-full px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                                        Reorder
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default OrderDetailPage;
