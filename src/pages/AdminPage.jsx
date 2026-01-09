import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { db } from '../lib/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, getDocs, orderBy, where } from 'firebase/firestore';
import { Plus, Image as ImageIcon, Loader2, Trash2, Edit2, X, Save, Package, Clock, CheckCircle, XCircle, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth, ADMIN_EMAILS } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import skincareImg from '../assets/images/skincare.png';

const AdminPage = () => {
    const { products, loading: shopLoading } = useShop();
    const { currentUser } = useAuth();
    const navigate = useNavigate();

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

    // If not authorized (or loading auth state), show nothing or loader
    if (!currentUser || !ADMIN_EMAILS.includes(currentUser.email)) {
        return null;
    }

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Skincare',
        description: '',
        isNew: true,
        image: ''
    });
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);

    // Management State
    const [editingId, setEditingId] = useState(null);
    const [filterCategory, setFilterCategory] = useState("All");

    // Order Management State
    const [activeTab, setActiveTab] = useState('products'); // 'products' or 'orders'
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);
    const [orderFilterStatus, setOrderFilterStatus] = useState('all');

    // Helper to compress and convert image to Base64
    const processImage = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target.result;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    const MAX_WIDTH = 800;
                    const MAX_HEIGHT = 800;
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width *= MAX_HEIGHT / height;
                            height = MAX_HEIGHT;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(img, 0, 0, width, height);

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                    resolve(dataUrl);
                };
            };
            reader.onerror = (error) => reject(error);
        });
    };

    // Fetch all orders for admin
    useEffect(() => {
        if (activeTab === 'orders') {
            fetchAllOrders();
        }
    }, [activeTab]);

    const fetchAllOrders = async () => {
        setOrdersLoading(true);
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
            setOrdersLoading(false);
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

    const handleImageChange = async (e) => {
        if (e.target.files[0]) {
            try {
                const file = e.target.files[0];
                setPreviewUrl(URL.createObjectURL(file));
                const base64String = await processImage(file);
                setFormData(prev => ({ ...prev, image: base64String }));
            } catch (error) {
                console.error("Error processing image:", error);
                alert("Could not process image.");
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                // Only use default if creating new and no image provided
                // If editing, keep existing image if not changed
                image: formData.image || (editingId ? formData.image : skincareImg),
                updatedAt: serverTimestamp()
            };

            if (!editingId) {
                // CREATE
                payload.createdAt = serverTimestamp();
                await addDoc(collection(db, "products"), payload);
                alert("Product added successfully!");
            } else {
                // UPDATE
                const productRef = doc(db, "products", editingId);
                await updateDoc(productRef, payload);
                alert("Product updated successfully!");
            }

            resetForm();
            window.location.reload(); // Refresh to show changes
        } catch (error) {
            console.error("Error saving product: ", error);
            alert("Error saving product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        try {
            await deleteDoc(doc(db, "products", id));
            alert("Product deleted.");
            window.location.reload();
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Failed to delete product.");
        }
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setFormData({
            name: product.name,
            price: product.price,
            category: product.category,
            description: product.description || '',
            isNew: product.isNew || false,
            image: product.image
        });
        setPreviewUrl(product.image); // Show existing image
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setFormData({
            name: '',
            price: '',
            category: 'Skincare',
            description: '',
            isNew: true,
            image: ''
        });
        setPreviewUrl(null);
        setEditingId(null);
    };

    // Helper function for status badges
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
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                <Icon size={12} />
                {badge.label}
            </span>
        );
    };

    // Filter Logic
    const filteredList = products.filter(p =>
        filterCategory === "All" ? true : p.category === filterCategory
    );

    const filteredOrders = orderFilterStatus === 'all'
        ? orders
        : orders.filter(order => order.status === orderFilterStatus);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            {/* Tab Navigation */}
            <div className="max-w-7xl mx-auto w-full px-4 pt-8">
                <div className="flex gap-4 border-b border-gray-200 mb-6">
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`px-6 py-3 font-medium transition-all relative ${activeTab === 'products'
                            ? 'text-lumareo-black border-b-2 border-lumareo-black'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Product Management
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`px-6 py-3 font-medium transition-all relative ${activeTab === 'orders'
                            ? 'text-lumareo-black border-b-2 border-lumareo-black'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Order Management
                        {orders.length > 0 && (
                            <span className="ml-2 px-2 py-0.5 bg-lumareo-black text-white text-xs rounded-full">
                                {orders.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Content based on active tab */}
            {activeTab === 'products' ? (
                <div className="flex-1 max-w-7xl mx-auto w-full px-4 pb-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT: FORM SECTION */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-100 sticky top-24">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    {editingId ? <Edit2 size={20} /> : <Plus size={20} />}
                                    {editingId ? 'Edit Product' : 'Add New Product'}
                                </h2>
                                {editingId && (
                                    <button onClick={resetForm} className="text-xs text-red-500 hover:text-red-700 underline">
                                        Cancel
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Image Upload */}
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Product Image</label>
                                    <div className="flex flex-col gap-4">
                                        <div className="w-full h-48 bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden rounded-sm relative">
                                            {previewUrl ? (
                                                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <ImageIcon className="text-gray-400" size={32} />
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-3 py-2 border border-gray-200 rounded-sm focus:border-black outline-none text-sm"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price</label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                required
                                                className="w-full px-3 py-2 border border-gray-200 rounded-sm focus:border-black outline-none text-sm"
                                                value={formData.price}
                                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Category</label>
                                            <select
                                                className="w-full px-3 py-2 border border-gray-200 rounded-sm focus:border-black outline-none text-sm"
                                                value={formData.category}
                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            >
                                                <option value="Skincare">Skincare</option>
                                                <option value="Makeup">Makeup</option>
                                                <option value="Sets">Sets</option>
                                                <option value="Accessories">Accessories</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label>
                                    <textarea
                                        rows="3"
                                        required
                                        className="w-full px-3 py-2 border border-gray-200 rounded-sm focus:border-black outline-none text-sm"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    ></textarea>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isNew"
                                        checked={formData.isNew}
                                        onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                                        className="accent-black"
                                    />
                                    <label htmlFor="isNew" className="text-sm text-gray-700">Mark as New Arrival</label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full py-3 font-medium tracking-wide uppercase transition disabled:opacity-70 flex items-center justify-center gap-2 text-sm ${editingId ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-lumareo-black hover:bg-gray-800 text-white'}`}
                                >
                                    {loading ? <Loader2 className="animate-spin" size={18} /> : (editingId ? 'Update Product' : 'Save Product')}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* RIGHT: LIST SECTION */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center bg-gray-50">
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900">Product Inventory</h3>
                                    <p className="text-sm text-gray-500">{products.length} items total</p>
                                </div>
                                <div className="mt-4 sm:mt-0 flex items-center gap-2">
                                    <span className="text-sm font-medium text-gray-600">Filter by:</span>
                                    <select
                                        value={filterCategory}
                                        onChange={(e) => setFilterCategory(e.target.value)}
                                        className="border-none bg-white py-1 px-3 rounded-sm shadow-sm text-sm focus:ring-0 cursor-pointer"
                                    >
                                        <option value="All">All Categories</option>
                                        <option value="Skincare">Skincare</option>
                                        <option value="Makeup">Makeup</option>
                                        <option value="Sets">Sets</option>
                                        <option value="Accessories">Accessories</option>
                                    </select>
                                </div>
                            </div>

                            {shopLoading ? (
                                <div className="p-12 text-center text-gray-400">Loading products...</div>
                            ) : filteredList.length === 0 ? (
                                <div className="p-12 text-center text-gray-400 italic">No products found in this category.</div>
                            ) : (
                                <div className="divide-y divide-gray-100 max-h-[800px] overflow-y-auto">
                                    {filteredList.map((product) => (
                                        <div key={product.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition">
                                            <div className="w-16 h-16 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-medium text-gray-900 truncate">{product.name}</h4>
                                                <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-1">
                                                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">{product.category}</span>
                                                    <span className="font-semibold text-gray-900">${product.price}</span>
                                                    {product.isNew && <span className="text-blue-600 font-medium">New Arrival</span>}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleEdit(product)}
                                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-sm transition"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-sm transition"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            ) : (
                <div className="flex-1 max-w-7xl mx-auto w-full px-4 pb-8">
            <div className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 bg-gray-50">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">All Orders</h3>
                            <p className="text-sm text-gray-500">{orders.length} total orders</p>
                        </div>

                        {/* Filter */}
                        <div className="flex gap-2 flex-wrap">
                            {[
                                { value: 'all', label: 'All' },
                                { value: 'pending', label: 'Pending' },
                                { value: 'processing', label: 'Processing' },
                                { value: 'shipped', label: 'Shipped' },
                                { value: 'delivered', label: 'Delivered' },
                                { value: 'cancelled', label: 'Cancelled' }
                            ].map((filter) => (
                                <button
                                    key={filter.value}
                                    onClick={() => setOrderFilterStatus(filter.value)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${orderFilterStatus === filter.value
                                        ? 'bg-lumareo-black text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Orders List */}
                {ordersLoading ? (
                    <div className="p-12 text-center">
                        <Loader2 className="animate-spin mx-auto text-gray-400 mb-4" size={32} />
                        <p className="text-gray-500">Loading orders...</p>
                    </div>
                ) : filteredOrders.length === 0 ? (
                    <div className="p-12 text-center text-gray-400">
                        <Package size={48} className="mx-auto mb-4 text-gray-300" />
                        <p className="italic">No orders found</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100 max-h-[800px] overflow-y-auto">
                        {filteredOrders.map((order, index) => (
                            <div key={order.id} className="p-6 hover:bg-gray-50 transition">
                                {/* Order Header */}
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-4 border-b border-gray-100">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h4 className="font-semibold text-gray-900">Order #{orders.length - index}</h4>
                                            {getStatusBadge(order.status)}
                                        </div>
                                        <div className="text-sm text-gray-500 space-y-1">
                                            <p>Customer: {order.userEmail || 'N/A'}</p>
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
                                        </div>
                                    </div>

                                    <div className="mt-4 md:mt-0 flex flex-col items-end gap-2">
                                        <p className="text-2xl font-bold text-gray-900">${order.total?.toFixed(2)}</p>

                                        {/* Status Update Dropdown */}
                                        <div className="flex items-center gap-2">
                                            <label className="text-xs text-gray-500 font-medium">Update Status:</label>
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-lumareo-black focus:border-lumareo-black cursor-pointer"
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
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-gray-500 uppercase">Order Items</p>
                                    {order.items?.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex gap-4 items-center">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-12 h-12 object-cover rounded-lg bg-gray-50"
                                            />
                                            <div className="flex-1">
                                                <h5 className="font-medium text-gray-900 text-sm">{item.name}</h5>
                                                <p className="text-xs text-gray-500">Qty: {item.quantity} × ${item.price}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Shipping Info */}
                                {order.shippingAddress && (
                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-2">Shipping Address</p>
                                        <div className="text-sm text-gray-600">
                                            <p>{order.shippingAddress.fullName}</p>
                                            <p>{order.shippingAddress.address}</p>
                                            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                                            <p>{order.shippingAddress.phone}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

<Footer />
        </div >
    );
};

export default AdminPage;
