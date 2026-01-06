import React from 'react';
import ProductCard from './ProductCard';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductSection = ({ title, products, linkTo }) => {
    if (!products || products.length === 0) return null;

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="text-4xl font-serif text-lumareo-black">{title}</h2>
                    {linkTo && (
                        <Link to={linkTo} className="hidden sm:flex items-center gap-2 text-sm font-medium tracking-widest uppercase hover:opacity-70 transition-opacity">
                            View All <ArrowUpRight size={16} />
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {linkTo && (
                    <div className="mt-12 text-center sm:hidden">
                        <Link to={linkTo} className="inline-flex items-center gap-2 text-sm font-medium tracking-widest uppercase hover:opacity-70">
                            View All <ArrowUpRight size={16} />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductSection;
