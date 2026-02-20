import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-primary-100/50 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-primary-50/70 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-1 rounded-full text-sm font-bold mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                            </span>
                            Leading the Sustainable Revolution
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold font-outfit text-primary-900 leading-tight mb-6">
                            Nurture Nature with <span className="text-gradient">Greenify</span>
                        </h1>

                        <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
                            Discover eco-friendly products that don't compromise on quality.
                            Join thousands making a positive impact on our planet through
                            sustainable choices and conscious living.
                        </p>

                        <div className="flex flex-wrap gap-5">
                            <a href="#products" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-primary-200 flex items-center gap-2 group">
                                Shop Our Collection
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>

                            <a href="#how-it-works" className="bg-white hover:bg-gray-50 text-primary-900 border border-gray-200 px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2">
                                <div className="bg-primary-100 p-2 rounded-full">
                                    <Play className="w-4 h-4 fill-primary-600 text-primary-600" />
                                </div>
                                How It Works
                            </a>
                        </div>

                        <div className="mt-12 flex items-center gap-6">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-200">
                                        <img
                                            src={`https://i.pravatar.cc/150?u=${i}`}
                                            alt="User avatar"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                                <div className="w-12 h-12 rounded-full border-4 border-white bg-primary-600 flex items-center justify-center text-white text-xs font-bold">
                                    +2k
                                </div>
                            </div>
                            <div>
                                <div className="flex text-accent-gold mb-1">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <svg key={s} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500 font-medium">Trusted by 25,000+ eco-warriors</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative animate-float md:block hidden">
                        <div className="relative rounded-[40px] overflow-hidden shadow-2xl z-10">
                            <img
                                src="/hero-image.png"
                                alt="Eco-friendly products"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Floating cards */}
                        <div className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 animate-fade-in-up">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-100 p-2 rounded-lg">
                                    <Leaf className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-medium">Sustainable</p>
                                    <p className="text-sm font-bold text-gray-900">100% Organic</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-10 -right-5 bg-white p-4 rounded-2xl shadow-xl z-20 animate-fade-in-up delay-300">
                            <div className="flex items-center gap-3">
                                <div className="bg-amber-100 p-2 rounded-lg">
                                    <ShoppingBag className="w-6 h-6 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-medium">Planet Friendly</p>
                                    <p className="text-sm font-bold text-gray-900">Eco-Packaging</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Re-using icon just for the component internal floating card
const Leaf = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);
const ShoppingBag = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
);

export default Hero;
