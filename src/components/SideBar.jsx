import {
    LayoutDashboard,
    ChartNoAxesCombined,
    Users,
    Receipt,
    Settings
} from 'lucide-react';

import { useState } from 'react';

const SideBar = ({ isOpen, onClose }) => {

    const [activeLink, setActiveLink] = useState('overview');

    return (
        <>
            {/* Background overlay */}

            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/40 z-40"
                ></div>
            )}

            {/* Sidebar */}

            <aside className={`
                fixed top-0 left-0 z-50
                w-64 h-screen
                bg-[#00534F] border-r border-[#176B64]
                px-5 py-8
                transition-transform duration-300
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>

                {/* Close Button */}

                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 text-white text-2xl"
                >
                    ×
                </button>

                {/* Logo */}

                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-white">
                        Nexus
                    </h2>

                    <p className="text-[#A8C9C0] text-xs mt-1">
                        Analytics Dashboard
                    </p>
                </div>

                {/* Navigation */}

                <nav className="flex flex-col gap-3">

                    <a
                        href="#overview"
                        onClick={() => {
                            setActiveLink('overview');
                            onClose();
                        }}
                        className={`px-4 py-3 rounded-lg flex items-center gap-3 transition ${
                            activeLink === 'overview'
                                ? 'bg-[#16776D] text-white'
                                : 'text-[#B5D0C9] hover:bg-[#12665F] hover:text-white'
                        }`}
                    >
                        <LayoutDashboard size={20} />
                        Dashboard
                    </a>

                    <a
                        href="#analytics"
                        onClick={() => {
                            setActiveLink('analytics');
                            onClose();
                        }}
                        className={`px-4 py-3 rounded-lg flex items-center gap-3 transition ${
                            activeLink === 'analytics'
                                ? 'bg-[#16776D] text-white'
                                : 'text-[#B5D0C9] hover:bg-[#12665F] hover:text-white'
                        }`}
                    >
                        <ChartNoAxesCombined size={20} />
                        Analytics
                    </a>

                    <a
                        href="#transactions"
                        onClick={() => {
                            setActiveLink('transactions');
                            onClose();
                        }}
                        className={`px-4 py-3 rounded-lg flex items-center gap-3 transition ${
                            activeLink === 'transactions'
                                ? 'bg-[#16776D] text-white'
                                : 'text-[#B5D0C9] hover:bg-[#12665F] hover:text-white'
                        }`}
                    >
                        <Receipt size={20} />
                        Transactions
                    </a>

                    <a
                        href="#users"
                        onClick={() => {
                            setActiveLink('users');
                            onClose();
                        }}
                        className={`px-4 py-3 rounded-lg flex items-center gap-3 transition ${
                            activeLink === 'users'
                                ? 'bg-[#16776D] text-white'
                                : 'text-[#B5D0C9] hover:bg-[#12665F] hover:text-white'
                        }`}
                    >
                        <Users size={20} />
                        Users
                    </a>

                    <a
                        href="#settings"
                        onClick={() => {
                            setActiveLink('settings');
                            onClose();
                        }}
                        className={`px-4 py-3 rounded-lg flex items-center gap-3 transition ${
                            activeLink === 'settings'
                                ? 'bg-[#16776D] text-white'
                                : 'text-[#B5D0C9] hover:bg-[#12665F] hover:text-white'
                        }`}
                    >
                        <Settings size={20} />
                        Settings
                    </a>

                </nav>

            </aside>
        </>
    );
};

export default SideBar;