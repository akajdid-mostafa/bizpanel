import { FiCheckCircle, FiArrowRight, FiHome } from 'react-icons/fi';
import Link from 'next/link';

const SuccessPaymentPopup = ({ isOpen, onClose }) => {
    return (
        <div className={`fixed inset-0 z-[70] flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className={`relative bg-white rounded-3xl w-full max-w-sm p-8 text-center shadow-2xl transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
                <div className="w-20 h-20 bg-[#c3f53c] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#c3f53c]/30">
                    <FiCheckCircle size={40} className="text-black" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
                <p className="text-gray-500 mb-8">Your payment has been processed successfully. You can track your order in the history page.</p>

                <div className="space-y-3">
                    <Link href="/dashboard/history" className="w-full bg-black text-white py-3.5 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                        View History <FiArrowRight />
                    </Link>
                    <Link href="/dashboard" className="w-full bg-gray-50 text-gray-900 py-3.5 rounded-xl font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                        Back to Dashboard <FiHome />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SuccessPaymentPopup;
