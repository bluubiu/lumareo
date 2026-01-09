import React from 'react';
import { useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CategoryPage = () => {
    const { categoryName } = useParams();
    const { getByCategory, newArrivals } = useShop();

    // Capitalize first letter for display
    const formatCategory = (str) => {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    const displayCategory = formatCategory(categoryName);

    // Map URL slug to data category (e.g. 'gift-sets' -> 'Sets')
    let products = [];
    if (categoryName === 'new') {
        products = newArrivals;
    } else {
        let filterCategory = displayCategory;
        if (categoryName === 'gift-sets' || categoryName === 'sets') filterCategory = 'Sets';
        products = getByCategory(filterCategory);
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-16">
                    <p className="text-sm font-medium tracking-widest text-gray-500 uppercase mb-3">Collection</p>
                    <h1 className="text-4xl md:text-5xl font-serif text-lumareo-black">{displayCategory}</h1>
                </div>

                {products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24">
                        <p className="text-gray-500 text-lg">No products found in this collection.</p>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default CategoryPage;
