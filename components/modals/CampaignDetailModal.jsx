import { useState, useEffect } from 'react';
import { FiX, FiTrendingUp, FiUsers, FiMousePointer, FiCalendar, FiDollarSign } from 'react-icons/fi';

const CampaignDetailModal = ({ isOpen, onClose, campaign }) => {
    const [isRendered, setIsRendered] = useState(false);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            const timer = setTimeout(() => setShow(true), 10);
            return () => clearTimeout(timer);
        } else {
            setShow(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />

            {/* Modal */}
            <div
                className={`relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl transform transition-all duration-300 ${show ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Campaign Details</h2>
                        <p className="text-sm text-gray-500">ID: <span className="font-mono text-gray-900">#{campaign?.id}</span></p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 max-h-[70vh] overflow-y-auto">
                    <div className="flex items-start justify-between mb-8">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{campaign?.name}</h3>
                            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${campaign?.color}`}>
                                {campaign?.status}
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500 mb-1">Budget Spent</p>
                            <p className="text-xl font-bold text-gray-900">$1,240 / $5,000</p>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-sm font-bold mb-2">
                                <FiUsers /> Total Reach
                            </div>
                            <p className="text-2xl font-bold text-gray-900">{campaign?.reach}</p>
                            <p className="text-xs text-green-600 font-bold mt-1">+12% vs last week</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-sm font-bold mb-2">
                                <FiMousePointer /> Total Clicks
                            </div>
                            <p className="text-2xl font-bold text-gray-900">{campaign?.clicks}</p>
                            <p className="text-xs text-green-600 font-bold mt-1">+5% vs last week</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-sm font-bold mb-2">
                                <FiTrendingUp /> Conversion Rate
                            </div>
                            <p className="text-2xl font-bold text-gray-900">{campaign?.conversion}</p>
                            <p className="text-xs text-red-500 font-bold mt-1">-2% vs last week</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-3">Campaign Overview</h4>
                            <p className="text-gray-600 leading-relaxed">
                                This campaign targets new customers with a 20% discount on their first purchase. The goal is to increase user acquisition and brand awareness during the holiday season.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-bold text-gray-900 mb-3">Schedule</h4>
                                <div className="flex items-center gap-3 text-gray-600">
                                    <FiCalendar />
                                    <span>Nov 1, 2023 - Nov 30, 2023</span>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-3">Target Audience</h4>
                                <div className="flex items-center gap-3 text-gray-600">
                                    <FiUsers />
                                    <span>New Customers (Age 18-35)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-white rounded-b-3xl flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CampaignDetailModal;
