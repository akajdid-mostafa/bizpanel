import Modal from './Modal';

export default function ViewOrderModal({ isOpen, onClose, order, getStatusColor }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Order Details"
        >
            <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                    <img src={order?.avatar} alt="" className="w-16 h-16 rounded-xl object-cover" />
                    <div>
                        <p className="text-sm text-gray-500">Order ID</p>
                        <p className="text-xl font-bold text-gray-900">#{order?.id}</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Product</p>
                        <p className="font-bold text-gray-900">{order?.product}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Date</p>
                        <p className="font-bold text-gray-900">{order?.date}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Quantity</p>
                        <p className="font-bold text-gray-900">{order?.qty}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</p>
                        <p className="font-bold text-gray-900">{order?.amount}</p>
                    </div>
                    <div className="col-span-2 space-y-1">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Status</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order?.status)}`}>
                            {order?.status}
                        </span>
                    </div>
                </div>
                <div className="pt-4 border-t border-gray-100">
                    <button
                        onClick={onClose}
                        className="w-full py-3 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
}
