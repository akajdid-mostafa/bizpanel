import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiDownload, FiSearch, FiEye } from 'react-icons/fi';
import TransactionDetailModal from '../../components/modals/TransactionDetailModal';
import FilterDateDropdown from '../../components/dropdowns/FilterDateDropdown';

export default function Sales() {
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const sales = [
        {
            id: "#ORD-001",
            customer: "Alex Morgan",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
            date: "Nov 29, 2023",
            items: 3,
            total: "$1,240.50",
            status: "Completed",
            product: {
                name: "Nike Air Max 97",
                image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=200&q=80"
            }
        },
        {
            id: "#ORD-002",
            customer: "Sarah Connor",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
            date: "Nov 28, 2023",
            items: 1,
            total: "$450.00",
            status: "Pending",
            product: {
                name: "Nike Tech Fleece",
                image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=200&q=80"
            }
        },
        {
            id: "#ORD-003",
            customer: "John Wick",
            avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80",
            date: "Nov 28, 2023",
            items: 5,
            total: "$3,400.00",
            status: "Completed",
            product: {
                name: "Nike Metcon 9",
                image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=200&q=80"
            }
        },
        {
            id: "#ORD-004",
            customer: "Jane Doe",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
            date: "Nov 27, 2023",
            items: 2,
            total: "$890.20",
            status: "Cancelled",
            product: {
                name: "Nike Dunk Low",
                image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=200&q=80"
            }
        },
        {
            id: "#ORD-005",
            customer: "Robert Downey",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
            date: "Nov 26, 2023",
            items: 4,
            total: "$2,100.00",
            status: "Completed",
            product: {
                name: "Nike Zoom Vomero",
                image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=200&q=80"
            }
        },
        {
            id: "#ORD-006",
            customer: "Emily Blunt",
            avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80",
            date: "Nov 25, 2023",
            items: 1,
            total: "$120.00",
            status: "Refunded",
            product: {
                name: "Nike Air Force 1",
                image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=200&q=80"
            }
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'Pending': return 'bg-orange-100 text-orange-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            case 'Refunded': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const handleViewTransaction = (transaction) => {
        setSelectedTransaction(transaction);
        setIsModalOpen(true);
    };

    return (
        <Layout
            title="Sales History"
            metaTitle="Sales - BizPanel"
            metaDescription="View your sales history and transactions."
        >
            <div className="flex flex-col h-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Transaction Log</h2>
                        <p className="text-gray-500">View and filter your past transactions.</p>
                    </div>
                    <button className="flex items-center gap-2 bg-white text-gray-900 border border-gray-200 px-5 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors cursor-pointer">
                        <FiDownload size={20} />
                        Export CSV
                    </button>
                </div>

                {/* Search and Filter Bar */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            className="w-full bg-white pl-12 pr-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-400"
                        />
                    </div>
                    <FilterDateDropdown onSelect={(value) => console.log(value)} />
                </div>

                {/* Sales Table */}
                <div className="bg-white rounded-3xl overflow-hidden flex-1">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="p-6 text-sm font-bold text-gray-500">Order ID</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Customer</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Date</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Items</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Total</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Status</th>
                                    <th className="p-6 text-sm font-bold text-gray-500 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sales.map((sale) => (
                                    <tr key={sale.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                                        <td className="p-6 font-bold text-gray-900">{sale.id}</td>
                                        <td className="p-6 text-gray-900">{sale.customer}</td>
                                        <td className="p-6 text-gray-500 text-sm">{sale.date}</td>
                                        <td className="p-6 text-gray-900">{sale.items}</td>
                                        <td className="p-6 font-bold text-gray-900">{sale.total}</td>
                                        <td className="p-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(sale.status)}`}>
                                                {sale.status}
                                            </span>
                                        </td>
                                        <td className="p-6 text-right">
                                            <button
                                                onClick={() => handleViewTransaction(sale)}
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
                </div>
            </div>

            <TransactionDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                transaction={selectedTransaction}
                getStatusColor={getStatusColor}
            />
        </Layout>
    );
}
