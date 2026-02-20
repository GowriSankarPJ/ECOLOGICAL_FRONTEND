import React from 'react';
import { Leaf, Twitter, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-primary-50 pt-24 pb-12 border-t border-primary-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-primary-600 p-1.5 rounded-lg">
                                <Leaf className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-bold font-outfit text-primary-900">Greenify</span>
                        </div>
                        <p className="text-gray-500 leading-relaxed">
                            Making sustainable living the new standard. Empowering people to protect the planet through conscious consumption.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Instagram, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-all shadow-sm">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold font-outfit text-primary-900">Quick Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'Shop Products', href: '#products' },
                                { name: 'Our Impact', href: '#impact' },
                                { name: 'About Us', href: '#about' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-gray-500 hover:text-primary-600 transition-colors">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold font-outfit text-primary-900">Support</h4>
                        <ul className="space-y-4">
                            {['Shipping Policy', 'Return & Refund', 'FAQ', 'Privacy Policy', 'Terms of Service'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold font-outfit text-primary-900">Get in Touch</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-1" />
                                <span className="text-gray-500">123 Eco Way, Sustainability Grove, Earth 56789</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary-600 shrink-0" />
                                <span className="text-gray-500">+1 (555) 000-GREEN</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary-600 shrink-0" />
                                <span className="text-gray-500">hello@greenify.eco</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-primary-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} Greenify Eco-Friendly Ltd. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <p className="text-xs text-gray-400 font-medium">Verified Sustainable Brand</p>
                        <p className="text-xs text-gray-400 font-medium">B-Corp Certified</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
