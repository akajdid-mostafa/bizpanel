import Modal from './Modal';
import { FiTrash2 } from 'react-icons/fi';

export default function DeleteEmployeeModal({ isOpen, onClose, employee }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Deactivate Employee"
            maxWidth="max-w-md"
        >
            <div className="text-center">
                <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiTrash2 size={32} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Deactivate Employee?</h4>
                <p className="text-gray-500 mb-8">
                    Are you sure you want to deactivate <span className="font-bold text-gray-900">{employee?.name}</span>? They will lose access to the dashboard.
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-bold text-white bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 cursor-pointer"
                    >
                        Deactivate
                    </button>
                </div>
            </div>
        </Modal>
    );
}
