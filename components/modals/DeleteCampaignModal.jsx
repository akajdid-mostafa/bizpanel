import Modal from './Modal';
import { FiTrash2 } from 'react-icons/fi';

export default function DeleteCampaignModal({ isOpen, onClose, campaign }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Delete Campaign"
            maxWidth="max-w-md"
        >
            <div className="text-center">
                <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiTrash2 size={32} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Delete Campaign?</h4>
                <p className="text-gray-500 mb-8">
                    Are you sure you want to delete <span className="font-bold text-gray-900">{campaign?.name}</span>? This action cannot be undone.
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
                        Delete
                    </button>
                </div>
            </div>
        </Modal>
    );
}
