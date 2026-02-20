import React, { useState } from 'react';
import { Leaf, Mail, Lock, ArrowRight, Facebook } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login/signup
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-primary-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl w-full bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row">

                {/* Form Side */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="bg-primary-600 p-1.5 rounded-lg">
                            <Leaf className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold font-outfit text-primary-900">Greenify</span>
                    </div>

                    <h2 className="text-3xl font-bold font-outfit text-primary-900 mb-2">
                        {isLogin ? 'Welcome Back!' : 'Join the Movement'}
                    </h2>
                    <p className="text-gray-500 mb-8">
                        {isLogin ? 'Enter your details to access your eco-dashboard.' : 'Start your sustainable journey today.'}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="email"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="password"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500" />
                                <span className="text-sm text-gray-500">Remember me</span>
                            </label>
                            {isLogin && (
                                <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot Password?</a>
                            )}
                        </div>

                        <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-200">
                            {isLogin ? 'Sign In' : 'Create Account'}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>

                    <div className="mt-8 relative flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                        <span className="relative bg-white px-4 text-sm text-gray-500">Or continue with</span>
                    </div>

                    <div className="mt-6 flex gap-4">
                        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                            Google
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                            <Facebook className="w-5 h-5 text-blue-600" />
                            Facebook
                        </button>
                    </div>

                    <p className="mt-8 text-center text-gray-600">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button onClick={() => setIsLogin(!isLogin)} className="text-primary-600 font-bold hover:underline">
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>
                    </p>
                </div>

                {/* Image Side */}
                <div className="md:w-1/2 relative bg-primary-600 hidden md:block overflow-hidden">
                    <img
                        src="/hero-image.png"
                        alt="Nature"
                        className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-primary-900/90 flex flex-col justify-between p-12 text-white">
                        <div>
                            <p className="text-primary-200 font-medium mb-2">Sustainability First</p>
                            <h3 className="text-4xl font-bold font-outfit leading-tight">Be part of the solution, not the pollution.</h3>
                        </div>

                        <div className="space-y-6">
                            <div className="flex gap-4 items-center">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl font-bold">1</div>
                                <p className="text-lg">Track your carbon footprint daily</p>
                            </div>
                            <div className="flex gap-4 items-center">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl font-bold">2</div>
                                <p className="text-lg">Earn rewards for eco-friendly choices</p>
                            </div>
                            <div className="flex gap-4 items-center">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl font-bold">3</div>
                                <p className="text-lg">Connect with a global green community</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 opacity-80">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-primary-600 bg-gray-200 bg-cover" style={{ backgroundImage: `url(https://i.pravatar.cc/150?u=user${i + 10})` }}></div>
                                ))}
                            </div>
                            <p className="text-sm">Join 250k+ members</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
