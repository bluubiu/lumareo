import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Package, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const OrdersPage = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        const fetchOrders = async () => {
            if (!currentUser) {
                navigate('/login');
                return;
            }

            try {
                console.log('Fetching orders for user:', currentUser.uid);

                // Query without orderBy to avoid index requirement
                const q = query(
                    collection(db, 'orders'),
                    where('userId', '==', currentUser.uid)
                );

                const querySnapshot = await getDocs(q);
                const ordersData = [];
                querySnapshot.forEach((doc) => {
                    ordersData.push({ id: doc.id, ...doc.data() });
                });

                // Sort by createdAt on client-side (newest first)
                ordersData.sort((a, b) => {
                    if (!a.createdAt || !b.createdAt) return 0;
                    return b.createdAt.toMillis() - a.createdAt.toMillis();
                });

                console.log('Orders fetched:', ordersData.length);
                setOrders(ordersData);
            } catch (error) {
                console.error('Error fetching orders:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [currentUser, navigate]);

    const getStatusBadge = (status) => {
        const badges = {
            pending: { color: 'bg-yellow-100 text-yellow-700', icon: Clock, label: 'Pending' },
            processing: { color: 'bg-blue-100 text-blue-700', icon: Package, label: 'Processing' },
            shipped: { color: 'bg-purple-100 text-purple-700', icon: Package, label: 'Shipped' },
            delivered: { color: 'bg-green-100 text-green-700', icon: CheckCircle, label: 'Delivered' },
            cancelled: { color: 'bg-red-100 text-red-700', icon: XCircle, label: 'Cancelled' }
        };

        const badge = badges[status] || badges.pending;
        const Icon = badge.icon;

        return (
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                <Icon size={14} />
                {badge.label}
            </span>
        );
    };

    const filteredOrders = filterStatus === 'all'
        ? orders
        : orders.filter(order => order.status === filterStatus);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-[#FFDAB3] rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading orders...</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#FFDAB3]/5">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-serif font-semibold text-gray-900 mb-2">My Orders</h1>
                    <p className="text-gray-500">Track and manage your orders</p>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {[
                        { value: 'all', label: 'All Orders' },
                        { value: 'pending', label: 'Pending' },
                        { value: 'processing', label: 'Processing' },
                        { value: 'shipped', label: 'Shipped' },
                        { value: 'delivered', label: 'Delivered' },
                        { value: 'cancelled', label: 'Cancelled' }
                    ].map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setFilterStatus(filter.value)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filterStatus === filter.value
                                ? 'bg-lumareo-black text-white'
                                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                {filteredOrders.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                        <Package size={64} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-serif mb-2">No orders found</h3>
                        <p className="text-gray-500 mb-6">
                            {filterStatus === 'all'
                                ? "You haven't placed any orders yet"
                                : `No ${filterStatus} orders`}
                        </p>
                        <button
                            onClick={() => navigate('/')}
                            className="px-6 py-3 bg-lumareo-black text-white rounded-full font-medium hover:bg-gray-800 transition-all"
                        >
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredOrders.map((order, index) => (
                            <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                            >
                                {/* Order Header */}
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-4 border-b border-gray-100">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-semibold text-gray-900">Order #{orders.length - index}</h3>
                                            {getStatusBadge(order.status)}
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            {order.createdAt?.toDate ?
                                                new Date(order.createdAt.toDate()).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                }) :
                                                'Date not available'}
                                        </p>
                                    </div>
                                    <div className="mt-4 md:mt-0 text-right">
                                        <p className="text-sm text-gray-500">Total Amount</p>
                                        <p className="text-2xl font-bold text-gray-900">${order.total?.toFixed(2)}</p>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="space-y-3 mb-4">
                                    {order.items?.map((item, index) => (
                                        <div key={index} className="flex gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded-lg bg-gray-50"
                                            />
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Footer */}
                                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                                    <button
                                        onClick={() => navigate(`/order/${order.id}`)}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
                                    >
                                        <Eye size={16} />
                                        View Details
                                    </button>
                                    {order.status === 'delivered' && (
                                        <button className="flex-1 px-4 py-2 bg-lumareo-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm">
                                            Reorder
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default OrdersPage;
