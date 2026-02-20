import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X, ShoppingBag, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/#about' },
        { name: 'Products', href: '/#products' },
        { name: 'Impact', href: '/#impact' },
        { name: 'Contact', href: '/#contact' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'glass py-3 shadow-md' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-primary-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform">
                        <Leaf className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold font-outfit text-primary-900">Greenify</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="text-primary-900/80 hover:text-primary-600 font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ) : (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-primary-900/80 hover:text-primary-600 font-medium transition-colors"
                            >
                                {link.name}
                            </a>
                        )
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <Link to="/login" className="flex items-center gap-2 text-primary-900 hover:text-primary-600 font-bold px-4 py-2 rounded-full hover:bg-primary-50 transition-all">
                        <User className="w-5 h-5" />
                        Login
                    </Link>
                    <Link to="/header" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-primary-200 flex items-center gap-2">
                        Get Started
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <Link to="/login" className="text-primary-900 p-2">
                        <User className="w-5 h-5" />
                    </Link>
                    <button
                        className="text-primary-900 p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 flex flex-col p-6 gap-4 animate-fade-in-up h-screen">
                    {navLinks.map((link) => (
                        link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="text-xl font-bold text-primary-900 py-3 border-b border-gray-50 hover:text-primary-600"
                            >
                                {link.name}
                            </Link>
                        ) : (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-xl font-bold text-primary-900 py-3 border-b border-gray-50 hover:text-primary-600"
                            >
                                {link.name}
                            </a>
                        )
                    ))}
                    <div className="mt-4 flex flex-col gap-4">
                        <Link to="/login" className="w-full text-center py-4 border border-gray-200 rounded-xl font-bold text-primary-900 hover:bg-gray-50">
                            Log In
                        </Link>
                        <Link to="/dashboard" className="w-full text-center py-4 bg-primary-600 text-white rounded-xl font-bold shadow-lg shadow-primary-200">
                            Go to Dashboard
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
