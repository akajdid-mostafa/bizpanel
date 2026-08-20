import { useState } from 'react';
import Layout from '../../components/layout/Layout';

import PublicProfilePreviewModal from '../../components/modals/PublicProfilePreviewModal';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiSave, FiGithub, FiFacebook, FiTwitter, FiActivity, FiClock } from 'react-icons/fi';

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [profile, setProfile] = useState({
        name: "Thomas Anree",
        role: "Admin",
        email: "thomas.anree@example.com",
        phone: "+1 (555) 123-4567",
        location: "New York, USA",
        bio: "Senior Administrator with 5 years of experience in managing e-commerce platforms.",
        avatar: "https://i.pravatar.cc/150?img=12"
    });

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    return (
        <Layout
            title="Profile"
            metaTitle="Profile - BizPanel"
            metaDescription="Manage your profile information."
        >
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Column - Profile Card */}
                <div className="w-full lg:w-1/3">
                    <div className="bg-white rounded-3xl p-8 text-center shadow-sm">
                        <div className="relative inline-block mb-6">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-50 mx-auto">
                                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                            </div>
                            <button className="absolute bottom-0 right-0 p-2 bg-[#c3f53c] rounded-full text-black hover:bg-[#b2e035] transition-colors cursor-pointer shadow-lg">
                                <FiCamera size={18} />
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-1">{profile.name}</h2>
                        <p className="text-gray-500 mb-6">{profile.role}</p>

                        <div className="flex justify-center gap-4 mb-8">
                            <div className="text-center">
                                <span className="block text-xl font-bold text-gray-900">120</span>
                                <span className="text-xs text-gray-500">Orders</span>
                            </div>
                            <div className="w-px bg-gray-200"></div>
                            <div className="text-center">
                                <span className="block text-xl font-bold text-gray-900">12</span>
                                <span className="text-xs text-gray-500">Reviews</span>
                            </div>
                            <div className="w-px bg-gray-200"></div>
                            <div className="text-center">
                                <span className="block text-xl font-bold text-gray-900">4.8</span>
                                <span className="text-xs text-gray-500">Rating</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsPreviewOpen(true)}
                            className="w-full py-3 rounded-xl border border-gray-200 font-bold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            View Public Profile
                        </button>
                    </div>
                </div>

                {/* Right Column - Details Form */}
                <div className="flex-1">
                    <div className="bg-white rounded-3xl p-8 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className={`px-4 py-2 rounded-xl font-bold text-sm transition-colors ${isEditing ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}
                            >
                                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Full Name</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="name"
                                        value={profile.name}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-4 py-3 outline-none transition-all text-gray-900 disabled:opacity-70 disabled:cursor-not-allowed"
                                    />
                                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Email Address</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name="email"
                                        value={profile.email}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-4 py-3 outline-none transition-all text-gray-900 disabled:opacity-70 disabled:cursor-not-allowed"
                                    />
                                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-4 py-3 outline-none transition-all text-gray-900 disabled:opacity-70 disabled:cursor-not-allowed"
                                    />
                                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Location</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="location"
                                        value={profile.location}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl pl-12 pr-4 py-3 outline-none transition-all text-gray-900 disabled:opacity-70 disabled:cursor-not-allowed"
                                    />
                                    <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-gray-700">Bio</label>
                                <textarea
                                    name="bio"
                                    value={profile.bio}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    rows="4"
                                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-[#c3f53c] rounded-xl px-4 py-3 outline-none transition-all text-gray-900 disabled:opacity-70 disabled:cursor-not-allowed resize-none"
                                ></textarea>
                            </div>
                        </div>

                        {isEditing && (
                            <div className="mt-8 flex justify-end">
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="px-8 py-3 bg-[#c3f53c] text-black rounded-xl font-bold hover:bg-[#b2e035] transition-colors flex items-center gap-2 shadow-lg shadow-[#c3f53c]/20"
                                >
                                    <FiSave /> Save Changes
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Connected Accounts */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm mt-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Connected Accounts</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 shadow-sm">
                                        <FiGithub size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">GitHub</p>
                                        <p className="text-sm text-gray-500">Connected as thomas-anree</p>
                                    </div>
                                </div>
                                <button className="text-sm font-bold text-red-500 hover:underline cursor-pointer">Disconnect</button>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-sm">
                                        <FiFacebook size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">Facebook</p>
                                        <p className="text-sm text-gray-500">Not connected</p>
                                    </div>
                                </div>
                                <button className="text-sm font-bold text-blue-600 hover:underline cursor-pointer">Connect</button>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm mt-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <FiActivity /> Recent Activity
                        </h3>
                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:w-0.5 before:-translate-x-px before:bg-gray-100 before:h-full before:content-['']">
                            <div className="relative flex items-start gap-4">
                                <div className="relative z-10 w-5 h-5 rounded-full bg-[#c3f53c] border-4 border-white shrink-0"></div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Updated profile information</p>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><FiClock size={10} /> 2 hours ago</p>
                                </div>
                            </div>
                            <div className="relative flex items-start gap-4">
                                <div className="relative z-10 w-5 h-5 rounded-full bg-gray-200 border-4 border-white shrink-0"></div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Logged in from new device (MacBook Pro)</p>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><FiClock size={10} /> 1 day ago</p>
                                </div>
                            </div>
                            <div className="relative flex items-start gap-4">
                                <div className="relative z-10 w-5 h-5 rounded-full bg-gray-200 border-4 border-white shrink-0"></div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Changed password</p>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><FiClock size={10} /> 3 days ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <PublicProfilePreviewModal
                isOpen={isPreviewOpen}
                onClose={() => setIsPreviewOpen(false)}
                profile={profile}
            />
        </Layout >
    );
}
