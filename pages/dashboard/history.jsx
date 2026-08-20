import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiSearch, FiEye, FiRefreshCw, FiActivity, FiDollarSign, FiBox, FiSettings, FiUser, FiCheckCircle } from 'react-icons/fi';
import FilterDateDropdown from '../../components/dropdowns/FilterDateDropdown';
import SelectDropdown from '../../components/dropdowns/SelectDropdown';
import TransactionDetailModal from '../../components/modals/TransactionDetailModal';
import RefundDetailModal from '../../components/modals/RefundDetailModal';

export default function History() {
    const [activeTab, setActiveTab] = useState('transactions');
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRefund, setSelectedRefund] = useState(null);
    const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);

    const transactions = [
        {
            id: "#ORD-001",
            customer: "Alex Morgan",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
            date: "Nov 29, 2023, 10:30 AM",
            paymentMethod: "Credit Card",
            status: "Paid",
            amount: "$1,240.50",
            handledBy: "Sarah Staff",
            items: 3,
            product: { name: "Nike Air Max 97", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=200&q=80" }
        },
        {
            id: "#ORD-002",
            customer: "John Wick",
            avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80",
            date: "Nov 28, 2023, 02:15 PM",
            paymentMethod: "QRIS",
            status: "Pending",
            amount: "$3,400.00",
            handledBy: "Mike Staff",
            items: 5,
            product: { name: "Nike Metcon 9", image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=200&q=80" }
        },
        {
            id: "#ORD-003",
            customer: "Jane Doe",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
            date: "Nov 27, 2023, 09:00 AM",
            paymentMethod: "Transfer",
            status: "Canceled",
            amount: "$890.20",
            handledBy: "System",
            items: 2,
            product: { name: "Nike Dunk Low", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=200&q=80" }
        },
    ];

    const refunds = [
        {
            id: "#REF-001",
            orderId: "#ORD-006",
            customer: "Emily Blunt",
            date: "Nov 25, 2023",
            amount: "$120.00",
            reason: "Defective Item",
            handledBy: "Manager",
            status: "Refunded"
        }
    ];

    const activities = [
        { id: 1, user: "Alex Morgan", action: "Created new order #ORD-2023-001", time: "2 mins ago", icon: FiDollarSign, color: "bg-green-100 text-green-600" },
        { id: 2, user: "Sarah Connor", action: "Updated product stock for 'Nike Air Max'", time: "15 mins ago", icon: FiBox, color: "bg-blue-100 text-blue-600" },
        { id: 3, user: "System", action: "Automatic backup completed", time: "1 hour ago", icon: FiSettings, color: "bg-gray-100 text-gray-600" },
        { id: 4, user: "John Wick", action: "Registered as a new customer", time: "2 hours ago", icon: FiUser, color: "bg-purple-100 text-purple-600" },
        { id: 5, user: "Jane Doe", action: "Completed payment for #ORD-2023-005", time: "3 hours ago", icon: FiCheckCircle, color: "bg-[#c3f53c] text-black" },
        { id: 6, user: "Admin", action: "Changed system settings", time: "5 hours ago", icon: FiActivity, color: "bg-orange-100 text-orange-600" },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'bg-green-100 text-green-700';
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'Refunded': return 'bg-purple-100 text-purple-700';
            case 'Pending': return 'bg-orange-100 text-orange-700';
            case 'Canceled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const handleViewTransaction = (transaction) => {
        setSelectedTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleViewRefund = (refund) => {
        setSelectedRefund(refund);
        setIsRefundModalOpen(true);
    };

    return (
        <Layout
            title="History"
            metaTitle="History - BizPanel"
            metaDescription="View transaction history, refunds, and activity logs."
        >
            <div className="flex flex-col h-full">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">History Log</h2>
                    <p className="text-gray-500">Track all transactions, refunds, and system activities.</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 border-b border-gray-200">
                    {['transactions', 'refunds', 'activity'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 font-bold text-sm capitalize transition-all border-b-2 ${activeTab === tab ? 'border-[#c3f53c] text-black' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            {tab === 'activity' ? 'Activity Log' : tab}
                        </button>
                    ))}
                </div>

                {/* Filters (Only for Transactions & Refunds) */}
                {activeTab !== 'activity' && (
                    <div className="flex flex-col xl:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder={`Search ${activeTab}...`}
                                className="w-full bg-white pl-12 pr-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-400"
                            />
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <FilterDateDropdown onSelect={(val) => console.log(val)} />
                            <SelectDropdown
                                label="Status"
                                options={[
                                    { label: 'All Status', value: 'all' },
                                    { label: 'Paid', value: 'paid' },
                                    { label: 'Pending', value: 'pending' },
                                    { label: 'Canceled', value: 'canceled' }
                                ]}
                            />
                            <SelectDropdown
                                label="Payment"
                                options={[
                                    { label: 'All Methods', value: 'all' },
                                    { label: 'Credit Card', value: 'card' },
                                    { label: 'QRIS', value: 'qris' },
                                    { label: 'Transfer', value: 'transfer' }
                                ]}
                            />
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="bg-white rounded-3xl overflow-hidden flex-1">
                    {activeTab === 'transactions' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="p-6 text-sm font-bold text-gray-500">Transaction ID</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Customer</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Date & Time</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Payment</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Status</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Amount</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Handled By</th>
                                        <th className="p-6 text-sm font-bold text-gray-500 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactions.map((trx) => (
                                        <tr key={trx.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                            <td className="p-6 font-bold text-gray-900">{trx.id}</td>
                                            <td className="p-6 text-gray-900">{trx.customer}</td>
                                            <td className="p-6 text-gray-500 text-sm">{trx.date}</td>
                                            <td className="p-6 text-gray-900">{trx.paymentMethod}</td>
                                            <td className="p-6">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(trx.status)}`}>
                                                    {trx.status}
                                                </span>
                                            </td>
                                            <td className="p-6 font-bold text-gray-900">{trx.amount}</td>
                                            <td className="p-6 text-gray-500 text-sm">{trx.handledBy}</td>
                                            <td className="p-6 text-right">
                                                <button
                                                    onClick={() => handleViewTransaction(trx)}
                                                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    <FiEye size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'refunds' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="p-6 text-sm font-bold text-gray-500">Refund ID</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Order ID</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Customer</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Date</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Reason</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Amount</th>
                                        <th className="p-6 text-sm font-bold text-gray-500">Status</th>
                                        <th className="p-6 text-sm font-bold text-gray-500 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {refunds.map((ref) => (
                                        <tr key={ref.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                            <td className="p-6 font-bold text-gray-900">{ref.id}</td>
                                            <td className="p-6 text-gray-500">{ref.orderId}</td>
                                            <td className="p-6 text-gray-900">{ref.customer}</td>
                                            <td className="p-6 text-gray-500 text-sm">{ref.date}</td>
                                            <td className="p-6 text-gray-900">{ref.reason}</td>
                                            <td className="p-6 font-bold text-red-600">-{ref.amount}</td>
                                            <td className="p-6">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(ref.status)}`}>
                                                    {ref.status}
                                                </span>
                                            </td>
                                            <td className="p-6 text-right">
                                                <button
                                                    onClick={() => handleViewRefund(ref)}
                                                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    <FiRefreshCw size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'activity' && (
                        <div className="p-6">
                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-8 before:w-0.5 before:-translate-x-px before:bg-gray-100 before:h-full before:content-['']">
                                {activities.map((activity) => (
                                    <div key={activity.id} className="relative flex items-start gap-6 group">
                                        <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${activity.color} group-hover:scale-110 transition-transform`}>
                                            <activity.icon size={24} />
                                        </div>
                                        <div className="flex-1 py-2">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-bold text-gray-900 text-lg">{activity.user}</h4>
                                                    <p className="text-gray-600">{activity.action}</p>
                                                </div>
                                                <span className="text-sm text-gray-400 font-medium whitespace-nowrap">{activity.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <TransactionDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                transaction={selectedTransaction}
                getStatusColor={getStatusColor}
            />

            <RefundDetailModal
                isOpen={isRefundModalOpen}
                onClose={() => setIsRefundModalOpen(false)}
                refund={selectedRefund}
            />
        </Layout>
    );
}
