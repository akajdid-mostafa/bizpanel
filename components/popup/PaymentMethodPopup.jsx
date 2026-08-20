import { FiX, FiCreditCard, FiDollarSign, FiSmartphone, FiCheck } from 'react-icons/fi';

const PaymentMethodPopup = ({ isOpen, onClose, selectedMethod, onSelect }) => {
    const methods = [
        { id: 'credit-card', name: "Credit Card", icon: <FiCreditCard className="text-orange-500" size={24} /> },
        { id: 'cash', name: "Cash", icon: <FiDollarSign className="text-green-500" size={24} /> },
        { id: 'e-wallet', name: "E-Wallet", icon: <FiSmartphone className="text-blue-500" size={24} /> },
    ];

    return (
        <div className={`fixed inset-0 z-60 flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
            />

            {/* Modal */}
            <div className={`relative bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Payment Method</h3>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                        <FiX size={20} />
                    </button>
                </div>

                <div className="space-y-3">
                    {methods.map((method) => (
                        <div
                            key={method.id}
                            onClick={() => {
                                onSelect(method);
                                onClose();
                            }}
                            className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-4
                ${selectedMethod?.id === method.id
                                    ? 'border-[#c3f53c] bg-[#f8fde4]'
                                    : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                                {method.icon}
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-gray-900">{method.name}</p>
                            </div>
                            {selectedMethod?.id === method.id && (
                                <div className="w-6 h-6 rounded-full bg-[#c3f53c] flex items-center justify-center">
                                    <FiCheck size={14} className="text-black" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PaymentMethodPopup;
