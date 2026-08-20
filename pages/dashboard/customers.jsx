import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiPlus, FiSearch } from 'react-icons/fi';
import CreateCustomerDrawer from '../../components/drawers/CreateCustomerDrawer';
import EditCustomerModal from '../../components/modals/EditCustomerModal';
import DeleteCustomerModal from '../../components/modals/DeleteCustomerModal';
import ActionDropdown from '../../components/dropdowns/ActionDropdown';
import FilterDateDropdown from '../../components/dropdowns/FilterDateDropdown';

export default function Customers() {
    const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const customers = [
        { id: 1, name: "Alex Morgan", email: "alex.morgan@example.com", status: "Active", spent: "$1,240.50", lastOrder: "2 mins ago", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" },
        { id: 2, name: "Sarah Connor", email: "sarah.c@example.com", status: "Inactive", spent: "$450.00", lastOrder: "15 days ago", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
        { id: 3, name: "John Wick", email: "john.w@example.com", status: "Active", spent: "$3,400.00", lastOrder: "1 hour ago", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80" },
        { id: 4, name: "Jane Doe", email: "jane.doe@example.com", status: "Active", spent: "$890.20", lastOrder: "3 days ago", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" },
        { id: 5, name: "Robert Downey", email: "robert.d@example.com", status: "Active", spent: "$2,100.00", lastOrder: "1 week ago", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" },
        { id: 6, name: "Emily Blunt", email: "emily.b@example.com", status: "Inactive", spent: "$120.00", lastOrder: "2 months ago", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" },
    ];

    const handleAction = (action, customer) => {
        setSelectedCustomer(customer);
        if (action === 'Edit') {
            setIsEditModalOpen(true);
        } else if (action === 'Delete') {
            setIsDeleteModalOpen(true);
        }
    };

    return (
        <Layout
            title="Customers"
            metaTitle="Customers - BizPanel"
            metaDescription="Manage your customer database."
        >
            <div className="flex flex-col h-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Customer Management</h2>
                        <p className="text-gray-500">View and manage customer profiles.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateDrawerOpen(true)}
                        className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                        <FiPlus size={20} />
                        Add Customer
                    </button>
                </div>

                {/* Search and Filter Bar */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search customers..."
                            className="w-full bg-white pl-12 pr-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-400"
                        />
                    </div>
                    <FilterDateDropdown onSelect={(val) => console.log(val)} />
                </div>

                {/* Customers List */}
                <div className="bg-white rounded-3xl overflow-hidden flex-1">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="p-6 text-sm font-bold text-gray-500">Customer</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Status</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Total Spent</th>
                                    <th className="p-6 text-sm font-bold text-gray-500">Last Order</th>
                                    <th className="p-6 text-sm font-bold text-gray-500 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map((customer) => (
                                    <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                                        <td className="p-6">
                                            <div className="flex items-center gap-4">
                                                <img src={customer.avatar} alt={customer.name} className="w-10 h-10 rounded-full object-cover" />
                                                <div>
                                                    <h4 className="font-bold text-gray-900">{customer.name}</h4>
                                                    <p className="text-sm text-gray-500">{customer.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${customer.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {customer.status}
                                            </span>
                                        </td>
                                        <td className="p-6 font-bold text-gray-900">{customer.spent}</td>
                                        <td className="p-6 text-gray-500 text-sm">{customer.lastOrder}</td>
                                        <td className="p-6 text-right">
                                            <div className="flex justify-end">
                                                <ActionDropdown
                                                    options={['Edit', 'Delete']}
                                                    onSelect={(action) => handleAction(action, customer)}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <CreateCustomerDrawer
                isOpen={isCreateDrawerOpen}
                onClose={() => setIsCreateDrawerOpen(false)}
            />

            <EditCustomerModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                customer={selectedCustomer}
            />

            <DeleteCustomerModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                customer={selectedCustomer}
            />
        </Layout>
    );
}
