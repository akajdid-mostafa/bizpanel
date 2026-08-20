import { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';

const CreateOrderDrawer = ({ isOpen, onClose }) => {
    const [isRendered, setIsRendered] = useState(false);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            // Delay to ensure element is mounted with initial state before animating
            const timer = setTimeout(() => setShow(true), 10);
            return () => clearTimeout(timer);
        } else {
            setShow(false);
            const timer = setTimeout(() => setIsRendered(false), 500);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={`relative w-full max-w-md bg-white h-full shadow-2xl transform transition-transform duration-500 ease-in-out ${show ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900">Create New Order</h2>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <FiX size={24} />
                        </button>
                    </div>

                    {/* Form Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Customer Name</label>
                            <input
                                type="text"
                                placeholder="Enter customer name"
                                className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Product</label>
                            <select className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all appearance-none cursor-pointer text-gray-900">
                                <option value="">Select a product</option>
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
                                    placeholder="0"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Amount ($)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Order Date</label>
                            <input
                                type="date"
                                className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Status</label>
                            <div className="flex gap-2">
                                {['Pending', 'On Delivery', 'Completed'].map((status) => (
                                    <button
                                        key={status}
                                        className="flex-1 py-2 rounded-lg text-sm font-medium border border-gray-200 hover:border-[#c3f53c] hover:bg-[#faffe5] transition-colors focus:ring-2 focus:ring-[#c3f53c] focus:border-[#c3f53c] text-gray-700"
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Notes</label>
                            <textarea
                                rows="4"
                                placeholder="Add any additional notes..."
                                className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all resize-none text-gray-900 placeholder-gray-500"
                            ></textarea>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-gray-100 bg-white">
                        <button className="w-full flex items-center justify-center gap-2 bg-[#c3f53c] text-black py-3.5 rounded-xl font-bold hover:bg-[#b2e032] transition-colors shadow-lg shadow-[#c3f53c]/20">
                            <FiSave size={20} />
                            Save Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateOrderDrawer;
