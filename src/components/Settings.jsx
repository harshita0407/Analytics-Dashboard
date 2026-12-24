import { useState } from 'react';
import {
    User,
    Bell,
    Palette,
    ShieldCheck,
    Save
} from 'lucide-react';

function Settings() {

    const [profile, setProfile] = useState({
        name: 'Harshita',
        email: 'admin@example.com'
    });

    const [notifications, setNotifications] = useState({
        email: true,
        updates: false,
        activity: true
    });

    const handleProfileChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = () => {
        alert('Settings saved successfully!');
    };

    return (
        <section id="settings" className="mt-10 text-white">

            <div className="mb-8">
                <h2 className="text-2xl font-bold">Settings</h2>
                
            </div>

            {/* Profile Settings */}

            <div className="bg-white border border-[#DFEAE6] rounded-xl p-6 mb-6 shadow-sm">

                <div className="flex items-center gap-3 mb-6">
                    <User className="text-[#16C784]" />
                    <h3 className="text-lg font-semibold">
                        Profile Settings
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>
                        <label className="text-sm text-[#82938F]">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={profile.name}
                            onChange={handleProfileChange}
                            className="w-full mt-2 p-3 rounded-lg bg-[#F5FAF8] text-[#172D2B] border border-[#DFEAE6] outline-none focus:border-[#16C784]"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-[#82938F]">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleProfileChange}
                            className="w-full mt-2 p-3 rounded-lg bg-[#F5FAF8] text-[#172D2B] border border-[#DFEAE6] outline-none focus:border-[#16C784]"
                        />
                    </div>

                </div>
            </div>

            {/* Appearance Settings */}
{/* 
            <div className="bg-white border border-[#DFEAE6] rounded-xl p-6 mb-6 shadow-sm">

                <div className="flex items-center gap-3 mb-4">
                    <Palette className="text-[#2BAE9B]" />
                    <h3 className="text-lg font-semibold">
                        Appearance
                    </h3>
                </div>

                <p className="text-sm text-[#82938F]">
                    Your dashboard is using the Nexus teal and mint theme.
                </p>

                <div className="flex gap-3 mt-4">

                    <div className="w-8 h-8 rounded-full bg-[#00534F]"></div>
                    <div className="w-8 h-8 rounded-full bg-[#16C784]"></div>
                    <div className="w-8 h-8 rounded-full bg-[#2BAE9B]"></div>
                    <div className="w-8 h-8 rounded-full bg-[#F1F8F6] border border-[#DFEAE6]"></div>

                </div>
            </div> */}

            {/* Notification Settings */}

            <div className="bg-white border border-[#DFEAE6] rounded-xl p-6 mb-6 shadow-sm">

                <div className="flex items-center gap-3 mb-6">
                    <Bell className="text-[#D69B28]" />
                    <h3 className="text-lg font-semibold">
                        Notifications
                    </h3>
                </div>

                <div className="space-y-5">

                    {[
                        {
                            name: 'email',
                            title: 'Email Notifications',
                            description: 'Receive important updates through email.'
                        },
                        {
                            name: 'updates',
                            title: 'Product Updates',
                            description: 'Get notified about new features and updates.'
                        },
                        {
                            name: 'activity',
                            title: 'Activity Alerts',
                            description: 'Receive alerts about dashboard activity.'
                        }
                    ].map((item) => (

                        <div
                            key={item.name}
                            className="flex justify-between items-center gap-4"
                        >

                            <div>
                                <h4 className="text-sm font-medium">
                                    {item.title}
                                </h4>

                                <p className="text-xs text-[#82938F] mt-1">
                                    {item.description}
                                </p>
                            </div>

                            <button
                                type="button"
                                role="switch"
                                aria-checked={notifications[item.name]}
                                onClick={() =>
                                    setNotifications({
                                        ...notifications,
                                        [item.name]: !notifications[item.name]
                                    })
                                }
                                className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
                                    notifications[item.name]
                                        ? 'bg-[#16C784]'
                                        : 'bg-[#C5D3CE]'
                                }`}
                            >
                                <span
                                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                                        notifications[item.name]
                                            ? 'translate-x-5'
                                            : 'translate-x-0'
                                    }`}
                                />
                            </button>

                        </div>

                    ))}

                </div>
            </div>

            {/* Security Settings */}

            <div className="bg-white border border-[#DFEAE6] rounded-xl p-6 mb-6 shadow-sm">

                <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck className="text-[#16A36B]" />
                    <h3 className="text-lg font-semibold">
                        Security
                    </h3>
                </div>

                <div className="flex justify-between items-center gap-4">

                    <div>
                        <h4 className="text-sm font-medium">
                            Password & Security
                        </h4>

                        <p className="text-xs text-[#82938F] mt-1">
                            Manage your account security preferences.
                        </p>
                    </div>

                    <button
                        onClick={() => alert('Password management is not available in this demo.')}
                        className="text-sm px-4 py-2 rounded-lg bg-[#E5F5EF] text-[#16776D] hover:bg-[#D5EFE5] transition"
                    >
                        Manage
                    </button>

                </div>
            </div>

            {/* Save Button */}

            <div className="flex justify-end">

                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-[#16C784] hover:bg-[#12AE70] text-white px-6 py-3 rounded-lg font-medium transition"
                >
                    <Save size={18} />
                    Save Changes
                </button>

            </div>

        </section>
    );
}

export default Settings;