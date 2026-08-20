import { useState, useEffect } from 'react';
import { FiX, FiBriefcase, FiMail, FiPhone, FiCalendar, FiMapPin } from 'react-icons/fi';

const EmployeeDetailModal = ({ isOpen, onClose, employee }) => {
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
                    <h2 className="text-xl font-bold text-gray-900">Employee Profile</h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8">
                    <div className="flex flex-col items-center text-center mb-8">
                        <div className="w-28 h-28 rounded-full p-1 border-2 border-dashed border-[#c3f53c] mb-4">
                            <img src={employee?.avatar} alt={employee?.name} className="w-full h-full rounded-full object-cover" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{employee?.name}</h3>
                        <p className="text-gray-500 font-medium">{employee?.role}</p>
                        <div className={`mt-3 px-4 py-1.5 rounded-full text-xs font-bold ${employee?.status === 'Active' ? 'bg-green-100 text-green-700' :
                                employee?.status === 'On Leave' ? 'bg-orange-100 text-orange-700' :
                                    'bg-gray-100 text-gray-600'
                            }`}>
                            {employee?.status}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-500 shadow-sm">
                                <FiBriefcase />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">Department</p>
                                <p className="font-bold text-gray-900">{employee?.department}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-500 shadow-sm">
                                <FiMail />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">Email Address</p>
                                <p className="font-bold text-gray-900">{employee?.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-500 shadow-sm">
                                <FiPhone />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">Phone Number</p>
                                <p className="font-bold text-gray-900">{employee?.phone}</p>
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

export default EmployeeDetailModal;
