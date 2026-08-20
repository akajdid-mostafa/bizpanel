import { useState, useEffect } from 'react';
import { FiX, FiPrinter, FiDownload, FiMail } from 'react-icons/fi';

const TransactionDetailModal = ({ isOpen, onClose, transaction, getStatusColor }) => {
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
                className={`relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl transform transition-all duration-300 ${show ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Transaction Details</h2>
                        <p className="text-sm text-gray-500">Order ID: <span className="font-mono text-gray-900">{transaction?.id}</span></p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 max-h-[70vh] overflow-y-auto">
                    {/* Status & Date */}
                    <div className="flex flex-wrap gap-4 justify-between items-center mb-8 bg-gray-50 p-4 rounded-2xl">
                        <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor ? getStatusColor(transaction?.status) : 'bg-gray-100 text-gray-700'}`}>
                                {transaction?.status}
                            </span>
                            <span className="text-sm text-gray-500">{transaction?.date}</span>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-white rounded-lg transition-colors cursor-pointer" title="Print">
                                <FiPrinter size={18} />
                            </button>
                            <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-white rounded-lg transition-colors cursor-pointer" title="Download Invoice">
                                <FiDownload size={18} />
                            </button>
                            <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-white rounded-lg transition-colors cursor-pointer" title="Email Receipt">
                                <FiMail size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Customer Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Customer</h3>
                            <div className="flex items-center gap-3 mb-2">
                                {transaction?.avatar ? (
                                    <img
                                        src={transaction.avatar}
                                        alt={transaction.customer}
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                                        {transaction?.customer?.charAt(0)}
                                    </div>
                                )}
                                <div>
                                    <p className="font-bold text-gray-900">{transaction?.customer}</p>
                                    <p className="text-sm text-gray-500">customer@example.com</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">
                                123 Main Street, Apt 4B<br />
                                New York, NY 10001
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Payment Info</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Payment Method</span>
                                    <span className="font-medium text-gray-900">{transaction?.paymentMethod || 'Credit Card'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Card Number</span>
                                    <span className="font-medium text-gray-900">**** **** **** 4242</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Transaction ID</span>
                                    <span className="font-medium text-gray-900">TRX-987654321</span>
                                </div>
                            </div>

                            {transaction?.handledBy && (
                                <div className="mt-6">
                                    <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Handled By</h3>
                                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                                            {transaction.handledBy.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-gray-900">{transaction.handledBy}</p>
                                            <p className="text-xs text-gray-500">Staff Member</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Order Items</h3>
                        <div className="space-y-4">
                            {[...Array(transaction?.items || 1)].map((_, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-100 rounded-lg shrink-0 overflow-hidden">
                                            {transaction?.product?.image && (
                                                <img
                                                    src={transaction.product.image}
                                                    alt={transaction.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{transaction?.product?.name || "Premium Product Name"}</p>
                                            <p className="text-sm text-gray-500">Variant: Black, Size M</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900">$120.00</p>
                                        <p className="text-sm text-gray-500">Qty: 1</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-gray-50 p-6 rounded-2xl space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Subtotal</span>
                            <span className="font-medium text-gray-900">$1,200.00</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Tax (10%)</span>
                            <span className="font-medium text-gray-900">$120.00</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Shipping</span>
                            <span className="font-medium text-gray-900">$20.50</span>
                        </div>
                        <div className="border-t border-gray-200 pt-3 flex justify-between items-center mt-3">
                            <span className="font-bold text-gray-900 text-lg">Total</span>
                            <span className="font-bold text-gray-900 text-lg">{transaction?.total}</span>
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

export default TransactionDetailModal;
