import { FiX, FiCheck } from 'react-icons/fi';

const PromoPopup = ({ isOpen, onClose, selectedPromo, onSelect }) => {
    const promos = [
        { id: 1, name: "Promo New User", discount: "10%", code: "NEWUSER10" },
        { id: 2, name: "Holiday Sale", discount: "20%", code: "HOLIDAY20" },
        { id: 3, name: "Free Shipping", discount: "$5.00", code: "FREESHIP" },
        { id: 4, name: "Flash Deal", discount: "15%", code: "FLASH15" },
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
                    <h3 className="text-xl font-bold text-gray-900">Select Promo</h3>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                        <FiX size={20} />
                    </button>
                </div>

                <div className="space-y-3">
                    {promos.map((promo) => (
                        <div
                            key={promo.id}
                            onClick={() => {
                                onSelect(promo);
                                onClose();
                            }}
                            className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center
                ${selectedPromo?.id === promo.id
                                    ? 'border-[#c3f53c] bg-[#f8fde4]'
                                    : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            <div>
                                <p className="font-bold text-gray-900">{promo.name}</p>
                                <p className="text-sm text-gray-500">Discount: {promo.discount}</p>
                            </div>
                            {selectedPromo?.id === promo.id && (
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

export default PromoPopup;
