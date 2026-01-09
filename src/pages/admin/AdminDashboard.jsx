import React from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useShop } from '../../context/ShopContext';
import { Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const { products } = useShop();

    // Calculate statistics
    const totalProducts = products.length;
    const skincareCount = products.filter(p => p.category === 'Skincare').length;
    const makeupCount = products.filter(p => p.category === 'Makeup').length;
    const setsCount = products.filter(p => p.category === 'Sets').length;
    const newArrivals = products.filter(p => p.isNew).length;

    const stats = [
        { label: 'Total Products', value: totalProducts, icon: Package, color: 'bg-blue-500', bgColor: 'bg-blue-50' },
        { label: 'Skincare', value: skincareCount, icon: ShoppingBag, color: 'bg-green-500', bgColor: 'bg-green-50' },
        { label: 'Makeup', value: makeupCount, icon: TrendingUp, color: 'bg-purple-500', bgColor: 'bg-purple-50' },
        { label: 'Sets', value: setsCount, icon: Users, color: 'bg-[#FFDAB3]', bgColor: 'bg-[#FFDAB3]/20' },
    ];

    // Get recent products (last 5)
    const recentProducts = [...products].sort((a, b) => {
        // Sort by createdAt if available, otherwise by name
        return 0; // Simple fallback
    }).slice(0, 5);

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-serif font-semibold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back! Here's what's happening with your store.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                </div>
                                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                                    <stat.icon className={`${stat.color.replace('bg-', 'text-')} w-6 h-6`} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link to="/admin/products/add" className="bg-gradient-to-br from-[#FFDAB3] to-[#FFE4C4] p-6 rounded-xl shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-center gap-4">
                            <div className="bg-white p-3 rounded-lg group-hover:scale-110 transition-transform">
                                <Package className="text-lumareo-black w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lumareo-black">Add New Product</h3>
                                <p className="text-sm text-gray-700">Create a new product listing</p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/admin/products" className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                        <div className="flex items-center gap-4">
                            <div className="bg-gray-100 p-3 rounded-lg group-hover:bg-[#FFDAB3]/20 transition-colors">
                                <ShoppingBag className="text-gray-700 w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">View All Products</h3>
                                <p className="text-sm text-gray-500">Manage your inventory</p>
                            </div>
                        </div>
                    </Link>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="bg-gray-100 p-3 rounded-lg">
                                <TrendingUp className="text-gray-700 w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">New Arrivals</h3>
                                <p className="text-2xl font-bold text-[#FFDAB3] mt-1">{newArrivals}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Products */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">Recent Products</h2>
                            <Link to="/admin/products" className="text-sm text-[#FFDAB3] hover:text-lumareo-black font-medium">
                                View All →
                            </Link>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {recentProducts.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                                                <span className="font-medium text-gray-900">{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">
                                            ${product.price.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {product.isNew && (
                                                <span className="px-2 py-1 text-xs font-medium bg-[#FFDAB3] text-lumareo-black rounded-full">
                                                    New
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
