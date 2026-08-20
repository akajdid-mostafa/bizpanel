import { useState, useEffect } from 'react';
import { FiX, FiRefreshCw, FiAlertCircle } from 'react-icons/fi';

const RefundDetailModal = ({ isOpen, onClose, refund }) => {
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
                className={`relative w-full max-w-lg bg-white rounded-3xl shadow-2xl transform transition-all duration-300 ${show ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Refund Details</h2>
                        <p className="text-sm text-gray-500">Refund ID: <span className="font-mono text-gray-900">{refund?.id}</span></p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8">
                    {/* Status Banner */}
                    <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 flex items-start gap-4 mb-8">
                        <div className="p-2 bg-purple-100 rounded-full text-purple-600 shrink-0">
                            <FiRefreshCw size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-purple-900">Refund Processed</h4>
                            <p className="text-sm text-purple-700 mt-1">
                                This order has been fully refunded on {refund?.date}.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Customer</label>
                                <p className="font-bold text-gray-900">{refund?.customer}</p>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Order ID</label>
                                <p className="font-bold text-gray-900">{refund?.orderId}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Amount Refunded</label>
                                <p className="font-bold text-red-600 text-xl">-{refund?.amount}</p>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Handled By</label>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500">
                                        {refund?.handledBy?.charAt(0)}
                                    </div>
                                    <span className="font-medium text-gray-900">{refund?.handledBy}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Reason for Refund</label>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <div className="flex gap-3">
                                    <FiAlertCircle className="text-gray-400 shrink-0 mt-0.5" />
                                    <p className="text-gray-700 text-sm">{refund?.reason}</p>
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

export default RefundDetailModal;
