import { FiX, FiShare2, FiMapPin, FiMail, FiCheckCircle } from 'react-icons/fi';

const PublicProfilePreviewModal = ({ isOpen, onClose, profile }) => {
    return (
        <div className={`fixed inset-0 z-[80] flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className={`relative bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
                {/* Header Image / Banner */}
                <div className="h-32 bg-gradient-to-r from-gray-900 to-gray-800 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors cursor-pointer"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <div className="px-8 pb-8">
                    {/* Avatar */}
                    <div className="relative -mt-16 mb-4">
                        <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg">
                            <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-[#c3f53c] text-black p-1.5 rounded-full border-2 border-white" title="Verified User">
                            <FiCheckCircle size={16} />
                        </div>
                    </div>

                    {/* Info */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                        <p className="text-[#c3f53c] font-bold text-sm mb-2">{profile.role}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <span className="flex items-center gap-1"><FiMapPin size={14} /> {profile.location}</span>
                            <span className="flex items-center gap-1"><FiMail size={14} /> {profile.email}</span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {profile.bio}
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 py-6 border-t border-gray-100 mb-6">
                        <div className="text-center">
                            <span className="block text-xl font-bold text-gray-900">120</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Orders</span>
                        </div>
                        <div className="text-center border-l border-gray-100">
                            <span className="block text-xl font-bold text-gray-900">12</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Reviews</span>
                        </div>
                        <div className="text-center border-l border-gray-100">
                            <span className="block text-xl font-bold text-gray-900">4.8</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Rating</span>
                        </div>
                    </div>

                    {/* Action */}
                    <button className="w-full py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                        <FiShare2 /> Share Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PublicProfilePreviewModal;
