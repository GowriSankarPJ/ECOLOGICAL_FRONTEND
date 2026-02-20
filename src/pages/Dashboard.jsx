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
    User,
    Mail,
    MapPin,
    Calendar,
    Camera,
    Bell
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Overview');

    const handleLogout = () => {
        navigate('/');
    };

    const menuItems = [
        { name: 'Overview', icon: <LayoutDashboard size={20} /> },
        { name: 'Profile', icon: <User size={20} /> },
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

    const Overview = () => (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                            <div className="w-[60%] h-full bg-accent-gold rounded-full bg-yellow-400"></div>
                        </div>
                        <div className="flex justify-between text-xs text-primary-300">
                            <span>3 planted</span>
                            <span>5 goal</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const Profile = () => (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-outfit text-primary-900">My Profile</h1>
                    <p className="text-gray-500">Manage your personal information and impact settings.</p>
                </div>
                <button className="bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <Settings size={18} />
                    Edit Profile
                </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="md:col-span-1">
                    <div className="bg-white rounded-[32px] p-8 border border-gray-100 flex flex-col items-center text-center relative overflow-hidden">
                        <div className="w-full h-32 absolute top-0 left-0 bg-gradient-to-br from-primary-400 to-primary-600"></div>

                        <div className="relative mt-12 mb-4 group cursor-pointer">
                            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden relative">
                                <img src="https://i.pravatar.cc/300?u=user-me" alt="Profile" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Camera className="text-white" />
                                </div>
                            </div>
                            <div className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow-md text-primary-600">
                                <Award size={16} />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-primary-900 font-outfit">Alex Green</h2>
                        <p className="text-primary-600 font-medium mb-1">Eco Warrior • Level 5</p>
                        <p className="text-gray-500 text-sm mb-6">San Francisco, CA</p>

                        <div className="w-full grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-gray-900">124</p>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">Actions</p>
                            </div>
                            <div className="text-center border-l border-gray-100">
                                <p className="text-2xl font-bold text-gray-900">1.2k</p>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">Following</p>
                            </div>
                        </div>
                    </div>

                    {/* Badges Preview */}
                    <div className="mt-6 bg-white rounded-[24px] p-6 border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Award className="text-amber-500" size={20} />
                            Recent Badges
                        </h3>
                        <div className="flex gap-2 flex-wrap">
                            {['Early Adopter', 'Tree Hugger', 'Plastic Free'].map(badge => (
                                <span key={badge} className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-full border border-amber-100">
                                    {badge}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-[32px] p-8 border border-gray-100">
                        <h3 className="text-xl font-bold text-primary-900 mb-6">Personal Information</h3>

                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-sm font-medium text-gray-500 mb-1 block">Full Name</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                                        <User size={18} className="text-gray-400" />
                                        Alex Green
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500 mb-1 block">Email Address</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                                        <Mail size={18} className="text-gray-400" />
                                        alex@greenify.eco
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500 mb-1 block">Bio</label>
                                <div className="p-4 bg-gray-50 rounded-xl text-gray-900 leading-relaxed">
                                    Passionate about sustainability and reducing plastic waste. I love hiking, gardening, and helping my local community adopt greener habits. Let's make the world a better place together! 🌍
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-sm font-medium text-gray-500 mb-1 block">Location</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                                        <MapPin size={18} className="text-gray-400" />
                                        San Francisco, CA
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500 mb-1 block">Join Date</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                                        <Calendar size={18} className="text-gray-400" />
                                        March 15, 2024
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary-50 rounded-[32px] p-8 border border-primary-100 flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-primary-900 mb-1">Share your profile</h3>
                            <p className="text-primary-700 text-sm">Let others see your impact and badges.</p>
                        </div>
                        <button className="bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-primary-700 transition-colors">
                            Copy Link
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    const Placeholder = ({ title }) => (
        <div className="flex flex-col items-center justify-center h-96 text-center animate-fade-in">
            <div className="bg-gray-100 p-6 rounded-full mb-6 relative">
                <Settings className="w-12 h-12 text-gray-400" />
                <div className="absolute top-0 right-0 w-4 h-4 bg-primary-500 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-500 max-w-sm">This section is currently under construction. Check back soon for exciting new features!</p>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'Overview': return <Overview />;
            case 'Profile': return <Profile />;
            case 'My Orders': return <Placeholder title="My Orders" />;
            case 'Community': return <Placeholder title="Community Hub" />;
            case 'Settings': return <Placeholder title="Account Settings" />;
            default: return <Overview />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 font-inter">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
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
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-left ${activeTab === item.name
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
                    <div className="flex items-center gap-3 px-4 py-3 mb-2 cursor-pointer hover:bg-gray-50 rounded-xl transition-colors" onClick={() => setActiveTab('Profile')}>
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
                <header className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
                    <div className="flex items-center gap-2" onClick={() => navigate('/')}>
                        <div className="bg-primary-600 p-1.5 rounded-lg">
                            <Leaf className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold font-outfit text-primary-900">Greenify</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <img
                            src="https://i.pravatar.cc/150?u=user-me"
                            alt="User"
                            className="w-8 h-8 rounded-full border border-gray-200"
                            onClick={() => setActiveTab('Profile')}
                        />
                    </div>
                </header>

                <div className="p-6 lg:p-10 max-w-7xl mx-auto pb-24 md:pb-10">
                    {renderContent()}
                </div>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-3 z-20 safe-area-bottom pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                {menuItems.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => setActiveTab(item.name)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${activeTab === item.name ? 'text-primary-600' : 'text-gray-400'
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
