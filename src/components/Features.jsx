import React from 'react';
import { ShieldCheck, Truck, RefreshCcw, Leaf, Zap, Heart } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <Leaf className="w-8 h-8 text-primary-600" />,
            title: '100% Organic Products',
            description: 'Manufactured with care using pure organic ingredients and eco-friendly raw materials.',
            bgColor: 'bg-green-50'
        },
        {
            icon: <Zap className="w-8 h-8 text-amber-600" />,
            title: 'Solar Energy Powered',
            description: 'Our manufacturing plants run entirely on clean, renewable solar and wind energy.',
            bgColor: 'bg-amber-50'
        },
        {
            icon: <RefreshCcw className="w-8 h-8 text-blue-600" />,
            title: 'Zero Waste Packaging',
            description: 'Every product comes in 100% biodegradable or recyclable plastic-free packaging.',
            bgColor: 'bg-blue-50'
        },
        {
            icon: <Truck className="w-8 h-8 text-purple-600" />,
            title: 'Low Carbon Delivery',
            description: 'We optimize shipping routes and use electric vehicles to minimize our carbon footprint.',
            bgColor: 'bg-purple-50'
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-red-600" />,
            title: 'Certified Sustainable',
            description: 'Fully certified by global eco-standards including Fair Trade and Global Organic Textile.',
            bgColor: 'bg-red-50'
        },
        {
            icon: <Heart className="w-8 h-8 text-pink-600" />,
            title: 'Community Driven',
            description: '5% of every purchase goes directly to reforestation projects around the globe.',
            bgColor: 'bg-pink-50'
        }
    ];

    return (
        <section id="about" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold font-outfit text-primary-900 mb-4">Why Choose Greenify?</h2>
                    <p className="text-gray-600">
                        We're on a mission to make sustainable living accessible to everyone.
                        Our products are designed with both you and the planet in mind.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-[32px] border border-gray-100 hover:border-primary-100 hover:shadow-xl hover:shadow-primary-50 transition-all duration-300 group"
                        >
                            <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold font-outfit text-primary-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
