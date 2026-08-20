import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiBell, FiInfo, FiCheckCircle, FiAlertTriangle, FiTrash2, FiCheck, FiClock } from 'react-icons/fi';

export default function Notifications() {
    const [activeTab, setActiveTab] = useState('all');

    // Mock Data
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "New Order Received",
            message: "Order #ORD-001 has been placed by Alex Morgan.",
            time: "2 mins ago",
            type: "order",
            read: false,
            icon: FiBell,
            color: "bg-blue-100 text-blue-600"
        },
        {
            id: 2,
            title: "System Update",
            message: "System maintenance scheduled for tonight at 12:00 AM.",
            time: "1 hour ago",
            type: "system",
            read: false,
            icon: FiInfo,
            color: "bg-purple-100 text-purple-600"
        },
        {
            id: 3,
            title: "Payment Successful",
            message: "Payment for Order #ORD-005 has been confirmed.",
            time: "3 hours ago",
            type: "payment",
            read: true,
            icon: FiCheckCircle,
            color: "bg-green-100 text-green-600"
        },
        {
            id: 4,
            title: "Stock Alert",
            message: "Nike Air Max 97 is running low on stock (Only 2 left).",
            time: "5 hours ago",
            type: "alert",
            read: true,
            icon: FiAlertTriangle,
            color: "bg-orange-100 text-orange-600"
        },
        {
            id: 5,
            title: "New Customer Registered",
            message: "John Wick has created a new account.",
            time: "1 day ago",
            type: "user",
            read: true,
            icon: FiBell,
            color: "bg-gray-100 text-gray-600"
        },
    ]);

    const filteredNotifications = notifications.filter(notif => {
        if (activeTab === 'unread') return !notif.read;
        if (activeTab === 'archived') return notif.read; // Assuming 'read' acts as archived for this simple demo, or we could add an 'archived' field
        return true;
    });

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const deleteNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <Layout
            title="Notifications"
            metaTitle="Notifications - BizPanel"
            metaDescription="View your latest notifications and updates."
        >
            <div className="flex flex-col h-full">
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
                        <p className="text-gray-500">Stay updated with the latest activity.</p>
                    </div>
                    <button
                        onClick={markAllAsRead}
                        className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2 cursor-pointer"
                    >
                        <FiCheckCircle />
                        Mark all as read
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 border-b border-gray-200">
                    {['all', 'unread', 'archived'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 font-bold text-sm capitalize transition-all border-b-2 cursor-pointer ${activeTab === tab ? 'border-[#c3f53c] text-black' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="bg-white rounded-3xl overflow-hidden flex-1 p-6">
                    {filteredNotifications.length > 0 ? (
                        <div className="space-y-4">
                            {filteredNotifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`relative flex items-start gap-4 p-4 rounded-2xl transition-all ${notification.read ? 'bg-white hover:bg-gray-50' : 'bg-blue-50/50 hover:bg-blue-50'}`}
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${notification.color}`}>
                                        <notification.icon size={20} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className={`font-bold text-base truncate ${notification.read ? 'text-gray-900' : 'text-gray-900'}`}>
                                                {notification.title}
                                                {!notification.read && (
                                                    <span className="ml-2 inline-block w-2 h-2 rounded-full bg-red-500 align-middle"></span>
                                                )}
                                            </h4>
                                            <span className="text-xs text-gray-400 flex items-center gap-1 whitespace-nowrap">
                                                <FiClock size={12} />
                                                {notification.time}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm mb-2">{notification.message}</p>

                                        <div className="flex gap-2">
                                            {!notification.read && (
                                                <button
                                                    onClick={() => markAsRead(notification.id)}
                                                    className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                                                >
                                                    <FiCheck size={12} /> Mark as read
                                                </button>
                                            )}
                                            <button
                                                onClick={() => deleteNotification(notification.id)}
                                                className="text-xs font-medium text-gray-400 hover:text-red-600 flex items-center gap-1 transition-colors"
                                            >
                                                <FiTrash2 size={12} /> Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 text-center">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                                <FiBell size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">No notifications</h3>
                            <p className="text-gray-500">You're all caught up! Check back later.</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
