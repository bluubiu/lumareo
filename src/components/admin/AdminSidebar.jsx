import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Settings, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

const AdminSidebar = () => {
    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
        { name: 'Products', path: '/admin/products', icon: Package },
        { name: 'Add Product', path: '/admin/products/add', icon: Package, indent: true },
        { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
        { name: 'Analytics', path: '-', icon: BarChart3 },
        { name: 'Settings', path: '-', icon: Settings },
    ];

    return (
        <aside className={`bg-lumareo-black text-white h-screen sticky top-0 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'} flex flex-col`}>
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
                {!collapsed && <span className="font-serif text-lg font-semibold">LUMAREO</span>}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                    <ChevronLeft size={20} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 overflow-y-auto">
                <ul className="space-y-1 px-3">
                    {menuItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end={item.exact}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${item.indent && !collapsed ? 'ml-4' : ''
                                    } ${isActive
                                        ? 'bg-[#FFDAB3] text-lumareo-black font-medium'
                                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                                    }`
                                }
                            >
                                <item.icon size={20} className="flex-shrink-0" />
                                {!collapsed && <span className="text-sm">{item.name}</span>}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/10">
                {!collapsed && (
                    <div className="text-xs text-white/50 text-center">
                        Admin Panel v1.0
                    </div>
                )}
            </div>
        </aside>
    );
};

export default AdminSidebar;
