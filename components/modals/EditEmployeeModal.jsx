import Modal from './Modal';
import { FiSave } from 'react-icons/fi';

export default function EditEmployeeModal({ isOpen, onClose, employee }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Edit Employee"
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input
                        type="text"
                        defaultValue={employee?.name}
                        className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Department</label>
                        <select
                            defaultValue={employee?.department?.toLowerCase()}
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 cursor-pointer"
                        >
                            <option value="engineering">Engineering</option>
                            <option value="design">Design</option>
                            <option value="marketing">Marketing</option>
                            <option value="sales">Sales</option>
                            <option value="hr">HR</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Role</label>
                        <input
                            type="text"
                            defaultValue={employee?.role}
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Status</label>
                    <select
                        defaultValue={employee?.status}
                        className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 cursor-pointer"
                    >
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>

                <div className="pt-4 border-t border-gray-100 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 flex items-center justify-center gap-2 bg-[#c3f53c] text-black py-3 rounded-xl font-bold hover:bg-[#b2e032] transition-colors shadow-lg shadow-[#c3f53c]/20 cursor-pointer"
                    >
                        <FiSave size={18} />
                        Save Changes
                    </button>
                </div>
            </div>
        </Modal>
    );
}
