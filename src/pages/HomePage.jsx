import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
// import { seedProducts } from '../utils/seedProducts';
import { Database } from 'lucide-react';

// New Sections
import StatsSection from '../components/home/StatsSection';
import FeaturesSection from '../components/home/FeaturesSection';
import ProcessSection from '../components/home/ProcessSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FAQSection from '../components/home/FAQSection';
import ContactSection from '../components/home/ContactSection';

const HomePage = () => {
    const { products, getByCategory, newArrivals, searchQuery, filteredProducts, loading } = useShop();
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.replace('#', ''));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    // Loading State
    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-lumareo-black rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500 tracking-widest uppercase text-sm">Loading Experience...</p>
                </div>
            </div>
        );
    }

    // Initial Empty State (No Products)
    if (!loading && products.length === 0) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar />
                <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                    <h2 className="text-3xl font-serif mb-4">Welcome to Your Beauty Store</h2>
                    <p className="text-gray-500 mb-8 max-w-md">The database is currently empty. Connect to Firebase and seed the initial product data to get started.</p>

                    {/* <button
                        onClick={seedProducts}
                        className="bg-lumareo-black text-white px-8 py-3 shadow-lg hover:bg-gray-800 transition flex items-center gap-2 uppercase tracking-wider text-sm font-medium"
                    >
                        <Database size={18} />
                        Seed Product Database
                    </button> */}
                </div>
                <Footer />
            </div>
        );
    }

    // If searching, show only filtered results
    if (searchQuery) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar />
                <div className="pt-12 pb-24">
                    <ProductSection title={`Search Results for "${searchQuery}"`} products={filteredProducts} />
                    {filteredProducts.length === 0 && (
                        <p className="text-center text-gray-500 mt-12">No products found.</p>
                    )}
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <div id="home">
                <Hero />
            </div>

            {/* Stats & Trust */}
            <div id="why-choose-us">
                <StatsSection />

                {/* Intro / About snippet could go here but Features serves well */}
                <FeaturesSection />
            </div>

            <div id="products">
                {/* Product Showcase 1 */}
                <div className="bg-gray-50">
                    <ProductSection title="New Arrivals" products={newArrivals.slice(0, 4)} linkTo="/category/new" />
                </div>
                {/* Product Showcase 2 */}
                <div>
                    <ProductSection title="Skincare Essentials" products={getByCategory('Skincare').slice(0, 4)} linkTo="/category/skincare" />
                </div>
                {/* Product Showcase 3 */}
                <div>
                    <ProductSection title="Trending Makeup" products={getByCategory('Makeup').slice(0, 4)} linkTo="/category/makeup" />
                </div> 
                <div>
                    <ProductSection title="Set Makeup" products={getByCategory('Sets').slice(0, 4)} linkTo="/category/set-makeup" />
                </div>
                <div>
                    <ProductSection title="Accessories" products={getByCategory('Accessories').slice(0, 4)} linkTo="/category/accessories" />
                </div>
               
            </div>

            {/* Process Section */}
            <div id="others">
                <ProcessSection />
            </div>

            {/* Banner Quote Section */}
            <section className="py-32 bg-lumareo-black text-white text-center px-4">
                <div className="max-w-4xl mx-auto">
                    <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-8">Our Philosophy</p>
                    <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
                        "Where every drop is a portal to a hidden world of radiance."
                    </h2>
                </div>
            </section>

            <div id="contact">
                {/* FAQ & Support */}
                <FAQSection />
                {/* Testimonials */}
                <TestimonialsSection />
                {/* CTA */}
                <ContactSection />

                <Footer />
            </div>
        </div>
    );
};

export default HomePage;
