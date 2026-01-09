import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <div className="py-32 px-4 text-center">
                <h1 className="text-4xl font-serif mb-6">{title}</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    This page is currently under construction. Please check back later for updates.
                </p>
            </div>
            <Footer />
        </div>
    );
};

export const AboutPage = () => <PlaceholderPage title="Our Story" />;
export const SustainabilityPage = () => <PlaceholderPage title="Sustainability" />;
export const CareersPage = () => <PlaceholderPage title="Careers" />;
export const PrivacyPage = () => <PlaceholderPage title="Privacy Policy" />;
export const TermsPage = () => <PlaceholderPage title="Terms of Service" />;
