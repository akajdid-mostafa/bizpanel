import { FiSearch } from 'react-icons/fi';
import FilterDropdown from '../dropdowns/FilterDropdown';
import ActionDropdown from '../dropdowns/ActionDropdown';

export default function OrderListTable({ orders, onAction }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'On Delivery': return 'bg-green-100 text-green-700';
            case 'Pending': return 'bg-orange-100 text-orange-700';
            case 'Removed': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="bg-white p-6 rounded-3xl flex-none">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                <h3 className="text-lg font-bold text-gray-900">Order List</h3>
                <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-gray-50 pl-10 pr-4 py-2 rounded-xl text-sm border-none focus:ring-2 focus:ring-[#c3f53c] outline-none placeholder-gray-300 text-gray-600"
                        />
                    </div>
                    <FilterDropdown
                        options={['All Status', 'On Delivery', 'Pending', 'Removed']}
                        onSelect={(val) => console.log(val)}
                    />
                </div>
            </div>

            <div className="overflow-y-auto">
                <table className="w-full text-left border-collapse min-w-[1000px]">
                    <thead>
                        <tr className="border-b border-gray-100 text-xs uppercase text-gray-400 font-bold tracking-wider">
                            <th className="p-4 w-4"><input type="checkbox" className="rounded border-gray-300 text-[#c3f53c] focus:ring-[#c3f53c]" /></th>
                            <th className="p-4">Customer ID</th>
                            <th className="p-4">Order Date</th>
                            <th className="p-4">Product Name</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Amounts</th>
                            <th className="p-4">Status</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {orders.map((order, i) => (
                            <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                                <td className="p-4"><input type="checkbox" className="rounded border-gray-300 text-[#c3f53c] focus:ring-[#c3f53c]" /></td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <img src={order.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                                        <span className="font-bold text-gray-900">ID: {order.id}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-gray-500">{order.date}</td>
                                <td className="p-4 font-bold text-gray-900">{order.product}</td>
                                <td className="p-4 text-gray-500">{order.qty}</td>
                                <td className="p-4 font-bold text-gray-900">{order.amount}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <ActionDropdown
                                        options={['View Details', 'Edit Order', 'Delete']}
                                        onSelect={(option) => onAction(option, order)}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
