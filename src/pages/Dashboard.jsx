import React, { useState } from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    Settings,
    LogOut,
    Leaf,
    TrendingUp,
    Award,
    Calendar
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Overview');

    const handleLogout = () => {
        navigate('/');
    };

    const menuItems = [
        { name: 'Overview', icon: <LayoutDashboard size={20} /> },
        { name: 'My Orders', icon: <ShoppingBag size={20} /> },
        { name: 'Community', icon: <Users size={20} /> },
        { name: 'Settings', icon: <Settings size={20} /> },
    ];

    const stats = [
        {
            title: 'Carbon Saved',
            value: '124 kg',
            change: '+12%',
            icon: <Leaf className="text-green-600" />,
            bg: 'bg-green-100'
        },
        {
            title: 'Trees Planted',
            value: '15',
            change: '+3 new',
            icon: <TrendingUp className="text-blue-600" />,
            bg: 'bg-blue-100'
        },
        {
            title: 'Eco Points',
            value: '2,450',
            change: 'Silver Tier',
            icon: <Award className="text-amber-600" />,
            bg: 'bg-amber-100'
        },
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-inter">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2">
                    <div className="bg-primary-600 p-1.5 rounded-lg">
                        <Leaf className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold font-outfit text-primary-900">Greenify</span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => setActiveTab(item.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === item.name
                                    ? 'bg-primary-50 text-primary-600'
                                    : 'text-gray-500 hover:bg-gray-100'
                                }`}
                        >
                            {item.icon}
                            {item.name}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3 px-4 py-3 mb-2">
                        <img src="https://i.pravatar.cc/150?u=user-me" alt="User" className="w-10 h-10 rounded-full bg-gray-200" />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">Alex Green</p>
                            <p className="text-xs text-gray-500 truncate">alex@greenify.eco</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors text-sm font-medium"
                    >
                        <LogOut size={18} />
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {/* Mobile Header */}
                <header className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary-600 p-1.5 rounded-lg">
                            <Leaf className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold font-outfit text-primary-900">Greenify</span>
                    </div>
                    <button className="p-2 text-gray-500">
                        <ShoppingBag size={24} />
                    </button>
                </header>

                <div className="p-6 lg:p-10 max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-3xl font-bold font-outfit text-primary-900">Dashboard</h1>
                            <p className="text-gray-500">Welcome back, Alex! Here’s your impact overview.</p>
                        </div>
                        <button className="bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200 flex items-center gap-2">
                            <ShoppingBag size={18} />
                            New Order
                        </button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        {stats.map((stat) => (
                            <div key={stat.title} className="bg-white p-6 rounded-[24px] border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-2xl ${stat.bg}`}>
                                        {stat.icon}
                                    </div>
                                    <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
                                        {stat.change}
                                    </span>
                                </div>
                                <h3 className="text-gray-500 font-medium mb-1">{stat.title}</h3>
                                <p className="text-3xl font-bold font-outfit text-gray-900">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Recent Activity Section */}
                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 bg-white rounded-[32px] border border-gray-100 p-6 md:p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold font-outfit text-primary-900">Recent Activity</h3>
                                <button className="text-primary-600 text-sm font-bold hover:underline">View All</button>
                            </div>

                            <div className="space-y-6">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors border border-transparent hover:border-gray-100">
                                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                                            <ShoppingBag size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-gray-900">Ordered Bamboo Utensils</h4>
                                            <p className="text-sm text-gray-500">Yesterday at 4:30 PM</p>
                                        </div>
                                        <span className="font-bold text-primary-600">-$24.00</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Impact Goal */}
                        <div className="bg-primary-900 rounded-[32px] p-8 text-white relative overflow-hidden flex flex-col justify-between">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

                            <div>
                                <div className="flex items-center gap-2 mb-2 text-primary-200">
                                    <Award size={18} />
                                    <span className="text-sm font-bold uppercase tracking-wider">Weekly Goal</span>
                                </div>
                                <h3 className="text-2xl font-bold font-outfit mb-4">Plant 5 Trees</h3>
                                <p className="text-primary-200 text-sm mb-6">
                                    You're 60% there! Purchase one more sustainable kit to reach your goal.
                                </p>
                            </div>

                            <div>
                                <div className="w-full bg-white/20 h-2 rounded-full mb-2">
                                    <div className="w-[60%] h-full bg-accent-gold rounded-full"></div>
                                </div>
                                <div className="flex justify-between text-xs text-primary-300">
                                    <span>3 planted</span>
                                    <span>5 goal</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-3 z-20 safe-area-bottom">
                {menuItems.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => setActiveTab(item.name)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-lg ${activeTab === item.name ? 'text-primary-600' : 'text-gray-400'
                            }`}
                    >
                        {item.icon}
                        <span className="text-[10px] font-medium">{item.name}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
};

export default Dashboard;
