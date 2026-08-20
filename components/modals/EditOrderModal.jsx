import Modal from './Modal';
import { FiSave } from 'react-icons/fi';

export default function EditOrderModal({ isOpen, onClose, order }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Edit Order"
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Product</label>
                    <select
                        defaultValue={order?.product}
                        className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all appearance-none cursor-pointer text-gray-900"
                    >
                        <option value="Nike Waffle Debut">Nike Waffle Debut</option>
                        <option value="Nike Tech">Nike Tech</option>
                        <option value="Nike V2K Run New">Nike V2K Run New</option>
                        <option value="Nike P-6000">Nike P-6000</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Quantity</label>
                        <input
                            type="number"
                            defaultValue={order?.qty}
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Amount ($)</label>
                        <input
                            type="text"
                            defaultValue={order?.amount?.replace('$ ', '')}
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Status</label>
                    <div className="flex gap-2">
                        {['Pending', 'On Delivery', 'Completed'].map((status) => (
                            <button
                                key={status}
                                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors focus:ring-2 focus:ring-[#c3f53c] focus:border-[#c3f53c] ${order?.status === status ? 'border-[#c3f53c] bg-[#faffe5] text-black' : 'border-gray-200 text-gray-700 hover:border-[#c3f53c]'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 flex items-center justify-center gap-2 bg-[#c3f53c] text-black py-3 rounded-xl font-bold hover:bg-[#b2e032] transition-colors shadow-lg shadow-[#c3f53c]/20"
                    >
                        <FiSave size={18} />
                        Save Changes
                    </button>
                </div>
            </div>
        </Modal>
    );
}
