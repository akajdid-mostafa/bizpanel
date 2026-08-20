import Layout from '../../components/layout/Layout';
import { FiMessageCircle, FiCreditCard, FiBarChart2, FiMail, FiShoppingBag, FiZap, FiCheck } from 'react-icons/fi';
import { useState } from 'react';
import ConnectIntegrationModal from '../../components/modals/ConnectIntegrationModal';

export default function Integrations() {
    const [integrations, setIntegrations] = useState([
        { id: 1, name: "Slack", description: "Send notifications to your team channels.", category: "Communication", icon: FiMessageCircle, connected: true, color: "bg-purple-100 text-purple-600" },
        { id: 2, name: "Stripe", description: "Process payments and manage subscriptions.", category: "Payment", icon: FiCreditCard, connected: true, color: "bg-indigo-100 text-indigo-600" },
        { id: 3, name: "Google Analytics", description: "Track website traffic and user behavior.", category: "Analytics", icon: FiBarChart2, connected: false, color: "bg-orange-100 text-orange-600" },
        { id: 4, name: "Mailchimp", description: "Email marketing automation platform.", category: "Marketing", icon: FiMail, connected: false, color: "bg-yellow-100 text-yellow-600" },
        { id: 5, name: "Shopify", description: "Sync products and orders with your store.", category: "E-commerce", icon: FiShoppingBag, connected: true, color: "bg-green-100 text-green-600" },
        { id: 6, name: "Zapier", description: "Automate workflows between apps.", category: "Automation", icon: FiZap, connected: false, color: "bg-red-100 text-red-600" },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedIntegration, setSelectedIntegration] = useState(null);

    const handleIntegrationClick = (integration) => {
        if (integration.connected) {
            // Disconnect immediately
            setIntegrations(integrations.map(item =>
                item.id === integration.id ? { ...item, connected: false } : item
            ));
        } else {
            // Open modal to connect
            setSelectedIntegration(integration);
            setIsModalOpen(true);
        }
    };

    const handleConnect = (id) => {
        setIntegrations(integrations.map(item =>
            item.id === id ? { ...item, connected: true } : item
        ));
    };

    return (
        <Layout
            title="Integrations"
            metaTitle="Integrations - BizPanel"
            metaDescription="Manage third-party integrations."
        >
            <div className="flex flex-col h-full">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Integrations</h2>
                    <p className="text-gray-500">Connect with third-party services and apps.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {integrations.map((item) => (
                        <div key={item.id} className="bg-white p-6 rounded-3xl  border border-transparent hover:border-gray-200 transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} `}>
                                    <item.icon size={28} />
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold ${item.connected ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                    {item.connected ? 'Connected' : 'Disconnected'}
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                            <p className="text-gray-500 text-sm mb-6 h-10">{item.description}</p>

                            <button
                                onClick={() => handleIntegrationClick(item)}
                                className={`w-full py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer ${item.connected
                                    ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                    : 'bg-black text-white hover:bg-gray-800'
                                    }`}
                            >
                                {item.connected ? (
                                    <>
                                        <FiCheck /> Connected
                                    </>
                                ) : (
                                    'Connect'
                                )}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <ConnectIntegrationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                integration={selectedIntegration}
                onConnect={handleConnect}
            />
        </Layout>
    );
}
