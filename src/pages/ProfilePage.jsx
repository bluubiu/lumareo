import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Package, Heart, MapPin, CreditCard, Settings, Camera } from 'lucide-react';
import { db, storage } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const ProfilePage = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const [profileData, setProfileData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        photoURL: ''
    });
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    // Load user profile data from Firestore
    useEffect(() => {
        const loadProfileData = async () => {
            if (!currentUser) return;

            try {
                const docRef = doc(db, "users", currentUser.uid);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setProfileData({
                        firstName: data.firstName || '',
                        lastName: data.lastName || '',
                        phone: data.phone || '',
                        photoURL: data.photoURL || currentUser.photoURL || ''
                    });
                } else {
                    // Use Google photo if available
                    setProfileData(prev => ({
                        ...prev,
                        photoURL: currentUser.photoURL || ''
                    }));
                }
            } catch (error) {
                console.error("Error loading profile data:", error);
            }
        };

        loadProfileData();
    }, [currentUser]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !currentUser) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            return;
        }

        setUploading(true);
        try {
            // Create a reference to the storage location
            const storageRef = ref(storage, `profile-photos/${currentUser.uid}`);

            // Upload the file
            await uploadBytes(storageRef, file);

            // Get the download URL
            const photoURL = await getDownloadURL(storageRef);

            // Update local state
            setProfileData(prev => ({ ...prev, photoURL }));

            // Save to Firestore
            await setDoc(doc(db, "users", currentUser.uid), {
                photoURL
            }, { merge: true });

        } catch (error) {
            console.error("Error uploading photo:", error);
            alert('Failed to upload photo. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleSaveChanges = async (e) => {
        e.preventDefault();
        if (!currentUser) return;

        setSaving(true);
        try {
            await setDoc(doc(db, "users", currentUser.uid), {
                firstName: profileData.firstName,
                lastName: profileData.lastName,
                phone: profileData.phone,
                photoURL: profileData.photoURL
            }, { merge: true });

            alert('Profile updated successfully!');
        } catch (error) {
            console.error("Error saving profile:", error);
            alert('Failed to save changes. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleInputChange = (field, value) => {
        setProfileData(prev => ({ ...prev, [field]: value }));
    };

    if (!currentUser) return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row items-center gap-6">
                        <div className="relative group">
                            {profileData.photoURL ? (
                                <img
                                    src={profileData.photoURL}
                                    alt="Profile"
                                    className="w-24 h-24 rounded-full object-cover ring-4 ring-[#FFDAB3]/30"
                                />
                            ) : (
                                <div className="w-24 h-24 rounded-full bg-[#FFDAB3] flex items-center justify-center text-lumareo-black text-3xl font-serif ring-4 ring-[#FFDAB3]/30">
                                    {currentUser.email ? currentUser.email[0].toUpperCase() : 'U'}
                                </div>
                            )}

                            {/* Upload Button Overlay */}
                            <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                <Camera size={24} className="text-white" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className="hidden"
                                    disabled={uploading}
                                />
                            </label>
                            {uploading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-full">
                                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            )}
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-2xl font-serif font-semibold">
                                {profileData.firstName && profileData.lastName
                                    ? `${profileData.firstName} ${profileData.lastName}`
                                    : currentUser.email}
                            </h1>
                            <p className="text-gray-500">{currentUser.email}</p>
                            <p className="text-gray-400 text-sm">Member since 2024</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-6 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm"
                        >
                            <LogOut size={16} />
                            Log Out
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Sidebar */}
                        <div className="space-y-4">
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <nav className="space-y-1">
                                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#FFDAB3]/20 text-lumareo-black font-medium rounded-lg">
                                        <User size={18} />
                                        Profile Info
                                    </button>
                                    <button onClick={() => navigate('/orders')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                                        <Package size={18} />
                                        My Orders
                                    </button>
                                    <button
                                        onClick={() => navigate('/wishlist')}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                                    >
                                        <Heart size={18} />
                                        Wishlist
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                                        <MapPin size={18} />
                                        Addresses
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                                        <CreditCard size={18} />
                                        Payment Methods
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                                        <Settings size={18} />
                                        Settings
                                    </button>
                                </nav>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="md:col-span-2 space-y-8">
                            {/* Personal Info */}
                            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
                                <h2 className="text-xl font-serif font-semibold mb-6">Personal Information</h2>
                                <form onSubmit={handleSaveChanges} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">First Name</label>
                                        <input
                                            type="text"
                                            value={profileData.firstName}
                                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Last Name</label>
                                        <input
                                            type="text"
                                            value={profileData.lastName}
                                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Phone</label>
                                        <input
                                            type="text"
                                            value={profileData.phone}
                                            onChange={(e) => handleInputChange('phone', e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 outline-none focus:border-[#FFDAB3] transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                                        <input
                                            type="email"
                                            value={currentUser.email}
                                            disabled
                                            className="w-full bg-gray-100 border border-gray-100 rounded-lg px-4 py-3 outline-none text-gray-500 cursor-not-allowed"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="px-6 py-3 bg-lumareo-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-bold tracking-widest uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                        >
                                            {saving ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    Saving...
                                                </>
                                            ) : (
                                                'Save Changes'
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ProfilePage;
