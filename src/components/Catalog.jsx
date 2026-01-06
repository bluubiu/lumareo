import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import skincareImg from '../assets/images/skincare.png';

const categories = [
    { id: 1, name: 'Skincare', image: skincareImg, link: '#' },
    { id: 2, name: 'Makeup', image: skincareImg, link: '#' }, // Reusing image for demo
    { id: 3, name: 'Sets', image: skincareImg, link: '#' },
    { id: 4, name: 'Accessories', image: skincareImg, link: '#' },
];

const Catalog = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-serif mb-12 text-lumareo-black">Shop By Category</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((category) => (
                        <div key={category.id} className="group cursor-pointer">
                            <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                            </div>

                            <div className="flex justify-between items-end border-b border-gray-200 pb-2 group-hover:border-lumareo-black transition-colors duration-300">
                                <span className="text-lg font-medium">{category.name}</span>
                                <span className="text-sm text-gray-500 flex items-center gap-1 group-hover:text-lumareo-black transition-colors">
                                    Explore All <ArrowUpRight size={14} />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Catalog;
