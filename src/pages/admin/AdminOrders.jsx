import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { db } from '../../lib/firebase';
import { collection, query, getDocs, updateDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Package, Clock, CheckCircle, XCircle, Truck, Loader2, Search } from 'lucide-react';
import { useAuth, ADMIN_EMAILS } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminOrders = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Auth Check
    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
            return;
        }

        if (!ADMIN_EMAILS.includes(currentUser.email)) {
            alert("Access Denied: You do not have admin privileges.");
            navigate('/');
        }
    }, [currentUser, navigate]);

    // Fetch all orders
    useEffect(() => {
        fetchAllOrders();
    }, []);

    const fetchAllOrders = async () => {
        setLoading(true);
        try {
            const q = query(collection(db, 'orders'));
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

            console.log('Admin: Fetched all orders:', ordersData.length);
            setOrders(ordersData);
        } catch (error) {
            console.error('Error fetching orders:', error);
            alert('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const orderRef = doc(db, 'orders', orderId);
            await updateDoc(orderRef, {
                status: newStatus,
                updatedAt: serverTimestamp()
            });

            // Update local state
            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order.id === orderId ? { ...order, status: newStatus } : order
                )
            );

            console.log(`Order ${orderId} status updated to ${newStatus}`);
        } catch (error) {
            console.error('Error updating order status:', error);
            alert('Failed to update order status');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: { color: 'bg-yellow-100 text-yellow-700', icon: Clock, label: 'Pending' },
            processing: { color: 'bg-blue-100 text-blue-700', icon: Package, label: 'Processing' },
            shipped: { color: 'bg-purple-100 text-purple-700', icon: Truck, label: 'Shipped' },
            delivered: { color: 'bg-green-100 text-green-700', icon: CheckCircle, label: 'Delivered' },
            cancelled: { color: 'bg-red-100 text-red-700', icon: XCircle, label: 'Cancelled' }
        };

        const badge = badges[status] || badges.pending;
        const Icon = badge.icon;

        return (
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${badge.color}`}>
                <Icon size={12} />
                {badge.label}
            </span>
        );
    };

    // Filter and search orders
    const filteredOrders = orders.filter(order => {
        const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
        const matchesSearch = searchTerm === '' ||
            order.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.id.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    if (!currentUser || !ADMIN_EMAILS.includes(currentUser.email)) {
        return null;
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-serif font-semibold text-gray-900">Order Management</h1>
                        <p className="text-sm text-gray-500 mt-1">{orders.length} total orders</p>
                    </div>

                    {/* Search */}
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by email or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lumareo-black focus:border-lumareo-black"
                        />
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 flex-wrap">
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
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filterStatus === filter.value
                                    ? 'bg-lumareo-black text-white'
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                {loading ? (
                    <div className="bg-white rounded-lg p-12 text-center shadow-sm">
                        <Loader2 className="animate-spin mx-auto text-gray-400 mb-4" size={32} />
                        <p className="text-gray-500">Loading orders...</p>
                    </div>
                ) : filteredOrders.length === 0 ? (
                    <div className="bg-white rounded-lg p-12 text-center shadow-sm">
                        <Package size={48} className="mx-auto mb-4 text-gray-300" />
                        <p className="text-gray-500 italic">No orders found</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredOrders.map((order, index) => (
                            <div key={order.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                                {/* Order Header */}
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 pb-4 border-b border-gray-100">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-semibold text-gray-900">Order #{orders.length - index}</h3>
                                            {getStatusBadge(order.status)}
                                        </div>
                                        <div className="text-sm text-gray-500 space-y-1">
                                            <p className="font-medium">Customer: {order.userEmail || 'N/A'}</p>
                                            <p>
                                                {order.createdAt?.toDate ?
                                                    new Date(order.createdAt.toDate()).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    }) :
                                                    'Date not available'}
                                            </p>
                                            <p className="text-xs text-gray-400">Order ID: {order.id}</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 lg:mt-0 flex flex-col items-end gap-3">
                                        <p className="text-2xl font-bold text-gray-900">${order.total?.toFixed(2)}</p>

                                        {/* Status Update Dropdown */}
                                        <div className="flex items-center gap-2">
                                            <label className="text-xs text-gray-500 font-medium">Update Status:</label>
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-lumareo-black focus:border-lumareo-black cursor-pointer bg-white"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="processing">Processing</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="space-y-3 mb-4">
                                    <p className="text-xs font-bold text-gray-500 uppercase">Order Items</p>
                                    {order.items?.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex gap-4 items-center">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded-lg bg-gray-50 border border-gray-200"
                                            />
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                                <p className="text-sm text-gray-500">Qty: {item.quantity} × ${item.price}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Shipping Info */}
                                {order.shippingAddress && (
                                    <div className="pt-4 border-t border-gray-100">
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-2">Shipping Address</p>
                                        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                            <p className="font-medium">{order.shippingAddress.fullName}</p>
                                            <p>{order.shippingAddress.address}</p>
                                            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                                            <p>Phone: {order.shippingAddress.phone}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminOrders;
