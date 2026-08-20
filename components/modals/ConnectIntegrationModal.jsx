import { useState, useEffect } from 'react';
import { FiX, FiCheck, FiAlertCircle } from 'react-icons/fi';

const ConnectIntegrationModal = ({ isOpen, onClose, integration, onConnect }) => {
    const [isRendered, setIsRendered] = useState(false);
    const [show, setShow] = useState(false);
    const [apiKey, setApiKey] = useState('');
    const [isLoading, setIsLoading] = useState(false);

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

    const handleConnect = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            onConnect(integration.id);
            onClose();
            setApiKey(''); // Reset form
        }, 1500);
    };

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
                className={`relative w-full max-w-md bg-white rounded-3xl shadow-2xl transform transition-all duration-300 ${show ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        {integration && (
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${integration.color}`}>
                                <integration.icon size={20} />
                            </div>
                        )}
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Connect {integration?.name}</h2>
                            <p className="text-xs text-gray-500">{integration?.category}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                        <FiAlertCircle className="text-blue-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-blue-700">
                            To connect {integration?.name}, you need to provide your API Key. You can find this in your {integration?.name} account settings.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">API Key</label>
                        <input
                            type="text"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder={`Enter your ${integration?.name} API Key`}
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 placeholder-gray-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Environment</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-gray-100 border-none focus:ring-2 focus:ring-[#c3f53c] outline-none transition-all text-gray-900 cursor-pointer">
                            <option value="production">Production</option>
                            <option value="sandbox">Sandbox / Test</option>
                        </select>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-white rounded-b-3xl flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConnect}
                        disabled={!apiKey || isLoading}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-[#c3f53c]/20 cursor-pointer ${!apiKey || isLoading
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                                : 'bg-[#c3f53c] text-black hover:bg-[#b2e032]'
                            }`}
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        ) : (
                            <>
                                <FiCheck size={18} />
                                Connect App
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConnectIntegrationModal;
