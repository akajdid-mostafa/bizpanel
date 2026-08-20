import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { FiPlus, FiTrendingUp, FiUsers, FiMousePointer, FiPieChart } from 'react-icons/fi';
import CreateCampaignDrawer from '../../components/drawers/CreateCampaignDrawer';
import CampaignDetailModal from '../../components/modals/CampaignDetailModal';
import EditCampaignModal from '../../components/modals/EditCampaignModal';
import DeleteCampaignModal from '../../components/modals/DeleteCampaignModal';
import ActionDropdown from '../../components/dropdowns/ActionDropdown';

export default function Marketing() {
    const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedCampaign, setSelectedCampaign] = useState(null);

    const campaigns = [
        { id: 1, name: "Black Friday Sale", status: "Active", reach: "12.5k", clicks: "3.2k", conversion: "4.5%", color: "bg-black text-white" },
        { id: 2, name: "Summer Collection Launch", status: "Scheduled", reach: "-", clicks: "-", conversion: "-", color: "bg-orange-500 text-white" },
        { id: 3, name: "New User Promo", status: "Active", reach: "5.1k", clicks: "1.2k", conversion: "8.2%", color: "bg-[#c3f53c] text-black" },
        { id: 4, name: "Holiday Special", status: "Ended", reach: "45k", clicks: "15k", conversion: "12%", color: "bg-gray-200 text-gray-500" },
    ];

    const handleAction = (action, campaign) => {
        setSelectedCampaign(campaign);
        if (action === 'Edit') {
            setIsEditModalOpen(true);
        } else if (action === 'Delete') {
            setIsDeleteModalOpen(true);
        } else if (action === 'Stop Marketing') {
            // Logic to stop marketing
            console.log("Stopping marketing for", campaign.name);
        }
    };

    const handleViewDetail = (campaign) => {
        setSelectedCampaign(campaign);
        setIsDetailModalOpen(true);
    };

    return (
        <Layout
            title="Marketing"
            metaTitle="Marketing - BizPanel"
            metaDescription="Manage marketing campaigns and promotions."
        >
            <div className="flex flex-col h-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Marketing Campaigns</h2>
                        <p className="text-gray-500">Create and manage your marketing strategies.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateDrawerOpen(true)}
                        className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                        <FiPlus size={20} />
                        Create Campaign
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {campaigns.map((campaign) => (
                        <div key={campaign.id} className="bg-white p-6 rounded-3xl border border-transparent hover:border-gray-200 transition-all relative">
                            <div className="flex justify-between items-start mb-6">
                                <div className={`px-4 py-2 rounded-xl text-sm font-bold ${campaign.color}`}>
                                    {campaign.status}
                                </div>
                                <div className="relative z-10">
                                    <ActionDropdown
                                        options={['Edit', 'Stop Marketing', 'Delete']}
                                        onSelect={(action) => handleAction(action, campaign)}
                                    />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-6">{campaign.name}</h3>

                            <div
                                onClick={() => handleViewDetail(campaign)}
                                className="grid grid-cols-3 gap-4 border-t border-dashed border-gray-200 pt-6 cursor-pointer hover:bg-gray-50 rounded-xl transition-colors -mx-2 px-2"
                            >
                                <div>
                                    <div className="flex items-center gap-2 text-gray-500 text-xs font-bold mb-1">
                                        <FiUsers /> Reach
                                    </div>
                                    <p className="text-lg font-bold text-gray-900">{campaign.reach}</p>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 text-gray-500 text-xs font-bold mb-1">
                                        <FiMousePointer /> Clicks
                                    </div>
                                    <p className="text-lg font-bold text-gray-900">{campaign.clicks}</p>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 text-gray-500 text-xs font-bold mb-1">
                                        <FiTrendingUp /> Conv.
                                    </div>
                                    <p className="text-lg font-bold text-gray-900">{campaign.conversion}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <CreateCampaignDrawer
                isOpen={isCreateDrawerOpen}
                onClose={() => setIsCreateDrawerOpen(false)}
            />

            <CampaignDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                campaign={selectedCampaign}
            />

            <EditCampaignModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                campaign={selectedCampaign}
            />

            <DeleteCampaignModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                campaign={selectedCampaign}
            />
        </Layout>
    );
}
