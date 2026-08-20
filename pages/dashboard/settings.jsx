import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiBell, FiLock, FiGlobe, FiMoon, FiToggleRight, FiToggleLeft, FiChevronRight } from 'react-icons/fi';

export default function Settings() {
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        marketing: false,
        updates: true
    });

    const [security, setSecurity] = useState({
        twoFactor: true,
        loginAlerts: false
    });

    const toggleNotification = (key) => {
        setNotifications({ ...notifications, [key]: !notifications[key] });
    };

    const toggleSecurity = (key) => {
        setSecurity({ ...security, [key]: !security[key] });
    };

    return (
        <Layout
            title="Settings"
            metaTitle="Settings - BizPanel"
            metaDescription="Manage your application settings."
        >
            <div className="max-w-4xl mx-auto space-y-8">

                {/* General Settings */}
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <FiGlobe className="text-gray-400" /> General
                    </h3>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div>
                                <p className="font-bold text-gray-900">Language</p>
                                <p className="text-sm text-gray-500">Select your preferred language</p>
                            </div>
                            <select className="bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#c3f53c] focus:border-[#c3f53c] block p-2.5 outline-none font-bold cursor-pointer">
                                <option value="en">English (US)</option>
                                <option value="fr">French</option>
                                <option value="es">Spanish</option>
                                <option value="id">Indonesian</option>
                            </select>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div>
                                <p className="font-bold text-gray-900">Timezone</p>
                                <p className="text-sm text-gray-500">Set your local timezone</p>
                            </div>
                            <select className="bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#c3f53c] focus:border-[#c3f53c] block p-2.5 outline-none font-bold cursor-pointer">
                                <option value="utc-7">Pacific Time (US & Canada)</option>
                                <option value="utc+7">Bangkok, Hanoi, Jakarta</option>
                                <option value="utc">UTC</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <FiBell className="text-gray-400" /> Notifications
                    </h3>
                    <div className="space-y-4">
                        <ToggleItem
                            label="Email Notifications"
                            description="Receive emails about your account activity"
                            checked={notifications.email}
                            onChange={() => toggleNotification('email')}
                        />
                        <ToggleItem
                            label="Push Notifications"
                            description="Receive push notifications on your device"
                            checked={notifications.push}
                            onChange={() => toggleNotification('push')}
                        />
                        <ToggleItem
                            label="Marketing Emails"
                            description="Receive emails about new products and offers"
                            checked={notifications.marketing}
                            onChange={() => toggleNotification('marketing')}
                        />
                    </div>
                </div>

                {/* Security */}
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <FiLock className="text-gray-400" /> Security
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors group">
                            <div>
                                <p className="font-bold text-gray-900">Change Password</p>
                                <p className="text-sm text-gray-500">Update your password regularly</p>
                            </div>
                            <FiChevronRight className="text-gray-400 group-hover:text-gray-600" />
                        </div>
                        <ToggleItem
                            label="Two-Factor Authentication"
                            description="Add an extra layer of security to your account"
                            checked={security.twoFactor}
                            onChange={() => toggleSecurity('twoFactor')}
                        />
                    </div>
                </div>

                {/* Appearance */}
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <FiMoon className="text-gray-400" /> Appearance
                    </h3>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl opacity-60 cursor-not-allowed">
                        <div>
                            <p className="font-bold text-gray-900">Dark Mode</p>
                            <p className="text-sm text-gray-500">Switch between light and dark themes (Coming Soon)</p>
                        </div>
                        <FiToggleLeft className="text-gray-400 text-3xl" />
                    </div>
                </div>

            </div>
        </Layout>
    );
}

const ToggleItem = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
        <div>
            <p className="font-bold text-gray-900">{label}</p>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        <button
            onClick={onChange}
            className={`text-3xl transition-colors ${checked ? 'text-[#c3f53c]' : 'text-gray-300'}`}
        >
            {checked ? <FiToggleRight /> : <FiToggleLeft />}
        </button>
    </div>
);
