import React from 'react';

const NewsletterCTA = () => {
    return (
        <section className="py-24 bg-lumareo-black text-white text-center relative overflow-hidden">
            {/* Abstract BG */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-[-50%] left-[-20%] w-[800px] h-[800px] rounded-full bg-gray-700 blur-[100px]" />
                <div className="absolute bottom-[-50%] right-[-20%] w-[800px] h-[800px] rounded-full bg-gray-600 blur-[100px]" />
            </div>

            <div className="max-w-4xl mx-auto px-4 relative z-10">
                <h2 className="text-5xl md:text-6xl font-serif mb-6">Join the Circle</h2>
                <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
                    Subscribe to receive exclusive access to new drops, expert beauty tips, and member-only rewards.
                </p>

                <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 px-6 py-4 bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-white focus:bg-white/20 transition rounded-sm backdrop-blur-sm"
                    />
                    <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition rounded-sm">
                        Subscribe
                    </button>
                </form>
            </div>
        </section>
    );
};

export default NewsletterCTA;
