import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, User, LogOut, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const AdminNavbar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <nav className="bg-white border-b border-gray-200 h-16 flex items-center px-6 sticky top-0 z-40">
            <div className="flex items-center justify-between w-full">
                {/* Left: Brand */}
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-serif font-semibold text-lumareo-black">LUMAREO Admin</h1>
                </div>

                {/* Center: Search */}
                <div className="flex-1 max-w-xl mx-8">
                    <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search products, orders..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#FFDAB3] focus:bg-white transition-colors"
                        />
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-4">
                    {/* Notifications */}
                    <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <Bell size={20} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* User Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setShowDropdown(!showDropdown)}
                            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <div className="w-8 h-8 rounded-full bg-[#FFDAB3] flex items-center justify-center text-lumareo-black font-semibold text-sm">
                                {currentUser?.email?.[0].toUpperCase()}
                            </div>
                            <span className="text-sm font-medium text-gray-700 hidden md:block">
                                {currentUser?.email?.split('@')[0]}
                            </span>
                            <ChevronDown size={16} className="text-gray-400" />
                        </button>

                        {showDropdown && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                                <div className="px-4 py-2 border-b border-gray-100">
                                    <p className="text-xs text-gray-500">Signed in as</p>
                                    <p className="text-sm font-medium text-gray-900 truncate">{currentUser?.email}</p>
                                </div>
                                
                                <button
                                    onClick={handleLogout}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default AdminNavbar;
