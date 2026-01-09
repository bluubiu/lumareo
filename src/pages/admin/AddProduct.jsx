import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useNavigate, useParams } from 'react-router-dom';
import { Image as ImageIcon, Loader2, Save, ArrowLeft } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, addDoc, updateDoc, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import skincareImg from '../../assets/images/skincare.png';

const AddProduct = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // For edit mode
    const isEditMode = !!id;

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
    const [loadingProduct, setLoadingProduct] = useState(false);

    // Load product data if in edit mode
    useEffect(() => {
        if (isEditMode) {
            loadProduct();
        }
    }, [id]);

    const loadProduct = async () => {
        setLoadingProduct(true);
        try {
            const docRef = doc(db, "products", id);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                setFormData({
                    name: data.name,
                    price: data.price,
                    category: data.category,
                    description: data.description || '',
                    isNew: data.isNew || false,
                    image: data.image
                });
                setPreviewUrl(data.image);
            } else {
                alert("Product not found!");
                navigate('/admin/products');
            }
        } catch (error) {
            console.error("Error loading product:", error);
            alert("Failed to load product");
        } finally {
            setLoadingProduct(false);
        }
    };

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
                image: formData.image || skincareImg,
                updatedAt: serverTimestamp()
            };

            if (isEditMode) {
                // UPDATE
                const productRef = doc(db, "products", id);
                await updateDoc(productRef, payload);
                alert("Product updated successfully!");
            } else {
                // CREATE
                payload.createdAt = serverTimestamp();
                await addDoc(collection(db, "products"), payload);
                alert("Product added successfully!");
            }

            navigate('/admin/products');
        } catch (error) {
            console.error("Error saving product:", error);
            alert("Error saving product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (loadingProduct) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="animate-spin text-gray-400" size={32} />
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="max-w-5xl">
                {/* Header */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate('/admin/products')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
                    >
                        <ArrowLeft size={18} />
                        Back to Products
                    </button>
                    <h1 className="text-2xl font-serif font-semibold text-gray-900">
                        {isEditMode ? 'Edit Product' : 'Add New Product'}
                    </h1>
                    <p className="text-gray-500 mt-1">
                        {isEditMode ? 'Update product information' : 'Fill in the details to create a new product'}
                    </p>
                </div>

                {/* Form */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Image Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
                            <div className="flex flex-col gap-4">
                                <div className="w-full h-64 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center overflow-hidden hover:border-[#FFDAB3] transition-colors">
                                    {previewUrl ? (
                                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-center">
                                            <ImageIcon className="mx-auto text-gray-400 mb-2" size={48} />
                                            <p className="text-sm text-gray-500">Click below to upload an image</p>
                                        </div>
                                    )}
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#FFDAB3] file:text-lumareo-black hover:file:bg-[#FFE4C4] file:cursor-pointer"
                                />
                            </div>
                        </div>

                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none transition-colors"
                                placeholder="Enter product name"
                            />
                        </div>

                        {/* Price and Category */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none transition-colors"
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none transition-colors"
                                >
                                    <option value="Skincare">Skincare</option>
                                    <option value="Makeup">Makeup</option>
                                    <option value="Sets">Sets</option>
                                    <option value="Accessories">Accessories</option>
                                </select>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                            <textarea
                                rows="4"
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#FFDAB3] focus:ring-2 focus:ring-[#FFDAB3]/20 outline-none transition-colors resize-none"
                                placeholder="Enter product description"
                            ></textarea>
                        </div>

                        {/* New Arrival Checkbox */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="isNew"
                                checked={formData.isNew}
                                onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                                className="w-4 h-4 text-[#FFDAB3] border-gray-300 rounded focus:ring-[#FFDAB3]"
                            />
                            <label htmlFor="isNew" className="text-sm text-gray-700">Mark as New Arrival</label>
                        </div>

                        {/* Submit Button */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-lumareo-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={18} />
                                        {isEditMode ? 'Updating...' : 'Saving...'}
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        {isEditMode ? 'Update Product' : 'Save Product'}
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/products')}
                                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AddProduct;
